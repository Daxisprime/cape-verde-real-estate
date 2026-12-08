"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import { Icon } from "./brand";
import BusinessCards from "./BusinessCards";
import { PamphletBack, PamphletFront } from "./Pamphlet";
import { ProCvBrochureBack, ProCvBrochureFront } from "./ProCvBrochure";
import ProCvCards from "./ProCvCards";
import ShirtGraphics from "./ShirtGraphics";

type Mode = "all" | "procv-cards" | "procv-brochure" | "cards" | "pamphlet" | "shirt";

const MODES: { value: Mode; label: string }[] = [
  { value: "all", label: "All Assets" },
  { value: "procv-cards", label: "pro.cv Business Cards" },
  { value: "procv-brochure", label: "pro.cv A5 Brochure" },
  { value: "cards", label: "Zapp Business Cards" },
  { value: "pamphlet", label: "Zapp A5 Pamphlet" },
  { value: "shirt", label: "Shirt Logo Only" },
];

const MAX_QR_BYTES = 2 * 1024 * 1024;

const PRINT_CSS = `
.pk-root, .pk-root * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
@page { margin: 0; }
@page pk-card { size: 85mm 55mm; margin: 0; }
@page pk-a5 { size: 148mm 210mm; margin: 0; }
@page pk-a4 { size: 210mm 297mm; margin: 0; }
@media print {
  html, body { background: #FFFFFF !important; margin: 0 !important; padding: 0 !important; }
  .pk-noprint { display: none !important; }
  .pk-guide { border-color: transparent !important; }
  .pk-root, .pk-main, .pk-section, .pk-grid { display: block !important; padding: 0 !important; margin: 0 !important; background: none !important; gap: 0 !important; overflow: visible !important; }
  .pk-figure { display: block !important; margin: 0 !important; }
  .pk-sheet { box-shadow: none !important; border-radius: 0 !important; break-after: page; break-inside: avoid; }
  .pk-page-card { page: pk-card; }
  .pk-page-a5 { page: pk-a5; }
  .pk-page-a4 { page: pk-a4; }
  .pk-section:last-of-type .pk-figure:last-child .pk-sheet { break-after: auto; }
}
`;

function Section({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <section className="pk-section">
      <div className="pk-noprint mb-6 flex flex-col gap-1 border-b border-slate-200 pb-4">
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        <p className="text-sm leading-relaxed text-slate-500">{note}</p>
      </div>
      <div className="pk-grid overflow-x-auto pb-2">
        <div className="flex w-max flex-wrap gap-8">{children}</div>
      </div>
    </section>
  );
}

export default function PrintKitClient() {
  const [name, setName] = useState("Fábio Correia");
  const [whatsapp, setWhatsapp] = useState("+238 991 23 45");
  const [mode, setMode] = useState<Mode>("all");
  const [qrSrc, setQrSrc] = useState<string | null>(null);
  const [qrError, setQrError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (qrSrc) URL.revokeObjectURL(qrSrc);
    };
  }, [qrSrc]);

  const handleQrUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/svg+xml"].includes(file.type)) {
      setQrError("Please choose a PNG, JPG or SVG image.");
      return;
    }
    if (file.size > MAX_QR_BYTES) {
      setQrError("That image is larger than 2 MB.");
      return;
    }
    setQrError(null);
    setQrSrc(URL.createObjectURL(file));
  };

  const agent = { name: name.trim(), whatsapp: whatsapp.trim() };
  const show = (m: Mode) => mode === "all" || mode === m;

  const inputClass =
    "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors placeholder:text-slate-400 hover:border-slate-400 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/20";

  return (
    <div className="pk-root min-h-screen bg-slate-100" style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif" }}>
      <style>{PRINT_CSS}</style>

      <header className="pk-noprint sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-end">
          <div className="lg:mr-4">
            <p className="text-xs font-medium uppercase tracking-wider text-green-700">Zapp × pro.cv</p>
            <h1 className="text-xl font-bold text-slate-900">Brand & Print Kit</h1>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-medium text-slate-600">Agent Name</span>
              <input className={inputClass} value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder="Fábio Correia" />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-medium text-slate-600">Agent WhatsApp</span>
              <input
                className={inputClass}
                value={whatsapp}
                maxLength={20}
                inputMode="tel"
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+238 991 23 45"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-medium text-slate-600">Print Mode</span>
              <select className={inputClass} value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
                {MODES.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-slate-600">QR Code</span>
              <div className="flex gap-2">
                <label className="flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 px-3 text-sm font-medium text-slate-700 transition-colors hover:border-green-600 hover:bg-green-50 hover:text-green-800">
                  <Icon name="upload" size="16px" />
                  {qrSrc ? "Replace" : "Upload PNG"}
                  <input type="file" accept="image/png,image/jpeg,image/svg+xml" className="sr-only" onChange={handleQrUpload} />
                </label>
                {qrSrc && (
                  <button
                    type="button"
                    onClick={() => setQrSrc(null)}
                    className="h-10 rounded-lg px-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                  >
                    Use built-in
                  </button>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex h-10 items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-px hover:bg-slate-800 hover:shadow-md active:translate-y-0"
          >
            <Icon name="printer" size="16px" />
            Print / Save as Print-Ready PDF
          </button>
        </div>
        {qrError && (
          <p role="alert" className="mx-auto max-w-7xl px-4 pb-3 text-sm font-medium text-red-600 sm:px-6">
            {qrError}
          </p>
        )}
      </header>

      <main className="pk-main mx-auto flex max-w-7xl flex-col gap-14 px-4 py-10 sm:px-6">
        <p className="pk-noprint max-w-3xl text-sm leading-relaxed text-slate-600">
          Every asset below prints at its exact size. In the print window choose <strong>Save as PDF</strong>, set margins
          to <strong>None</strong>, scale to <strong>100%</strong> and turn on <strong>Background graphics</strong>.
          Chrome and Edge give each asset its own correctly sized page.
        </p>

        {show("procv-cards") && (
          <Section title="pro.cv Business Cards" note="Standard 85 × 55 mm. The QR code opens www.proappcv.com.">
            <ProCvCards agent={agent} qrSrc={qrSrc} />
          </Section>
        )}

        {show("procv-brochure") && (
          <Section title="pro.cv A5 Brochure" note="148 × 210 mm, front and back. Built around the pro.cv mission.">
            <ProCvBrochureFront />
            <ProCvBrochureBack agent={agent} qrSrc={qrSrc} />
          </Section>
        )}

        {show("cards") && (
          <Section title="Zapp QR Business Cards" note="Standard 85 × 55 mm. Front and back print as separate pages.">
            <BusinessCards agent={agent} qrSrc={qrSrc} />
          </Section>
        )}

        {show("pamphlet") && (
          <Section title="Zapp A5 Merchant Pamphlet" note="148 × 210 mm, front and back.">
            <PamphletFront />
            <PamphletBack agent={agent} qrSrc={qrSrc} />
          </Section>
        )}

        {show("shirt") && (
          <Section title="Polo Shirt Graphics" note="Spec sheets for the heat-press or embroidery shop, on A4.">
            <ShirtGraphics />
          </Section>
        )}
      </main>
    </div>
  );
}
