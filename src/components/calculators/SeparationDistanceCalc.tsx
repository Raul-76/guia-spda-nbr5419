import { useMemo, useState } from 'react'
import { Calculator, CheckCircle2, AlertTriangle } from 'lucide-react'
import { Math as Katex } from '../ui/Math'

function tn(n: number, d = 3): string {
  return n.toFixed(d).replace('.', '{,}')
}

export function SeparationDistanceCalc() {
  const [np, setNp] = useState<'I' | 'II' | 'III' | 'IV'>('III')
  const [km, setKm] = useState<1 | 0.5>(1)
  const [mode, setMode] = useState<'simplified' | 'detailed'>('simplified')
  const [kcSimple, setKcSimple] = useState<1 | 0.66 | 0.44>(0.44)
  const [nDesc, setNDesc] = useState(9)
  const [hAltura, setHAltura] = useState(10)
  const [cEspac, setCEspac] = useState(14.4)
  const [lLength, setLLength] = useState(10)
  const [actualDist, setActualDist] = useState(0.5)

  const calc = useMemo(() => {
    const ki = np === 'I' ? 0.08 : np === 'II' ? 0.06 : 0.04
    const safeL = Math.max(0.1, lLength)
    const safeH = Math.max(0.5, hAltura)
    const safeC = Math.max(0.5, cEspac)
    const safeN = Math.max(1, Math.round(nDesc))

    let kc = kcSimple as number
    let kcExplain = `k_c &= ${tn(kc, 2)}\\ \\text{(Tabela 13 — método simplificado)}`

    if (mode === 'detailed') {
      if (safeN === 1) {
        kc = 1
        kcExplain = `k_c &= 1{,}00\\ \\text{(Anexo C, } n=1\\text{)}`
      } else if (safeN === 2) {
        kc = (safeH + safeC) / (2 * safeH + safeC)
        kcExplain = `k_c &= \\frac{h + c}{2h + c} = \\frac{${tn(safeH, 1)} + ${tn(safeC, 1)}}{2(${tn(safeH, 1)}) + ${tn(safeC, 1)}} = ${tn(kc, 3)}`
      } else if (safeN === 3) {
        kc = (safeH + safeC) / (3 * safeH + safeC)
        kcExplain = `k_c &= \\frac{h + c}{3h + c} = \\frac{${tn(safeH, 1)} + ${tn(safeC, 1)}}{3(${tn(safeH, 1)}) + ${tn(safeC, 1)}} = ${tn(kc, 3)}`
      } else {
        kc = 1 / (2 * safeN) + 0.1 + 0.2 * Math.cbrt(safeC / safeH)
        kcExplain = `k_c &= \\frac{1}{2\\cdot ${safeN}} + 0{,}1 + 0{,}2\\sqrt[3]{\\frac{${tn(safeC, 1)}}{${tn(safeH, 1)}}} = ${tn(kc, 3)}\\ \\text{(Fig. C.7)}`
      }
    }

    const s = (ki / km) * kc * safeL
    const ok = actualDist >= s

    return { ki, kc, s, ok, safeL, kcExplain }
  }, [np, km, mode, kcSimple, nDesc, hAltura, cEspac, lLength, actualDist])

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-amber-200/90 bg-white shadow-xs dark:border-amber-900/70 dark:bg-slate-900/60">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 bg-amber-50/70 px-5 py-3.5 dark:border-amber-900/60 dark:bg-amber-950/40">
        <div className="flex items-center gap-2">
          <Calculator className="h-4.5 w-4.5 text-amber-600 dark:text-amber-400" />
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Calculadora Interativa — Distância de Segurança (s) contra Centelhamento Perigoso
          </h4>
        </div>
        <span className="rounded-md bg-white/80 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-900 dark:bg-slate-900 dark:text-amber-300">
          NBR 5419-3:2026, Seção 6.3, Eq. 5, Tab. 11–13 e Anexo C
        </span>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Classe SPDA (ki — Tab. 11)
              </label>
              <select
                value={np}
                onChange={(e) => setNp(e.target.value as 'I' | 'II' | 'III' | 'IV')}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="I">NP I (ki = 0,08)</option>
                <option value="II">NP II (ki = 0,06)</option>
                <option value="III">NP III (ki = 0,04)</option>
                <option value="IV">NP IV (ki = 0,04)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Meio isolante (km — Tab. 12)
              </label>
              <select
                value={km}
                onChange={(e) => setKm(Number(e.target.value) as 1 | 0.5)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value={1}>Ar (km = 1,0)</option>
                <option value={0.5}>Concreto / Alvenaria (km = 0,5)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              Método para fator de divisão de corrente kc
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMode('simplified')}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                  mode === 'simplified'
                    ? 'border-amber-500 bg-amber-50 text-amber-900 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-200'
                    : 'border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-400'
                }`}
              >
                Simplificado (Tab. 13)
              </button>
              <button
                type="button"
                onClick={() => setMode('detailed')}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                  mode === 'detailed'
                    ? 'border-amber-500 bg-amber-50 text-amber-900 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-200'
                    : 'border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-400'
                }`}
              >
                Detalhado (Anexo C)
              </button>
            </div>
          </div>

          {mode === 'simplified' ? (
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Número de descidas n (Tabela 13)
              </label>
              <select
                value={kcSimple}
                onChange={(e) => setKcSimple(Number(e.target.value) as 1 | 0.66 | 0.44)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value={1}>n = 1 (SPDA isolado) → kc = 1,00</option>
                <option value={0.66}>n = 2 → kc = 0,66</option>
                <option value={0.44}>n ≥ 3 → kc = 0,44</option>
              </select>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                  Descidas n
                </label>
                <input
                  type="number"
                  min={1}
                  max={60}
                  value={nDesc}
                  onChange={(e) => setNDesc(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                  Altura h (m)
                </label>
                <input
                  type="number"
                  min={1}
                  step={0.5}
                  value={hAltura}
                  onChange={(e) => setHAltura(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                  Espaç. c (m)
                </label>
                <input
                  type="number"
                  min={1}
                  step={0.5}
                  value={cEspac}
                  onChange={(e) => setCEspac(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Comprimento l até equipot. (m)
              </label>
              <input
                type="number"
                min={0.5}
                step={0.5}
                value={lLength}
                onChange={(e) => setLLength(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Afastamento real d (m)
              </label>
              <input
                type="number"
                min={0}
                step={0.05}
                value={actualDist}
                onChange={(e) => setActualDist(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
              />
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
                Distância mínima requerida: s = {calc.s.toFixed(3)} m ({(calc.s * 100).toFixed(1)}{' '}
                cm)
              </div>
              <div className="mt-0.5">
                {calc.ok
                  ? `Afastamento real d = ${actualDist.toFixed(2)} m ≥ s → Sem risco de centelhamento perigoso.`
                  : `Afastamento real d = ${actualDist.toFixed(2)} m < s → Risco de centelhamento lateral! Aumentar afastamento, acrescentar descidas/anéis ou equipotencializar a massa metálica ao SPDA (Seção 6.2).`}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
            <Katex
              block
              className="!my-1 !border-0 !bg-transparent !p-0"
              tex={`\\begin{aligned}
${calc.kcExplain} \\\\[4pt]
s &= \\frac{k_i}{k_m} \\cdot k_c \\cdot l = \\frac{${tn(calc.ki, 2)}}{${tn(km, 1)}} \\cdot ${tn(calc.kc, 3)} \\cdot ${tn(calc.safeL, 2)} = ${tn(calc.s, 3)}\\ \\text{m}
\\end{aligned}`}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
