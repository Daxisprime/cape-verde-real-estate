import { Sheet, ZappMark } from "./brand";

function SpecCaption({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <p className="text-[3.4mm] font-bold text-slate-900">{title}</p>
      <p className="text-[2.6mm] text-slate-500">{detail}</p>
    </div>
  );
}

function ChestEmblem({ tone }: { tone: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <div
      className={`flex h-[95mm] items-center justify-center rounded-[3mm] ${dark ? "bg-slate-900" : "border border-slate-300 bg-white"}`}
    >
      <div className="pk-guide flex w-[90mm] flex-col items-center gap-[3mm] border border-dashed border-slate-400/40 py-[6mm]">
        <ZappMark size="24mm" tone={tone} dot={dark ? "#16A34A" : "#DC2626"} />
        <p className={`text-[3.2mm] font-medium uppercase tracking-[0.3em] ${dark ? "text-slate-300" : "text-slate-500"}`}>
          Cabo Verde
        </p>
      </div>
    </div>
  );
}

function BackGraphic({ tone }: { tone: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <div
      className={`flex h-[110mm] flex-col items-center justify-center gap-[6mm] rounded-[3mm] ${dark ? "bg-slate-900" : "border border-slate-300 bg-white"}`}
    >
      <ZappMark size="11mm" tone={tone} dot={dark ? "#16A34A" : "#DC2626"} />
      <p
        className={`text-[27mm] font-bold leading-none tracking-[-0.04em] ${dark ? "text-white" : "text-slate-900"}`}
      >
        zappcv<span className={dark ? "text-green-500" : "text-red-600"}>.</span>com
      </p>
      <p className={`text-[6.4mm] font-medium ${dark ? "text-slate-200" : "text-slate-700"}`}>
        A sua loja no WhatsApp e Instagram
      </p>
    </div>
  );
}

export default function ShirtGraphics() {
  return (
    <>
      <Sheet page="a4" label="Polo · Emblema do Peito (Esquerdo)" className="bg-white">
        <div className="flex h-full flex-col gap-[5mm] p-[10mm]">
          <SpecCaption title="Emblema do peito · Versão escura" detail="Área do emblema: 90 mm de largura" />
          <ChestEmblem tone="dark" />
          <SpecCaption title="Emblema do peito · Versão clara" detail="Para polos brancos ou claros" />
          <ChestEmblem tone="light" />
          <p className="mt-auto text-[2.6mm] leading-[1.5] text-slate-500">
            Cores: Ardósia #0F172A · Verde Esmeralda #16A34A · Carmim #DC2626 · Branco #FFFFFF. A linha tracejada marca a
            área de 90 mm do bordado/estampagem e só aparece no ecrã.
          </p>
        </div>
      </Sheet>

      <Sheet page="a4" label="Polo · Gráfico das Costas" className="bg-white">
        <div className="flex h-full flex-col gap-[5mm] p-[10mm]">
          <SpecCaption title="Costas · Versão escura" detail="Largura recomendada: 250–280 mm" />
          <BackGraphic tone="dark" />
          <SpecCaption title="Costas · Versão clara" detail="Para polos brancos ou claros" />
          <BackGraphic tone="light" />
        </div>
      </Sheet>
    </>
  );
}
