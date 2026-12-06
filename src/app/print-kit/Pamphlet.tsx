import { Icon, ProCvMark, QrCode, Sheet, ZappMark, type AssetProps } from "./brand";

const BENEFITS = [
  {
    icon: "link",
    title: "Catálogo Limpo em 1 Link",
    body: "Todos os seus produtos com fotos, preços e stock num único link para a bio do Instagram e o estado do WhatsApp.",
  },
  {
    icon: "target",
    title: "Clientes Prontos para Fechar",
    body: "Os clientes chegam já a saber o preço e o que querem. Menos perguntas repetidas, mais vendas fechadas.",
  },
  {
    icon: "eye",
    title: "Visibilidade Dupla Gratuita",
    body: "A sua loja aparece na Zapp e no marketplace pro.cv, sem qualquer custo extra.",
  },
] as const;

const STEPS = [
  { title: "Crie a sua loja", body: "Registe-se grátis em poucos minutos com o seu número de WhatsApp." },
  { title: "Adicione os seus produtos", body: "Fotos, preços e descrições, tudo a partir do telemóvel." },
  { title: "Partilhe o seu link", body: "Coloque-o na bio, no estado e nos grupos. Os pedidos chegam organizados ao seu WhatsApp." },
];

function BenefitIllustration({ icon }: { icon: (typeof BENEFITS)[number]["icon"] }) {
  return (
    <div className="relative flex h-[17mm] w-[17mm] shrink-0 items-center justify-center">
      <div aria-hidden className="absolute inset-0 rounded-[4mm] bg-green-600/10 rotate-6" />
      <div aria-hidden className="absolute inset-[1.5mm] rounded-[3.5mm] border border-green-600/30 bg-white" />
      <div className="relative flex h-[9mm] w-[9mm] items-center justify-center rounded-full bg-green-600">
        <Icon name={icon} size="5mm" color="#FFFFFF" strokeWidth={2.2} />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="flex items-center justify-between bg-slate-900 px-[10mm] py-[7mm]">
      <div className="flex items-center gap-[3mm]">
        <ZappMark size="8mm" tone="dark" />
        <span className="text-[5mm] font-medium text-slate-500">×</span>
        <ProCvMark size="7mm" tone="dark" />
      </div>
      <span className="rounded-full border border-slate-700 px-[2.5mm] py-[1mm] text-[2.4mm] font-medium uppercase tracking-[0.12em] text-slate-300">
        Cabo Verde
      </span>
    </div>
  );
}

export function PamphletFront() {
  return (
    <Sheet page="a5" label="Panfleto A5 · Frente" className="flex flex-col bg-white">
      <Header />
      <div className="flex flex-1 flex-col px-[10mm] pb-[8mm] pt-[8mm]">
        <h2 className="text-[7.6mm] font-bold leading-[1.15] tracking-[-0.02em] text-slate-900">
          Pare de perder vendas a responder <span className="text-green-600">&lsquo;Quanto custa?&rsquo;</span> nas mensagens.
        </h2>

        <div className="mt-[7mm] rounded-[2.5mm] border-l-[1.4mm] border-green-600 bg-slate-50 px-[5mm] py-[4mm]">
          <p className="text-[2.4mm] font-bold uppercase tracking-[0.14em] text-green-700">A Nossa Missão</p>
          <p className="mt-[1.5mm] text-[3.25mm] italic leading-[1.5] text-slate-700">
            &ldquo;A nossa missão é digitalizar o comércio em Cabo Verde de forma simples, rápida e sem comissões,
            dando a cada vendedor, de Santo Antão à Brava, uma loja profissional que cabe no bolso.&rdquo;
          </p>
        </div>

        <div className="mt-[7mm] flex flex-1 flex-col justify-between gap-[4mm]">
          {BENEFITS.map((b) => (
            <div key={b.title} className="flex items-center gap-[4.5mm]">
              <BenefitIllustration icon={b.icon} />
              <div>
                <p className="text-[4mm] font-bold leading-[1.2] text-slate-900">{b.title}</p>
                <p className="mt-[1mm] text-[2.95mm] leading-[1.5] text-slate-600">{b.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-slate-200 px-[10mm] py-[4mm]">
        <p className="text-[2.8mm] font-bold text-slate-900">www.zappcv.com</p>
        <p className="text-[2.5mm] font-medium text-slate-500">0% comissões · Sem mensalidade escondida</p>
      </div>
    </Sheet>
  );
}

export function PamphletBack({ agent, qrSrc }: AssetProps) {
  return (
    <Sheet page="a5" label="Panfleto A5 · Verso" className="flex flex-col bg-white">
      <div className="flex flex-1 flex-col px-[10mm] pt-[11mm]">
        <p className="text-[2.4mm] font-bold uppercase tracking-[0.14em] text-green-700">Simples e rápido</p>
        <h2 className="mt-[1.5mm] text-[7.4mm] font-bold leading-[1.15] tracking-[-0.02em] text-slate-900">
          Como Funciona em 3 Passos
        </h2>

        <ol className="mt-[6mm] space-y-[5mm]">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-[4mm]">
              <span className="flex h-[10mm] w-[10mm] shrink-0 items-center justify-center rounded-full bg-slate-900 text-[4.6mm] font-bold text-white">
                {i + 1}
              </span>
              <div className="pt-[0.6mm]">
                <p className="text-[4mm] font-bold leading-[1.2] text-slate-900">{s.title}</p>
                <p className="mt-[1mm] text-[2.95mm] leading-[1.5] text-slate-600">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-[7mm] flex items-center gap-[4mm] rounded-[2.5mm] border border-green-600/40 bg-green-600/[0.07] px-[5mm] py-[4.5mm]">
          <div className="flex h-[12mm] w-[12mm] shrink-0 items-center justify-center rounded-full bg-green-600">
            <Icon name="shield" size="7mm" color="#FFFFFF" strokeWidth={2} />
          </div>
          <div>
            <p className="text-[3.8mm] font-bold leading-[1.2] text-slate-900">Selo de Empresa Verificada</p>
            <p className="mt-[1mm] text-[2.85mm] leading-[1.5] text-slate-700">
              Lojas verificadas recebem um selo de confiança, ganham destaque nas pesquisas e transmitem segurança a
              quem compra.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-[10mm] mb-[10mm] mt-[7mm] flex items-center gap-[5mm] rounded-[3mm] bg-slate-900 p-[5mm]">
        <div className="min-w-0 flex-1">
          <p className="text-[2.3mm] font-bold uppercase tracking-[0.14em] text-green-400">Fale com o seu consultor</p>
          <p className="mt-[1.5mm] break-words text-[5mm] font-bold leading-[1.15] text-white">
            {agent.name || "Nome do Consultor"}
          </p>
          <p className="mt-[2.5mm] flex items-center gap-[1.5mm] text-[3.4mm] font-bold text-white">
            <Icon name="whatsapp" size="3.8mm" color="#4ADE80" strokeWidth={2.4} />
            {agent.whatsapp || "+238 ___ __ __"}
          </p>
          <div className="mt-[2.5mm] space-y-[0.8mm] text-[2.7mm] font-medium text-slate-300">
            <p>www.zappcv.com</p>
            <p>www.proappcv.com</p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-center gap-[1.5mm]">
          <div className="rounded-[1.5mm] bg-white p-[1mm]">
            <QrCode src={qrSrc} size="25mm" />
          </div>
          <p className="w-[27mm] text-center text-[2mm] leading-[1.3] text-slate-400">Aponte a câmara para ver uma loja demo</p>
        </div>
      </div>
    </Sheet>
  );
}
