import { Icon, QrCode, Sheet, ZappMark, type AssetProps } from "./brand";

const PILLS = ["0% Comissões", "Link na Bio", "Pedidos Organizados"];

export default function BusinessCards({ agent, qrSrc }: AssetProps) {
  return (
    <>
      <Sheet page="card" label="Cartão de Visita · Frente" className="bg-slate-900">
        <div
          aria-hidden
          className="absolute rounded-full"
          style={{ width: "46mm", height: "46mm", right: "-16mm", top: "-18mm", background: "radial-gradient(circle, rgba(22,163,74,0.28), rgba(22,163,74,0) 70%)" }}
        />
        <div className="relative flex h-full flex-col justify-between p-[5mm]">
          <ZappMark size="7.2mm" tone="dark" />
          <p className="max-w-[66mm] text-[3.2mm] font-bold leading-[1.2] text-white">
            Transforme o seu WhatsApp e Instagram numa Loja Profissional.
          </p>
          <div className="flex flex-wrap gap-[1.2mm]">
            {PILLS.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-[0.7mm] rounded-full border border-green-600 bg-green-600/20 px-[1.8mm] py-[0.7mm] text-[2.05mm] font-medium leading-none text-green-200"
              >
                <Icon name="check" size="2mm" color="#4ADE80" strokeWidth={3} />
                {pill}
              </span>
            ))}
          </div>
          <p className="text-[2.3mm] font-medium tracking-wide text-slate-300">www.zappcv.com</p>
        </div>
      </Sheet>

      <Sheet page="card" label="Cartão de Visita · Verso" className="bg-white">
        <div aria-hidden className="absolute inset-y-0 left-0 w-[1.4mm] bg-green-600" />
        <div className="flex h-full items-center justify-between gap-[3mm] py-[5mm] pl-[6.5mm] pr-[5mm]">
          <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
            <div>
              <p className="break-words text-[4.1mm] font-bold leading-[1.15] text-slate-900">
                {agent.name || "Nome do Consultor"}
              </p>
              <p className="mt-[1mm] text-[2.15mm] font-medium leading-[1.3] text-green-700">
                Consultor de Onboarding & Parcerias
              </p>
            </div>
            <div className="space-y-[1.4mm]">
              <p className="flex items-center gap-[1.3mm] text-[2.7mm] font-bold text-slate-900">
                <Icon name="whatsapp" size="3mm" color="#16A34A" strokeWidth={2.4} />
                {agent.whatsapp || "+238 ___ __ __"}
              </p>
              <p className="flex items-center gap-[1.3mm] text-[1.95mm] font-medium text-slate-600">
                <Icon name="globe" size="2.4mm" color="#475569" />
                www.zappcv.com | www.proappcv.com
              </p>
            </div>
          </div>
          <div className="flex w-[25mm] shrink-0 flex-col items-center gap-[1.2mm]">
            <div className="rounded-[1mm] border border-slate-200 p-[0.8mm]">
              <QrCode src={qrSrc} size="22mm" />
            </div>
            <p className="text-center text-[1.75mm] font-medium leading-[1.3] text-slate-600">
              Aponte a câmara para ver uma loja demo
            </p>
          </div>
        </div>
      </Sheet>
    </>
  );
}
