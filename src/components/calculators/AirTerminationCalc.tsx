import { useMemo, useState } from 'react'
import { Calculator, CheckCircle2, AlertTriangle } from 'lucide-react'
import { Math as Katex } from '../ui/Math'

type NpLevel = 'I' | 'II' | 'III' | 'IV'

const NP_PARAMS: Record<NpLevel, { r: number; mesh: string }> = {
  I: { r: 20, mesh: '5 × 5 m' },
  II: { r: 30, mesh: '10 × 10 m' },
  III: { r: 45, mesh: '15 × 15 m' },
  IV: { r: 60, mesh: '20 × 20 m' },
}

function tnum(n: number, d = 2): string {
  return n.toFixed(d).replace('.', '{,}')
}

/**
 * Reproduz a curva da Figura 1 (NBR 5419-3:2026 / IEC 62305-3) pelo critério de áreas equivalentes.
 * Para h1 < 2 m, mantém-se constante no valor de h1 = 2 m (item 5.3.2.13).
 */
function protectionAngleDeg(h1: number, r: number): number | null {
  if (h1 > r) return null
  const hEff = Math.max(2, h1)
  const u = Math.min(1, hEff / r)
  const d = Math.sqrt(Math.max(0, 2 * u - u * u))
  const area = d - 0.5 * (d * (1 - u) + Math.acos(1 - u))
  const rad = Math.atan((2 * area) / (u * u))
  return (rad * 180) / Math.PI
}

export function AirTerminationCalc() {
  const [np, setNp] = useState<NpLevel>('III')
  const [h1, setH1] = useState(6)
  const [span, setSpan] = useState(14)

  const calc = useMemo(() => {
    const { r, mesh } = NP_PARAMS[np]
    const safeH = Math.max(0.5, h1)
    const safeSpan = Math.max(0.5, span)

    const alpha = protectionAngleDeg(safeH, r)
    const coneRadius = alpha !== null ? safeH * Math.tan((alpha * Math.PI) / 180) : null

    const sphereTouchesGround = safeSpan >= 2 * r
    const penetration = sphereTouchesGround
      ? r
      : r - Math.sqrt(Math.max(0, r * r - (safeSpan / 2) ** 2))
    const hProtected = safeH - penetration
    const spanProtected = !sphereTouchesGround && hProtected > 0

    return {
      r,
      mesh,
      safeH,
      safeSpan,
      alpha,
      coneRadius,
      sphereTouchesGround,
      penetration,
      hProtected,
      spanProtected,
    }
  }, [np, h1, span])

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-sky-200/90 bg-white shadow-xs dark:border-sky-900/70 dark:bg-slate-900/60">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 bg-sky-50/70 px-5 py-3.5 dark:border-sky-900/60 dark:bg-sky-950/40">
        <div className="flex items-center gap-2">
          <Calculator className="h-4.5 w-4.5 text-sky-600 dark:text-sky-400" />
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Calculadora Interativa — Volume de Proteção de Captores (Ângulo α e Esfera Rolante)
          </h4>
        </div>
        <span className="rounded-md bg-white/80 px-2 py-0.5 font-mono text-[11px] font-medium text-sky-900 dark:bg-slate-900 dark:text-sky-300">
          NBR 5419-3:2026, Tabela 2, Figura 1 e Anexo A
        </span>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-12">
        <div className="space-y-3.5 lg:col-span-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              Nível de Proteção do SPDA (Tabela 2)
            </label>
            <select
              value={np}
              onChange={(e) => setNp(e.target.value as NpLevel)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="I">NP I — Esfera R = 20 m · Malha 5 × 5 m</option>
              <option value="II">NP II — Esfera R = 30 m · Malha 10 × 10 m</option>
              <option value="III">NP III — Esfera R = 45 m · Malha 15 × 15 m</option>
              <option value="IV">NP IV — Esfera R = 60 m · Malha 20 × 20 m</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              Altura do captor acima do plano de ref. h₁ (m)
            </label>
            <input
              type="number"
              min={0.5}
              max={80}
              step={0.5}
              value={h1}
              onChange={(e) => setH1(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              Distância entre dois captores / mastros d (m)
            </label>
            <input
              type="number"
              min={1}
              max={120}
              step={0.5}
              value={span}
              onChange={(e) => setSpan(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
        </div>

        <div className="space-y-3 lg:col-span-8">
          <div className="grid gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/70">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Método do Ângulo de Proteção (Fig. 1)
              </div>
              {calc.alpha !== null && calc.coneRadius !== null ? (
                <>
                  <div className="mt-1 font-mono text-base font-bold text-slate-900 dark:text-white">
                    α ≈ {calc.alpha.toFixed(1).replace('.', ',')}° · r ={' '}
                    {calc.coneRadius.toFixed(2).replace('.', ',')} m
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    Raio protegido no plano de referência ({calc.safeH < 2 ? 'usando α constante de 2 m — 5.3.2.13' : `h₁ = ${calc.safeH} m ≤ R = ${calc.r} m`}).
                  </div>
                </>
              ) : (
                <div className="mt-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
                  Não aplicável (h₁ = {calc.safeH} m &gt; R = {calc.r} m). Usar Esfera Rolante ou Malhas (5.3.2.11).
                </div>
              )}
            </div>

            <div
              className={`rounded-xl border p-3 ${
                calc.spanProtected
                  ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/35'
                  : 'border-rose-200 bg-rose-50/70 dark:border-rose-900/60 dark:bg-rose-950/35'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                {calc.spanProtected ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <AlertTriangle className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
                )}
                Flecha da Esfera Rolante (entre 2 captores)
              </div>
              <div className="mt-1 font-mono text-base font-bold text-slate-900 dark:text-white">
                p = {calc.penetration.toFixed(2).replace('.', ',')} m · h_prot ={' '}
                {Math.max(0, calc.hProtected).toFixed(2).replace('.', ',')} m
              </div>
              <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                {calc.spanProtected
                  ? `A esfera (R = ${calc.r} m) NÃO toca o plano de referência; objetos de até ${calc.hProtected.toFixed(2).replace('.', ',')} m no centro do vão ficam em ZPR 0B.`
                  : `A esfera TOCA o plano de referência! Reduza o vão d ou aumente a altura h₁ acima de ${calc.penetration.toFixed(2).replace('.', ',')} m.`}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
            <Katex
              block
              className="!my-1 !border-0 !bg-transparent !p-0 text-[0.86rem]"
              tex={`\\begin{aligned}
${
                calc.alpha !== null && calc.coneRadius !== null
                  ? `r_{\\text{cone}} &= h_1 \\cdot \\tan(\\alpha) = ${tnum(calc.safeH, 2)} \\cdot \\tan(${tnum(calc.alpha, 1)}^\\circ) = ${tnum(calc.coneRadius, 2)}\\ \\text{m} \\\\[4pt]`
                  : `\\text{Ângulo } \\alpha &: \\text{ inválido para } h_1 = ${tnum(calc.safeH, 1)}\\ \\text{m} > R = ${calc.r}\\ \\text{m} \\\\[4pt]`
              }
p &= R - \\sqrt{R^2 - \\left(\\frac{d}{2}\\right)^2} = ${calc.r} - \\sqrt{${calc.r}^2 - \\left(\\frac{${tnum(calc.safeSpan, 1)}}{2}\\right)^2} = ${tnum(calc.penetration, 2)}\\ \\text{m} \\\\[4pt]
h_{\\text{prot}} &= h_1 - p = ${tnum(calc.safeH, 2)} - ${tnum(calc.penetration, 2)} = ${tnum(calc.hProtected, 2)}\\ \\text{m}
\\end{aligned}`}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
