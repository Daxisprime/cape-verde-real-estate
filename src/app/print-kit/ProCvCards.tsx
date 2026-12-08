import { Icon, ProCvMark, QrCode, Sheet, type AssetProps } from "./brand";

const PILLARS = ["Imóveis", "Marketplace", "Para Residentes e Visitantes"];

export default function ProCvCards({ agent, qrSrc }: AssetProps) {
  return (
    <>
      <Sheet page="card" label="pro.cv · Cartão · Frente" className="bg-[#0B1F3A]">
        <div
          aria-hidden
          className="absolute rounded-full"
          style={{ width: "50mm", height: "50mm", right: "-18mm", bottom: "-24mm", background: "radial-gradient(circle, rgba(37,99,235,0.45), rgba(37,99,235,0) 70%)" }}
        />
        <div
          aria-hidden
          className="absolute rounded-full bg-red-600"
          style={{ width: "2.2mm", height: "2.2mm", right: "8mm", top: "8mm" }}
        />
        <div className="relative flex h-full flex-col justify-between p-[5mm]">
          <ProCvMark size="7.6mm" tone="dark" />
          <p className="max-w-[64mm] text-[3.3mm] font-bold leading-[1.2] text-white">
            O mercado de Cabo Verde, numa só plataforma.
          </p>
          <div className="flex flex-wrap gap-[1.2mm]">
            {PILLARS.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-[0.7mm] rounded-full border border-blue-500 bg-blue-500/20 px-[1.8mm] py-[0.7mm] text-[2.05mm] font-medium leading-none text-blue-100"
              >
                <Icon name="check" size="2mm" color="#93C5FD" strokeWidth={3} />
                {pill}
              </span>
            ))}
          </div>
          <p className="text-[2.3mm] font-medium tracking-wide text-slate-300">www.proappcv.com</p>
        </div>
      </Sheet>

      <Sheet page="card" label="pro.cv · Cartão · Verso" className="bg-white">
        <div aria-hidden className="absolute inset-y-0 left-0 w-[1.4mm] bg-blue-600" />
        <div className="flex h-full items-center justify-between gap-[3mm] py-[5mm] pl-[6.5mm] pr-[5mm]">
          <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
            <div>
              <ProCvMark size="3.6mm" tone="light" />
              <p className="mt-[2.5mm] break-words text-[4.1mm] font-bold leading-[1.15] text-slate-900">
                {agent.name || "Nome do Consultor"}
              </p>
              <p className="mt-[1mm] text-[2.15mm] font-medium leading-[1.3] text-blue-700">Consultor de Parcerias</p>
            </div>
            <div className="space-y-[1.4mm]">
              <p className="flex items-center gap-[1.3mm] text-[2.7mm] font-bold text-slate-900">
                <Icon name="whatsapp" size="3mm" color="#2563EB" strokeWidth={2.4} />
                {agent.whatsapp || "+238 ___ __ __"}
              </p>
              <p className="flex items-center gap-[1.3mm] text-[1.95mm] font-medium text-slate-600">
                <Icon name="globe" size="2.4mm" color="#475569" />
                www.proappcv.com
              </p>
            </div>
          </div>
          <div className="flex w-[25mm] shrink-0 flex-col items-center gap-[1.2mm]">
            <div className="rounded-[1mm] border border-slate-200 p-[0.8mm]">
              <QrCode src={qrSrc} size="22mm" target="procv" />
            </div>
            <p className="text-center text-[1.75mm] font-medium leading-[1.3] text-slate-600">
              Aponte a câmara para visitar a pro.cv
            </p>
          </div>
        </div>
      </Sheet>
    </>
  );
}
