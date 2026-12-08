import type { FlagCode } from '../components/CountryFlag';

export interface StepItem {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PhotoPreset {
  id: string;
  slug: string;
  flag: FlagCode;
  shortLabel: string;
  title: string;
  countries: string;
  widthMm: number;
  heightMm: number;
  dpi: number;
  widthPx: number;
  heightPx: number;
  defaultMaxKb?: number;
  seoTitle: string;
  metaDescription: string;
  subtitle: string;
  howTo: StepItem[];
  faqs: FaqItem[];
}

export interface PdfPreset {
  id: string;
  slug: string;
  shortLabel: string;
  title: string;
  targetKb: number;
  useCase: string;
  seoTitle: string;
  metaDescription: string;
  subtitle: string;
  howTo: StepItem[];
  faqs: FaqItem[];
}

export const PHOTO_PRESETS: PhotoPreset[] = [
  {
    id: '35x45mm',
    slug: '/resize-photo-35x45mm',
    flag: 'UK',
    shortLabel: '35×45mm (UK / EU)',
    title: 'Resize Passport Photo to 35×45mm',
    countries: 'UK, EU, Schengen, Australia, Singapore, India Passport',
    widthMm: 35,
    heightMm: 45,
    dpi: 300,
    widthPx: 413,
    heightPx: 531,
    seoTitle: 'Resize Photo to 35×45mm Passport Size Online | QuickDoc',
    metaDescription:
      'Crop and resize any photo to 35×45mm (413×531 px at 300 DPI) for UK, EU, Schengen, Australian, and Indian passports directly in your browser.',
    subtitle:
      '35×45mm (413×531 px at 300 DPI) crop for UK, EU, Schengen, Australia, Singapore, and Indian passports.',
    howTo: [
      {
        title: 'Choose a front-facing photo',
        description:
          'Tap Select Photo to pick an image from your phone or computer. Plain light backgrounds work best.',
      },
      {
        title: 'Align your face inside the guide',
        description:
          'Drag or pinch to zoom so your head and eyes sit cleanly within the 35×45mm oval guide.',
      },
      {
        title: 'Download your 35×45mm photo',
        description:
          'Pick JPEG or PNG and tap Download. Your file exports at 413×531 px (300 DPI) directly on your device.',
      },
    ],
    faqs: [
      {
        question: 'What are the pixel dimensions of a 35×45mm photo at 300 DPI?',
        answer:
          'At the standard print resolution of 300 DPI, 35×45mm equals 413 × 531 pixels. QuickDoc exports this exact pixel size automatically.',
      },
      {
        question: 'Which countries accept 35×45mm passport photos?',
        answer:
          '35×45mm is the ICAO standard used by the United Kingdom, European Union and Schengen countries, Australia, New Zealand, Singapore, Japan, and Indian passports.',
      },
      {
        question: 'Is my photo uploaded to a server?',
        answer:
          'No. All cropping, scaling, and encoding happen locally inside your browser using HTML5 Canvas. Your photo never leaves your device.',
      },
      {
        question: 'Can I print a 4×6 inch sheet of multiple photos?',
        answer:
          'Yes. Switch the export mode to "4×6 Print Sheet" to download a print-ready 1800×1200 px sheet tiled with multiple 35×45mm photos.',
      },
    ],
  },
  {
    id: '2x2-inch',
    slug: '/resize-photo-2x2-inch',
    flag: 'US',
    shortLabel: '2×2 in (US / India)',
    title: 'Resize Passport Photo to 2×2 Inch (51×51mm)',
    countries: 'United States Passport & Visa, India Visa & OCI',
    widthMm: 50.8,
    heightMm: 50.8,
    dpi: 300,
    widthPx: 600,
    heightPx: 600,
    defaultMaxKb: 240,
    seoTitle: 'Resize Photo to 2×2 Inch (600×600 px) US Passport Size | QuickDoc',
    metaDescription:
      'Free browser-based 2×2 inch (51×51mm, 600×600 px at 300 DPI) passport photo resizer for US passports, US visas, and Indian visas. No signup.',
    subtitle:
      'Official 2×2 inch (51×51mm, 600×600 px at 300 DPI) square crop for US passports, US visas, and Indian OCI or visa applications.',
    howTo: [
      {
        title: 'Select your portrait photo',
        description:
          'Open any JPG, PNG, or WebP photo taken against a white or off-white background.',
      },
      {
        title: 'Center your head in the 2×2 square',
        description:
          'Drag and zoom until your head fills roughly 50% to 69% of the frame height, matching US State Department guidelines.',
      },
      {
        title: 'Download 600×600 px or a 4×6 sheet',
        description:
          'Download the single 600×600 px JPEG (kept under 240 KB for DS-160 portals), or export a 4×6 inch print sheet.',
      },
    ],
    faqs: [
      {
        question: 'Does 600×600 px meet US Department of State digital requirements?',
        answer:
          'Yes. The US Department of State requires square digital photos between 600×600 px and 1200×1200 px in JPEG format under 240 KB.',
      },
      {
        question: 'Is 2×2 inch the same as 51×51mm?',
        answer:
          'Yes. Two inches equals 50.8mm, commonly listed as 51×51mm on Indian visa, OCI, and US visa portals.',
      },
      {
        question: 'Are glasses allowed in US passport photos?',
        answer:
          'No. US passport and visa rules prohibit eyeglasses in photos unless you have a signed medical statement.',
      },
    ],
  },
  {
    id: 'nigeria-passport',
    slug: '/resize-photo-nigeria-passport',
    flag: 'NG',
    shortLabel: 'Nigeria Passport',
    title: 'Resize Nigeria Passport Photo (35×45mm)',
    countries: 'Nigeria International Passport, NIS & NIN Portal',
    widthMm: 35,
    heightMm: 45,
    dpi: 300,
    widthPx: 413,
    heightPx: 531,
    defaultMaxKb: 100,
    seoTitle: 'Nigeria Passport Photo Resizer 35×45mm Online Free | QuickDoc',
    metaDescription:
      'Crop and resize your photo to 35×45mm (413×531 px at 300 DPI) for Nigeria Immigration Service (NIS) passport applications and renewals right in your browser.',
    subtitle:
      'Official 35×45mm (413×531 px at 300 DPI) crop for Nigeria international passport applications, NIS renewals, and visa forms.',
    howTo: [
      {
        title: 'Pick a clear photo on a white background',
        description:
          'Select a front-facing portrait taken against a plain white background with good lighting and no shadows.',
      },
      {
        title: 'Align your face inside the oval guide',
        description:
          'Drag or pinch to zoom so your head and shoulders are centered cleanly inside the 35×45mm frame.',
      },
      {
        title: 'Download ready for NIS or print',
        description:
          'Export a single JPEG under 100 KB for online portal uploads, or switch to a 4×6 print sheet.',
      },
    ],
    faqs: [
      {
        question: 'What is the official Nigeria passport photo size?',
        answer:
          'The Nigeria Immigration Service (NIS) uses the 35×45mm ICAO standard, which equals 413 × 531 pixels at 300 DPI on a plain white background.',
      },
      {
        question: 'Can I keep the file size under 50 KB or 100 KB for Nigerian portals?',
        answer:
          'Yes. Use the Max File Size selector to cap the exported JPEG under 50 KB or 100 KB automatically.',
      },
      {
        question: 'Are my photos uploaded anywhere?',
        answer:
          'No. Everything runs locally on your phone or laptop browser with zero server uploads.',
      },
    ],
  },
  {
    id: 'us-dv-lottery',
    slug: '/resize-photo-us-dv-lottery',
    flag: 'US',
    shortLabel: 'US DV Lottery',
    title: 'US DV Lottery Photo Resizer (600×600 px)',
    countries: 'US Diversity Visa (Green Card) Lottery',
    widthMm: 50.8,
    heightMm: 50.8,
    dpi: 300,
    widthPx: 600,
    heightPx: 600,
    defaultMaxKb: 240,
    seoTitle: 'US DV Lottery Photo Tool 600×600 px Under 240KB | QuickDoc',
    metaDescription:
      'Free browser-based US Diversity Visa (DV) Lottery photo cropper. Exact 600×600 px square JPEG under 240 KB with face alignment guide.',
    subtitle:
      'Exact 600×600 px square JPEG automatically capped under 240 KB for US Diversity Visa (DV) Lottery entries.',
    howTo: [
      {
        title: 'Upload a recent front-facing photo',
        description:
          'Use a photo taken within the last 6 months against a plain white or off-white background with no glasses.',
      },
      {
        title: 'Fit head height inside the guide',
        description:
          'Center your head and eyes using drag and zoom so your face fills 50% to 69% of the 600×600 frame.',
      },
      {
        title: 'Download under 240 KB',
        description:
          'QuickDoc automatically tunes JPEG compression so your 600×600 px photo stays under the 240 KB DV Lottery limit.',
      },
    ],
    faqs: [
      {
        question: 'What are the exact US DV Lottery photo rules?',
        answer:
          'The photo must be a 600×600 pixel square JPEG in sRGB color, no larger than 240 KB, with a plain white or off-white background and no eyeglasses.',
      },
      {
        question: 'Does QuickDoc automatically keep the file under 240 KB?',
        answer:
          'Yes. The 240 KB Max File Size cap is turned on by default on this page and adjusts JPEG quality automatically.',
      },
      {
        question: 'Is it safe to crop my DV Lottery photo here?',
        answer:
          'Yes. All cropping happens locally inside your browser and your photo is never uploaded to any server.',
      },
    ],
  },
  {
    id: '50x70mm',
    slug: '/resize-photo-50x70mm',
    flag: 'CA',
    shortLabel: '50×70mm (Canada)',
    title: 'Resize Passport Photo to 50×70mm (Canada)',
    countries: 'Canada Passport, PR Card & Visa',
    widthMm: 50,
    heightMm: 70,
    dpi: 300,
    widthPx: 591,
    heightPx: 827,
    seoTitle: 'Resize Photo to 50×70mm Canadian Passport Size Online | QuickDoc',
    metaDescription:
      'Crop and resize photos to 50×70mm (591×827 px at 300 DPI) for Canadian passport, PR card, and citizenship applications locally in your browser.',
    subtitle:
      '50×70mm (591×827 px at 300 DPI) aspect ratio for Canadian passports, permanent resident cards, and citizenship photos.',
    howTo: [
      {
        title: 'Load a straight-on portrait',
        description:
          'Pick a well-lit photo with a neutral expression and plain white or light background.',
      },
      {
        title: 'Frame head and shoulders',
        description:
          'Use pan and zoom so your chin to crown height fits inside the guide (31 to 36mm on a 70mm tall print).',
      },
      {
        title: 'Export at 300 DPI',
        description:
          'Download the 591×827 px image immediately. Everything runs locally in your browser.',
      },
    ],
    faqs: [
      {
        question: 'What pixel size is 50×70mm at 300 DPI?',
        answer:
          '50×70mm at 300 DPI is 591 × 827 pixels, matching Canadian digital PR and passport dimension ratios.',
      },
      {
        question: 'Can I use this for Canadian online PR card applications?',
        answer:
          'Yes. IRCC online portals accept digital photos in the 50×70mm ratio. Check the portal file size limit and use the Max File Size selector if needed.',
      },
      {
        question: 'Does QuickDoc store a copy of my photo?',
        answer:
          'Never. Processing happens strictly on your device in JavaScript and HTML5 Canvas.',
      },
    ],
  },
  {
    id: '33x48mm',
    slug: '/resize-photo-33x48mm',
    flag: 'CN',
    shortLabel: '33×48mm (China)',
    title: 'Resize Passport Photo to 33×48mm (China)',
    countries: 'China Passport & Chinese Visa',
    widthMm: 33,
    heightMm: 48,
    dpi: 300,
    widthPx: 390,
    heightPx: 567,
    defaultMaxKb: 100,
    seoTitle: 'Resize Photo to 33×48mm China Passport & Visa Size | QuickDoc',
    metaDescription:
      'Free client-side 33×48mm (390×567 px at 300 DPI) photo resizer for Chinese passport and visa applications with crop preview and instant download.',
    subtitle:
      'Standard 33×48mm (390×567 px at 300 DPI) dimensions for Chinese passports and COVA visa applications.',
    howTo: [
      {
        title: 'Select your photo',
        description:
          'Choose a recent front-facing photo on a pure white background with no headwear or heavy shadows.',
      },
      {
        title: 'Position face using the oval guide',
        description:
          'Drag and zoom to center your head cleanly within the 33×48mm frame.',
      },
      {
        title: 'Download JPEG',
        description:
          'Save the 390×567 px JPEG ready for online Chinese visa forms or local printing.',
      },
    ],
    faqs: [
      {
        question: 'What are the digital dimensions for a Chinese visa photo?',
        answer:
          'The Chinese visa application (COVA) requires 33×48mm, which corresponds to 390×567 pixels at 300 DPI.',
      },
      {
        question: 'What background color is required?',
        answer:
          'A plain white background is required for Chinese passport and visa photos.',
      },
    ],
  },
  {
    id: '35x35mm',
    slug: '/resize-photo-35x35mm',
    flag: 'IN',
    shortLabel: '35×35mm (India PAN)',
    title: 'Resize Photo to 35×35mm Square ID Size',
    countries: 'India PAN, Stamp Size, Regional IDs',
    widthMm: 35,
    heightMm: 35,
    dpi: 300,
    widthPx: 413,
    heightPx: 413,
    defaultMaxKb: 50,
    seoTitle: 'Resize Photo to 35×35mm Square ID & India PAN Size | QuickDoc',
    metaDescription:
      'Crop and resize any photo to 35×35mm (413×413 px at 300 DPI) square ID or stamp size under 50KB right in your browser. Free, no signup.',
    subtitle:
      '35×35mm (413×413 px at 300 DPI) square crop capped under 50 KB for India PAN, government ID portals, and stamp-size prints.',
    howTo: [
      {
        title: 'Upload a photo from your device',
        description:
          'Tap to choose an image from your gallery or drag and drop it onto the bar.',
      },
      {
        title: 'Adjust crop and zoom',
        description:
          'Center your face in the 1:1 square frame and fine-tune zoom or rotation.',
      },
      {
        title: 'Download under 50 KB',
        description:
          'The 50 KB Max File Size cap is enabled by default so your photo uploads smoothly to strict government portals.',
      },
    ],
    faqs: [
      {
        question: 'Can I keep the file size under 50 KB for Indian portals?',
        answer:
          'Yes. The 50 KB cap is enabled by default on this page and automatically adjusts JPEG quality so your image stays under 50 KB.',
      },
      {
        question: 'Does this work offline once loaded?',
        answer:
          'Yes, because all resizing logic runs in your browser with no backend servers.',
      },
    ],
  },
];

export const PDF_PRESETS: PdfPreset[] = [
  {
    id: '100kb',
    slug: '/compress-pdf-100kb',
    shortLabel: '100 KB',
    title: 'Compress PDF to 100KB',
    targetKb: 100,
    useCase: 'Government portals, exam applications, scholarship uploads',
    seoTitle: 'Compress PDF to 100KB Online Free (In-Browser) | QuickDoc',
    metaDescription:
      'Reduce PDF file size to under 100KB directly in your browser. Private client-side compression with no signup and no server uploads.',
    subtitle:
      'Target 100KB or smaller for government portals, exam registrations, and online forms. Processed locally in your browser.',
    howTo: [
      {
        title: 'Select your PDF file',
        description:
          'Tap Select PDF to pick a file from your phone or computer. It stays on your device the entire time.',
      },
      {
        title: 'Optional: enable Grayscale for tight 100KB limits',
        description:
          'For multi-page scans or forms, turning on Grayscale reduces size while keeping text readable.',
      },
      {
        title: 'Compress and download',
        description:
          'Click "Compress PDF to 100 KB". QuickDoc tunes resolution and JPEG compression to fit under 100KB, then lets you download right away.',
      },
    ],
    faqs: [
      {
        question: 'How does QuickDoc compress a PDF to 100KB without a server?',
        answer:
          'QuickDoc uses PDF.js and pdf-lib inside your browser to optimize page streams and tune image resolution and JPEG quality until the PDF fits your 100KB target.',
      },
      {
        question: 'What if my PDF has many pages?',
        answer:
          'Very long documents (such as 15+ scanned pages) have a minimum readable size. Enabling Grayscale helps fit extra pages under 100KB while keeping text legible.',
      },
      {
        question: 'Are my documents uploaded anywhere?',
        answer:
          'No. Your PDF never leaves your browser tab, so it is safe for IDs, tax records, bank statements, and applications.',
      },
    ],
  },
  {
    id: '200kb',
    slug: '/compress-pdf-200kb',
    shortLabel: '200 KB',
    title: 'Compress PDF to 200KB',
    targetKb: 200,
    useCase: 'Visa portals, university admissions, job applications',
    seoTitle: 'Compress PDF to 200KB Online Free (In-Browser) | QuickDoc',
    metaDescription:
      'Shrink any PDF to under 200KB right in your browser. Fast, private, no-signup PDF compression for visa, university, and HR uploads.',
    subtitle:
      '200KB target for visa portals, university admissions, and job applications. Runs locally with no server uploads.',
    howTo: [
      {
        title: 'Choose your PDF',
        description:
          'Select any PDF document from your device. No account or file upload is required.',
      },
      {
        title: 'Run 200KB optimization',
        description:
          'Press "Compress PDF to 200 KB". The compressor finds the highest visual quality that fits under 200KB.',
      },
      {
        title: 'Check savings and download',
        description:
          'Review the before and after file size and tap Download to save your compressed PDF.',
      },
    ],
    faqs: [
      {
        question: 'Why do many portals require PDFs under 200KB?',
        answer:
          'Government, visa, and university systems set 200KB caps to keep form databases fast. 200KB works well for 1 to 4 page documents.',
      },
      {
        question: 'Will my PDF still be readable at 200KB?',
        answer:
          'Yes. QuickDoc searches for the highest resolution and quality that still fits under 200KB instead of blindly over-compressing.',
      },
      {
        question: 'What if my PDF is already smaller than 200KB?',
        answer:
          'QuickDoc detects this right away and performs a lightweight metadata cleanup without reducing visual quality.',
      },
    ],
  },
  {
    id: '500kb',
    slug: '/compress-pdf-500kb',
    shortLabel: '500 KB',
    title: 'Compress PDF to 500KB',
    targetKb: 500,
    useCase: 'Email attachments, multi-page forms, HR onboarding',
    seoTitle: 'Compress PDF to 500KB Online Free (No Signup) | QuickDoc',
    metaDescription:
      'Compress large PDFs to under 500KB in your browser while preserving high visual clarity. Free, mobile-friendly, and client-side.',
    subtitle:
      '500KB target built for multi-page documents, scanned packets, and email attachments. Processed locally.',
    howTo: [
      {
        title: 'Pick your PDF document',
        description:
          'Drop a PDF or tap to browse from your phone or laptop.',
      },
      {
        title: 'Optimize for 500KB',
        description:
          'Tap "Compress PDF to 500 KB" to shrink oversized scans and multi-page files while preserving sharp detail.',
      },
      {
        title: 'Download immediately',
        description:
          'Save the compressed PDF with one click. Nothing is sent to external servers.',
      },
    ],
    faqs: [
      {
        question: 'Is 500KB enough for multi-page scanned PDFs?',
        answer:
          'Yes. For most 2 to 10 page scanned documents, 500KB preserves clean readability for both screen viewing and printing.',
      },
      {
        question: 'Does compression work on mobile phones?',
        answer:
          'Yes. QuickDoc works directly in Safari, Chrome, and Firefox on iOS and Android.',
      },
      {
        question: 'Are there any daily limits or watermarks?',
        answer:
          'None at all. There is no signup, no watermark, and no file count limit.',
      },
    ],
  },
];

export function getPhotoPresetBySlug(slug: string): PhotoPreset | undefined {
  return PHOTO_PRESETS.find((p) => p.slug === slug);
}

export function getPdfPresetBySlug(slug: string): PdfPreset | undefined {
  return PDF_PRESETS.find((p) => p.slug === slug);
}
