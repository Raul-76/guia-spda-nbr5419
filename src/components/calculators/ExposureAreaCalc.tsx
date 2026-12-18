import { useMemo, useState } from 'react'
import { Calculator } from 'lucide-react'
import { NG_SAMPLE_CITIES } from '../../data/ngSample'
import { Math as Katex } from '../ui/Math'

function fmt(n: number, decimals = 2): string {
  return n.toLocaleString('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

function texNum(n: number, decimals = 2): string {
  return fmt(n, decimals).replace(',', '{,}').replace(/\./g, '\\,')
}

function texSci(n: number): string {
  if (n === 0) return '0'
  if (n >= 0.01 && n < 1000) return texNum(n, 4)
  const exp = Math.floor(Math.log10(Math.abs(n)))
  const mant = n / 10 ** exp
  return `${texNum(mant, 3)} \\times 10^{${exp}}`
}

export function ExposureAreaCalc() {
  const [city, setCity] = useState('Campinas/SP')
  const [ng, setNg] = useState(18)
  const [L, setL] = useState(40)
  const [W, setW] = useState(25)
  const [H, setH] = useState(10)
  const [cd, setCd] = useState(1)
  const [ll, setLl] = useState(250)
  const [ci, setCi] = useState(1)
  const [ce, setCe] = useState(0.5)
  const [ct, setCt] = useState(1)

  const handleCityChange = (selected: string) => {
    setCity(selected)
    const found = NG_SAMPLE_CITIES.find((c) => `${c.cidade}/${c.uf}` === selected)
    if (found) setNg(found.ng)
  }

  const res = useMemo(() => {
    const safeL = Math.max(0.1, L)
    const safeW = Math.max(0.1, W)
    const safeH = Math.max(0.1, H)
    const safeNg = Math.max(0, ng)
    const safeLl = Math.max(0, ll)

    const ad = safeL * safeW + 2 * (3 * safeH) * (safeL + safeW) + Math.PI * (3 * safeH) ** 2
    const nd = safeNg * ad * cd * 1e-6

    const am = 2 * 500 * (safeL + safeW) + Math.PI * 500 ** 2
    const nm = safeNg * am * 1e-6

    const al = 40 * safeLl
    const nl = safeNg * al * ci * ce * ct * 1e-6

    const ai = 4000 * safeLl
    const ni = safeNg * ai * ci * ce * ct * 1e-6

    return { safeL, safeW, safeH, safeNg, safeLl, ad, nd, am, nm, al, nl, ai, ni }
  }, [L, W, H, ng, cd, ll, ci, ce, ct])

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-blue-200/90 bg-white shadow-xs dark:border-blue-900/70 dark:bg-slate-900/60">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-100 bg-blue-50/70 px-5 py-3.5 dark:border-blue-900/60 dark:bg-blue-950/40">
        <div className="flex items-center gap-2">
          <Calculator className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400" />
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Calculadora Interativa — Áreas de Exposição (AD, AM, AL, AI) e Eventos Anuais
          </h4>
        </div>
        <span className="rounded-md bg-white/80 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-800 dark:bg-slate-900 dark:text-blue-300">
          NBR 5419-2:2026, Anexo A (Eq. A.1 a A.10)
        </span>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-12">
        {/* Inputs */}
        <div className="space-y-4 lg:col-span-5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Município (amostra Anexo F — Tabela F.1)
            </label>
            <select
              value={city}
              onChange={(e) => handleCityChange(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="custom">— Valor personalizado de NG —</option>
              {NG_SAMPLE_CITIES.map((c) => {
                const key = `${c.cidade}/${c.uf}`
                return (
                  <option key={key} value={key}>
                    {c.cidade}/{c.uf} (NG = {c.ng} raios/km²/ano)
                  </option>
                )
              })}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                NG (raios/km²/ano)
              </label>
              <input
                type="number"
                min={0}
                step={2}
                value={ng}
                onChange={(e) => {
                  setCity('custom')
                  setNg(Number(e.target.value))
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Fator CD (Tab. A.1)
              </label>
              <select
                value={cd}
                onChange={(e) => setCd(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value={0.25}>0,25 — Cercada por mais altos</option>
                <option value={0.5}>0,50 — Mesma altura / menores</option>
                <option value={1}>1,00 — Isolada</option>
                <option value={2}>2,00 — Topo de colina / monte</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Comp. L (m)
              </label>
              <input
                type="number"
                min={1}
                step={1}
                value={L}
                onChange={(e) => setL(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Larg. W (m)
              </label>
              <input
                type="number"
                min={1}
                step={1}
                value={W}
                onChange={(e) => setW(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Altura H (m)
              </label>
              <input
                type="number"
                min={1}
                step={0.5}
                value={H}
                onChange={(e) => setH(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
          </div>

          <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
            <div className="mb-2 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
              Linha Entrante (NL e NI)
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Comp. LL (m)
                </label>
                <input
                  type="number"
                  min={0}
                  step={50}
                  value={ll}
                  onChange={(e) => setLl(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Instalação CI (Tab. A.2)
                </label>
                <select
                  value={ci}
                  onChange={(e) => setCi(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value={1}>1,00 — Aérea</option>
                  <option value={0.5}>0,50 — Enterrada</option>
                  <option value={0.01}>0,01 — Em malha de terra</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Ambiente CE (Tab. A.4)
                </label>
                <select
                  value={ce}
                  onChange={(e) => setCe(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value={1}>1,00 — Rural</option>
                  <option value={0.5}>0,50 — Suburbano</option>
                  <option value={0.1}>0,10 — Urbano</option>
                  <option value={0.01}>0,01 — Urbano (&gt;20 m)</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Tipo CT (Tab. A.3)
                </label>
                <select
                  value={ct}
                  onChange={(e) => setCt(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value={1}>1,0 — BT ou Sinal</option>
                  <option value={0.2}>0,2 — AT c/ trafo AT/BT</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Step-by-step KaTeX Output */}
        <div className="space-y-3 lg:col-span-7">
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { label: 'ND (descarga direta)', val: fmt(res.nd, 4), unit: '/ano', sub: `AD = ${fmt(res.ad, 1)} m²` },
              { label: 'NM (próx. estrutura)', val: fmt(res.nm, 3), unit: '/ano', sub: `AM = ${fmt(res.am, 0)} m²` },
              { label: 'NL (direta na linha)', val: fmt(res.nl, 4), unit: '/ano', sub: `AL = ${fmt(res.al, 0)} m²` },
              { label: 'NI (próxima à linha)', val: fmt(res.ni, 3), unit: '/ano', sub: `AI = ${fmt(res.ai, 0)} m²` },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/70"
              >
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {card.label}
                </div>
                <div className="mt-0.5 flex items-baseline gap-1 font-mono text-base font-bold whitespace-nowrap tabular-nums text-slate-900 dark:text-white">
                  <span>{card.val}</span>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {card.unit}
                  </span>
                </div>
                <div className="mt-0.5 font-mono text-[11px] whitespace-nowrap text-slate-500 dark:text-slate-400">
                  {card.sub}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950/50">
            <div className="mb-1.5 font-semibold text-slate-700 dark:text-slate-200">
              Memória preenchida passo a passo:
            </div>
            <Katex
              block
              className="!my-1 !border-0 !bg-transparent !p-0 text-[0.86rem]"
              tex={`\\begin{aligned}
A_D &= ${texNum(res.safeL, 1)} \\cdot ${texNum(res.safeW, 1)} + 2(3 \\cdot ${texNum(res.safeH, 1)})(${texNum(res.safeL, 1)} + ${texNum(res.safeW, 1)}) + \\pi(3 \\cdot ${texNum(res.safeH, 1)})^2 = ${texNum(res.ad, 2)}\\ \\text{m}^2 \\\\[4pt]
N_D &= ${texNum(res.safeNg, 1)} \\cdot ${texNum(res.ad, 2)} \\cdot ${texNum(cd, 2)} \\cdot 10^{-6} = ${texSci(res.nd)}\\ \\text{eventos/ano} \\\\[4pt]
A_M &= 2 \\cdot 500(${texNum(res.safeL, 1)} + ${texNum(res.safeW, 1)}) + \\pi \\cdot 500^2 = ${texNum(res.am, 1)}\\ \\text{m}^2 \\\\[4pt]
N_M &= ${texNum(res.safeNg, 1)} \\cdot ${texNum(res.am, 1)} \\cdot 10^{-6} = ${texSci(res.nm)}\\ \\text{eventos/ano} \\\\[4pt]
N_L &= ${texNum(res.safeNg, 1)} \\cdot (40 \\cdot ${texNum(res.safeLl, 0)}) \\cdot ${texNum(ci, 2)} \\cdot ${texNum(ce, 2)} \\cdot ${texNum(ct, 1)} \\cdot 10^{-6} = ${texSci(res.nl)}\\ \\text{eventos/ano} \\\\[4pt]
N_I &= ${texNum(res.safeNg, 1)} \\cdot (4\\,000 \\cdot ${texNum(res.safeLl, 0)}) \\cdot ${texNum(ci, 2)} \\cdot ${texNum(ce, 2)} \\cdot ${texNum(ct, 1)} \\cdot 10^{-6} = ${texSci(res.ni)}\\ \\text{eventos/ano}
\\end{aligned}`}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
