import { useMemo, useState } from 'react'
import { Calculator, CheckCircle2, AlertTriangle } from 'lucide-react'
import { Math as Katex } from '../ui/Math'

function tnum(n: number, d = 2): string {
  return n.toFixed(d).replace('.', '{,}')
}

export function EarthingLengthCalc() {
  const [np, setNp] = useState<'I' | 'II' | 'III' | 'IV'>('III')
  const [rho, setRho] = useState(650)
  const [area, setArea] = useState(1000)

  const calc = useMemo(() => {
    const safeRho = Math.max(10, rho)
    const safeArea = Math.max(1, area)
    let l1 = 5
    let formulaTex = 'l_1 &= 5{,}00\\ \\text{m} \\quad (\\text{constante para NP III e IV})'

    if (np === 'I') {
      if (safeRho <= 500) {
        l1 = 5
        formulaTex = `l_1 &= 5{,}00\\ \\text{m} \\quad (\\rho = ${tnum(safeRho, 0)} \\le 500\\ \\Omega\\cdot\\text{m})`
      } else {
        l1 = 0.03 * safeRho - 10
        formulaTex = `l_1 &= 0{,}03 \\cdot ${tnum(safeRho, 0)} - 10 = ${tnum(l1, 2)}\\ \\text{m} \\quad (\\text{Eq. 1a})`
      }
    } else if (np === 'II') {
      if (safeRho <= 800) {
        l1 = 5
        formulaTex = `l_1 &= 5{,}00\\ \\text{m} \\quad (\\rho = ${tnum(safeRho, 0)} \\le 800\\ \\Omega\\cdot\\text{m})`
      } else {
        l1 = 0.02 * safeRho - 11
        formulaTex = `l_1 &= 0{,}02 \\cdot ${tnum(safeRho, 0)} - 11 = ${tnum(l1, 2)}\\ \\text{m} \\quad (\\text{Eq. 1b})`
      }
    }

    const re = Math.sqrt(safeArea / Math.PI)
    const ok = re >= l1
    const lr = ok ? 0 : l1 - re
    const lv = ok ? 0 : (l1 - re) / 2

    return { safeRho, safeArea, l1, re, ok, lr, lv, formulaTex }
  }, [np, rho, area])

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-emerald-200/90 bg-white shadow-xs dark:border-emerald-900/70 dark:bg-slate-900/60">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-100 bg-emerald-50/70 px-5 py-3.5 dark:border-emerald-900/60 dark:bg-emerald-950/40">
        <div className="flex items-center gap-2">
          <Calculator className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Calculadora Interativa — Verificação do Eletrodo de Aterramento (l₁, rₑ, lᵣ e lᵥ)
          </h4>
        </div>
        <span className="rounded-md bg-white/80 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-800 dark:bg-slate-900 dark:text-emerald-300">
          NBR 5419-3:2026, Seção 5.5.2.3–5.5.2.4, Fig. 3 e Eq. 1–3
        </span>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-12">
        <div className="space-y-3.5 lg:col-span-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              Classe / Nível do SPDA
            </label>
            <select
              value={np}
              onChange={(e) => setNp(e.target.value as 'I' | 'II' | 'III' | 'IV')}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="I">NP I (l₁ cresce para ρ &gt; 500 Ω·m)</option>
              <option value="II">NP II (l₁ cresce para ρ &gt; 800 Ω·m)</option>
              <option value="III">NP III (l₁ = 5 m constante)</option>
              <option value="IV">NP IV (l₁ = 5 m constante)</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              Resistividade do solo ρ (Ω·m)
            </label>
            <input
              type="number"
              min={10}
              step={50}
              value={rho}
              onChange={(e) => setRho(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              Área abrangida pelo anel / fundação A (m²)
            </label>
            <input
              type="number"
              min={1}
              step={10}
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
        </div>

        <div className="space-y-3 lg:col-span-8">
          <div
            className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
              calc.ok
                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                : 'border-amber-200 bg-amber-50/70 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
            }`}
          >
            {calc.ok ? (
              <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-600 dark:text-amber-400" />
            )}
            <div>
              <div className="font-bold">
                {calc.ok
                  ? `Atende sem complementação obrigatória (rₑ = ${calc.re.toFixed(2)} m ≥ l₁ = ${calc.l1.toFixed(2)} m)`
                  : `Necessita complementação ou medidas da Seção 8 (rₑ = ${calc.re.toFixed(2)} m < l₁ = ${calc.l1.toFixed(2)} m)`}
              </div>
              {!calc.ok && (
                <div className="mt-1">
                  Adicionar por descida: eletrodo horizontal radial{' '}
                  <strong className="font-mono">lᵣ = {calc.lr.toFixed(2)} m</strong> OU eletrodo
                  vertical (haste){' '}
                  <strong className="font-mono">lᵥ = {calc.lv.toFixed(2)} m</strong> (ou adotar
                  medidas de toque/passo da Seção 8 + avaliar acréscimo de I_imp nos DPS).
                </div>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
            <Katex
              block
              className="!my-1 !border-0 !bg-transparent !p-0"
              tex={`\\begin{aligned}
${calc.formulaTex} \\\\[4pt]
r_e &= \\sqrt{\\frac{A}{\\pi}} = \\sqrt{\\frac{${tnum(calc.safeArea, 1)}}{\\pi}} = ${tnum(calc.re, 2)}\\ \\text{m} ${
                calc.ok
                  ? `\\ge ${tnum(calc.l1, 2)}\\ \\text{m} \\quad (\\text{OK — Eq. 1})`
                  : `< ${tnum(calc.l1, 2)}\\ \\text{m} \\\\[4pt] l_r &= l_1 - r_e = ${tnum(calc.l1, 2)} - ${tnum(calc.re, 2)} = ${tnum(calc.lr, 2)}\\ \\text{m} \\quad (\\text{Eq. 2}) \\\\[2pt] l_v &= \\frac{l_1 - r_e}{2} = \\frac{${tnum(calc.lr, 2)}}{2} = ${tnum(calc.lv, 2)}\\ \\text{m} \\quad (\\text{Eq. 3})`
              }
\\end{aligned}`}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
