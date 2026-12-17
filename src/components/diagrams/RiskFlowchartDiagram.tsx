export function RiskFlowchartDiagram() {
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Fluxograma Decisório: Avaliação de Riscos (R₁, R₃) e Frequência de Danos (F)
        </span>
        <span className="rounded-md bg-slate-200/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          NBR 5419-2:2026, Figuras 1 e 2 (Seções 5 e 7)
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 860 365"
          className="mx-auto w-full min-w-[680px] max-w-[860px]"
          role="img"
          aria-label="Fluxograma decisório da análise de risco R e frequência de danos F conforme NBR 5419-2:2026"
        >
          <defs>
            <marker
              id="rf-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-500 dark:fill-slate-400" />
            </marker>
          </defs>

          {/* Column 1: R1 / R3 Flow (Fig. 1) */}
          <text
            x="215"
            y="22"
            textAnchor="middle"
            className="fill-blue-800 text-[12px] font-bold tracking-wide uppercase dark:fill-blue-300"
          >
            Fluxo A — Riscos de Perda (R₁ e R₃) · Fig. 1
          </text>

          <rect x="65" y="34" width="300" height="40" rx="8" className="fill-white stroke-slate-300 stroke-[1.4] dark:fill-slate-900 dark:stroke-slate-700" />
          <text x="215" y="51" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">
            1. Identificar estrutura, linhas e zonas (ZS)
          </text>
          <text x="215" y="65" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
            Coletar NG (Anexo F), AD, AM, AL, AI e ND, NM, NL, NI
          </text>

          <line x1="215" y1="74" x2="215" y2="96" className="stroke-slate-400 stroke-[1.5]" markerEnd="url(#rf-arrow)" />

          <rect x="65" y="100" width="300" height="40" rx="8" className="fill-white stroke-slate-300 stroke-[1.4] dark:fill-slate-900 dark:stroke-slate-700" />
          <text x="215" y="117" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">
            2. Calcular componentes RX = NX · PX · LX
          </text>
          <text x="215" y="131" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
            Somar R₁ (RT = 10⁻⁵) e R₃ (RT = 10⁻⁴) por zona
          </text>

          <line x1="215" y1="140" x2="215" y2="162" className="stroke-slate-400 stroke-[1.5]" markerEnd="url(#rf-arrow)" />

          {/* Diamond R <= RT */}
          <polygon
            points="215,165 305,202 215,239 125,202"
            className="fill-blue-50 stroke-blue-500 stroke-[1.6] dark:fill-blue-950/60 dark:stroke-blue-400"
          />
          <text x="215" y="199" textAnchor="middle" className="fill-blue-950 text-[11.5px] font-bold dark:fill-blue-200">
            R ≤ RT ?
          </text>
          <text x="215" y="213" textAnchor="middle" className="fill-blue-700 font-mono text-[9.5px] dark:fill-blue-300">
            (para R₁ e R₃)
          </text>

          {/* NO branch -> loop back */}
          <path d="M 125 202 L 32 202 L 32 120 L 60 120" fill="none" className="stroke-amber-500 stroke-[1.6]" markerEnd="url(#rf-arrow)" />
          <text x="76" y="195" textAnchor="middle" className="fill-amber-700 text-[10px] font-bold dark:fill-amber-400">
            NÃO
          </text>
          <rect x="8" y="256" width="175" height="44" rx="8" className="fill-amber-50 stroke-amber-400 stroke-[1.3] dark:fill-amber-950/50 dark:stroke-amber-500/70" />
          <text x="95" y="274" textAnchor="middle" className="fill-amber-950 text-[10px] font-semibold dark:fill-amber-200">
            Selecionar / elevar medidas
          </text>
          <text x="95" y="289" textAnchor="middle" className="fill-amber-800 text-[9.5px] dark:fill-amber-300">
            SPDA (NP), DPS, blindagem, r_p...
          </text>
          <line x1="32" y1="202" x2="32" y2="253" className="stroke-amber-500 stroke-[1.3] stroke-dasharray-[3,2]" />

          {/* YES branch */}
          <line x1="215" y1="239" x2="215" y2="306" className="stroke-emerald-500 stroke-[1.6]" markerEnd="url(#rf-arrow)" />
          <text x="234" y="268" className="fill-emerald-700 text-[10px] font-bold dark:fill-emerald-400">
            SIM
          </text>
          <rect x="105" y="310" width="220" height="42" rx="8" className="fill-emerald-50 stroke-emerald-500 stroke-[1.5] dark:fill-emerald-950/50 dark:stroke-emerald-400" />
          <text x="215" y="328" textAnchor="middle" className="fill-emerald-950 text-[11px] font-bold dark:fill-emerald-200">
            Estrutura protegida para R₁ / R₃
          </text>
          <text x="215" y="342" textAnchor="middle" className="fill-emerald-800 text-[9.5px] dark:fill-emerald-300">
            Seguir para avaliação de F (e opcional R₄)
          </text>

          {/* Divider */}
          <line x1="430" y1="14" x2="430" y2="355" className="stroke-slate-300 stroke-[1] stroke-dasharray-[5,5] dark:stroke-slate-700" />

          {/* Column 2: Frequency F Flow (Fig. 2) */}
          <text
            x="645"
            y="22"
            textAnchor="middle"
            className="fill-violet-800 text-[12px] font-bold tracking-wide uppercase dark:fill-violet-300"
          >
            Fluxo B — Frequência de Danos (F) · Fig. 2
          </text>

          <rect x="495" y="34" width="300" height="40" rx="8" className="fill-white stroke-slate-300 stroke-[1.4] dark:fill-slate-900 dark:stroke-slate-700" />
          <text x="645" y="51" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">
            1. Definir sistemas internos e criticidade
          </text>
          <text x="645" y="65" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
            Crítico: FT = 0,1 ano⁻¹ | Não crítico: FT = 1 ano⁻¹
          </text>

          <line x1="645" y1="74" x2="645" y2="96" className="stroke-slate-400 stroke-[1.5]" markerEnd="url(#rf-arrow)" />

          <rect x="495" y="100" width="300" height="40" rx="8" className="fill-white stroke-slate-300 stroke-[1.4] dark:fill-slate-900 dark:stroke-slate-700" />
          <text x="645" y="117" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">
            2. Calcular F = FB + FC + FM + FV + FW + FZ
          </text>
          <text x="645" y="131" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
            Onde FX = NX · PX (FB apenas para equip. em ZPR 0A)
          </text>

          <line x1="645" y1="140" x2="645" y2="162" className="stroke-slate-400 stroke-[1.5]" markerEnd="url(#rf-arrow)" />

          {/* Diamond F <= FT */}
          <polygon
            points="645,165 735,202 645,239 555,202"
            className="fill-violet-50 stroke-violet-500 stroke-[1.6] dark:fill-violet-950/60 dark:stroke-violet-400"
          />
          <text x="645" y="199" textAnchor="middle" className="fill-violet-950 text-[11.5px] font-bold dark:fill-violet-200">
            F ≤ FT ?
          </text>
          <text x="645" y="213" textAnchor="middle" className="fill-violet-700 font-mono text-[9.5px] dark:fill-violet-300">
            (substitui R₂ em 2026)
          </text>

          {/* NO branch -> loop back */}
          <path d="M 735 202 L 828 202 L 828 120 L 800 120" fill="none" className="stroke-amber-500 stroke-[1.6]" markerEnd="url(#rf-arrow)" />
          <text x="782" y="195" textAnchor="middle" className="fill-amber-700 text-[10px] font-bold dark:fill-amber-400">
            NÃO
          </text>
          <rect x="676" y="256" width="176" height="44" rx="8" className="fill-amber-50 stroke-amber-400 stroke-[1.3] dark:fill-amber-950/50 dark:stroke-amber-500/70" />
          <text x="764" y="274" textAnchor="middle" className="fill-amber-950 text-[10px] font-semibold dark:fill-amber-200">
            Adotar / reforçar MPS
          </text>
          <text x="764" y="289" textAnchor="middle" className="fill-amber-800 text-[9.5px] dark:fill-amber-300">
            DPS coord., blindagem, roteamento
          </text>
          <line x1="828" y1="202" x2="828" y2="253" className="stroke-amber-500 stroke-[1.3] stroke-dasharray-[3,2]" />

          {/* YES branch */}
          <line x1="645" y1="239" x2="645" y2="306" className="stroke-emerald-500 stroke-[1.6]" markerEnd="url(#rf-arrow)" />
          <text x="664" y="268" className="fill-emerald-700 text-[10px] font-bold dark:fill-emerald-400">
            SIM
          </text>
          <rect x="530" y="310" width="230" height="42" rx="8" className="fill-emerald-50 stroke-emerald-500 stroke-[1.5] dark:fill-emerald-950/50 dark:stroke-emerald-400" />
          <text x="645" y="328" textAnchor="middle" className="fill-emerald-950 text-[11px] font-bold dark:fill-emerald-200">
            MPS adequadas (F ≤ FT)
          </text>
          <text x="645" y="342" textAnchor="middle" className="fill-emerald-800 text-[9.5px] dark:fill-emerald-300">
            Projetar conforme NBR 5419-3 e 5419-4
          </text>
        </svg>
      </div>
    </figure>
  )
}
