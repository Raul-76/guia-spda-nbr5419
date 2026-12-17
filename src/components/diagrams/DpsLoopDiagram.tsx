export function DpsLoopDiagram() {
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Queda Indutiva nos Condutores de Ligação (ΔU) e Nível de Proteção Efetivo (UP/F)
        </span>
        <span className="rounded-md bg-slate-200/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          NBR 5419-4:2026, Anexo C (Normativo), Fig. C.1 e C.2.1.3–C.2.1.4
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 820 235"
          className="mx-auto w-full min-w-[620px] max-w-[820px]"
          role="img"
          aria-label="Esquema da queda indutiva delta U nos condutores de ligação do DPS e nível efetivo UP/F"
        >
          {/* Phase conductor */}
          <line x1="35" y1="52" x2="660" y2="52" className="stroke-slate-800 stroke-[2.5] dark:stroke-slate-200" />
          <text x="40" y="38" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">
            Fase / Condutor Ativo (L)
          </text>

          {/* PE / BEP conductor */}
          <line x1="35" y1="184" x2="660" y2="184" className="stroke-emerald-600 stroke-[2.5] dark:stroke-emerald-400" />
          <text x="40" y="204" className="fill-emerald-700 text-[11px] font-semibold dark:fill-emerald-400">
            PE / Barramento Equipotencial (BEP / BEL)
          </text>

          {/* Branch down to DPS: L1 (with OCPD fuse), DPS, L2 */}
          <circle cx="255" cy="52" r="4" className="fill-slate-800 dark:fill-slate-200" />
          <line x1="255" y1="52" x2="255" y2="76" className="stroke-amber-600 stroke-[2.2] dark:stroke-amber-400" />

          {/* Fuse / OCPD */}
          <rect x="241" y="76" width="28" height="16" rx="3" className="fill-white stroke-amber-600 stroke-[1.5] dark:fill-slate-900 dark:stroke-amber-400" />
          <line x1="255" y1="76" x2="255" y2="92" className="stroke-amber-600 stroke-[1.3] dark:stroke-amber-400" />
          <text x="278" y="88" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">
            Fusível (ΔU menor que disjuntor)
          </text>

          <line x1="255" y1="92" x2="255" y2="108" className="stroke-amber-600 stroke-[2.2] dark:stroke-amber-400" />
          <text x="228" y="72" className="fill-amber-700 font-mono text-[10px] font-bold dark:fill-amber-300">L₁</text>

          {/* DPS box */}
          <rect x="220" y="108" width="70" height="34" rx="6" className="fill-blue-100 stroke-blue-600 stroke-[1.8] dark:fill-blue-950 dark:stroke-blue-400" />
          <text x="255" y="129" textAnchor="middle" className="fill-blue-950 text-[11px] font-bold dark:fill-blue-200">
            DPS (UP)
          </text>

          {/* L2 lead */}
          <line x1="255" y1="142" x2="255" y2="184" className="stroke-amber-600 stroke-[2.2] dark:stroke-amber-400" />
          <circle cx="255" cy="184" r="4" className="fill-emerald-600 dark:fill-emerald-400" />
          <text x="228" y="168" className="fill-amber-700 font-mono text-[10px] font-bold dark:fill-amber-300">L₂</text>

          {/* Induction loop area between DPS and Equipment */}
          <rect
            x="295"
            y="62"
            width="340"
            height="112"
            rx="8"
            className="fill-rose-500/8 stroke-rose-400 stroke-[1.2] stroke-dasharray-[5,4] dark:fill-rose-400/10"
          />
          <text x="465" y="114" textAnchor="middle" className="fill-rose-700 text-[11px] font-semibold dark:fill-rose-300">
            Laço de indução entre DPS e Equipamento
          </text>
          <text x="465" y="132" textAnchor="middle" className="fill-slate-600 font-mono text-[10px] dark:fill-slate-400">
            Comprimento L_circ ≤ 10 m (se &gt; 10 m, risco de oscilação até 2·UP/F)
          </text>
          <text x="465" y="150" textAnchor="middle" className="fill-blue-800 font-mono text-[10.5px] font-semibold dark:fill-blue-300">
            UP/F = UP + ΔU  (ΔU ≈ 0,1 kV/(kA·m) · I · (L₁ + L₂))
          </text>

          {/* Protected Equipment */}
          <rect x="660" y="42" width="136" height="152" rx="10" className="fill-white stroke-slate-600 stroke-[1.8] dark:fill-slate-900 dark:stroke-slate-400" />
          <text x="728" y="96" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
            Equipamento
          </text>
          <text x="728" y="116" textAnchor="middle" className="fill-slate-600 font-mono text-[11px] dark:fill-slate-300">
            Suportabilidade
          </text>
          <text x="728" y="136" textAnchor="middle" className="fill-emerald-700 font-mono text-[13px] font-bold dark:fill-emerald-400">
            UW (kV)
          </text>
          <text x="728" y="160" textAnchor="middle" className="fill-slate-500 text-[9.5px] dark:fill-slate-400">
            Tab. A.1 (Cat. I–IV)
          </text>
        </svg>
      </div>
    </figure>
  )
}
