import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type PointerEvent,
} from 'react';
import {
  Upload,
  Download,
  RotateCw,
  RotateCcw,
  Move,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { PhotoPreset } from '../data/presets';

interface PassportPhotoResizerProps {
  preset: PhotoPreset;
}

type OutputFormat = 'image/jpeg' | 'image/png';
type ExportMode = 'single' | 'sheet';

const BG_SWATCHES = [
  { label: 'Pure White', value: '#ffffff' },
  { label: 'Off-White', value: '#f8fafc' },
  { label: 'Light Blue', value: '#e0f2fe' },
  { label: 'Soft Gray', value: '#f1f5f9' },
];

const MAX_KB_OPTIONS = [
  { label: 'No limit', value: 0 },
  { label: '≤ 50 KB', value: 50 },
  { label: '≤ 100 KB', value: 100 },
  { label: '≤ 240 KB', value: 240 },
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: OutputFormat,
  quality?: number
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), format, format === 'image/jpeg' ? quality : undefined);
  });
}

async function encodeCanvasWithCap(
  canvas: HTMLCanvasElement,
  format: OutputFormat,
  baseQuality: number,
  maxKb: number
): Promise<Blob | null> {
  const effectiveFormat: OutputFormat = maxKb > 0 ? 'image/jpeg' : format;
  const initial = await canvasToBlob(canvas, effectiveFormat, baseQuality);
  if (!initial || maxKb <= 0 || initial.size <= maxKb * 1024) {
    return initial;
  }

  const limitBytes = Math.floor(maxKb * 1024 * 0.98);
  let low = 0.2;
  let high = baseQuality;
  let best: Blob = initial;

  for (let i = 0; i < 6; i++) {
    const mid = (low + high) / 2;
    const attempt = await canvasToBlob(canvas, 'image/jpeg', mid);
    if (!attempt) break;
    if (attempt.size <= limitBytes) {
      best = attempt;
      low = mid;
    } else {
      high = mid;
    }
  }

  if (best.size > limitBytes) {
    const minAttempt = await canvasToBlob(canvas, 'image/jpeg', low);
    if (minAttempt) best = minAttempt;
  }

  return best;
}

export function PassportPhotoResizer({ preset }: PassportPhotoResizerProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [imageEl, setImageEl] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  const [zoom, setZoom] = useState<number>(1);
  const [offsetX, setOffsetX] = useState<number>(0);
  const [offsetY, setOffsetY] = useState<number>(0);
  const [rotation, setRotation] = useState<number>(0);
  const [showGuide, setShowGuide] = useState<boolean>(true);
  const [bgColor, setBgColor] = useState<string>('#ffffff');
  const [format, setFormat] = useState<OutputFormat>('image/jpeg');
  const [quality, setQuality] = useState<number>(0.92);
  const [maxKb, setMaxKb] = useState<number>(preset.defaultMaxKb ?? 0);
  const [exportMode, setExportMode] = useState<ExportMode>('single');
  const [estimatedSize, setEstimatedSize] = useState<number | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportProgress, setExportProgress] = useState<number>(0);
  const [exportStage, setExportStage] = useState<string>('');

  // Multi-pointer tracking for mouse drag + mobile 2-finger pinch-to-zoom
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const gestureRef = useRef<{
    initOffsetX: number;
    initOffsetY: number;
    startX: number;
    startY: number;
    pinchStartDist: number;
    pinchStartZoom: number;
  }>({
    initOffsetX: 0,
    initOffsetY: 0,
    startX: 0,
    startY: 0,
    pinchStartDist: 0,
    pinchStartZoom: 1,
  });

  useEffect(() => {
    setOffsetX(0);
    setOffsetY(0);
    setZoom(1);
    setMaxKb(preset.defaultMaxKb ?? 0);
    if (preset.defaultMaxKb) {
      setFormat('image/jpeg');
    }
    setDownloadSuccess(false);
  }, [preset.id, preset.defaultMaxKb]);

  const loadFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    setError(null);
    setDownloadSuccess(false);

    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      setImageEl(img);
      setFileName(file.name);
      setZoom(1);
      setOffsetX(0);
      setOffsetY(0);
      setRotation(0);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError('Could not read this image. Try a different JPG, PNG, or WebP file.');
    };
    img.src = url;
  }, []);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) loadFile(file);
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const file = e.dataTransfer.files?.[0];
    if (file) loadFile(file);
  };

  const renderToCanvas = useCallback(
    (target: HTMLCanvasElement) => {
      const ctx = target.getContext('2d');
      if (!ctx || !imageEl) return;

      const outW = preset.widthPx;
      const outH = preset.heightPx;
      target.width = outW;
      target.height = outH;

      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, outW, outH);

      const isQuarterTurn = rotation % 180 !== 0;
      const srcW = isQuarterTurn ? imageEl.naturalHeight : imageEl.naturalWidth;
      const srcH = isQuarterTurn ? imageEl.naturalWidth : imageEl.naturalHeight;

      const baseScale = Math.max(outW / srcW, outH / srcH);
      const scale = baseScale * zoom;

      ctx.save();
      ctx.translate(outW / 2 + offsetX, outH / 2 + offsetY);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.scale(scale, scale);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(imageEl, -imageEl.naturalWidth / 2, -imageEl.naturalHeight / 2);
      ctx.restore();
    },
    [imageEl, preset.widthPx, preset.heightPx, bgColor, rotation, zoom, offsetX, offsetY]
  );

  useEffect(() => {
    if (!imageEl || !canvasRef.current) return;
    renderToCanvas(canvasRef.current);

    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (!canvasRef.current) return;
      encodeCanvasWithCap(canvasRef.current, format, quality, maxKb).then((blob) => {
        if (!cancelled && blob) {
          setEstimatedSize(blob.size);
        }
      });
    }, 140);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [imageEl, renderToCanvas, format, quality, maxKb]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!imageEl) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 1) {
      gestureRef.current.startX = e.clientX;
      gestureRef.current.startY = e.clientY;
      gestureRef.current.initOffsetX = offsetX;
      gestureRef.current.initOffsetY = offsetY;
    } else if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      gestureRef.current.pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      gestureRef.current.pinchStartZoom = zoom;
    }
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId) || !canvasRef.current) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (gestureRef.current.pinchStartDist > 0) {
        const nextZoom = Math.min(
          3,
          Math.max(0.6, gestureRef.current.pinchStartZoom * (dist / gestureRef.current.pinchStartDist))
        );
        setZoom(Number(nextZoom.toFixed(2)));
      }
      return;
    }

    if (pointersRef.current.size === 1) {
      const rect = canvasRef.current.getBoundingClientRect();
      const scaleX = preset.widthPx / rect.width;
      const scaleY = preset.heightPx / rect.height;
      const dx = (e.clientX - gestureRef.current.startX) * scaleX;
      const dy = (e.clientY - gestureRef.current.startY) * scaleY;
      setOffsetX(gestureRef.current.initOffsetX + dx);
      setOffsetY(gestureRef.current.initOffsetY + dy);
    }
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // already released
    }
    if (pointersRef.current.size === 1) {
      const remaining = Array.from(pointersRef.current.values())[0];
      gestureRef.current.startX = remaining.x;
      gestureRef.current.startY = remaining.y;
      gestureRef.current.initOffsetX = offsetX;
      gestureRef.current.initOffsetY = offsetY;
    }
  };

  const buildPrintSheetCanvas = (singleCanvas: HTMLCanvasElement): HTMLCanvasElement => {
    const sheet = document.createElement('canvas');
    sheet.width = 1800;
    sheet.height = 1200;
    const ctx = sheet.getContext('2d');
    if (!ctx) return singleCanvas;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, sheet.width, sheet.height);

    const gap = 28;
    const margin = 48;
    const cellW = singleCanvas.width;
    const cellH = singleCanvas.height;

    const cols = Math.max(1, Math.floor((sheet.width - margin * 2 + gap) / (cellW + gap)));
    const rows = Math.max(1, Math.floor((sheet.height - margin * 2 + gap) / (cellH + gap)));

    const gridW = cols * cellW + (cols - 1) * gap;
    const gridH = rows * cellH + (rows - 1) * gap;
    const startX = Math.floor((sheet.width - gridW) / 2);
    const startY = Math.floor((sheet.height - gridH) / 2);

    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = startX + c * (cellW + gap);
        const y = startY + r * (cellH + gap);
        ctx.drawImage(singleCanvas, x, y);
        ctx.strokeRect(x, y, cellW, cellH);
      }
    }

    return sheet;
  };

  const handleDownload = async () => {
    if (!imageEl || isExporting) return;

    setIsExporting(true);
    setDownloadSuccess(false);
    setExportProgress(12);
    setExportStage('Preparing 300 DPI canvas...');

    const wait = (ms: number) => new Promise((r) => window.setTimeout(r, ms));

    try {
      await wait(180);
      setExportProgress(38);
      setExportStage(
        exportMode === 'sheet'
          ? 'Arranging 4×6 inch print sheet...'
          : `Cropping to ${preset.widthPx}×${preset.heightPx} px...`
      );

      const exportCanvas = document.createElement('canvas');
      renderToCanvas(exportCanvas);

      const finalCanvas =
        exportMode === 'sheet' ? buildPrintSheetCanvas(exportCanvas) : exportCanvas;

      await wait(220);
      setExportProgress(72);
      setExportStage(
        maxKb > 0 && exportMode === 'single'
          ? `Fitting JPEG under ${maxKb} KB...`
          : format === 'image/png'
          ? 'Encoding lossless PNG...'
          : 'Optimizing JPEG quality...'
      );

      const effectiveMaxKb = exportMode === 'single' ? maxKb : 0;
      const blob = await encodeCanvasWithCap(finalCanvas, format, quality, effectiveMaxKb);

      if (!blob) {
        setError('Could not generate the image file. Please try again.');
        return;
      }

      await wait(200);
      setExportProgress(100);
      setExportStage('Ready! Starting download...');

      const ext = effectiveMaxKb > 0 || format === 'image/jpeg' ? 'jpg' : 'png';
      const prefix = exportMode === 'sheet' ? 'passport-4x6-sheet' : 'passport-photo';
      const downloadName = `${prefix}-${preset.id}.${ext}`;

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = downloadName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      await wait(150);
      setDownloadSuccess(true);
    } finally {
      setIsExporting(false);
    }
  };

  const handleReset = () => {
    setZoom(1);
    setOffsetX(0);
    setOffsetY(0);
    setRotation(0);
  };

  const stepZoom = (delta: number) => {
    setZoom((z) => Number(Math.min(3, Math.max(0.6, z + delta)).toFixed(2)));
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
        aria-label="Select photo file"
      />

      {!imageEl ? (
        <>
          <div
            className={`action-bar-dropzone ${isDraggingFile ? 'dragging' : ''}`}
            role="button"
            tabIndex={0}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDraggingFile(true);
            }}
            onDragLeave={() => setIsDraggingFile(false)}
            onDrop={handleDrop}
          >
            <div className="action-bar-input-area">
              <Upload size={20} color="var(--green)" style={{ flexShrink: 0 }} />
              <div className="action-bar-text">
                <span className="action-bar-title">Drop a photo here or browse from device</span>
                <span className="action-bar-sub">
                  JPG, PNG, WebP ({preset.widthMm}×{preset.heightMm}mm, {preset.widthPx}×
                  {preset.heightPx} px at {preset.dpi} DPI)
                </span>
              </div>
            </div>
            <span className="action-bar-cta">
              <ImageIcon size={17} />
              Select Photo
            </span>
          </div>
          <p className="privacy-footnote">
            Runs locally in your browser. No signup and your photo is never uploaded.
          </p>
        </>
      ) : (
        <div className="workspace-panel">
          <div className="tool-grid">
            {/* Left: Interactive Crop Preview */}
            <div className="crop-stage-wrapper">
              <div
                className="crop-stage"
                style={{ aspectRatio: `${preset.widthPx} / ${preset.heightPx}` }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                aria-label="Interactive crop preview. Drag to reposition or pinch to zoom."
              >
                <canvas ref={canvasRef} className="crop-canvas" />
                {showGuide && (
                  <svg
                    className="crop-guide-overlay"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <line
                      x1="15"
                      y1="10"
                      x2="85"
                      y2="10"
                      stroke="rgba(26, 115, 232, 0.75)"
                      strokeWidth="0.6"
                      strokeDasharray="2 2"
                    />
                    <line
                      x1="12"
                      y1="42"
                      x2="88"
                      y2="42"
                      stroke="rgba(26, 115, 232, 0.8)"
                      strokeWidth="0.6"
                      strokeDasharray="3 2"
                    />
                    <ellipse
                      cx="50"
                      cy="44"
                      rx="25"
                      ry="30"
                      fill="none"
                      stroke="rgba(26, 115, 232, 0.9)"
                      strokeWidth="0.85"
                      strokeDasharray="3 2"
                    />
                    <path
                      d="M 12 96 Q 50 74 88 96"
                      fill="none"
                      stroke="rgba(26, 115, 232, 0.7)"
                      strokeWidth="0.7"
                      strokeDasharray="2 2"
                    />
                  </svg>
                )}
              </div>

              <div className="crop-hint">
                <Move size={14} />
                <span>Drag to align face or pinch to zoom</span>
              </div>

              <div className="action-row" style={{ justifyContent: 'center' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setRotation((r) => (r + 90) % 360)}
                >
                  <RotateCw size={16} />
                  Rotate 90°
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleReset}>
                  <RotateCcw size={16} />
                  Reset
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Change Photo
                </button>
              </div>
            </div>

            {/* Right: Specs & Export Controls */}
            <div>
              <div className="spec-bar">
                <div className="spec-item">
                  <span className="spec-label">Physical</span>
                  <span className="spec-value">
                    {preset.widthMm}×{preset.heightMm}mm
                  </span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Pixels ({preset.dpi} DPI)</span>
                  <span className="spec-value">
                    {preset.widthPx}×{preset.heightPx}
                  </span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Est. Size</span>
                  <span className="spec-value">
                    {estimatedSize !== null ? formatBytes(estimatedSize) : '...'}
                  </span>
                </div>
              </div>

              <div className="control-group">
                <div className="control-label">
                  <label htmlFor="photo-zoom">Zoom</label>
                  <span className="control-value">{Math.round(zoom * 100)}%</span>
                </div>
                <div className="zoom-row">
                  <button
                    type="button"
                    className="zoom-icon-btn"
                    aria-label="Zoom out"
                    onClick={() => stepZoom(-0.1)}
                  >
                    <ZoomOut size={15} />
                  </button>
                  <input
                    id="photo-zoom"
                    type="range"
                    className="range-input"
                    min={0.6}
                    max={3}
                    step={0.02}
                    value={zoom}
                    onChange={(e) => setZoom(parseFloat(e.target.value))}
                  />
                  <button
                    type="button"
                    className="zoom-icon-btn"
                    aria-label="Zoom in"
                    onClick={() => stepZoom(0.1)}
                  >
                    <ZoomIn size={15} />
                  </button>
                </div>
              </div>

              <div className="control-group">
                <label className="toggle-row">
                  <span>Show head &amp; eye-line guide (preview only)</span>
                  <input
                    type="checkbox"
                    checked={showGuide}
                    onChange={(e) => setShowGuide(e.target.checked)}
                  />
                </label>
              </div>

              <div className="control-group">
                <div className="control-label">
                  <span>Export Layout</span>
                </div>
                <div className="segmented" role="group" aria-label="Export layout">
                  <button
                    type="button"
                    className={exportMode === 'single' ? 'active' : undefined}
                    onClick={() => setExportMode('single')}
                  >
                    Single Photo
                  </button>
                  <button
                    type="button"
                    className={exportMode === 'sheet' ? 'active' : undefined}
                    onClick={() => setExportMode('sheet')}
                  >
                    4×6" Print Sheet
                  </button>
                </div>
              </div>

              {exportMode === 'single' && (
                <div className="control-group">
                  <div className="control-label">
                    <span>Max File Size (Portal Cap)</span>
                  </div>
                  <div className="segmented" role="group" aria-label="Maximum file size cap">
                    {MAX_KB_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        className={maxKb === opt.value ? 'active' : undefined}
                        onClick={() => {
                          setMaxKb(opt.value);
                          if (opt.value > 0) setFormat('image/jpeg');
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="control-group">
                <div className="control-label">
                  <span>Format</span>
                </div>
                <div className="segmented" role="group" aria-label="Image format">
                  <button
                    type="button"
                    className={format === 'image/jpeg' ? 'active' : undefined}
                    onClick={() => setFormat('image/jpeg')}
                  >
                    JPEG (Recommended)
                  </button>
                  <button
                    type="button"
                    className={format === 'image/png' ? 'active' : undefined}
                    disabled={exportMode === 'single' && maxKb > 0}
                    title={
                      exportMode === 'single' && maxKb > 0
                        ? 'Select "No limit" above to export lossless PNG'
                        : undefined
                    }
                    onClick={() => setFormat('image/png')}
                  >
                    PNG
                  </button>
                </div>
              </div>

              {format === 'image/jpeg' && (
                <div className="control-group">
                  <div className="control-label">
                    <label htmlFor="jpeg-quality">JPEG Quality</label>
                    <span className="control-value">{Math.round(quality * 100)}%</span>
                  </div>
                  <input
                    id="jpeg-quality"
                    type="range"
                    className="range-input"
                    min={0.5}
                    max={1}
                    step={0.02}
                    value={quality}
                    onChange={(e) => setQuality(parseFloat(e.target.value))}
                  />
                </div>
              )}

              <div className="control-group">
                <div className="control-label">
                  <span>Background Fill</span>
                </div>
                <div className="swatch-row">
                  {BG_SWATCHES.map((swatch) => (
                    <button
                      key={swatch.value}
                      type="button"
                      className={`swatch-btn ${bgColor === swatch.value ? 'active' : ''}`}
                      style={{ backgroundColor: swatch.value }}
                      title={swatch.label}
                      aria-label={`Background ${swatch.label}`}
                      onClick={() => setBgColor(swatch.value)}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-full"
                disabled={isExporting}
                onClick={handleDownload}
              >
                <Download size={18} />
                {isExporting
                  ? `Rendering... ${exportProgress}%`
                  : `Download ${
                      exportMode === 'sheet'
                        ? '4×6" Sheet'
                        : `${preset.widthMm}×${preset.heightMm}mm Photo`
                    }`}
              </button>

              {isExporting && (
                <div style={{ marginTop: 12 }} aria-live="polite">
                  <div className="control-label" style={{ marginBottom: 4 }}>
                    <span>{exportStage}</span>
                    <span className="control-value">{exportProgress}%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${exportProgress}%` }} />
                  </div>
                </div>
              )}

              {fileName && (
                <p
                  style={{
                    margin: '10px 0 0',
                    fontSize: '0.8rem',
                    color: 'var(--ink-muted)',
                    textAlign: 'center',
                  }}
                >
                  Source: {fileName}
                </p>
              )}

              {downloadSuccess && (
                <div className="alert alert-success" role="status">
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    Photo downloaded! Processed locally in your browser with zero uploads.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="alert alert-danger narrow" role="alert">
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
