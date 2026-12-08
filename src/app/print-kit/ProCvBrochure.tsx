import { Icon, ProCvMark, QrCode, Sheet, type AssetProps } from "./brand";

const PILLARS = [
  {
    icon: "home",
    title: "Imóveis em Todas as Ilhas",
    body: "Casas, apartamentos e terrenos para comprar, vender ou arrendar, incluindo estadias de férias, com fotos, mapa e contacto direto.",
  },
  {
    icon: "store",
    title: "Marketplace Local",
    body: "Produtos, serviços e experiências de negócios locais, organizados por ilha e por zona, para quem vive cá e para quem nos visita.",
  },
  {
    icon: "shield",
    title: "Agentes e Vendedores de Confiança",
    body: "Perfis verificados e avaliações reais, para que cada contacto comece com segurança.",
  },
] as const;

const STEPS = [
  { icon: "search", title: "Pesquise", body: "Filtre por ilha, zona e tipo para encontrar exatamente o que procura." },
  { icon: "whatsapp", title: "Contacte", body: "Fale diretamente com o agente ou vendedor, por mensagem ou WhatsApp." },
  { icon: "users", title: "Publique", body: "Tem um imóvel, um produto ou um serviço? Anuncie e chegue a todo o país." },
] as const;

const ISLANDS = ["Santo Antão", "São Vicente", "São Nicolau", "Sal", "Boa Vista", "Maio", "Santiago", "Fogo", "Brava"];

function PillarIllustration({ icon }: { icon: (typeof PILLARS)[number]["icon"] }) {
  return (
    <div className="relative flex h-[17mm] w-[17mm] shrink-0 items-center justify-center">
      <div aria-hidden className="absolute inset-0 rotate-6 rounded-[4mm] bg-blue-600/10" />
      <div aria-hidden className="absolute inset-[1.5mm] rounded-[3.5mm] border border-blue-600/30 bg-white" />
      <div className="relative flex h-[9mm] w-[9mm] items-center justify-center rounded-full bg-blue-600">
        <Icon name={icon} size="5mm" color="#FFFFFF" strokeWidth={2.2} />
      </div>
      <span aria-hidden className="absolute right-[1.6mm] top-[1.6mm] h-[2mm] w-[2mm] rounded-full bg-red-600" />
    </div>
  );
}

export function ProCvBrochureFront() {
  return (
    <Sheet page="a5" label="pro.cv · Brochura A5 · Frente" className="flex flex-col bg-white">
      <div className="relative flex items-center justify-between overflow-hidden bg-[#0B1F3A] px-[10mm] py-[7mm]">
        <div
          aria-hidden
          className="absolute rounded-full"
          style={{ width: "60mm", height: "60mm", right: "-20mm", top: "-30mm", background: "radial-gradient(circle, rgba(37,99,235,0.45), rgba(37,99,235,0) 70%)" }}
        />
        <ProCvMark size="9mm" tone="dark" />
        <span className="relative rounded-full border border-slate-600 px-[2.5mm] py-[1mm] text-[2.4mm] font-medium uppercase tracking-[0.12em] text-slate-300">
          Cabo Verde
        </span>
      </div>

      <div className="flex flex-1 flex-col px-[10mm] pb-[8mm] pt-[8mm]">
        <h2 className="text-[7.6mm] font-bold leading-[1.15] tracking-[-0.02em] text-slate-900">
          Tudo o que Cabo Verde tem para oferecer, <span className="text-blue-600">num só lugar.</span>
        </h2>
        <p className="mt-[2mm] text-[3mm] font-medium leading-[1.5] text-slate-500">
          Property, local shops and services across Cape Verde, for residents and visitors alike.
        </p>

        <div className="mt-[5mm] rounded-[2.5mm] border-l-[1.4mm] border-blue-600 bg-slate-50 px-[5mm] py-[4mm]">
          <p className="text-[2.4mm] font-bold uppercase tracking-[0.14em] text-blue-700">A Nossa Missão</p>
          <p className="mt-[1.5mm] text-[3.25mm] italic leading-[1.5] text-slate-700">
            &ldquo;Ligar Cabo Verde ao mundo, quem vive nas ilhas, a diáspora e quem nos visita, através de um mercado
            transparente e de confiança, onde qualquer pessoa pode encontrar casa, vender o que é seu e descobrir os
            negócios locais de todas as ilhas.&rdquo;
          </p>
        </div>

        <div className="mt-[7mm] flex flex-1 flex-col justify-between gap-[4mm]">
          {PILLARS.map((p) => (
            <div key={p.title} className="flex items-center gap-[4.5mm]">
              <PillarIllustration icon={p.icon} />
              <div>
                <p className="text-[4mm] font-bold leading-[1.2] text-slate-900">{p.title}</p>
                <p className="mt-[1mm] text-[2.95mm] leading-[1.5] text-slate-600">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-200 px-[10mm] py-[4mm]">
        <p className="text-[2.8mm] font-bold text-slate-900">www.proappcv.com</p>
        <p className="text-[2.5mm] font-medium text-slate-500">Feito em Cabo Verde, aberto ao mundo</p>
      </div>
    </Sheet>
  );
}

export function ProCvBrochureBack({ agent, qrSrc }: AssetProps) {
  return (
    <Sheet page="a5" label="pro.cv · Brochura A5 · Verso" className="flex flex-col bg-white">
      <div className="flex flex-1 flex-col px-[10mm] pt-[11mm]">
        <p className="text-[2.4mm] font-bold uppercase tracking-[0.14em] text-blue-700">Simples e direto</p>
        <h2 className="mt-[1.5mm] text-[7.4mm] font-bold leading-[1.15] tracking-[-0.02em] text-slate-900">
          Como Funciona a pro.cv
        </h2>

        <ol className="mt-[6mm] space-y-[4.5mm]">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-[4mm]">
              <span className="flex h-[10mm] w-[10mm] shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] text-[4.6mm] font-bold text-white">
                {i + 1}
              </span>
              <div className="pt-[0.6mm]">
                <p className="flex items-center gap-[1.5mm] text-[4mm] font-bold leading-[1.2] text-slate-900">
                  {s.title}
                  <Icon name={s.icon} size="3.6mm" color="#2563EB" strokeWidth={2.4} />
                </p>
                <p className="mt-[1mm] text-[2.95mm] leading-[1.5] text-slate-600">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-[6mm] rounded-[2.5mm] border border-blue-600/30 bg-blue-600/[0.06] px-[5mm] py-[4mm]">
          <div className="flex items-center gap-[2mm]">
            <Icon name="pin" size="4.2mm" color="#DC2626" strokeWidth={2.2} />
            <p className="text-[3.8mm] font-bold leading-[1.2] text-slate-900">Para quem vive, regressa ou visita</p>
          </div>
          <p className="mt-[1.2mm] text-[2.85mm] leading-[1.5] text-slate-700">
            Quer viva nas ilhas, esteja na diáspora ou venha descobrir Cabo Verde pela primeira vez, a pro.cv é o seu
            ponto de partida em todas as ilhas.
          </p>
          <div className="mt-[2.5mm] flex flex-wrap gap-[1.2mm]">
            {ISLANDS.map((island) => (
              <span
                key={island}
                className="rounded-full bg-white px-[2mm] py-[0.8mm] text-[2.3mm] font-medium leading-none text-blue-800 ring-1 ring-blue-600/25"
              >
                {island}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-[10mm] mb-[10mm] mt-[6mm] flex items-center gap-[5mm] rounded-[3mm] bg-[#0B1F3A] p-[5mm]">
        <div className="min-w-0 flex-1">
          <p className="text-[2.3mm] font-bold uppercase tracking-[0.14em] text-blue-300">Fale connosco</p>
          <p className="mt-[1.5mm] break-words text-[5mm] font-bold leading-[1.15] text-white">
            {agent.name || "Nome do Consultor"}
          </p>
          <p className="mt-[2.5mm] flex items-center gap-[1.5mm] text-[3.4mm] font-bold text-white">
            <Icon name="whatsapp" size="3.8mm" color="#93C5FD" strokeWidth={2.4} />
            {agent.whatsapp || "+238 ___ __ __"}
          </p>
          <p className="mt-[2.5mm] text-[2.7mm] font-medium text-slate-300">www.proappcv.com</p>
        </div>
        <div className="flex shrink-0 flex-col items-center gap-[1.5mm]">
          <div className="rounded-[1.5mm] bg-white p-[1mm]">
            <QrCode src={qrSrc} size="25mm" target="procv" />
          </div>
          <p className="w-[27mm] text-center text-[2mm] leading-[1.3] text-slate-400">Aponte a câmara para visitar a pro.cv</p>
        </div>
      </div>
    </Sheet>
  );
}
