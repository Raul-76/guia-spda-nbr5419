import { useMemo, useState } from 'react'
import { Calculator } from 'lucide-react'
import { Math as Katex } from '../ui/Math'

function texDec(n: number, d = 4): string {
  if (n === 0) return '0'
  if (Math.abs(n) < 1e-3) {
    const exp = Math.floor(Math.log10(Math.abs(n)))
    const mant = n / 10 ** exp
    return `${mant.toFixed(2).replace('.', '{,}')} \\times 10^{${exp}}`
  }
  return n.toFixed(d).replace(/\.?0+$/, '').replace('.', '{,}')
}

export function PmsCalculator() {
  const [shield1Type, setShield1Type] = useState<'grid' | 'sheet'>('grid')
  const [wm1, setWm1] = useState(5)
  const [shield2Type, setShield2Type] = useState<'grid' | 'sheet'>('grid')
  const [wm2, setWm2] = useState(5)
  const [ks3, setKs3] = useState(0.2)
  const [uw, setUw] = useState(2.5)
  const [pspd, setPspd] = useState(0.05)

  const calc = useMemo(() => {
    const ks1 = shield1Type === 'sheet' ? 1e-4 : Math.min(1, 0.12 * Math.max(0.01, wm1))
    const ks2 = shield2Type === 'sheet' ? 1e-4 : Math.min(1, 0.12 * Math.max(0.01, wm2))
    const ks4 = Math.min(1, 1 / Math.max(0.1, uw))
    const prod = ks1 * ks2 * ks3 * ks4
    const pms = Math.min(1, prod * prod)
    const pm = pspd * pms
    return { ks1, ks2, ks4, prod, pms, pm }
  }, [shield1Type, wm1, shield2Type, wm2, ks3, uw, pspd])

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-violet-200/90 bg-white shadow-xs dark:border-violet-900/70 dark:bg-slate-900/60">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-violet-100 bg-violet-50/70 px-5 py-3.5 dark:border-violet-900/60 dark:bg-violet-950/40">
        <div className="flex items-center gap-2">
          <Calculator className="h-4.5 w-4.5 text-violet-600 dark:text-violet-400" />
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Calculadora Interativa — Fatores KS1–KS4, PMS e Probabilidade PM (Eq. B.4 de 2026)
          </h4>
        </div>
        <span className="rounded-md bg-white/80 px-2 py-0.5 font-mono text-[11px] font-medium text-violet-800 dark:bg-slate-900 dark:text-violet-300">
          NBR 5419-2:2026, Eq. B.3–B.7 e Tab. B.5
        </span>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-12">
        <div className="space-y-3.5 lg:col-span-5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Blindagem externa (KS1)
              </label>
              <select
                value={shield1Type}
                onChange={(e) => setShield1Type(e.target.value as 'grid' | 'sheet')}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="grid">Malha (0,12 · wm1)</option>
                <option value="sheet">Blind. contínua ≥0,1 mm (10⁻⁴)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Malha externa wm1 (m)
              </label>
              <input
                type="number"
                min={0.1}
                step={0.5}
                disabled={shield1Type === 'sheet'}
                value={wm1}
                onChange={(e) => setWm1(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs disabled:opacity-45 dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Blindagem interna (KS2)
              </label>
              <select
                value={shield2Type}
                onChange={(e) => setShield2Type(e.target.value as 'grid' | 'sheet')}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="grid">Malha (0,12 · wm2)</option>
                <option value="sheet">Blind. contínua ≥0,1 mm (10⁻⁴)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Malha interna wm2 (m)
              </label>
              <input
                type="number"
                min={0.1}
                step={0.5}
                disabled={shield2Type === 'sheet'}
                value={wm2}
                onChange={(e) => setWm2(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs disabled:opacity-45 dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              Fiação / Roteamento KS3 (Tabela B.5 — circuito 100 m)
            </label>
            <select
              value={ks3}
              onChange={(e) => setKs3(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
            >
              <option value={1}>1,0000 — Não blindado, sem preocupação (laço ~50 m²)</option>
              <option value={0.5}>0,5000 — Evitar grandes laços (laço ~25 m², esp. ≤0,25 m)</option>
              <option value={0.2}>0,2000 — Evitar laços médios (laço ~10 m², esp. ≤0,10 m)</option>
              <option value={0.01}>0,0100 — Mesmo cabo / sem laços (laço ~0,5 m²)</option>
              <option value={0.0001}>0,0001 — Cabo blindado / eletroduto metálico equipot.</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Suportabilidade UW (kV)
              </label>
              <select
                value={uw}
                onChange={(e) => setUw(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value={1}>1,0 kV (ETI interno)</option>
                <option value={1.5}>1,5 kV (Cat. I / ETI ext.)</option>
                <option value={2.5}>2,5 kV (Cat. II — 220/380 V)</option>
                <option value={4}>4,0 kV (Cat. III)</option>
                <option value={6}>6,0 kV (Cat. IV)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                DPS Coordenado PSPD (Tab. B.3)
              </label>
              <select
                value={pspd}
                onChange={(e) => setPspd(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value={1}>1,00 — Sem DPS coordenado</option>
                <option value={0.05}>0,05 — NP III ou IV</option>
                <option value={0.02}>0,02 — NP II</option>
                <option value={0.01}>0,01 — NP I</option>
                <option value={0.005}>0,005 — Melhor que NP I</option>
              </select>
            </div>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-7">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/70">
              <div className="text-[11px] text-slate-500">Produto KS1..KS4</div>
              <div className="mt-0.5 font-mono text-sm font-bold text-slate-900 dark:text-white">
                {calc.prod < 0.001 ? calc.prod.toExponential(2) : calc.prod.toFixed(4)}
              </div>
            </div>
            <div className="rounded-xl border border-violet-200 bg-violet-50/60 p-3 dark:border-violet-900/60 dark:bg-violet-950/40">
              <div className="text-[11px] text-violet-700 dark:text-violet-300">PMS (sem DPS)</div>
              <div className="mt-0.5 font-mono text-sm font-bold text-violet-950 dark:text-violet-100">
                {calc.pms < 0.001 ? calc.pms.toExponential(2) : calc.pms.toFixed(5)}
              </div>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/40">
              <div className="text-[11px] text-emerald-700 dark:text-emerald-300">PM = PSPD · PMS</div>
              <div className="mt-0.5 font-mono text-sm font-bold text-emerald-950 dark:text-emerald-100">
                {calc.pm < 0.001 ? calc.pm.toExponential(2) : calc.pm.toFixed(6)}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
            <Katex
              block
              className="!my-1 !border-0 !bg-transparent !p-0"
              tex={`\\begin{aligned}
K_{S1} &= ${texDec(calc.ks1, 4)}, \\quad K_{S2} = ${texDec(calc.ks2, 4)}, \\quad K_{S3} = ${texDec(ks3, 4)}, \\quad K_{S4} = \\min\\!\\left(1,\\,\\frac{1}{${texDec(uw, 1)}}\\right) = ${texDec(calc.ks4, 4)} \\\\[4pt]
P_{MS} &= (K_{S1} \\cdot K_{S2} \\cdot K_{S3} \\cdot K_{S4})^2 = (${texDec(calc.prod, 5)})^2 = ${texDec(calc.pms, 6)} \\\\[4pt]
P_M &= P_{SPD} \\cdot P_{MS} = ${texDec(pspd, 3)} \\cdot ${texDec(calc.pms, 6)} = ${texDec(calc.pm, 6)}
\\end{aligned}`}
            />
          </div>
          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            Nota: na edição 2026 (NBR 5419-2, Eq. B.4), <Katex tex="P_{MS}" /> é obtido diretamente
            pelo quadrado do produto dos quatro fatores, substituindo a tabela escalonada da edição
            2015.
          </p>
        </div>
      </div>
    </div>
  )
}
