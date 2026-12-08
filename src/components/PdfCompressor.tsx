import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import {
  FileText,
  Upload,
  Download,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Minimize2,
} from 'lucide-react';
import type { PdfPreset } from '../data/presets';
import type { CompressionProgress, CompressionResult } from '../utils/pdfCompressor';

interface PdfCompressorProps {
  preset: PdfPreset;
}

function formatSize(bytes: number): string {
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function PdfCompressor({ preset }: PdfCompressorProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string>('');
  const [isInspecting, setIsInspecting] = useState(false);

  const [isDragging, setIsDragging] = useState(false);
  const [useCustomTarget, setUseCustomTarget] = useState(false);
  const [customKb, setCustomKb] = useState<number>(preset.targetKb);
  const [grayscale, setGrayscale] = useState(preset.targetKb <= 100);

  const [isCompressing, setIsCompressing] = useState(false);
  const [progress, setProgress] = useState<CompressionProgress | null>(null);
  const [result, setResult] = useState<CompressionResult | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const activeTargetKb = useCustomTarget
    ? Math.max(30, Math.min(2000, Math.round(customKb || preset.targetKb)))
    : preset.targetKb;

  useEffect(() => {
    setResult(null);
    setProgress(null);
    setError(null);
    setUseCustomTarget(false);
    setCustomKb(preset.targetKb);
    setGrayscale(preset.targetKb <= 100);
  }, [preset.id, preset.targetKb]);

  const handleSelectFile = async (selected: File) => {
    const isPdf =
      selected.type === 'application/pdf' || selected.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setError('Please select a valid PDF (.pdf) file.');
      return;
    }
    setFile(selected);
    setPageCount(null);
    setThumbnailUrl('');
    setResult(null);
    setProgress(null);
    setError(null);
    setIsInspecting(true);

    try {
      const { inspectPdfFile } = await import('../utils/pdfCompressor');
      const info = await inspectPdfFile(selected);
      setPageCount(info.pageCount);
      setThumbnailUrl(info.thumbnailUrl);
    } catch {
      // If thumbnail inspection fails, still allow compression attempt
    } finally {
      setIsInspecting(false);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) void handleSelectFile(selected);
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const selected = e.dataTransfer.files?.[0];
    if (selected) void handleSelectFile(selected);
  };

  const handleCompress = async () => {
    if (!file) return;
    setIsCompressing(true);
    setError(null);
    setResult(null);
    setProgress({ percent: 5, stage: 'Starting local compression...' });

    try {
      const { compressPdfToTarget } = await import('../utils/pdfCompressor');
      const output = await compressPdfToTarget(file, activeTargetKb, {
        grayscale,
        onProgress: (p) => setProgress(p),
      });
      setResult(output);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Could not compress this PDF. Make sure it is not password-protected.';
      setError(message);
    } finally {
      setIsCompressing(false);
    }
  };

  const handleDownload = async () => {
    if (!result || !file || isDownloading) return;
    setIsDownloading(true);
    setDownloadProgress(25);

    const wait = (ms: number) => new Promise((r) => window.setTimeout(r, ms));
    try {
      await wait(160);
      setDownloadProgress(68);
      await wait(180);
      setDownloadProgress(100);

      const baseName = file.name.replace(/\.pdf$/i, '');
      const url = URL.createObjectURL(result.blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${baseName}-${activeTargetKb}kb.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      await wait(150);
    } finally {
      setIsDownloading(false);
      setDownloadProgress(0);
    }
  };

  const reductionPct =
    result && result.originalSize > 0
      ? Math.max(0, Math.round((1 - result.compressedSize / result.originalSize) * 100))
      : 0;

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={handleInputChange}
        style={{ display: 'none' }}
        aria-label="Select PDF file"
      />

      {!file ? (
        <>
          <div
            className={`action-bar-dropzone ${isDragging ? 'dragging' : ''}`}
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
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <div className="action-bar-input-area">
              <Upload size={20} color="var(--green)" style={{ flexShrink: 0 }} />
              <div className="action-bar-text">
                <span className="action-bar-title">Drop a PDF file here or browse from device</span>
                <span className="action-bar-sub">
                  Target size: under {preset.targetKb} KB, local in-browser compression
                </span>
              </div>
            </div>
            <span className="action-bar-cta">
              <FileText size={17} />
              Select PDF
            </span>
          </div>
          <p className="privacy-footnote">
            Runs locally in your browser. No signup and your PDF is never uploaded.
          </p>
        </>
      ) : (
        <div className="workspace-panel narrow">
          <div className="pdf-file-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
              <div className="pdf-thumb-box" aria-hidden="true">
                {thumbnailUrl ? (
                  <img src={thumbnailUrl} alt="First page preview" />
                ) : isInspecting ? (
                  <Loader2 size={18} className="spin" color="var(--ink-muted)" />
                ) : (
                  <FileText size={22} color="var(--green)" />
                )}
              </div>
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: '0.94rem',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    maxWidth: '240px',
                  }}
                  title={file.name}
                >
                  {file.name}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  Original: <strong>{formatSize(file.size)}</strong>
                  {pageCount !== null
                    ? `, ${pageCount} ${pageCount === 1 ? 'page' : 'pages'}`
                    : ''}
                  , Target: <strong>under {activeTargetKb} KB</strong>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-ghost"
              disabled={isCompressing}
              onClick={() => fileInputRef.current?.click()}
            >
              Change PDF
            </button>
          </div>

          <div className="control-group">
            <div className="control-label">
              <span>Target File Size</span>
            </div>
            <div className="segmented" role="group" aria-label="Target size mode">
              <button
                type="button"
                className={!useCustomTarget ? 'active' : undefined}
                disabled={isCompressing}
                onClick={() => {
                  setUseCustomTarget(false);
                  setResult(null);
                }}
              >
                Preset ({preset.targetKb} KB)
              </button>
              <button
                type="button"
                className={useCustomTarget ? 'active' : undefined}
                disabled={isCompressing}
                onClick={() => {
                  setUseCustomTarget(true);
                  setResult(null);
                }}
              >
                Custom KB
              </button>
            </div>
            {useCustomTarget && (
              <div className="custom-kb-row">
                <label htmlFor="custom-pdf-kb" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                  Max size:
                </label>
                <input
                  id="custom-pdf-kb"
                  type="number"
                  className="custom-kb-input"
                  min={30}
                  max={2000}
                  step={10}
                  disabled={isCompressing}
                  value={customKb}
                  onChange={(e) => {
                    setCustomKb(Number(e.target.value));
                    setResult(null);
                  }}
                />
                <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                  KB (30 to 2000)
                </span>
              </div>
            )}
          </div>

          <div className="control-group">
            <label className="toggle-row">
              <span>
                Grayscale mode{' '}
                <span style={{ fontWeight: 400, color: 'var(--ink-muted)' }}>
                  (smaller file, sharper text for {activeTargetKb}KB targets)
                </span>
              </span>
              <input
                type="checkbox"
                checked={grayscale}
                disabled={isCompressing}
                onChange={(e) => {
                  setGrayscale(e.target.checked);
                  setResult(null);
                }}
              />
            </label>
          </div>

          {!result && (
            <button
              type="button"
              className="btn btn-primary btn-full"
              disabled={isCompressing}
              onClick={handleCompress}
            >
              {isCompressing ? (
                <>
                  <Loader2 size={18} className="spin" />
                  Compressing locally...
                </>
              ) : (
                <>
                  <Minimize2 size={18} />
                  Compress PDF to {activeTargetKb} KB
                </>
              )}
            </button>
          )}

          {isCompressing && progress && (
            <div style={{ marginTop: 14 }} aria-live="polite">
              <div className="control-label" style={{ marginBottom: 4 }}>
                <span>{progress.stage}</span>
                <span className="control-value">{progress.percent}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progress.percent}%` }} />
              </div>
            </div>
          )}

          {result && (
            <div style={{ marginTop: 16 }}>
              <div className="spec-bar">
                <div className="spec-item">
                  <span className="spec-label">Original</span>
                  <span className="spec-value">{formatSize(result.originalSize)}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Compressed</span>
                  <span className="spec-value" style={{ color: 'var(--green)' }}>
                    {formatSize(result.compressedSize)}
                  </span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Saved</span>
                  <span className="spec-value">
                    {reductionPct > 0 ? `-${reductionPct}%` : '0%'}
                  </span>
                </div>
              </div>

              <div className="action-row">
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  disabled={isDownloading}
                  onClick={handleDownload}
                >
                  <Download size={18} />
                  {isDownloading
                    ? `Preparing PDF... ${downloadProgress}%`
                    : `Download Compressed PDF (${formatSize(result.compressedSize)})`}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={isDownloading}
                  onClick={handleCompress}
                >
                  Re-run
                </button>
              </div>

              {isDownloading && (
                <div style={{ marginTop: 10 }} aria-live="polite">
                  <div className="control-label" style={{ marginBottom: 4 }}>
                    <span>Packaging compressed PDF...</span>
                    <span className="control-value">{downloadProgress}%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${downloadProgress}%` }} />
                  </div>
                </div>
              )}

              {result.alreadyUnderTarget ? (
                <div className="alert alert-success" role="status">
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    Your PDF was already under {activeTargetKb} KB! We cleaned metadata without
                    reducing visual quality.
                  </span>
                </div>
              ) : result.hitTarget ? (
                <div className="alert alert-success" role="status">
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    Done! Compressed {result.pageCount}{' '}
                    {result.pageCount === 1 ? 'page' : 'pages'} to{' '}
                    <strong>{formatSize(result.compressedSize)}</strong> (under your{' '}
                    {activeTargetKb} KB target).
                  </span>
                </div>
              ) : (
                <div className="alert alert-warning" role="status">
                  <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    Reached the smallest readable size ({formatSize(result.compressedSize)}) for{' '}
                    {result.pageCount} pages.{' '}
                    {!grayscale
                      ? 'Try enabling Grayscale mode above to shrink it further.'
                      : 'Consider using a higher target KB for multi-page documents.'}
                  </span>
                </div>
              )}
            </div>
          )}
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
