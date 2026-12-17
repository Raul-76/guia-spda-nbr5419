import { useMemo, useState } from 'react'
import { Calculator, CheckCircle2, AlertTriangle } from 'lucide-react'
import { Math as Katex } from '../ui/Math'

function t2(n: number): string {
  return n.toFixed(2).replace('.', '{,}')
}

export function DpsCoordinationCalc() {
  const [dpsType, setDpsType] = useState<'limiting' | 'switching'>('limiting')
  const [up, setUp] = useState(1.2)
  const [currentKa, setCurrentKa] = useState(5)
  const [leadLength, setLeadLength] = useState(0.5)
  const [uw, setUw] = useState(2.5)
  const [circuitCase, setCircuitCase] = useState<'short' | 'le10' | 'le10_crit' | 'gt10'>('le10')

  const calc = useMemo(() => {
    const safeUp = Math.max(0.1, up)
    const safeI = Math.max(0.1, currentKa)
    const safeLead = Math.max(0, leadLength)
    const safeUw = Math.max(0.5, uw)

    // NBR 5419-4:2026, Anexo C, C.2.1.4 Nota: ΔU ≈ 0,1 kV/(kA·m)
    const deltaU = 0.1 * safeI * safeLead
    const upf = dpsType === 'limiting' ? safeUp + deltaU : Math.max(safeUp, deltaU)

    const limitFactor =
      circuitCase === 'short' ? 1.0 : circuitCase === 'le10_crit' ? 0.5 : 0.8
    const uwLimit = limitFactor * safeUw
    const ok = circuitCase !== 'gt10' && upf <= uwLimit

    return { safeUp, safeI, safeLead, safeUw, deltaU, upf, limitFactor, uwLimit, ok }
  }, [dpsType, up, currentKa, leadLength, uw, circuitCase])

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-indigo-200/90 bg-white shadow-xs dark:border-indigo-900/70 dark:bg-slate-900/60">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100 bg-indigo-50/70 px-5 py-3.5 dark:border-indigo-900/60 dark:bg-indigo-950/40">
        <div className="flex items-center gap-2">
          <Calculator className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Calculadora Interativa — Coordenação de Tensão de DPS (UP/F vs. UW)
          </h4>
        </div>
        <span className="rounded-md bg-white/80 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-800 dark:bg-slate-900 dark:text-indigo-300">
          NBR 5419-4:2026, Anexo C (Normativo), C.2.1.3–C.2.1.9
        </span>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Tecnologia do DPS
              </label>
              <select
                value={dpsType}
                onChange={(e) => setDpsType(e.target.value as 'limiting' | 'switching')}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="limiting">Limitador (MOV): UP + ΔU</option>
                <option value="switching">Comutador (Centelh.): max(UP, ΔU)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Nível nominal UP (kV)
              </label>
              <input
                type="number"
                min={0.3}
                step={0.1}
                value={up}
                onChange={(e) => setUp(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Corrente de surto I (kA)
              </label>
              <input
                type="number"
                min={0.5}
                step={0.5}
                value={currentKa}
                onChange={(e) => setCurrentKa(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Cabos ligação L₁+L₂ (m)
              </label>
              <input
                type="number"
                min={0}
                step={0.1}
                value={leadLength}
                onChange={(e) => setLeadLength(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Suportabilidade UW (Tab. A.1)
              </label>
              <select
                value={uw}
                onChange={(e) => setUw(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value={0.8}>0,8 kV (Cat. I — 127 V)</option>
                <option value={1.5}>1,5 kV (Cat. I — 220 V / ETI)</option>
                <option value={2.5}>2,5 kV (Cat. II — 220/380 V)</option>
                <option value={4}>4,0 kV (Cat. III — 220/380 V)</option>
                <option value={6}>6,0 kV (Cat. IV — 220/380 V)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Critério C.2.1.9 (distância)
              </label>
              <select
                value={circuitCase}
                onChange={(e) =>
                  setCircuitCase(e.target.value as 'short' | 'le10' | 'le10_crit' | 'gt10')
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="short">a) Desprezível → ≤ UW</option>
                <option value="le10">b) Até 10 m → ≤ 0,8·UW</option>
                <option value="le10_crit">c) Até 10 m (Crítico) → ≤ 0,5·UW</option>
                <option value="gt10">d) &gt; 10 m (oscilação)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-7">
          <div
            className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
              calc.ok
                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                : 'border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
            }`}
          >
            {calc.ok ? (
              <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose-600 dark:text-rose-400" />
            )}
            <div>
              <div className="font-bold">
                {circuitCase === 'gt10'
                  ? `Circuito > 10 m: risco de reflexão/oscilação (tensão até 2·UP/F = ${(2 * calc.upf).toFixed(2)} kV)!`
                  : calc.ok
                    ? `Proteção efetiva aprovada: UP/F = ${calc.upf.toFixed(2)} kV ≤ ${calc.uwLimit.toFixed(2)} kV`
                    : `Insuficiente: UP/F = ${calc.upf.toFixed(2)} kV excede o limite de ${calc.uwLimit.toFixed(2)} kV!`}
              </div>
              <div className="mt-1">
                {circuitCase === 'gt10'
                  ? 'Conforme NBR 5419-4:2026 C.2.1.9-d, instalar DPS adicional (Classe II/III) próximo ao equipamento ou utilizar DPS de duas portas com cabos blindados/agrupados.'
                  : calc.ok
                    ? 'O nível residual somado à queda indutiva dos cabos atende à margem normativa de suportabilidade.'
                    : 'Reduza o comprimento dos cabos de ligação (meta ≤ 0,5 m), substitua disjuntor por fusível no ramal do DPS ou instale estágio adicional (Classe II/III) com UP menor.'}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
            <Katex
              block
              className="!my-1 !border-0 !bg-transparent !p-0"
              tex={`\\begin{aligned}
\\Delta U &\\approx 0{,}1\\ \\frac{\\text{kV}}{\\text{kA}\\cdot\\text{m}} \\cdot ${t2(calc.safeI)}\\ \\text{kA} \\cdot ${t2(calc.safeLead)}\\ \\text{m} = ${t2(calc.deltaU)}\\ \\text{kV} \\\\[4pt]
U_{P/F} &= ${
                dpsType === 'limiting'
                  ? `U_P + \\Delta U = ${t2(calc.safeUp)} + ${t2(calc.deltaU)} = ${t2(calc.upf)}\\ \\text{kV}`
                  : `\\max(U_P,\\,\\Delta U) = \\max(${t2(calc.safeUp)},\\,${t2(calc.deltaU)}) = ${t2(calc.upf)}\\ \\text{kV}`
              } \\\\[4pt]
\\text{Limite} &= ${t2(calc.limitFactor)} \\cdot U_W = ${t2(calc.limitFactor)} \\cdot ${t2(calc.safeUw)} = ${t2(calc.uwLimit)}\\ \\text{kV}
\\end{aligned}`}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
