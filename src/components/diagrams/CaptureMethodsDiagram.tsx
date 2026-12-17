export function CaptureMethodsDiagram() {
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Os 3 Métodos de Posicionamento do Subsistema de Captação
        </span>
        <span className="rounded-md bg-slate-200/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          NBR 5419-3:2026, Seção 5.3, Tabela 2 e Figura 1
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 860 280"
          className="mx-auto w-full min-w-[680px] max-w-[860px]"
          role="img"
          aria-label="Ilustração técnica dos três métodos de captação: Ângulo de Proteção, Esfera Rolante e Malhas"
        >
          {/* PANEL 1: Ângulo de Proteção */}
          <g transform="translate(10, 12)">
            <rect width="268" height="254" rx="12" className="fill-white stroke-slate-200 dark:fill-slate-950/80 dark:stroke-slate-800" />
            <text x="134" y="24" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
              1. Ângulo de Proteção (α)
            </text>
            <text x="134" y="40" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
              Estruturas simples · h₁ ≤ R (Fig. 1)
            </text>

            {/* Reference plane */}
            <line x1="24" y1="205" x2="244" y2="205" className="stroke-slate-400 stroke-[1.5]" />
            {/* Protected cone */}
            <polygon
              points="134,68 46,205 222,205"
              className="fill-blue-500/15 stroke-blue-500 stroke-[1.4] stroke-dasharray-[4,3] dark:fill-blue-400/15 dark:stroke-blue-400"
            />
            {/* Protected volume / building */}
            <rect x="82" y="148" width="104" height="57" className="fill-slate-200/80 stroke-slate-500 stroke-[1.3] dark:fill-slate-800 dark:stroke-slate-400" />
            {/* Mast */}
            <line x1="134" y1="68" x2="134" y2="148" className="stroke-amber-600 stroke-[2.8] dark:stroke-amber-400" />
            <circle cx="134" cy="68" r="3.5" className="fill-amber-500" />

            {/* Angle arc */}
            <path d="M 134 102 A 34 34 0 0 1 153 96" fill="none" className="stroke-blue-600 stroke-[1.5] dark:stroke-blue-400" />
            <text x="148" y="114" className="fill-blue-700 text-[11px] font-bold dark:fill-blue-300">α</text>

            {/* Height h1 indicator */}
            <line x1="228" y1="68" x2="228" y2="205" className="stroke-slate-400 stroke-[1]" />
            <line x1="223" y1="68" x2="233" y2="68" className="stroke-slate-400 stroke-[1]" />
            <line x1="223" y1="205" x2="233" y2="205" className="stroke-slate-400 stroke-[1]" />
            <text x="236" y="140" className="fill-slate-600 text-[10.5px] font-semibold dark:fill-slate-300">h₁</text>

            <text x="134" y="226" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-400">
              r = h₁ · tan(α) · Máx H: 20/30/45/60 m
            </text>
            <text x="134" y="241" textAnchor="middle" className="fill-blue-700 text-[9.5px] font-medium dark:fill-blue-300">
              Volume protegido (ZPR 0B)
            </text>
          </g>

          {/* PANEL 2: Esfera Rolante */}
          <g transform="translate(296, 12)">
            <rect width="268" height="254" rx="12" className="fill-white stroke-slate-200 dark:fill-slate-950/80 dark:stroke-slate-800" />
            <text x="134" y="24" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
              2. Esfera Rolante (R)
            </text>
            <text x="134" y="40" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
              Universal · Qualquer geometria e H &gt; 60 m
            </text>

            {/* Ground */}
            <line x1="18" y1="205" x2="250" y2="205" className="stroke-slate-400 stroke-[1.5]" />
            {/* Building with 2 masts */}
            <rect x="64" y="140" width="140" height="65" className="fill-slate-200/80 stroke-slate-500 stroke-[1.3] dark:fill-slate-800 dark:stroke-slate-400" />
            {/* Two air terminals */}
            <line x1="68" y1="140" x2="68" y2="108" className="stroke-amber-600 stroke-[2.5] dark:stroke-amber-400" />
            <line x1="200" y1="140" x2="200" y2="108" className="stroke-amber-600 stroke-[2.5] dark:stroke-amber-400" />
            <circle cx="68" cy="108" r="3" className="fill-amber-500" />
            <circle cx="200" cy="108" r="3" className="fill-amber-500" />

            {/* Protected area beneath sphere */}
            <path
              d="M 68 108 Q 134 137 200 108 L 200 140 L 68 140 Z"
              className="fill-emerald-500/20 dark:fill-emerald-400/20"
            />

            {/* Rolling sphere touching both tips */}
            <circle
              cx="134"
              cy="59"
              r="82"
              clipPath="url(#sphere-clip)"
              className="fill-violet-500/12 stroke-violet-500 stroke-[1.6] dark:fill-violet-400/12 dark:stroke-violet-400"
            />
            <defs>
              <clipPath id="sphere-clip">
                <rect x="10" y="46" width="248" height="160" />
              </clipPath>
            </defs>

            {/* Radius arrow */}
            <line x1="134" y1="59" x2="195" y2="105" className="stroke-violet-600 stroke-[1.4] dark:stroke-violet-300" />
            <circle cx="134" cy="59" r="2.5" className="fill-violet-600 dark:fill-violet-300" />
            <text x="171" y="79" className="fill-violet-700 text-[11px] font-bold dark:fill-violet-300">R</text>

            {/* Penetration depth p */}
            <line x1="134" y1="108" x2="134" y2="137" className="stroke-rose-500 stroke-[1.3]" />
            <text x="140" y="128" className="fill-rose-600 text-[10px] font-semibold dark:fill-rose-400">p</text>

            <text x="134" y="226" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-400">
              NP I: 20 m · II: 30 m · III: 45 m · IV: 60 m
            </text>
            <text x="134" y="241" textAnchor="middle" className="fill-violet-700 text-[9.5px] font-medium dark:fill-violet-300">
              Nenhum ponto protegido toca a esfera
            </text>
          </g>

          {/* PANEL 3: Malhas (Gaiola de Faraday) */}
          <g transform="translate(582, 12)">
            <rect width="268" height="254" rx="12" className="fill-white stroke-slate-200 dark:fill-slate-950/80 dark:stroke-slate-800" />
            <text x="134" y="24" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
              3. Método das Malhas (w × w)
            </text>
            <text x="134" y="40" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
              Superfícies planas · Proibido em curvas
            </text>

            {/* Isometric roof top view */}
            <polygon
              points="46,115 134,68 222,115 134,162"
              className="fill-slate-100 stroke-amber-600 stroke-[2] dark:fill-slate-800 dark:stroke-amber-400"
            />
            {/* Building walls */}
            <polygon
              points="46,115 134,162 134,204 46,157"
              className="fill-slate-200/80 stroke-slate-400 stroke-[1.2] dark:fill-slate-900 dark:stroke-slate-600"
            />
            <polygon
              points="222,115 134,162 134,204 222,157"
              className="fill-slate-300/70 stroke-slate-400 stroke-[1.2] dark:fill-slate-800/90 dark:stroke-slate-600"
            />

            {/* Mesh grid lines on roof */}
            <line x1="75" y1="100" x2="163" y2="147" className="stroke-amber-600 stroke-[1.4] dark:stroke-amber-400" />
            <line x1="105" y1="84" x2="193" y2="131" className="stroke-amber-600 stroke-[1.4] dark:stroke-amber-400" />
            <line x1="75" y1="131" x2="163" y2="84" className="stroke-amber-600 stroke-[1.4] dark:stroke-amber-400" />
            <line x1="105" y1="147" x2="193" y2="100" className="stroke-amber-600 stroke-[1.4] dark:stroke-amber-400" />

            {/* Down-conductors */}
            <line x1="46" y1="115" x2="46" y2="157" className="stroke-emerald-600 stroke-[2] dark:stroke-emerald-400" />
            <line x1="134" y1="162" x2="134" y2="204" className="stroke-emerald-600 stroke-[2] dark:stroke-emerald-400" />
            <line x1="222" y1="115" x2="222" y2="157" className="stroke-emerald-600 stroke-[2] dark:stroke-emerald-400" />

            {/* w label */}
            <text x="196" y="86" className="fill-amber-700 text-[10.5px] font-bold dark:fill-amber-300">w</text>
            <text x="64" y="86" className="fill-amber-700 text-[10.5px] font-bold dark:fill-amber-300">w</text>

            <text x="134" y="226" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-400">
              I: 5×5 · II: 10×10 · III: 15×15 · IV: 20×20 m
            </text>
            <text x="134" y="241" textAnchor="middle" className="fill-emerald-700 text-[9.5px] font-medium dark:fill-emerald-300">
              Descidas no perímetro (Tab. 5: 10/10/15/20 m)
            </text>
          </g>
        </svg>
      </div>
    </figure>
  )
}
