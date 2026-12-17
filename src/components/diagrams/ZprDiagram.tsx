export function ZprDiagram() {
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Conceito de Zonas de Proteção contra Raios (ZPR 0A, 0B, 1 e 2) e Fronteiras de MPS
        </span>
        <span className="rounded-md bg-slate-200/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          NBR 5419-4:2026, Seção 4.3, Figuras 1 e 2
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 860 350"
          className="mx-auto w-full min-w-[680px] max-w-[860px]"
          role="img"
          aria-label="Diagrama das Zonas de Proteção contra Raios ZPR 0A, 0B, 1 e 2 com BEP, BEL e DPS Classes I, II e III"
        >
          {/* ZPR 0A background */}
          <rect x="14" y="14" width="832" height="322" rx="14" className="fill-rose-50/55 stroke-rose-300 stroke-[1.3] dark:fill-rose-950/20 dark:stroke-rose-900/70" />
          <text x="32" y="38" className="fill-rose-800 text-[12px] font-bold dark:fill-rose-300">
            ZPR 0A — Exposta à descarga direta e ao campo EM total (LEMP)
          </text>

          {/* Lightning bolt */}
          <path d="M 140 48 L 125 78 L 138 78 L 126 106" fill="none" className="stroke-amber-500 stroke-[2.5]" />

          {/* ZPR 0B cone / roof protected region */}
          <polygon
            points="126,106 60,295 290,295 240,106"
            className="fill-amber-100/50 stroke-amber-400 stroke-[1.3] stroke-dasharray-[5,3] dark:fill-amber-950/25 dark:stroke-amber-600/70"
          />
          <text x="86" y="138" className="fill-amber-900 text-[11px] font-bold dark:fill-amber-300">
            ZPR 0B
          </text>
          <text x="86" y="152" className="fill-amber-800 text-[9.5px] dark:fill-amber-400">
            Protegida contra descarga direta
          </text>
          <text x="86" y="164" className="fill-amber-800 text-[9.5px] dark:fill-amber-400">
            Campo EM ainda não atenuado
          </text>

          {/* Structure / ZPR 1 (Blindagem espacial 1) */}
          <rect
            x="230"
            y="84"
            width="575"
            height="216"
            rx="10"
            className="fill-blue-50/75 stroke-blue-600 stroke-[2.2] dark:fill-blue-950/40 dark:stroke-blue-400"
          />
          {/* Safety distance ds/1 shaded inner margin */}
          <rect
            x="246"
            y="100"
            width="543"
            height="184"
            rx="6"
            className="fill-none stroke-blue-400/70 stroke-[1] stroke-dasharray-[4,4]"
          />
          <text x="256" y="118" className="fill-blue-950 text-[12px] font-bold dark:fill-blue-200">
            ZPR 1 — Blindagem Espacial 1 (estrutura / armadura / malha wm1)
          </text>
          <text x="256" y="133" className="fill-blue-800 text-[10px] dark:fill-blue-300">
            Surto limitado na fronteira 0/1 (BEP + DPS Classe I) · Campo magnético atenuado (H₁ &lt; H₀)
          </text>
          <text x="720" y="114" className="fill-blue-600 font-mono text-[9.5px] dark:fill-blue-300">
            margem ds/1
          </text>

          {/* ZPR 2 (Sala blindada / rack metálico) */}
          <rect
            x="498"
            y="148"
            width="274"
            height="122"
            rx="8"
            className="fill-emerald-50/85 stroke-emerald-600 stroke-[2] dark:fill-emerald-950/50 dark:stroke-emerald-400"
          />
          <text x="514" y="169" className="fill-emerald-950 text-[12px] font-bold dark:fill-emerald-200">
            ZPR 2 — Sala Técnica / Rack Blindado
          </text>
          <text x="514" y="184" className="fill-emerald-800 text-[10px] dark:fill-emerald-300">
            Blindagem 2 (wm2) · BEL + DPS Classe II/III
          </text>

          {/* Sensitive equipment inside ZPR 2 */}
          <rect x="615" y="198" width="136" height="54" rx="6" className="fill-white stroke-emerald-500 stroke-[1.4] dark:fill-slate-900 dark:stroke-emerald-400" />
          <text x="683" y="220" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold dark:fill-white">
            Equipamento Crítico
          </text>
          <text x="683" y="236" textAnchor="middle" className="fill-emerald-700 font-mono text-[9.5px] dark:fill-emerald-300">
            UP/F ≤ 0,5·UW (ou 0,8·UW)
          </text>

          {/* Incoming Power/Signal Line */}
          <line x1="20" y1="226" x2="615" y2="226" className="stroke-slate-700 stroke-[2.2] dark:stroke-slate-300" />
          <text x="30" y="218" className="fill-slate-700 text-[10px] font-semibold dark:fill-slate-300">
            Linhas Entrantes (Energia / Sinal)
          </text>

          {/* DPS Classe I on boundary 0/1 */}
          <rect x="210" y="208" width="66" height="36" rx="6" className="fill-amber-100 stroke-amber-600 stroke-[1.6] dark:fill-amber-950 dark:stroke-amber-400" />
          <text x="243" y="223" textAnchor="middle" className="fill-amber-950 text-[9.5px] font-bold dark:fill-amber-200">
            DPS Cl. I
          </text>
          <text x="243" y="236" textAnchor="middle" className="fill-amber-800 font-mono text-[8.5px] dark:fill-amber-300">
            10/350 µs
          </text>

          {/* DPS Classe II on boundary 1/2 */}
          <rect x="466" y="208" width="66" height="36" rx="6" className="fill-violet-100 stroke-violet-600 stroke-[1.6] dark:fill-violet-950 dark:stroke-violet-400" />
          <text x="499" y="223" textAnchor="middle" className="fill-violet-950 text-[9.5px] font-bold dark:fill-violet-200">
            DPS Cl. II
          </text>
          <text x="499" y="236" textAnchor="middle" className="fill-violet-800 font-mono text-[8.5px] dark:fill-violet-300">
            8/20 µs
          </text>

          {/* DPS Classe III near load */}
          <rect x="550" y="212" width="52" height="28" rx="5" className="fill-emerald-100 stroke-emerald-600 stroke-[1.4] dark:fill-emerald-950 dark:stroke-emerald-400" />
          <text x="576" y="229" textAnchor="middle" className="fill-emerald-950 text-[9px] font-bold dark:fill-emerald-200">
            DPS III
          </text>

          {/* BEP and BEL bars */}
          <rect x="220" y="262" width="46" height="22" rx="4" className="fill-slate-800 dark:fill-slate-200" />
          <text x="243" y="277" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold dark:fill-slate-950">
            BEP
          </text>
          <line x1="243" y1="244" x2="243" y2="262" className="stroke-emerald-600 stroke-[2] dark:stroke-emerald-400" />

          <rect x="476" y="262" width="46" height="22" rx="4" className="fill-slate-700 dark:fill-slate-300" />
          <text x="499" y="277" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold dark:fill-slate-950">
            BEL
          </text>
          <line x1="499" y1="244" x2="499" y2="262" className="stroke-emerald-600 stroke-[2] dark:stroke-emerald-400" />

          {/* Earthing grid below structure */}
          <line x1="210" y1="316" x2="810" y2="316" className="stroke-emerald-700 stroke-[2.5] dark:stroke-emerald-500" />
          <line x1="243" y1="284" x2="243" y2="316" className="stroke-emerald-700 stroke-[2] dark:stroke-emerald-500" />
          <line x1="499" y1="284" x2="499" y2="316" className="stroke-emerald-700 stroke-[2] dark:stroke-emerald-500" />
          <text x="510" y="330" textAnchor="middle" className="fill-emerald-800 font-mono text-[10px] font-semibold dark:fill-emerald-400">
            Subsistema de Aterramento / Malha Equipotencial (BEP ↔ BEL interligados)
          </text>
        </svg>
      </div>
    </figure>
  )
}
