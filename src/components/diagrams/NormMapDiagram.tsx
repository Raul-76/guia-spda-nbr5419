import type { ModuleId } from '../../data/navigation'

interface NormMapDiagramProps {
  onNavigate?: (moduleId: ModuleId) => void
}

export function NormMapDiagram({ onNavigate }: NormMapDiagramProps) {
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Arquitetura das 4 Partes da ABNT NBR 5419:2026 (Conexões Normativas)
        </span>
        <span className="rounded-md bg-slate-200/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          Baseado na NBR 5419-1:2026, Introdução, Fig. 1
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 860 390"
          className="mx-auto w-full min-w-[640px] max-w-[860px]"
          role="img"
          aria-label="Diagrama de conexão entre as Partes 1, 2, 3 e 4 da ABNT NBR 5419:2026"
        >
          <defs>
            <marker
              id="arrow-slate"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
            </marker>
          </defs>

          {/* Top box: Part 1 */}
          <g
            onClick={() => onNavigate?.('modulo-1')}
            className={onNavigate ? 'cursor-pointer transition opacity-95 hover:opacity-100' : ''}
          >
            <rect
              x="220"
              y="14"
              width="420"
              height="74"
              rx="12"
              className="fill-amber-50 stroke-amber-400 stroke-[1.5] dark:fill-amber-950/50 dark:stroke-amber-500/70"
            />
            <text
              x="430"
              y="38"
              textAnchor="middle"
              className="fill-amber-900 text-[13px] font-bold dark:fill-amber-200"
            >
              ABNT NBR 5419-1:2026 — Princípios Gerais
            </text>
            <text
              x="430"
              y="57"
              textAnchor="middle"
              className="fill-slate-700 text-[11.5px] dark:fill-slate-300"
            >
              Ameaça da descarga · Fontes (S1–S4) · Danos (D1–D3) · Perdas (L1, L3, F)
            </text>
            <text
              x="430"
              y="74"
              textAnchor="middle"
              className="fill-amber-800 font-mono text-[10.5px] dark:fill-amber-300"
            >
              Parâmetros de corrente por Nível de Proteção (NP I a IV)
            </text>
          </g>

          {/* Arrow Part 1 -> Part 2 */}
          <line
            x1="430"
            y1="88"
            x2="430"
            y2="122"
            className="stroke-slate-400 stroke-[1.8] dark:stroke-slate-500"
            markerEnd="url(#arrow-slate)"
          />

          {/* Middle box: Part 2 */}
          <g
            onClick={() => onNavigate?.('modulo-2')}
            className={onNavigate ? 'cursor-pointer transition opacity-95 hover:opacity-100' : ''}
          >
            <rect
              x="195"
              y="128"
              width="470"
              height="80"
              rx="12"
              className="fill-blue-50 stroke-blue-500 stroke-[1.5] dark:fill-blue-950/50 dark:stroke-blue-400/80"
            />
            <text
              x="430"
              y="152"
              textAnchor="middle"
              className="fill-blue-950 text-[13px] font-bold dark:fill-blue-200"
            >
              ABNT NBR 5419-2:2026 — Análise de Risco
            </text>
            <text
              x="430"
              y="171"
              textAnchor="middle"
              className="fill-slate-700 text-[11.5px] dark:fill-slate-300"
            >
              Define necessidade e nível da PDA · NG (Anexo F) · Zonas (ZS) · R1, R3, F e R4
            </text>
            <text
              x="430"
              y="191"
              textAnchor="middle"
              className="fill-blue-800 font-mono text-[10.5px] dark:fill-blue-300"
            >
              Critérios: R1 ≤ 10⁻⁵ | R3 ≤ 10⁻⁴ | F ≤ FT (0,1 crítico / 1 não crítico)
            </text>
          </g>

          {/* PDA Container Frame */}
          <rect
            x="30"
            y="240"
            width="800"
            height="136"
            rx="14"
            className="fill-white/70 stroke-slate-300 stroke-[1.5] stroke-dasharray-[6,4] dark:fill-slate-950/60 dark:stroke-slate-700"
          />
          <text
            x="430"
            y="260"
            textAnchor="middle"
            className="fill-slate-600 text-[11px] font-bold tracking-wider uppercase dark:fill-slate-400"
          >
            PDA — Proteção contra Descargas Atmosféricas (Medidas Selecionadas na Parte 2)
          </text>

          {/* Fork arrows Part 2 -> Part 3 & Part 4 */}
          <path
            d="M 320 208 L 320 226 L 235 226 L 235 270"
            fill="none"
            className="stroke-slate-400 stroke-[1.8] dark:stroke-slate-500"
            markerEnd="url(#arrow-slate)"
          />
          <path
            d="M 540 208 L 540 226 L 625 226 L 625 270"
            fill="none"
            className="stroke-slate-400 stroke-[1.8] dark:stroke-slate-500"
            markerEnd="url(#arrow-slate)"
          />

          {/* Bottom-left box: Part 3 */}
          <g
            onClick={() => onNavigate?.('modulo-3')}
            className={onNavigate ? 'cursor-pointer transition opacity-95 hover:opacity-100' : ''}
          >
            <rect
              x="54"
              y="274"
              width="360"
              height="86"
              rx="10"
              className="fill-emerald-50 stroke-emerald-500 stroke-[1.5] dark:fill-emerald-950/45 dark:stroke-emerald-500/70"
            />
            <text
              x="234"
              y="297"
              textAnchor="middle"
              className="fill-emerald-950 text-[12.5px] font-bold dark:fill-emerald-200"
            >
              ABNT NBR 5419-3:2026 — SPDA
            </text>
            <text
              x="234"
              y="315"
              textAnchor="middle"
              className="fill-slate-700 text-[11px] dark:fill-slate-300"
            >
              Danos físicos (D2) e perigos à vida (D1)
            </text>
            <text
              x="234"
              y="333"
              textAnchor="middle"
              className="fill-emerald-800 font-mono text-[10px] dark:fill-emerald-300"
            >
              Externo: Captação · Descidas · Aterramento
            </text>
            <text
              x="234"
              y="348"
              textAnchor="middle"
              className="fill-emerald-800 font-mono text-[10px] dark:fill-emerald-300"
            >
              Interno: BEP/BEL · Distância s · Toque/Passo
            </text>
          </g>

          {/* Bottom-right box: Part 4 */}
          <g
            onClick={() => onNavigate?.('modulo-3')}
            className={onNavigate ? 'cursor-pointer transition opacity-95 hover:opacity-100' : ''}
          >
            <rect
              x="446"
              y="274"
              width="360"
              height="86"
              rx="10"
              className="fill-violet-50 stroke-violet-500 stroke-[1.5] dark:fill-violet-950/45 dark:stroke-violet-400/80"
            />
            <text
              x="626"
              y="297"
              textAnchor="middle"
              className="fill-violet-950 text-[12.5px] font-bold dark:fill-violet-200"
            >
              ABNT NBR 5419-4:2026 — MPS
            </text>
            <text
              x="626"
              y="315"
              textAnchor="middle"
              className="fill-slate-700 text-[11px] dark:fill-slate-300"
            >
              Sistemas elétricos e eletrônicos internos (D3 / LEMP)
            </text>
            <text
              x="626"
              y="333"
              textAnchor="middle"
              className="fill-violet-800 font-mono text-[10px] dark:fill-violet-300"
            >
              ZPR (0A, 0B, 1, 2) · Blindagem · Roteamento
            </text>
            <text
              x="626"
              y="348"
              textAnchor="middle"
              className="fill-violet-800 font-mono text-[10px] dark:fill-violet-300"
            >
              Aterramento em Rede · Coordenação DPS (Anexo C)
            </text>
          </g>

          {/* Horizontal coupling arrow between Part 3 & Part 4 */}
          <line
            x1="416"
            y1="317"
            x2="444"
            y2="317"
            className="stroke-slate-500 stroke-[1.6] dark:stroke-slate-400"
            markerStart="url(#arrow-slate)"
            markerEnd="url(#arrow-slate)"
          />
        </svg>
      </div>
      <figcaption className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
        Clique em qualquer bloco para abrir o módulo correspondente. A PDA engloba tanto o SPDA
        (Parte 3) quanto as MPS (Parte 4), ambos dimensionados a partir da Análise de Risco (Parte 2).
      </figcaption>
    </figure>
  )
}
