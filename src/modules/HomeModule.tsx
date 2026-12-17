import { ArrowRight, BookMarked, CheckCircle2, Compass, FileCheck2, ShieldAlert, Zap } from 'lucide-react'
import { MODULES, type ModuleId } from '../data/navigation'
import { NormMapDiagram } from '../components/diagrams/NormMapDiagram'
import { Callout } from '../components/ui/Callout'
import { DataTable } from '../components/ui/DataTable'
import { Math as Katex } from '../components/ui/Math'
import { SectionHeading } from '../components/ui/SectionHeading'

interface HomeModuleProps {
  onSelectModule: (moduleId: ModuleId, sectionId?: string) => void
}

export function HomeModule({ onSelectModule }: HomeModuleProps) {
  const studyModules = MODULES.filter((m) => m.id !== 'inicio')

  return (
    <article className="doc-prose">
      {/* Editorial Hero */}
      <div className="mb-10 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-blue-50/40 p-6 sm:p-8 dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-blue-950/25">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600/10 px-3 py-1 font-mono text-xs font-semibold text-blue-700 ring-1 ring-blue-600/20 dark:bg-blue-400/10 dark:text-blue-300 dark:ring-blue-400/25">
            <Zap className="h-3.5 w-3.5" />
            ABNT NBR 5419:2026 (2ª Edição — 10.03.2026)
          </span>
          <span className="rounded-full bg-emerald-600/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
            100% fundamentado nas 4 Partes vigentes
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Manual de Engenharia de SPDA, Análise de Risco e Memorial de Cálculo
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Documentação técnica interativa construída estritamente a partir das normas oficiais{' '}
          <strong>ABNT NBR 5419-1, 5419-2, 5419-3 e 5419-4:2026</strong>. Cada equação, tabela,
          critério de dimensionamento e decisão de projeto é explicada sob três pilares: o{' '}
          <em>o quê</em> (regra normativa), o <em>porquê físico</em> e o <em>como calcular</em> na
          prática.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {studyModules.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => onSelectModule(mod.id)}
              className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200/90 bg-white/90 p-4 text-left shadow-2xs transition hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-blue-500 dark:hover:bg-blue-950/30"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-300 dark:bg-slate-100 dark:text-slate-950">
                    MÓD. {mod.code}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {mod.normRef}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                  {mod.title.replace(/^Módulo \d+ — /, '')}
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {mod.description}
                </p>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
            </button>
          ))}
        </div>
      </div>

      {/* Section 1 */}
      <SectionHeading
        id="visao-geral"
        title="Visão geral da PDA (SPDA + MPS)"
        normRef="NBR 5419-1:2026, Introdução e Seção 1"
      />
      <p>
        Uma descarga atmosférica que incide sobre uma edificação — ou mesmo sobre o solo e linhas
        metálicas nas proximidades — impõe correntes impulsivas da ordem de dezenas a centenas de
        quiloampères (<Katex tex="3\text{ kA}" /> a <Katex tex="200\text{ kA}" />) em frações de
        milissegundo, gerando simultaneamente efeitos <strong>térmicos</strong> (fusão, ignição),{' '}
        <strong>mecânicos</strong> (esforços eletrodinâmicos e sobrepressão de arco),{' '}
        <strong>elétricos</strong> (tensões de toque, passo e centelhamento lateral) e{' '}
        <strong>eletromagnéticos</strong> (campos pulsados de alta derivada{' '}
        <Katex tex="di/dt" /> que destroem sistemas eletrônicos).
      </p>
      <p className="mt-3">
        Por essa razão, a <strong>ABNT NBR 5419:2026</strong> adota o conceito abrangente de{' '}
        <strong>PDA — Proteção contra Descargas Atmosféricas</strong>, que se divide em dois
        grandes pilares complementares:
      </p>

      <div className="my-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-200/90 bg-emerald-50/45 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/25">
          <div className="flex items-center gap-2 font-bold text-emerald-900 dark:text-emerald-200">
            <ShieldAlert className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
            SPDA — Sistema de Proteção contra Descargas Atmosféricas
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Regido pela <strong>Parte 3</strong>. Tem como objetivo reduzir{' '}
            <strong>danos físicos à estrutura</strong> (<Katex tex="D_2" />) e{' '}
            <strong>perigos à vida humana</strong> por choque elétrico (<Katex tex="D_1" />).
            Divide-se em <strong>SPDA Externo</strong> (captação, descidas e aterramento) e{' '}
            <strong>SPDA Interno</strong> (equipotencialização BEP/BEL, distância de segurança{' '}
            <Katex tex="s" /> e medidas contra tensões de toque e passo).
          </p>
        </div>

        <div className="rounded-xl border border-violet-200/90 bg-violet-50/45 p-4 dark:border-violet-900/60 dark:bg-violet-950/25">
          <div className="flex items-center gap-2 font-bold text-violet-900 dark:text-violet-200">
            <Compass className="h-4.5 w-4.5 text-violet-600 dark:text-violet-400" />
            MPS — Medidas de Proteção contra Surtos (LEMP)
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Regidas pela <strong>Parte 4</strong>. Têm como objetivo reduzir{' '}
            <strong>falhas de sistemas elétricos e eletrônicos internos</strong> (
            <Katex tex="D_3" />) causadas pelos impulsos eletromagnéticos das descargas atmosféricas
            (<strong>LEMP</strong>). Envolve Zonas de Proteção contra Raios (<strong>ZPR</strong>),
            aterramento em rede, blindagem espacial/de linhas, roteamento de cabos e{' '}
            <strong>coordenação de DPS</strong> (Classes I, II e III).
          </p>
        </div>
      </div>

      <Callout variant="nota" title="Escopo de aplicação e exclusões" normRef="NBR 5419-1:2026, Seção 1">
        <p>
          A norma aplica-se à elaboração de novos projetos, execuções, reformas ou alterações de uso,
          arquitetura ou instalações elétricas que interfiram na PDA de estruturas (incluindo suas
          instalações, conteúdos e pessoas) e linhas conectadas. <strong>Não se aplica</strong> a:
          sistemas metroferroviários (exceto suas edificações); veículos, aeronaves, embarcações e
          plataformas <em>offshore</em>; e sistemas de geração, transmissão e distribuição de
          energia elétrica externos à estrutura.
        </p>
      </Callout>

      {/* Section 2 */}
      <SectionHeading
        id="mapa-norma"
        title="Como as Partes 1, 2, 3 e 4 se conectam"
        normRef="NBR 5419-1:2026, Introdução e Fig. 1"
      />
      <p>
        As quatro partes da ABNT NBR 5419:2026 formam um sistema lógico fechado: não se escolhe o
        nível de proteção "por intuição" nem se projeta captores antes de quantificar o risco. A
        Parte 1 define a física da ameaça; a Parte 2 calcula os riscos e a frequência de danos para
        determinar <strong>se</strong> e <strong>qual</strong> proteção é necessária; e as Partes 3
        e 4 fornecem os critérios executivos para projetar, instalar e inspecionar as medidas
        definidas pela Parte 2.
      </p>

      <NormMapDiagram onNavigate={(id) => onSelectModule(id)} />

      <DataTable
        title="Resumo estrutural da série ABNT NBR 5419:2026"
        normRef="ABNT NBR 5419:2026 (Partes 1 a 4)"
        headers={['Parte', 'Título oficial (2026)', 'Papel no projeto', 'Principais saídas técnicas']}
        rows={[
          [
            <strong key="p1">Parte 1</strong>,
            'Princípios gerais',
            'Estabelece a física das descargas, definições, fontes (S1–S4), danos (D1–D3), perdas e parâmetros de corrente.',
            'Parâmetros máximos/mínimos por NP (Tabelas 3–5), correntes parciais em linhas (Anexo E) e conceito base de ZPR.',
          ],
          [
            <strong key="p2">Parte 2</strong>,
            'Análise de risco',
            'Quantifica os riscos R1 e R3, a Frequência de Danos F e, opcionalmente, o custo-benefício econômico (R4).',
            'Exigência e classe do SPDA (NP I–IV), classe dos DPS coordenados, blindagem, roteamento e medidas de incêndio/toque.',
          ],
          [
            <strong key="p3">Parte 3</strong>,
            'Danos físicos a estruturas e perigos à vida',
            'Dimensiona o SPDA externo e interno para suportar descargas diretas sem incêndio, centelhamento ou choque.',
            'Captação (Ângulo/Malha/Esfera), descidas, aterramento (l1/re), materiais (Tab. 6–8), BEP, distância s e inspeções (Anexo F).',
          ],
          [
            <strong key="p4">Parte 4</strong>,
            'Sistemas elétricos e eletrônicos internos à estrutura',
            'Protege sistemas sensíveis contra LEMP (campos irradiados e surtos conduzidos) por meio de MPS.',
            'Zoneamento ZPR (0A–2), aterramento em rede (SS/MM), fator de blindagem SF, distância ds e coordenação de DPS (Anexo C normativo).',
          ],
        ]}
      />

      {/* Section 3 */}
      <SectionHeading
        id="fluxo-projeto"
        title="Fluxo completo de um projeto executivo de SPDA e MPS"
        normRef="NBR 5419-2 (Seção 5), 5419-3 (Seção 7.5) e 5419-4 (Seção 9.4)"
      />
      <p>
        Na prática profissional de engenharia elétrica, um projeto executivo defensável em laudo,
        seguro patrimonial ou vistoria do Corpo de Bombeiros segue rigorosamente sete etapas
        sequenciais:
      </p>

      <ol className="my-5 space-y-3">
        {[
          {
            n: '01',
            t: 'Levantamento de dados arquitetônicos, elétricos e ambientais',
            d: 'Dimensões da edificação (L, W, H, saliências), tipo construtivo (armadura contínua/protendida/metálica/madeira), ocupação (pessoas, rotas de fuga), carga de incêndio (q), sistemas internos e criticidade, linhas entrantes (energia, dados, tubulações), resistividade do solo (ρ) e densidade NG oficial do município no Anexo F da NBR 5419-2:2026.',
          },
          {
            n: '02',
            t: 'Análise de Risco (R₁, R₃) e Frequência de Danos (F)',
            d: 'Segmentação em zonas de estudo (ZS) e seções de linha (SL). Cálculo inicial sem proteção. Se R₁ > 10⁻⁵, R₃ > 10⁻⁴ ou F > FT (0,1 ano⁻¹ para críticos; 1 ano⁻¹ para não críticos), introduzem-se medidas de proteção iterativamente até que todos os critérios sejam atendidos.',
          },
          {
            n: '03',
            t: 'Definição da estratégia de PDA e componentes naturais',
            d: 'Decisão entre SPDA isolado ou não isolado; verificação da viabilidade de aproveitamento de cobertura metálica (Tabela 3), pilares de aço ou armaduras de concreto armado (proibido concreto protendido!) e fundações como eletrodo natural.',
          },
          {
            n: '04',
            t: 'Dimensionamento do SPDA Externo (Parte 3)',
            d: 'Posicionamento dos captores (Ângulo de Proteção, Malhas e/ou Esfera Rolante; verificação lateral se H > 60 m), distribuição de descidas e anéis intermediários (Tabela 5), dimensionamento do aterramento (verificação re ≥ l1 ou complementação lr/lv) e seleção de materiais/seções (Tabelas 6–8).',
          },
          {
            n: '05',
            t: 'Dimensionamento do SPDA Interno e Toque/Passo (Parte 3)',
            d: 'Definição do BEP e BELs, seções mínimas de equipotencialização (Tabelas 9–10), cálculo da distância de segurança s (Seção 6.3 e Anexo C) em pontos críticos de cobertura/fachada e medidas contra tensões de toque e passo (Seção 8).',
          },
          {
            n: '06',
            t: 'Projeto das MPS e Coordenação de DPS (Parte 4)',
            d: 'Mapeamento das ZPR (0A, 0B, 1, 2...), topologia de aterramento em rede (SS/MM), rotas e blindagens de cabos, dimensionamento de corrente de impulso I_imp / I_n e verificação da coordenação de tensão UP/F frente a UW (≤ UW, ≤ 0,8·UW ou ≤ 0,5·UW conforme Anexo C normativo).',
          },
          {
            n: '07',
            t: 'Emissão do Memorial de Cálculo, Plantas Executivas e Plano de Inspeções',
            d: 'Compilação da documentação técnica obrigatória (NBR 5419-3, Seção 7.5.3 e NBR 5419-4, Seção 9.4), detalhamento construtivo de conexões, especificações de materiais, ART/RRT e plano de inspeções periódicas (1 ou 3 anos) com ensaio de continuidade (Anexo F).',
          },
        ].map((step) => (
          <li
            key={step.n}
            className="flex list-none gap-3.5 rounded-xl border border-slate-200/80 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/40"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900 font-mono text-xs font-bold text-white dark:bg-slate-100 dark:text-slate-950">
              {step.n}
            </span>
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white">{step.t}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {step.d}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {/* Section 4 */}
      <SectionHeading
        id="mudancas-2026"
        title="Principais mudanças da edição 2026 frente à edição 2015"
        normRef="ABNT NBR 5419:2026 vs. 2015"
      />
      <p>
        A <strong>2ª edição (10.03.2026)</strong> da ABNT NBR 5419 incorporou a revisão internacional
        IEC 62305:2024 e pesquisas nacionais de densidade de raios. Utilizar planilhas antigas de
        2015 produz resultados <strong>não conformes</strong>. Os dez pontos críticos alterados
        estão sintetizados abaixo:
      </p>

      <DataTable
        title="Comparativo normativo — O que mudou na ABNT NBR 5419:2026"
        normRef="NBR 5419-1, -2, -3 e -4:2026"
        headers={['Tema', 'Edição anterior (2015)', 'Edição vigente (2026)', 'Referência exata']}
        rows={[
          [
            <strong>Risco R₂ → Frequência F</strong>,
            'Existia risco R₂ (perda de serviço ao público, RT = 10⁻³).',
            'R₂ foi eliminado e substituído pela Frequência de Danos F (FT = 0,1 ano⁻¹ para sistemas críticos; 1 ano⁻¹ para não críticos).',
            '5419-1 (5.2, 6.2–6.3); 5419-2 (Seção 7)',
          ],
          [
            <strong>Novo fator estrutural rS</strong>,
            'Não existia nas equações de perda L₁.',
            'Introduzido nas Eqs. C.1–C.4: rS = 2 (estrutura simples: madeira/alvenaria simples) e rS = 1 (robusta: metálica/concreto armado).',
            '5419-2, Anexo C (Tab. C.1 e C.7)',
          ],
          [
            <strong>Cálculo direto de PMS</strong>,
            'Obtido via tabela escalonada a partir de KMS.',
            'Fórmula analítica direta: PMS = (KS1 × KS2 × KS3 × KS4)².',
            '5419-2, Anexo B (Eq. B.4)',
          ],
          [
            <strong>Densidade NG obrigatória</strong>,
            'Mapas isoceráunicos / mapa isolinhas de 2015.',
            'Anexo F normativo (DISSM/INPE + UFMT, 16 classes de 2 a 32 raios/km²/ano por município — Tabela F.1). Apenas estes valores podem ser usados.',
            '5419-2, A.1.3 e Anexo F (Tab. F.1)',
          ],
          [
            <strong>Extinção de "Tipo A / Tipo B"</strong>,
            'Arranjos de aterramento classificados em Tipo A (hastes) e Tipo B (anel).',
            'Nomenclatura removida! Estabelecida ordem preferencial: (a) fundações interligadas → (b) fundações isoladas → (c) anel fechado. Hastes são estritamente complementares.',
            '5419-3, Seção 5.5.2.1 e Nota 1',
          ],
          [
            <strong>Medição ôhmica em inspeção</strong>,
            'Frequentemente exigida na prática de campo.',
            'A norma explicita que NÃO é necessária medição de resistência ôhmica nas inspeções (resistência é estimada em projeto); o foco da inspeção é continuidade elétrica (Anexo F).',
            '5419-3, Seções 5.5.1.2, 7.1.4 e Anexo F',
          ],
          [
            <strong>Seção mínima de cobre</strong>,
            'Captação 35 mm² e descidas 16 mm² em cobre.',
            'Unificada para 35 mm² em cobre tanto na captação quanto nas descidas (50 mm² enterrado no solo).',
            '5419-3, Tabelas 7 e 8',
          ],
          [
            <strong>Concreto protendido</strong>,
            'Regras restritivas esparsas.',
            'Proibição explícita do uso de armaduras protendidas como componente natural de captação ou descida.',
            '5419-3, 5.3.2.16.6 e 5.4.5.2',
          ],
          [
            <strong>Anexo C (Parte 4) normativo</strong>,
            'Informativo na edição anterior.',
            'Passa a ser NORMATIVO para seleção e coordenação de DPS, incluindo critério rigoroso UP/F ≤ 0,5·UW para sistemas críticos (≤ 10 m).',
            '5419-4, Anexo C (C.2.1.9-c)',
          ],
          [
            <strong>Sistemas fotovoltaicos</strong>,
            'Sem referência dedicada a DPS CC FV.',
            'Incorpora referências normativas ABNT NBR IEC 61643-31 e 61643-32 para DPS em corrente contínua fotovoltaica.',
            '5419-4, Seção 2 e Anexo C',
          ],
        ]}
      />

      {/* Section 5 */}
      <SectionHeading
        id="fontes-normativas"
        title="Base normativa mapeada neste guia"
        normRef="Fonte Única da Verdade"
      />
      <p>
        Todo o conteúdo técnico, tabelas e calculadoras deste site foi auditado diretamente nos
        quatro documentos oficiais presentes no diretório do projeto:
      </p>

      <div className="my-5 grid gap-3 sm:grid-cols-2">
        {[
          {
            code: 'ABNT NBR 5419-1:2026',
            title: 'Proteção contra descargas atmosféricas — Parte 1: Princípios gerais',
            meta: '2ª edição · 10.03.2026 · 75 páginas',
          },
          {
            code: 'ABNT NBR 5419-2:2026',
            title: 'Proteção contra descargas atmosféricas — Parte 2: Análise de risco',
            meta: '2ª edição · 10.03.2026 · 258 páginas (incl. Anexo F municipal)',
          },
          {
            code: 'ABNT NBR 5419-3:2026',
            title: 'Proteção contra descargas atmosféricas — Parte 3: Danos físicos a estruturas e perigos à vida',
            meta: '2ª edição · 10.03.2026 · 87 páginas (incl. Anexos A–F)',
          },
          {
            code: 'ABNT NBR 5419-4:2026',
            title: 'Proteção contra descargas atmosféricas — Parte 4: Sistemas elétricos e eletrônicos internos à estrutura',
            meta: '2ª edição · 10.03.2026 · 95 páginas (incl. Anexo C normativo)',
          },
        ].map((doc) => (
          <div
            key={doc.code}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50"
          >
            <BookMarked className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                  {doc.code}
                </span>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              </div>
              <div className="mt-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                {doc.title}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {doc.meta}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Callout variant="dica" title="Como navegar e usar este manual">
        <p>
          Use o atalho <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700 dark:bg-slate-900">Ctrl K</kbd>{' '}
          a qualquer momento para pesquisar instantaneamente qualquer símbolo ou regra (como{' '}
          <code>Ks1</code>, <code>AD</code>, <code>esfera rolante</code>, <code>l1</code>,{' '}
          <code>BEP</code> ou <code>UP/F</code>). Se quiser ir direto à prática, o{' '}
          <button
            type="button"
            onClick={() => onSelectModule('modulo-4')}
            className="inline-flex items-center gap-1 font-semibold text-blue-700 underline decoration-blue-400 underline-offset-2 hover:text-blue-900 dark:text-blue-300"
          >
            <FileCheck2 className="h-3.5 w-3.5" />
            Módulo 4 (Memorial de Cálculo)
          </button>{' '}
          traz um exemplo numérico completo e auditado de ponta a ponta.
        </p>
      </Callout>
    </article>
  )
}
