import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { NG_SAMPLE_CITIES } from '../data/ngSample'
import { ExposureAreaCalc } from '../components/calculators/ExposureAreaCalc'
import { PmsCalculator } from '../components/calculators/PmsCalculator'
import { RiskFlowchartDiagram } from '../components/diagrams/RiskFlowchartDiagram'
import { Callout } from '../components/ui/Callout'
import { DataTable } from '../components/ui/DataTable'
import { Math as Katex } from '../components/ui/Math'
import { NormBadge } from '../components/ui/NormBadge'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TermCard, TermList } from '../components/ui/TermCard'

export function Module2RiskAnalysis() {
  const [ngQuery, setNgQuery] = useState('')

  const filteredCities = useMemo(() => {
    const q = ngQuery
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()
    if (!q) return NG_SAMPLE_CITIES
    return NG_SAMPLE_CITIES.filter((c) => {
      const text = `${c.cidade} ${c.uf} ${c.ng}`
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
      return text.includes(q)
    })
  }, [ngQuery])

  return (
    <article className="doc-prose">
      <header className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-amber-300 dark:bg-slate-100 dark:text-slate-950">
            MÓDULO 02
          </span>
          <NormBadge>ABNT NBR 5419-2:2026 (2ª Edição)</NormBadge>
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Análise de Risco e Frequência de Danos — Termo por Termo
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Explicação individual e separada de <strong>cada símbolo, área, evento, probabilidade,
          fator de perda, componente de risco e frequência de danos</strong> da{' '}
          <strong>ABNT NBR 5419-2:2026</strong>, acompanhada de{' '}
          <strong>todas as 31 tabelas normativas e informativas separadas</strong> (Tabelas 1 a 7,
          A.1–A.4, B.1–B.9, C.1–C.9 e D.1–D.2), consulta à Tabela F.1 (<Katex tex="N_G" />) e duas
          calculadoras interativas.
        </p>
      </header>

      {/* ================================================================
          2.1 ESTRUTURA, ZONAS E MATRIZ DE RISCO (TABELAS 1, 2 E 3)
      ================================================================ */}
      <SectionHeading
        id="estrutura-zonas"
        title="Definição da estrutura, linhas, zonas de estudo (ZS) e Tabelas 1 a 3"
        normRef="NBR 5419-2:2026, Seções 3, 4, 5.1, 6.2 e Tabelas 1, 2 e 3"
      />
      <p>
        Antes de iniciar qualquer cálculo, o projetista define os limites físicos da estrutura,
        todas as linhas condutivas entrantes/saintes e eventuais estruturas adjacentes conectadas.
        Entenda separadamente os elementos de modelagem:
      </p>

      <TermList>
        <TermCard
          id="term-zs"
          symbol={<Katex tex="Z_S" />}
          title="Zona de estudo em uma estrutura"
          category="arquitetura"
          normRef="NBR 5419-1:2026, 3.136 / NBR 5419-2:2026, 6.2"
          meaning="Subdivisão interna (ou externa) da estrutura com características homogêneas, na qual apenas um conjunto único de parâmetros (rt, rp, rf, hz, blindagem, ocupação e sistemas internos) entra no cálculo das componentes de risco."
          howToGet="A estrutura pode ser modelada como zona única (adotando-se os piores parâmetros de forma conservadora) ou dividida em zonas ZS sempre que variarem o tipo de piso/solo, a compartimentação/carga de incêndio, a blindagem espacial, a ocupação (nz/nt, tz) ou os equipamentos."
          whenApplies="O risco total da estrutura é a soma dos riscos calculados para cada zona ZS."
        />
        <TermCard
          id="term-sl"
          symbol={<Katex tex="S_L" />}
          title="Trecho (seção) de uma linha elétrica"
          category="arquitetura"
          normRef="NBR 5419-1:2026, 3.128 / NBR 5419-2:2026, 6.3"
          meaning="Segmento de uma linha de energia ou sinal com características homogêneas (aérea ou enterrada, rural/suburbana/urbana, blindada ou não). Se uma linha muda de condição no percurso até o primeiro nó, divide-se em trechos SL."
          howToGet="Calculam-se NL e NI para cada trecho SL separadamente e somam-se as parcelas correspondentes."
        />
        <TermCard
          id="term-no-adj"
          symbol="Nó / Adj."
          title="Nó de linha e estrutura adjacente conectada"
          category="arquitetura"
          normRef="NBR 5419-1:2026, 3.91 / NBR 5419-2:2026, A.2 e A.4"
          meaning="Nó é o ponto a partir do qual a propagação de surtos na linha torna-se desprezível (ex.: transformador AT/BT, subestação, multiplexador ou equipamento xDSL). Estrutura adjacente é outra edificação interligada à principal por linha metálica, cujas descargas diretas (NDJ) podem injetar surtos na estrutura estudada."
        />
      </TermList>

      <Callout
        variant="nota"
        title="Quando é permitido analisar apenas parte de uma estrutura?"
        normRef="NBR 5419-2:2026, Anexo A.2.2.1"
      >
        <p>
          Uma fração da edificação (como uma loja em centro comercial ou um galpão geminado) só pode
          ser analisada separadamente se cumprir <strong>simultaneamente 4 condições</strong>: (1)
          ocupar volume vertical separado completo da fundação à cobertura; (2) não possuir risco de
          explosão; (3) possuir paredes corta-fogo com <strong>TRRF ≥ 120 min</strong> separando-a
          das demais partes; e (4) todas as linhas compartilhadas possuírem <strong>DPS</strong> na
          entrada da fração analisada.
        </p>
      </Callout>

      <DataTable
        id="tab-p2-1"
        title="Tabela 1 (Parte 2) — Fontes de danos, tipos de danos e tipos de perdas de acordo com o ponto de impacto"
        normRef="NBR 5419-2:2026, Tabela 1 (p. 22)"
        compact
        headers={['Ponto de impacto', 'Fonte de danos', 'Tipo de danos', 'Tipo de perdas']}
        rows={[
          ['Descarga na estrutura', <strong>S1</strong>, 'D1', 'L1'],
          ['Descarga na estrutura', <strong>S1</strong>, 'D2', 'L1, L3'],
          ['Descarga na estrutura', <strong>S1</strong>, 'D3', 'L1ᵃ'],
          ['Descarga próximo da estrutura', <strong>S2</strong>, 'D3', 'L1ᵃ'],
          ['Descarga na linha elétrica', <strong>S3</strong>, 'D1', 'L1'],
          ['Descarga na linha elétrica', <strong>S3</strong>, 'D2', 'L1, L3'],
          ['Descarga na linha elétrica', <strong>S3</strong>, 'D3', 'L1ᵃ'],
          ['Descarga próximo da linha elétrica', <strong>S4</strong>, 'D3', 'L1ᵃ'],
        ]}
        footnote="Nota a (Tabela 1): Somente para estruturas com risco de explosão ou estruturas onde falhas de sistemas internos podem imediatamente colocar em risco a vida humana."
      />

      <DataTable
        id="tab-p2-2"
        title="Tabela 2 (Parte 2) — Componentes de risco a serem considerados para cada tipo de perda em uma estrutura"
        normRef="NBR 5419-2:2026, Tabela 2 (p. 25)"
        compact
        headers={['Risco', 'RA (S1)', 'RB (S1)', 'RC (S1)', 'RM (S2)', 'RU (S3)', 'RV (S3)', 'RW (S3)', 'RZ (S4)']}
        rows={[
          [<strong><Katex tex="R_1" /> (Vida humana)</strong>, '*', '*', '*ᵃ', '*ᵃ', '*', '*', '*ᵃ', '*ᵃ'],
          [<strong><Katex tex="R_3" /> (Patrimônio cultural)</strong>, '—', '*', '—', '—', '—', '*', '—', '—'],
        ]}
        footnote="Nota a (Tabela 2): Somente para estruturas com risco de explosão ou outras estruturas em que a falha dos sistemas internos imediatamente possa colocar em risco a vida humana ou o meio ambiente."
      />

      <DataTable
        id="tab-p2-3"
        title="Tabela 3 (Parte 2) — Fatores que influenciam as componentes de risco"
        normRef="NBR 5419-2:2026, Tabela 3 (p. 26)"
        compact
        headers={['Característica ou medida de proteção', 'RA', 'RB', 'RC', 'RM', 'RU', 'RV', 'RW', 'RZ']}
        rows={[
          ['Área de exposição equivalente', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'X'],
          ['Resistividade da superfície do solo', 'X', '', '', '', '', '', '', ''],
          ['Resistividade do piso', 'X', '', '', '', 'X', '', '', ''],
          ['Restrições físicas, isolação impulsiva, avisos visíveis, malha de solo', 'X', '', '', '', 'X', '', '', ''],
          ['SPDA', 'X', 'X', 'X', 'Xᵃ', 'Xᵇ', 'Xᶜ', '', ''],
          ['Ligação equipotencial por DPS classe I', 'X', 'X', '', '', 'X', 'X', '', ''],
          ['Interfaces isolantes', '', '', 'Xᶜ', 'Xᶜ', 'X', 'X', 'X', 'X'],
          ['Sistema coordenado de DPS', '', '', 'X', 'X', '', '', 'X', 'X'],
          ['Blindagem espacial', '', '', 'X', 'X', '', '', '', ''],
          ['Blindagem de linhas elétricas externas', '', '', '', '', 'X', 'X', 'X', 'X'],
          ['Blindagem de linhas elétricas internas', '', '', 'X', 'X', '', '', '', ''],
          ['Roteamento das linhas elétricas', '', '', 'X', 'X', '', '', '', ''],
          ['Sistema de equipotencialização', '', '', 'X', '', '', '', '', ''],
          ['Sistemas de combate a incêndio', '', 'X', '', '', '', 'X', '', ''],
          ['Nível de pânico e dificuldade de evacuação', '', 'X', '', '', '', 'X', '', ''],
          ['Tensão suportável nominal de impulso (UW)', '', '', 'X', 'X', 'X', 'X', 'X', 'X'],
        ]}
        footnote="Notas (Tabela 3): (a) Somente para SPDA externo pelo método das malhas com módulos inferiores a 5 m; (b) Devido às ligações equipotenciais por DPS classe I; (c) Somente se elas pertencerem ao equipamento."
      />

      {/* ================================================================
          2.2 DENSIDADE NG (ANEXO F NORMATIVO)
      ================================================================ */}
      <SectionHeading
        id="densidade-ng"
        title="Coleta de NG — Densidade de descargas atmosféricas (Anexo F)"
        normRef="NBR 5419-2:2026, A.1.3 e Anexo F (Normativo, Tabela F.1)"
      />
      <TermList>
        <TermCard
          id="term-ng"
          symbol={<Katex tex="N_G" />}
          title="Densidade de descargas atmosféricas para a terra"
          category="evento"
          unit="raios/(km²·ano)"
          normRef="NBR 5419-2:2026, A.1.3 e Anexo F (F.1.1 / Tabela F.1)"
          meaning="Número médio anual de descargas atmosféricas nuvem-terra por quilômetro quadrado no município da obra. É o multiplicador climático primário de todos os eventos perigosos (ND, NDJ, NM, NL e NI)."
          howToGet="Uso OBRIGATÓRIO da Tabela F.1 (Anexo F normativo, pp. 82–256), produzida pelo DISSM/INPE + UFMT (LIS/TRMM 1998–2013 + Brasil DAT 2018–2022, grade IDW 12,5×12,5 km), com 16 classes pares de 2 a 32 raios/(km²·ano) (e 0 para Fernando de Noronha/PE)."
          whenApplies="Na edição 2026, não é mais permitido estimar NG por mapas isoceráunicos antigos (Td): somente os valores oficiais da Tabela F.1 são aceitos."
        />
      </TermList>

      {/* Interactive NG Sample Lookup */}
      <div className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900/50">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/90 px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
          <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            Consulta rápida — Amostra de municípios (Tabela F.1)
          </span>
          <NormBadge>NBR 5419-2:2026, Tabela F.1 (pp. 82–256)</NormBadge>
        </div>
        <div className="p-4">
          <div className="relative mb-3">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={ngQuery}
              onChange={(e) => setNgQuery(e.target.value)}
              placeholder="Filtrar por cidade ou UF (ex.: Campinas, SP, Manaus, Recife)..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <div className="grid max-h-56 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3 md:grid-cols-4">
            {filteredCities.map((c) => (
              <div
                key={`${c.cidade}-${c.uf}`}
                className="flex items-center justify-between rounded-lg border border-slate-200/80 bg-slate-50/70 px-2.5 py-2 text-xs dark:border-slate-800 dark:bg-slate-950/60"
              >
                <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                  {c.cidade}/{c.uf}
                </span>
                <span className="ml-2 shrink-0 rounded bg-blue-100 px-1.5 py-0.5 font-mono text-[11px] font-bold text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                  {c.ng}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            Amostra verificada de 40 capitais e polos regionais extraída da Tabela F.1. Para
            qualquer outro dos 5.570 municípios brasileiros, consultar a lista integral em{' '}
            <strong>ABNT NBR 5419-2:2026, Anexo F, Tabela F.1 (pp. 82–256)</strong>.
          </p>
        </div>
      </div>

      {/* ================================================================
          2.3 ÁREAS DE EXPOSIÇÃO, EVENTOS ANUAIS E TABELAS A.1–A.4
      ================================================================ */}
      <SectionHeading
        id="areas-eventos"
        title="Áreas de exposição (AD, AM, AL, AI), eventos anuais (ND–NI) e Tabelas A.1 a A.4"
        normRef="NBR 5419-2:2026, Anexo A (Eq. A.1–A.10 e Tabelas A.1, A.2, A.3 e A.4)"
      />
      <p>
        Abaixo estão explicados separadamente <strong>todas as áreas de exposição equivalente</strong>,{' '}
        <strong>todos os números anuais de eventos perigosos</strong> e{' '}
        <strong>todos os quatro fatores de correção do Anexo A</strong>, seguidos de cada tabela
        normativa em separado:
      </p>

      <h3 className="mt-6 mb-2 text-base font-bold text-slate-900 dark:text-slate-100">
        Áreas de exposição equivalente (<Katex tex="A_D, A'_D, A_{DJ}, A_M, A_L, A_I" />) e <Katex tex="L_L" />
      </h3>
      <TermList>
        <TermCard
          id="term-ad"
          symbol={<Katex tex="A_D" />}
          title="Área de exposição equivalente para descarga direta na estrutura"
          category="area"
          unit="m²"
          normRef="NBR 5419-2:2026, A.2.1, Eq. A.1"
          formula={<Katex tex="A_D = L \cdot W + 2(3H)(L + W) + \pi(3H)^2" />}
          meaning="Projeção horizontal da área do solo equivalente que possui a mesma taxa média anual de descargas que a estrutura de comprimento L, largura W e altura H (traçando uma linha inclinada 1:3 a partir do topo ao redor do perímetro)."
          whenApplies="Para estruturas de formato complexo/irregular, pode-se traçar o contorno 3H graficamente ou envolver a planta no menor retângulo (L, W, H_máx) de forma conservadora."
        />
        <TermCard
          id="term-ad-linha"
          symbol={<Katex tex="A'_D" />}
          title="Área de exposição equivalente devido a saliência no topo (HP)"
          category="area"
          unit="m²"
          normRef="NBR 5419-2:2026, A.2.1, Eq. A.2"
          formula={<Katex tex="A'_D = \pi(3H_P)^2 \qquad \Longrightarrow \qquad A_{D,\text{adotado}} = \max(A_{D,\text{mín}},\,A'_D)" />}
          meaning="Quando a cobertura possui uma proeminência elevada (ex.: caixa d'água, casa de máquinas, chaminé ou mastro de altura total HP a partir do solo), verifica-se se o círculo de raio 3·HP supera a área da base da estrutura."
        />
        <TermCard
          id="term-adj"
          symbol={<Katex tex="A_{DJ}" />}
          title="Área de exposição equivalente da estrutura adjacente conectada"
          category="area"
          unit="m²"
          normRef="NBR 5419-2:2026, A.2.1 / Fig. A.5"
          formula={<Katex tex="A_{DJ} = L_J \cdot W_J + 2(3H_J)(L_J + W_J) + \pi(3H_J)^2" />}
          meaning="Área de captação de outra edificação (com dimensões LJ, WJ, HJ) interligada à estrutura analisada por uma linha elétrica ou tubulação metálica (ex.: guarita ou galpão vizinho alimentado do mesmo quadro)."
          whenApplies="Se não houver estrutura adjacente conectada na extremidade da linha, ADJ = 0 (e NDJ = 0)."
        />
        <TermCard
          id="term-am"
          symbol={<Katex tex="A_M" />}
          title="Área de exposição equivalente para descargas próximas à estrutura (S2)"
          category="area"
          unit="m²"
          normRef="NBR 5419-2:2026, A.3, Eq. A.5"
          formula={<Katex tex="A_M = 2 \cdot 500 \cdot (L + W) + \pi \cdot 500^2" />}
          meaning="Área ao redor da estrutura até uma distância de 500 m de seu perímetro onde descargas no solo irradiam campos magnéticos suficientes para induzir falhas (D3) nos sistemas internos."
          whenApplies="Note que AM depende apenas de L e W (não depende de H) e possui termo base mínimo π·500² ≈ 785.398 m²."
        />
        <TermCard
          id="term-ll"
          symbol={<Katex tex="L_L" />}
          title="Comprimento da linha externa conectada (até o primeiro nó)"
          category="area"
          unit="m"
          normRef="NBR 5419-2:2026, A.4"
          meaning="Extensão física da linha elétrica de energia ou sinal desde a entrada da estrutura até o primeiro nó (transformador, subestação, armário de telecomunicações ou estrutura adjacente), limitada tipicamente a 1 000 m."
          howToGet="Quando o comprimento real LL for desconhecido, a norma determina assumir LL = 1 000 m."
        />
        <TermCard
          id="term-al"
          symbol={<Katex tex="A_L" />}
          title="Área de exposição equivalente para descargas diretas na linha (S3)"
          category="area"
          unit="m²"
          normRef="NBR 5419-2:2026, A.4, Eq. A.7 e Tab. A.2 Nota 1"
          formula={<Katex tex="A_L = 40 \cdot L_L \qquad (\text{ou } A_L = 0{,}6\sqrt{\rho}\cdot L_L \text{ para trecho enterrado com } \rho > 400\ \Omega\cdot\text{m})" />}
          meaning="Faixa de captação equivalente ao longo da linha externa sujeita a impactos diretos (S3), considerando distância lateral de atração de 20 m para cada lado (largura total 40 m)."
        />
        <TermCard
          id="term-ai"
          symbol={<Katex tex="A_I" />}
          title="Área de exposição equivalente para descargas próximas à linha (S4)"
          category="area"
          unit="m²"
          normRef="NBR 5419-2:2026, A.5, Eq. A.9"
          formula={<Katex tex="A_I = 4\,000 \cdot L_L" />}
          meaning="Faixa lateral de 2 000 m de cada lado ao longo do comprimento LL da linha externa na qual descargas no solo induzem sobretensões conduzidas (S4) até a estrutura."
        />
      </TermList>

      <h3 className="mt-6 mb-2 text-base font-bold text-slate-900 dark:text-slate-100">
        Número médio anual de eventos perigosos (<Katex tex="N_D, N_{DJ}, N_M, N_L, N_I" />)
      </h3>
      <TermList>
        <TermCard
          id="term-nd"
          symbol={<Katex tex="N_D" />}
          title="Número anual de descargas atmosféricas diretas na estrutura (S1)"
          category="evento"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, A.2, Eq. A.3"
          formula={<Katex tex="N_D = N_G \cdot A_D \cdot C_D \cdot 10^{-6}" />}
          meaning="Frequência média anual esperada de impactos diretos sobre a edificação estudada. Alimenta os riscos RA, RB, RC e as frequências FB, FC."
        />
        <TermCard
          id="term-ndj"
          symbol={<Katex tex="N_{DJ}" />}
          title="Número anual de descargas diretas na estrutura adjacente (S3)"
          category="evento"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, A.2, Eq. A.4"
          formula={<Katex tex="N_{DJ} = N_G \cdot A_{DJ} \cdot C_{DJ} \cdot C_T \cdot 10^{-6}" />}
          meaning="Número anual de descargas sobre uma estrutura vizinha que se propagam até a estrutura analisada através da linha interligada. Soma-se diretamente a NL em RU, RV, RW, FV e FW."
        />
        <TermCard
          id="term-nm"
          symbol={<Katex tex="N_M" />}
          title="Número anual de descargas próximas à estrutura (S2)"
          category="evento"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, A.3, Eq. A.6"
          formula={<Katex tex="N_M = N_G \cdot A_M \cdot 10^{-6}" />}
          meaning="Frequência anual de descargas no entorno (até 500 m) que geram campos eletromagnéticos indutores sobre a estrutura. Alimenta RM e FM."
        />
        <TermCard
          id="term-nl"
          symbol={<Katex tex="N_L" />}
          title="Número anual de descargas diretas em uma linha conectada (S3)"
          category="evento"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, A.4, Eq. A.8"
          formula={<Katex tex="N_L = N_G \cdot A_L \cdot C_I \cdot C_E \cdot C_T \cdot 10^{-6}" />}
          meaning="Frequência anual de impactos diretos ao longo da linha externa conectada. Alimenta RU, RV, RW, FV e FW."
        />
        <TermCard
          id="term-ni"
          symbol={<Katex tex="N_I" />}
          title="Número anual de descargas próximas a uma linha conectada (S4)"
          category="evento"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, A.5, Eq. A.10"
          formula={<Katex tex="N_I = N_G \cdot A_I \cdot C_I \cdot C_E \cdot C_T \cdot 10^{-6}" />}
          meaning="Frequência anual de descargas nas proximidades da linha externa que induzem surtos conduzidos. Alimenta RZ e FZ."
        />
      </TermList>

      <h3 className="mt-6 mb-2 text-base font-bold text-slate-900 dark:text-slate-100">
        Fatores de correção do Anexo A (<Katex tex="C_D, C_I, C_T, C_E" />) e Tabelas A.1 a A.4 separadas
      </h3>
      <TermList columns={2}>
        <TermCard
          id="term-cd"
          symbol={<Katex tex="C_D / C_{DJ}" />}
          title="Fator de localização relativa da estrutura"
          category="fator"
          unit="adimensional"
          normRef="NBR 5419-2:2026, Tabela A.1 (p. 47)"
          meaning="Quantifica o efeito de blindagem natural ou exposição topográfica exercido pelos objetos e relevo do entorno (de 0,25 cercada por objetos muito mais altos até 2 no topo de colina/monte)."
        />
        <TermCard
          id="term-ci"
          symbol={<Katex tex="C_I" />}
          title="Fator de instalação da linha elétrica"
          category="fator"
          unit="adimensional"
          normRef="NBR 5419-2:2026, Tabela A.2 (p. 49)"
          meaning="Reflete se o trecho da linha externa é aéreo (1), enterrado no solo (0,5) ou totalmente enterrado dentro dos limites de uma malha de aterramento conforme NBR 5419-4 (0,01)."
        />
        <TermCard
          id="term-ct"
          symbol={<Katex tex="C_T" />}
          title="Fator do tipo de linha elétrica"
          category="fator"
          unit="adimensional"
          normRef="NBR 5419-2:2026, Tabela A.3 (p. 49)"
          meaning="Atenua os surtos quando existe transformador de alta/baixa tensão (AT/BT) com enrolamentos eletricamente separados entre a linha AT e a estrutura (0,2), contra 1 para BT ou linhas de sinal."
        />
        <TermCard
          id="term-ce"
          symbol={<Katex tex="C_E" />}
          title="Fator ambiental ao redor da linha elétrica"
          category="fator"
          unit="adimensional"
          normRef="NBR 5419-2:2026, Tabela A.4 (p. 49)"
          meaning="Quantifica a blindagem natural oferecida pelas edificações existentes ao redor do traçado externo da linha (1 rural, 0,5 suburbano, 0,1 urbano e 0,01 urbano com prédios > 20 m)."
        />
      </TermList>

      <DataTable
        id="tab-p2-a1"
        title="Tabela A.1 (Parte 2) — Fator de localização da estrutura CD e CDJ"
        normRef="NBR 5419-2:2026, Anexo A, Tabela A.1 (p. 47)"
        compact
        headers={['Localização relativa', 'CD e CDJ']}
        rows={[
          ['Estrutura cercada por objetos significativamente mais altos', <strong>0,25</strong>],
          ['Estrutura cercada por objetos da mesma altura ou ligeiramente mais baixos', <strong>0,5</strong>],
          ['Estrutura isolada: nenhum outro objeto nas vizinhanças ou cercada por objetos significativamente mais baixos', <strong>1</strong>],
          ['Estrutura isolada no topo de uma colina ou monte', <strong>2</strong>],
        ]}
      />

      <DataTable
        id="tab-p2-a2"
        title="Tabela A.2 (Parte 2) — Fator de instalação da linha elétrica CI"
        normRef="NBR 5419-2:2026, Anexo A, Tabela A.2 (p. 49)"
        compact
        headers={['Instalação da linha elétrica no trecho considerado', 'CI']}
        rows={[
          ['Aéreo', <strong>1</strong>],
          ['Enterrado', <strong>0,5</strong>],
          ['Trecho da linha enterrado e instalado, ao longo de LL, no interior dos limites de um eletrodo de aterramento em malha (NBR 5419-4:2026, 5.2)', <strong>0,01</strong>],
        ]}
        footnote={
          <div className="space-y-1">
            <div><strong>NOTA 1:</strong> O fator da Tabela A.2 baseia-se em <Katex tex="\rho = 400\ \Omega\cdot\text{m}" />. Para trechos enterrados em solos com <Katex tex="\rho > 400\ \Omega\cdot\text{m}" />, deve-se usar <Katex tex="A_L = 0{,}6 \times \sqrt{\rho} \times L_L" />.</div>
            <div><strong>NOTA 2:</strong> Mais informações sobre <Katex tex="A_L" /> para linhas de sinal na Recomendação ITU-T K.47.</div>
          </div>
        }
      />

      <DataTable
        id="tab-p2-a3"
        title="Tabela A.3 (Parte 2) — Fator do tipo de linha elétrica CT"
        normRef="NBR 5419-2:2026, Anexo A, Tabela A.3 (p. 49)"
        compact
        headers={['Tipo de linha elétrica no trecho considerado', 'CT']}
        rows={[
          ['Linha elétrica de energia em BT ou sinal', <strong>1</strong>],
          ['Linha elétrica de energia em AT (com transformador AT/BT com enrolamentos eletricamente separados)', <strong>0,2</strong>],
        ]}
        footnote="NOTA: Este fator aplica-se tanto a transformadores localizados no interior da estrutura quanto a transformadores instalados nos trechos externos da linha."
      />

      <DataTable
        id="tab-p2-a4"
        title="Tabela A.4 (Parte 2) — Fator ambiental da linha elétrica CE"
        normRef="NBR 5419-2:2026, Anexo A, Tabela A.4 (p. 49)"
        compact
        headers={['Ambiente', 'CE']}
        rows={[
          ['Rural', <strong>1</strong>],
          ['Suburbano', <strong>0,5</strong>],
          ['Urbano', <strong>0,1</strong>],
          ['Urbano com estruturas acima de 20 m de altura', <strong>0,01</strong>],
        ]}
      />

      <SectionHeading
        id="calc-areas"
        level={3}
        title="Calculadora interativa: Áreas de exposição e eventos perigosos"
        normRef="NBR 5419-2:2026, Anexo A"
      />
      <ExposureAreaCalc />

      {/* ================================================================
          2.4 PROBABILIDADES DE DANO (PA A PZ) E TABELAS B.1–B.9
      ================================================================ */}
      <SectionHeading
        id="fatores-probabilidade"
        title="Fatores de probabilidade (PA a PZ) e Tabelas B.1 a B.9 — termo por termo"
        normRef="NBR 5419-2:2026, Anexo B (Eq. B.1–B.11 e Tabelas B.1 a B.9)"
      />
      <p>
        Dado que um evento perigoso ocorreu (<Katex tex="N_X" />), cada probabilidade{' '}
        <Katex tex="P_X" /> (entre 0 e 1) mede a chance de o evento efetivamente causar o dano
        associado. A seguir, <strong>cada probabilidade e cada subfator do Anexo B</strong> é
        explicado separadamente, seguido de <strong>todas as 9 tabelas B.1 a B.9 individuais</strong>:
      </p>

      <TermList>
        <TermCard
          id="term-pa"
          symbol={<Katex tex="P_A" />}
          title="Probabilidade de choque elétrico em seres vivos por descarga na estrutura (S1 → D1)"
          category="probabilidade"
          unit="0 a 1"
          normRef="NBR 5419-2:2026, B.2, Eq. B.1"
          formula={<Katex tex="P_A = P_{TA} \cdot P_B" />}
          meaning="Probabilidade de um impacto direto na estrutura gerar tensões de toque ou passo letais/perigosas nas imediações das descidas."
          howToGet="Produto de PTA (Tabela B.1 — medidas de proteção contra choque) por PB (Tabela B.2 — nível do SPDA)."
        />
        <TermCard
          id="term-pta"
          symbol={<Katex tex="P_{TA}" />}
          title="Fator de probabilidade associado às medidas adicionais contra toque/passo (S1)"
          category="fator"
          unit="0 a 1"
          normRef="NBR 5419-2:2026, Tabela B.1 (p. 52)"
          meaning="Quantifica a eficácia de avisos (10⁻¹), isolação 3 mm XLPE (10⁻², só toque), malha de equipotencialização do solo (10⁻², só passo), descidas naturais metálicas/concreto armado (10⁻³) ou restrições físicas fixas (0)."
          whenApplies="Se mais de uma medida independente for adotada simultaneamente, PTA é o produto dos fatores individuais (B.2.2)."
        />
        <TermCard
          id="term-pb"
          symbol={<Katex tex="P_B" />}
          title="Probabilidade de danos físicos por descarga direta na estrutura (S1 → D2)"
          category="probabilidade"
          unit="0,001 a 1"
          normRef="NBR 5419-2:2026, B.3 / Tabela B.2 (p. 53)"
          meaning="Probabilidade de um raio direto na estrutura causar incêndio, explosão ou destruição mecânica. É o fator diretamente reduzido pela instalação do SPDA."
          howToGet="Tabela B.2: 1 (sem SPDA); 0,2 (NP IV); 0,1 (NP III); 0,05 (NP II); 0,02 (NP I); 0,01 (captação NP I + descida natural contínua); 0,001 (cobertura metálica natural + descida natural contínua)."
        />
        <TermCard
          id="term-pc"
          symbol={<Katex tex="P_C" />}
          title="Probabilidade de falha de sistemas internos por descarga na estrutura (S1 → D3)"
          category="probabilidade"
          unit="0 a 1"
          normRef="NBR 5419-2:2026, B.4, Eq. B.2 e Seção 6.6 Eq. 12"
          formula={<Katex tex="P_C = P_{SPD} \cdot C_{LD} \qquad | \qquad \text{Vários sistemas: } P_C = 1 - \prod_i (1 - P_{Ci})" />}
          meaning="Probabilidade de uma descarga direta na estrutura danificar sistemas elétricos/eletrônicos internos por sobretensões conduzidas/induzidas."
          howToGet="Produto de PSPD (Tabela B.3) por CLD (Tabela B.4). Quando há múltiplos sistemas internos (energia + dados + alarme) na zona, combinar pela Equação 12."
        />
        <TermCard
          id="term-pspd"
          symbol={<Katex tex="P_{SPD}" />}
          title="Probabilidade de falha de um sistema coordenado de DPS"
          category="fator"
          unit="0,001 a 1"
          normRef="NBR 5419-2:2026, Tabela B.3 (p. 54)"
          meaning="Mede a eficácia do sistema coordenado de DPS (Classes I + II + III conforme Parte 4) na redução das falhas D3 (PC, PM, PW e PZ)."
          howToGet="Tabela B.3: 1 (sem DPS coordenado); 0,05 (NP III–IV); 0,02 (NP II); 0,01 (NP I); 0,005 a 0,001 (melhor que NP I)."
          whenApplies="Nota 1 da Tab. B.3: para reduzir PC (S1), o DPS coordenado só é efetivo se a estrutura possuir SPDA ou estrutura metálica/concreto armado contínuo."
        />
        <TermCard
          id="term-cld-cli"
          symbol={<Katex tex="C_{LD} / C_{LI}" />}
          title="Fatores de blindagem, aterramento e interface isolante da linha externa"
          category="fator"
          unit="0 a 1"
          normRef="NBR 5419-2:2026, Tabela B.4 (pp. 54–55)"
          meaning="CLD aplica-se a eventos diretos (S1 e S3: PC, PU, PV, PW); CLI aplica-se a eventos induzidos próximos à linha (S4: PZ). Refletem a qualidade da blindagem da linha externa, sua equipotencialização na entrada e a presença de interface isolante."
          whenApplies="Cabos em dutos metálicos/proteção contra raios equipotencializados, fibra óptica dielétrica ou interfaces isolantes qualificadas zeram CLD e CLI (0)."
        />
        <TermCard
          id="term-pm"
          symbol={<Katex tex="P_M" />}
          title="Probabilidade de falha de sistemas internos por descarga próxima à estrutura (S2 → D3)"
          category="probabilidade"
          unit="0 a 1"
          normRef="NBR 5419-2:2026, B.4.5, Eq. B.3 e Seção 6.6 Eq. 13"
          formula={<Katex tex="P_M = P_{SPD} \cdot P_{MS} \qquad | \qquad \text{Vários sistemas: } P_M = 1 - \prod_i (1 - P_{Mi})" />}
          meaning="Probabilidade de o campo magnético irradiado por um raio a até 500 m (S2) induzir sobretensões destrutivas nos laços internos de cabos."
          howToGet="Produto de PSPD (Tabela B.3) por PMS (Eq. B.4)."
        />
        <TermCard
          id="term-pms"
          symbol={<Katex tex="P_{MS}" />}
          title="Probabilidade de falha interna por indução magnética (nova fórmula direta 2026)"
          category="fator"
          unit="0 a 1"
          normRef="NBR 5419-2:2026, B.4.5, Eq. B.4"
          formula={<Katex tex="P_{MS} = \left(K_{S1} \cdot K_{S2} \cdot K_{S3} \cdot K_{S4}\right)^2" />}
          meaning="Na edição 2026, substituiu a antiga tabela discreta de PMS por uma fórmula analítica quadrática contínua envolvendo blindagem externa (KS1), interna (KS2), roteamento/laços (KS3) e suportabilidade (KS4)."
          whenApplies="Se o sistema interno empregar exclusivamente fibra óptica, optoacopladores ou transformadores isoladores com blindagem aterrada, adota-se PMS = 0 (B.4.11)."
        />
        <TermCard
          id="term-ks1-ks2"
          symbol={<Katex tex="K_{S1} / K_{S2}" />}
          title="Fatores de eficiência da blindagem espacial externa (KS1) e interna (KS2)"
          category="fator"
          unit="0 a 1"
          normRef="NBR 5419-2:2026, Eq. B.5 e B.6"
          formula={<Katex tex="K_{S1} = \min(1,\; 0{,}12 \cdot w_{m1}) \qquad | \qquad K_{S2} = \min(1,\; 0{,}12 \cdot w_{m2})" />}
          meaning="wm1 e wm2 (em metros) são as larguras das malhas de blindagem da estrutura (ZPR 0/1) e da sala interna (ZPR 1/2). Para chapas metálicas contínuas ≥ 0,1 mm, usar 10⁻⁴."
          whenApplies="Se houver malha de equipotencialização interna, pode-se dividir KS1/KS2 por 2; se os equipamentos ficarem muito próximos da blindagem (entre 0,1·wm e 0,2·wm), multiplicam-se por 2 (limitado a 1)."
        />
        <TermCard
          id="term-ks3"
          symbol={<Katex tex="K_{S3}" />}
          title="Fator dependente do roteamento e área de laço da fiação interna"
          category="fator"
          unit="0,0001 a 1"
          normRef="NBR 5419-2:2026, Tabela B.5 (p. 57)"
          meaning="Reflete a área dos laços entre condutores vivos e PE/equipotencialização (de 1 para laços de ~50 m² sem critério até 0,0001 para cabos blindados ou em eletrodutos metálicos contínuos equipotencializados nas duas extremidades)."
          howToGet="Tabela B.5 abaixo (referência para circuito de 100 m; para circuitos menores, reduzir proporcionalmente — Nota e)."
        />
        <TermCard
          id="term-ks4"
          symbol={<Katex tex="K_{S4}" />}
          title="Fator dependente da tensão suportável nominal de impulso UW"
          category="fator"
          unit="adimensional (≤ 1)"
          normRef="NBR 5419-2:2026, Eq. B.7"
          formula={<Katex tex="K_{S4} = \min\!\left(1,\; \frac{1}{U_W}\right) \qquad (U_W \text{ em kV})" />}
          meaning="Quanto maior a suportabilidade impulsiva UW do equipamento (em kV — Parte 4, Tab. A.1), menor a probabilidade de falha por indução. Usa-se sempre o menor UW da zona estudada."
        />
        <TermCard
          id="term-pu"
          symbol={<Katex tex="P_U" />}
          title="Probabilidade de choque elétrico em seres vivos por descarga na linha (S3 → D1)"
          category="probabilidade"
          unit="0 a 1"
          normRef="NBR 5419-2:2026, B.5, Eq. B.8"
          formula={<Katex tex="P_U = P_{TU} \cdot P_{EB} \cdot P_{LD} \cdot C_{LD}" />}
          meaning="Probabilidade de uma corrente de raio conduzida por linha externa gerar tensão de toque letal no interior da edificação."
          howToGet="Produto de PTU (Tab. B.6), PEB (Tab. B.7), PLD (Tab. B.8) e CLD (Tab. B.4)."
        />
        <TermCard
          id="term-ptu"
          symbol={<Katex tex="P_{TU}" />}
          title="Fator de probabilidade por medidas contra tensão de toque na entrada da linha (S3)"
          category="fator"
          unit="0 a 1"
          normRef="NBR 5419-2:2026, Tabela B.6 (p. 58)"
          meaning="Reduz PU quando há avisos visíveis (10⁻¹), isolação elétrica das partes expostas (10⁻²) ou restrições físicas (0). Múltiplas medidas multiplicam-se (Nota 1)."
        />
        <TermCard
          id="term-peb"
          symbol={<Katex tex="P_{EB}" />}
          title="Probabilidade de falha da ligação equipotencial por DPS Classe I na entrada (S3)"
          category="fator"
          unit="0,001 a 1"
          normRef="NBR 5419-2:2026, Tabela B.7 (p. 58)"
          meaning="Representa a eficácia do DPS Classe I instalado na entrada da linha (fronteira ZPR 0/1) para desviar correntes diretas S3, reduzindo PU, PV e a frequência FV."
          howToGet="Tabela B.7: 1 (sem DPS Cl. I); 0,05 (NP III–IV); 0,02 (NP II); 0,01 (NP I); 0,005–0,001 (I_imp superior ao NP I)."
        />
        <TermCard
          id="term-pv"
          symbol={<Katex tex="P_V" />}
          title="Probabilidade de danos físicos por descarga direta na linha (S3 → D2)"
          category="probabilidade"
          unit="0 a 1"
          normRef="NBR 5419-2:2026, B.6, Eq. B.9"
          formula={<Katex tex="P_V = P_{EB} \cdot P_{LD} \cdot C_{LD}" />}
          meaning="Probabilidade de uma descarga na linha externa provocar centelhamento/incêndio no ponto de entrada da edificação."
        />
        <TermCard
          id="term-pw"
          symbol={<Katex tex="P_W" />}
          title="Probabilidade de falha de sistemas internos por descarga direta na linha (S3 → D3)"
          category="probabilidade"
          unit="0 a 1"
          normRef="NBR 5419-2:2026, B.7, Eq. B.10"
          formula={<Katex tex="P_W = P_{SPD} \cdot P_{LD} \cdot C_{LD}" />}
          meaning="Probabilidade de sobretensão originada por descarga direta na linha danificar equipamentos internos."
        />
        <TermCard
          id="term-pld"
          symbol={<Katex tex="P_{LD}" />}
          title="Probabilidade de falha do sistema interno em função de RS da blindagem e UW (S3)"
          category="fator"
          unit="0,02 a 1"
          normRef="NBR 5419-2:2026, Tabela B.8 (p. 59)"
          meaning="Avalia o efeito conjunto da resistência longitudinal da blindagem do cabo externo (RS em Ω/km, quando equipotencializada à mesma referência do equipamento) com a suportabilidade UW (0,35 kV a 6 kV)."
          howToGet="Tabela B.8 abaixo. Em linhas não blindadas ou sem equipotencialização da blindagem, vale sempre PLD = 1."
        />
        <TermCard
          id="term-pz"
          symbol={<Katex tex="P_Z" />}
          title="Probabilidade de falha de sistemas internos por descarga próxima à linha (S4 → D3)"
          category="probabilidade"
          unit="0 a 1"
          normRef="NBR 5419-2:2026, B.8, Eq. B.11"
          formula={<Katex tex="P_Z = P_{SPD} \cdot P_{LI} \cdot C_{LI}" />}
          meaning="Probabilidade de surtos induzidos por descargas próximas à linha externa causarem falha nos sistemas internos."
        />
        <TermCard
          id="term-pli"
          symbol={<Katex tex="P_{LI}" />}
          title="Probabilidade de falha em função do tipo de linha (energia/sinal) e UW (S4)"
          category="fator"
          unit="0,04 a 1"
          normRef="NBR 5419-2:2026, Tabela B.9 (p. 61)"
          meaning="Quantifica a chance de um surto induzido em linha de energia ou de sinal exceder a suportabilidade UW do equipamento (de 1 em UW = 1 kV até 0,1 energia / 0,04 sinal em UW = 6 kV)."
        />
      </TermList>

      {/* TODAS AS 9 TABELAS SEPARADAS DO ANEXO B */}
      <DataTable
        id="tab-p2-b1"
        title="Tabela B.1 (Parte 2) — Valores de probabilidade PTA (choque por toque e passo em S1)"
        normRef="NBR 5419-2:2026, Anexo B, Tabela B.1 (p. 52)"
        compact
        headers={['Medida de proteção adicionalᵃ', 'PTA']}
        rows={[
          ['Nenhuma medida de proteção', <strong>1</strong>],
          ['Avisos de alerta (usar após análise de viabilidade)ᵇ', <Katex key="b1-1" tex="10^{-1}" />],
          ['Isolação elétrica (ex.: ≥ 3 mm de polietileno reticulado XLPE nas partes expostas das descidas) — apenas tensão de toque', <Katex key="b1-2" tex="10^{-2}" />],
          ['Malha de equipotencialização do solo (eletrodo reticulado no ponto da descida) — apenas tensão de passo', <Katex key="b1-3" tex="10^{-2}" />],
          ['Estrutura metálica contínua ou de concreto armado atuando como subsistema de descida natural', <Katex key="b1-4" tex="10^{-3}" />],
          ['Restrições físicas fixas (proteção contra tensão de toque e passo)', <strong>0</strong>],
        ]}
        footnote="Nota a: Ver NBR 5419-3, Seção 8. Nota b: Por viabilidade entende-se a correta visualização, acesso e respeito ao aviso. Se mais de uma medida for adotada, PTA é o produto dos fatores individuais (B.2.2)."
      />

      <DataTable
        id="tab-p2-b2"
        title="Tabela B.2 (Parte 2) — Valores de probabilidade PB conforme nível de proteção do SPDA"
        normRef="NBR 5419-2:2026, Anexo B, Tabela B.2 (p. 53)"
        compact
        headers={['Características da estrutura', 'NP do SPDA', 'PB']}
        rows={[
          ['Estrutura não protegida por SPDA', '—', <strong>1</strong>],
          ['Estrutura protegida por SPDA', 'IV', <strong>0,2</strong>],
          ['Estrutura protegida por SPDA', 'III', <strong>0,1</strong>],
          ['Estrutura protegida por SPDA', 'II', <strong>0,05</strong>],
          ['Estrutura protegida por SPDA', 'I', <strong>0,02</strong>],
          ['Estrutura com captação conforme SPDA NP I + estrutura metálica contínua ou concreto armado como descida natural (NBR 5419-3:2026, 8.1.2-b)', '—', <strong>0,01</strong>],
          ['Estrutura com cobertura metálica como captação natural (com proteção de saliências) + estrutura metálica ou concreto armado contínuo como descida natural (NBR 5419-3:2026, 8.1.2-b)', '—', <strong>0,001</strong>],
        ]}
        footnote="NOTA 1: Valores distintos de PB são possíveis mediante estudo detalhado conforme NBR 5419-1. NOTA 2: Características do SPDA (incl. distância s e equipotencialização) constam na NBR 5419-3."
      />

      <DataTable
        id="tab-p2-b3"
        title="Tabela B.3 (Parte 2) — Valores de probabilidade PSPD em função do NP do sistema coordenado de DPS"
        normRef="NBR 5419-2:2026, Anexo B, Tabela B.3 (p. 54)"
        compact
        headers={['Nível de proteção (NP) do sistema coordenado de DPS', 'PSPD']}
        rows={[
          ['Nenhum sistema coordenado de DPS', <strong>1</strong>],
          ['III–IV', <strong>0,05</strong>],
          ['II', <strong>0,02</strong>],
          ['I', <strong>0,01</strong>],
          ['Melhor do que nível I (Nota 2)', <strong>0,005 – 0,001</strong>],
        ]}
        footnote={
          <div className="space-y-1">
            <div><strong>NOTA 1:</strong> Um sistema coordenado de DPS só é efetivo na redução de PC em estruturas protegidas por SPDA ou em estruturas metálicas/concreto armado contínuas (atendendo à NBR 5419-3).</div>
            <div><strong>NOTA 2:</strong> Valores menores aplicam-se a DPS com características superiores às do NP I (maior In, menor Up etc.) nos pontos avaliados.</div>
          </div>
        }
      />

      <DataTable
        id="tab-p2-b4"
        title="Tabela B.4 (Parte 2) — Valores dos fatores CLD e CLI (blindagem, aterramento e interface isolante)"
        normRef="NBR 5419-2:2026, Anexo B, Tabela B.4 (pp. 54–55)"
        compact
        headers={['Tipo de linha elétrica externa', 'Ligação equipotencial na entrada da linha', 'CLD', 'CLI']}
        rows={[
          ['Linha elétrica aérea não blindada', 'Nenhuma ou indefinida', '1', '1'],
          ['Linha elétrica subterrânea não blindada', 'Nenhuma ou indefinida', '1', '1'],
          ['Linha elétrica de energia com neutro multiaterrado', 'Nenhuma', '1', '0,2'],
          ['Linha elétrica subterrânea blindada (energia ou sinal)', 'Blindagem NÃO interligada ao mesmo barramento do equip.', '1', '0,3'],
          ['Linha elétrica aérea blindada (energia ou sinal)', 'Blindagem NÃO interligada ao mesmo barramento do equip.', '1', '0,1'],
          ['Linha elétrica aérea ou subterrânea blindada (energia ou sinal)', 'Blindagem interligada ao mesmo barramento do equip.', '1', '0'],
          ['Cabo de proteção contra raios ou cabeamento em duto/eletroduto/tubo metálico', 'Blindagem interligada ao mesmo barramento do equip.', '0', '0'],
          ['Nenhuma linha externa ou linha não metálica (ex.: fibra óptica)', 'Sem conexões com linhas elétricas externas', '0', '0'],
          ['Qualquer tipo', 'Interfaces isolantes conforme ABNT NBR 5419-4ᵃ', '0', '0'],
        ]}
        footnote={
          <div className="space-y-1">
            <div><strong>Nota a:</strong> CLD = 0 somente se a interface isolante for protegida por DPS ou demonstrada por ensaios com suportabilidade impulsiva superior à prevista no ponto; caso contrário, CLD = 1 (ver B.4.3).</div>
            <div><strong>NOTA 1:</strong> Para sistemas internos não blindados independentes, com interface isolante ou em duto/cabo de proteção equipotencializado, dispensa-se DPS coordenado para reduzir PC desde que <Katex tex="U_I \le U_W" /> (ver NBR 5419-4, Anexo A).</div>
          </div>
        }
      />

      <DataTable
        id="tab-p2-b5"
        title="Tabela B.5 (Parte 2) — Valor do fator KS3 dependendo da fiação interna"
        normRef="NBR 5419-2:2026, Anexo B, Tabela B.5 (p. 57)"
        compact
        headers={['Tipo de fiação interna', 'Área típica de laço / espaçamento', 'KS3ᵉ']}
        rows={[
          ['Cabo não blindado — sem preocupação no roteamento para evitar laçosᵃ', 'Espaçamento ≥ 0,5 m; laço ~50 m²', <strong>1</strong>],
          ['Cabo não blindado — preocupação para evitar grandes laçosᶠ', 'Espaçamento ≤ 0,25 m; laço ~25 m²', <strong>0,5</strong>],
          ['Cabo não blindado — preocupação para evitar laços médiosᵇ', 'Espaçamento ≤ 0,1 m; laço ~10 m²', <strong>0,2</strong>],
          ['Cabo não blindado — preocupação para evitar pequenos laçosᶜ', 'Mesmo cabo (≤ 0,005 m); laço ~0,5 m²', <strong>0,01</strong>],
          ['Cabos blindados ou instalados em condutos metálicosᵈ', 'Blindagem/conduto contínuo equipotencializado nas duas pontas', <strong>0,000 1</strong>],
        ]}
        footnote={
          <div className="space-y-1">
            <div><strong>a, f, b, c:</strong> Condutores vivos e PE em caminhos diferentes ou mesmo conduto/cabo com áreas de laço de ~50 m² (a), ~25 m² (f), ~10 m² (b) e ~0,5 m² (c).</div>
            <div><strong>d:</strong> Blindagens ou condutos metálicos eletricamente contínuos interligados à equipotencialização (BEL e invólucro metálico) em ambas as extremidades.</div>
            <div><strong>e:</strong> Valores válidos para circuito de 100 m de comprimento; para circuitos menores, reduzir KS3 proporcionalmente.</div>
          </div>
        }
      />

      <SectionHeading
        id="calc-pms"
        level={3}
        title="Calculadora interativa: Blindagem, roteamento e probabilidade PM"
        normRef="NBR 5419-2:2026, Eq. B.3–B.7"
      />
      <PmsCalculator />

      <DataTable
        id="tab-p2-b6"
        title="Tabela B.6 (Parte 2) — Valores da probabilidade PTU (choque por tensão de toque em S3)"
        normRef="NBR 5419-2:2026, Anexo B, Tabela B.6 (p. 58)"
        compact
        headers={['Medida de proteção (ver NBR 5419-3:2026, Seção 8)', 'PTU']}
        rows={[
          ['Nenhuma medida de proteção', <strong>1</strong>],
          ['Avisos visíveis de alerta', <Katex key="b6-1" tex="10^{-1}" />],
          ['Isolação elétrica', <Katex key="b6-2" tex="10^{-2}" />],
          ['Restrições físicas', <strong>0</strong>],
        ]}
        footnote="NOTA 1: Se mais de uma medida for tomada, o valor de PTU será o produto dos valores correspondentes."
      />

      <DataTable
        id="tab-p2-b7"
        title="Tabela B.7 (Parte 2) — Valor da probabilidade PEB em função do NP dos DPS Classe I na entrada"
        normRef="NBR 5419-2:2026, Anexo B, Tabela B.7 (p. 58)"
        compact
        headers={['NP para o qual os DPS Classe I foram projetados', 'PEB']}
        rows={[
          ['Sem DPS Classe I', <strong>1</strong>],
          ['III–IV', <strong>0,05</strong>],
          ['II', <strong>0,02</strong>],
          ['I', <strong>0,01</strong>],
          ['Superior ao NP I (Nota 2)', <strong>0,005 – 0,001</strong>],
        ]}
        footnote="NOTA 2: Valores menores de PEB são possíveis se os valores de I_imp para os quais o DPS Classe I foi projetado forem superiores aos requeridos para NP I."
      />

      <DataTable
        id="tab-p2-b8"
        title="Tabela B.8 (Parte 2) — Valores da probabilidade PLD em função de RS da blindagem e UW"
        normRef="NBR 5419-2:2026, Anexo B, Tabela B.8 (p. 59)"
        compact
        headers={['Condição da linha (energia ou sinal) e RS', '0,35 kV', '0,5 kV', '1 kV', '1,5 kV', '2,5 kV', '4 kV', '6 kV']}
        rows={[
          ['Aérea ou subterrânea, NÃO blindada ou blindagem não interligada à mesma referência', '1', '1', '1', '1', '1', '1', '1'],
          ['Blindada e interligada: 5 Ω/km < RS ≤ 20 Ω/km', '1', '1', '1', '1', '0,95', '0,9', '0,8'],
          ['Blindada e interligada: 1 Ω/km < RS ≤ 5 Ω/km', '1', '1', '0,9', '0,8', '0,6', '0,3', '0,1'],
          ['Blindada e interligada: RS ≤ 1 Ω/km*', '1', '0,85', '0,6', '0,4', '0,2', '0,04', '0,02'],
        ]}
        footnote="*Na impressão original da Tabela B.8 da ABNT NBR 5419-2:2026 consta a grafia tipográfica 'RS ≤ 20 ≤ 1 Ω/km', correspondendo à faixa de menor resistência de blindagem RS ≤ 1 Ω/km."
      />

      <DataTable
        id="tab-p2-b9"
        title="Tabela B.9 (Parte 2) — Valores da probabilidade PLI em função do tipo de linha e UW"
        normRef="NBR 5419-2:2026, Anexo B, Tabela B.9 (p. 61)"
        compact
        headers={['Tipo da linha elétrica', 'UW = 1 kV', 'UW = 1,5 kV', 'UW = 2,5 kV', 'UW = 4 kV', 'UW = 6 kV']}
        rows={[
          ['Linhas elétricas de energia', '1', '0,6', '0,3', '0,16', '0,1'],
          ['Linhas elétricas de sinais', '1', '0,5', '0,2', '0,08', '0,04'],
        ]}
        footnote="NOTA 1: Avaliações mais precisas no IEC/TR 62066 (energia) e ITU-T K.46 (sinais). NOTA 2: É obrigatório avaliar todas as linhas (energia e sinal) conectadas à estrutura."
      />

      {/* ================================================================
          2.5 FATORES DE PERDA (LA A LZ) E TABELAS C.1–C.9 E D.1–D.2
      ================================================================ */}
      <SectionHeading
        id="fatores-perda"
        title="Fatores de perda (LA a LZ), novo rS e Tabelas C.1 a C.9 e D.1–D.2"
        normRef="NBR 5419-2:2026, Anexo C (Tabelas C.1–C.9) e Anexo D (Tabelas D.1–D.2)"
      />
      <p>
        Os fatores de perda <Katex tex="L_X" /> quantificam a fração relativa média de perda (de
        vidas humanas em <Katex tex="L_1" />, patrimônio cultural em <Katex tex="L_3" /> ou valor
        econômico em <Katex tex="L_4" />) resultante de um dano específico. Entenda{' '}
        <strong>cada fator e subfator separadamente</strong>:
      </p>

      <TermList>
        <TermCard
          id="term-la-lu"
          symbol={<Katex tex="L_A / L_U" />}
          title="Perdas devido a choque elétrico em seres vivos (D1 por S1 e S3)"
          category="perda"
          unit="adimensional"
          normRef="NBR 5419-2:2026, Tabela C.1, Eq. C.1 e C.2"
          formula={<Katex tex="L_A = L_U = r_t \cdot L_T \cdot \frac{n_z}{n_t} \cdot \frac{t_z}{8\,760} \cdot r_s" />}
          meaning="Fração média de pessoas feridas/vitimadas por choque elétrico devido às tensões de toque e passo na estrutura (LA) ou entrada de linha (LU)."
        />
        <TermCard
          id="term-lb-lv"
          symbol={<Katex tex="L_B / L_V" />}
          title="Perdas devido a danos físicos (D2 por S1 e S3)"
          category="perda"
          unit="adimensional"
          normRef="NBR 5419-2:2026, Tabelas C.1 e C.8, Eq. C.3 e C.7"
          formula={
            <Katex tex="L_1:\; L_B = L_V = r_p \cdot r_f \cdot h_z \cdot L_F \cdot \frac{n_z}{n_t} \cdot \frac{t_z}{8\,760} \cdot r_s \qquad | \qquad L_3:\; L_B = L_V = r_p \cdot r_f \cdot L_F \cdot \frac{c_z}{c_t}" />
          }
          meaning="Fração média de perda causada por incêndio, explosão ou destruição física decorrente de descarga direta na estrutura (LB) ou conduzida por linha (LV)."
        />
        <TermCard
          id="term-lc-lm-lw-lz"
          symbol={<Katex tex="L_C, L_M, L_W, L_Z" />}
          title="Perdas devido a falhas de sistemas internos (D3 por S1, S2, S3 e S4)"
          category="perda"
          unit="adimensional"
          normRef="NBR 5419-2:2026, Tabela C.1, Eq. C.4"
          formula={<Katex tex="L_C = L_M = L_W = L_Z = L_O \cdot \frac{n_z}{n_t} \cdot \frac{t_z}{8\,760} \cdot r_s" />}
          meaning="Fração de perda de vida humana causada por falha de sistemas eletrônicos/elétricos internos."
          whenApplies="Em R1, vale 0 em edificações comuns; aplica-se SOMENTE em estruturas com risco de explosão ou hospitais (UTI / bloco cirúrgico / demais áreas hospitalares) onde falhas colocam vidas em perigo imediato."
        />
        <TermCard
          id="term-lt-lf-lo"
          symbol={<Katex tex="L_T / L_F / L_O" />}
          title="Valores médios típicos base de perda (D1, D2 e D3)"
          category="fator"
          unit="adimensional"
          normRef="NBR 5419-2:2026, Tabelas C.2, C.9 e D.2"
          meaning="LT refere-se a choque elétrico (10⁻² em L1); LF refere-se a danos físicos (de 10⁻² até 10⁻¹ em L1; 10⁻¹ em L3); LO refere-se a falhas de sistemas internos (de 10⁻³ a 10⁻¹ em L1)."
        />
        <TermCard
          id="term-rt"
          symbol={<Katex tex="r_t" />}
          title="Fator de redução em função do tipo de superfície do solo ou piso"
          category="fator"
          unit="10⁻⁵ a 10⁻²"
          normRef="NBR 5419-2:2026, Tabela C.3 (p. 65)"
          meaning="Quanto maior a resistência de contato superficial (do concreto/terra ≤ 1 kΩ até asfalto/madeira ≥ 100 kΩ), menor a corrente que atravessa o corpo humano em um choque."
        />
        <TermCard
          id="term-rp"
          symbol={<Katex tex="r_p" />}
          title="Fator de redução por providências de combate a incêndio"
          category="fator"
          unit="0,2 a 1"
          normRef="NBR 5419-2:2026, Tabela C.4 (p. 65)"
          meaning="Mede a capacidade de contenção de um princípio de incêndio: 1 (nenhuma providência ou risco de explosão), 0,5 (extintores, hidrantes, alarme manual, compartimentação ou rotas de escape) e 0,2 (sprinklers/alarme automáticos protegidos contra surtos + brigada)."
        />
        <TermCard
          id="term-rf"
          symbol={<Katex tex="r_f" />}
          title="Fator de redução em função do risco de incêndio ou explosão"
          category="fator"
          unit="0 a 1"
          normRef="NBR 5419-2:2026, Tabela C.5 e C.3.4 (p. 65)"
          meaning="Classifica a severidade inflamável/explosiva da zona: explosão (1 em Zonas 0/20/sólidos; 10⁻¹ em Zonas 1/21; 10⁻³ em Zonas 2/22) ou carga de incêndio específica q (Alto ≥ 800 MJ/m² → 10⁻¹; Normal 400–800 MJ/m² → 10⁻²; Baixo < 400 MJ/m² → 10⁻³; Nenhum → 0)."
        />
        <TermCard
          id="term-hz"
          symbol={<Katex tex="h_z" />}
          title="Fator de aumento da perda na presença de perigo especial (pânico/evacuação)"
          category="fator"
          unit="1 a 10"
          normRef="NBR 5419-2:2026, Tabela C.6 (p. 66)"
          meaning="Agrava a estimativa de perda de vidas quando há risco de pânico ou dificuldade de evacuação: 1 (sem perigo), 2 (baixo pânico: ≤ 2 andares e ≤ 100 pessoas), 5 (médio pânico: 100–1 000 pessoas, ou hospitais/pessoas imobilizadas) e 10 (alto pânico: > 1 000 pessoas)."
        />
        <TermCard
          id="term-rs"
          symbol={<Katex tex="r_S" />}
          title="Fator estrutural (NOVIDADE ABNT NBR 5419-2:2026)"
          category="fator"
          unit="1 ou 2"
          normRef="NBR 5419-2:2026, Tabela C.7 (p. 67)"
          meaning="Multiplica TODAS as equações de perda de vida humana (C.1 a C.4). Penaliza em dobro edificações de estrutura simples (madeira ou alvenaria simples sem armaduras: rS = 2) em comparação a estruturas robustas (aço ou concreto armado: rS = 1)."
        />
        <TermCard
          id="term-nz-tz"
          symbol={<Katex tex="\frac{n_z}{n_t},\;\frac{t_z}{8\,760},\;\frac{c_z}{c_t}" />}
          title="Frações de ocupação de pessoas (nz/nt), tempo anual (tz/8 760) e valor (cz/ct)"
          category="fator"
          unit="0 a 1"
          normRef="NBR 5419-2:2026, C.3.1 e C.4"
          meaning="nz/nt é a razão entre pessoas na zona e o total na estrutura (1 para zona única); tz/8 760 é a fração das 8 760 horas/ano em que há presença humana na zona (ex.: 8 h/dia × 250 dias = 2 000/8 760 = 0,228); cz/ct é a fração do valor cultural/econômico presente na zona."
        />
        <TermCard
          id="term-le-lft"
          symbol={<Katex tex="L_E / L_{FE} / L_{FT}" />}
          title="Perda adicional externa (arredores e meio ambiente)"
          category="perda"
          unit="adimensional"
          normRef="NBR 5419-2:2026, C.3.2 (Eq. C.5–C.6) e D.3.2 (Eq. D.5–D.6)"
          formula={
            <Katex tex="L_{FT} = L_F + L_E \qquad | \qquad L_E = L_{FE}\cdot\frac{t_e}{8\,760}\ (\text{em } L_1) \quad \text{ou} \quad L_E = L_{FE}\cdot\frac{c_e}{c_t}\ (\text{em } L_4)" />
          }
          meaning="Quando um dano físico na estrutura pode atingir a vizinhança ou liberar agentes químicos/radioativos no meio ambiente, soma-se a perda externa LE à interna LF, substituindo LF por LFT na Equação C.3 (ou D.3). Se LFE e te/8 760 forem desconhecidos, assumir 1."
        />
      </TermList>

      {/* TODAS AS 9 TABELAS SEPARADAS DO ANEXO C */}
      <DataTable
        id="tab-p2-c1"
        title="Tabela C.1 (Parte 2) — Tipo de perda L1 — Equações dos valores de perda por zona"
        normRef="NBR 5419-2:2026, Anexo C, Tabela C.1 (p. 63)"
        compact
        headers={['Tipo de dano', 'Perda típica', 'Equação']}
        rows={[
          ['D1', <Katex key="c1-1" tex="L_A = r_t \times L_T \times \dfrac{n_z}{n_t} \times \dfrac{t_z}{8\,760} \times r_s" />, '(C.1)'],
          ['D1', <Katex key="c1-2" tex="L_U = r_t \times L_T \times \dfrac{n_z}{n_t} \times \dfrac{t_z}{8\,760} \times r_s" />, '(C.2)'],
          ['D2', <Katex key="c1-3" tex="L_B = L_V = r_p \times r_f \times h_z \times L_F \times \dfrac{n_z}{n_t} \times \dfrac{t_z}{8\,760} \times r_s" />, '(C.3)'],
          ['D3', <Katex key="c1-4" tex="L_C = L_M = L_W = L_Z = L_O \times \dfrac{n_z}{n_t} \times \dfrac{t_z}{8\,760} \times r_s" />, '(C.4)'],
        ]}
      />

      <DataTable
        id="tab-p2-c2"
        title="Tabela C.2 (Parte 2) — Tipo de perda L1 — Valores médios típicos de LT, LF e LO"
        normRef="NBR 5419-2:2026, Anexo C, Tabela C.2 (p. 64)"
        compact
        headers={['Tipo de dano', 'Símbolo', 'Valor típico', 'Tipo da estrutura']}
        rows={[
          ['D1 ferimentos', <strong>LT</strong>, <Katex key="c2-lt" tex="10^{-2}" />, 'Todos os tipos'],
          ['D2 danos físicos', <strong>LF</strong>, <Katex key="c2-lf1" tex="10^{-1}" />, 'Risco de explosão'],
          ['D2 danos físicos', <strong>LF</strong>, <Katex key="c2-lf2" tex="10^{-1}" />, 'Hospital, hotel, escola, edifício cívico'],
          ['D2 danos físicos', <strong>LF</strong>, <Katex key="c2-lf3" tex="5 \times 10^{-2}" />, 'Entretenimento público, igreja, museu'],
          ['D2 danos físicos', <strong>LF</strong>, <Katex key="c2-lf4" tex="2 \times 10^{-2}" />, 'Industrial, comercial'],
          ['D2 danos físicos', <strong>LF</strong>, <Katex key="c2-lf5" tex="10^{-2}" />, 'Outros'],
          ['D3 falhas de sistemas internos', <strong>LO</strong>, <Katex key="c2-lo1" tex="10^{-1}" />, 'Risco de explosão'],
          ['D3 falhas de sistemas internos', <strong>LO</strong>, <Katex key="c2-lo2" tex="10^{-2}" />, 'Unidade de terapia intensiva e bloco cirúrgico de hospital'],
          ['D3 falhas de sistemas internos', <strong>LO</strong>, <Katex key="c2-lo3" tex="10^{-3}" />, 'Outras partes de hospital'],
        ]}
        footnote="NOTA 1: Valores referem-se à presença contínua de pessoas na estrutura. NOTA 2: Em estruturas com risco de explosão, LF e LO podem exigir avaliação mais detalhada conforme zonas perigosas."
      />

      <DataTable
        id="tab-p2-c3"
        title="Tabela C.3 (Parte 2) — Fator de redução rt em função do tipo da superfície do solo ou piso"
        normRef="NBR 5419-2:2026, Anexo C, Tabela C.3 (p. 65)"
        compact
        headers={['Tipo de superfícieᵇ', 'Resistência de contato (kΩᵃ)', 'rt']}
        rows={[
          ['Terra, concreto', '≤ 1', <Katex key="c3-1" tex="10^{-2}" />],
          ['Mármore, cerâmica', '1 – 10', <Katex key="c3-2" tex="10^{-3}" />],
          ['Brita, tapete, carpete', '10 – 100', <Katex key="c3-3" tex="10^{-4}" />],
          ['Asfalto, linóleo, madeira', '≥ 100', <Katex key="c3-4" tex="10^{-5}" />],
        ]}
        footnote="Nota a: Medida entre eletrodo de 400 cm² comprimido com força uniforme de 500 N e terra remoto. Nota b: Camada de 5 cm de asfalto geralmente reduz o perigo a nível tolerável. NOTA: Cuidado com camadas isolantes sob umidade ou água superficial."
      />

      <DataTable
        id="tab-p2-c4"
        title="Tabela C.4 (Parte 2) — Fator de redução rp em função das providências de combate a incêndio"
        normRef="NBR 5419-2:2026, Anexo C, Tabela C.4 (p. 65)"
        compact
        headers={['Providências', 'rp']}
        rows={[
          ['Nenhuma providência ou qualquer parte da estrutura (zona de estudo) com risco de explosão', <strong>1</strong>],
          ['Uma das seguintes providências: extintores, instalações fixas operadas manualmente, alarme manual, hidrantes, compartimentos à prova de fogo ou rotas de escape', <strong>0,5</strong>],
          ['Uma das seguintes providências: instalações fixas operadas automaticamenteᵃ ou instalações de alarme automáticoᵃ,ᵇ', <strong>0,2</strong>],
        ]}
        footnote="Nota a: Somente se protegidas contra sobretensões e outros danos. Nota b: Somente se o local dispuser de pessoas capacitadas (brigada) para combater o incêndio no local."
      />

      <DataTable
        id="tab-p2-c5"
        title="Tabela C.5 (Parte 2) — Fator de redução rf em função do risco de incêndio ou explosão"
        normRef="NBR 5419-2:2026, Anexo C, Tabela C.5 (p. 65)"
        compact
        headers={['Risco', 'Quantidade de risco / Critério (C.3.4)', 'rf']}
        rows={[
          ['Explosão', 'Zonas 0, 20 e explosivos sólidos', <strong>1</strong>],
          ['Explosão', 'Zonas 1, 21', <Katex key="c5-1" tex="10^{-1}" />],
          ['Explosão', 'Zonas 2, 22', <Katex key="c5-2" tex="10^{-3}" />],
          ['Incêndio', 'Alto (carga de incêndio específica q ≥ 800 MJ/m² ou estrutura/cobertura combustível)', <Katex key="c5-3" tex="10^{-1}" />],
          ['Incêndio', 'Normal (400 MJ/m² ≤ q < 800 MJ/m²)', <Katex key="c5-4" tex="10^{-2}" />],
          ['Incêndio', 'Baixo (q < 400 MJ/m²)', <Katex key="c5-5" tex="10^{-3}" />],
          ['Explosão ou incêndio', 'Nenhum', <strong>0</strong>],
        ]}
        footnote="NOTA: No caso de estrutura com risco de explosão, o valor de rf pode necessitar de avaliação mais detalhada."
      />

      <DataTable
        id="tab-p2-c6"
        title="Tabela C.6 (Parte 2) — Fator hz aumentando a perda na presença de perigo especial"
        normRef="NBR 5419-2:2026, Anexo C, Tabela C.6 (p. 66)"
        compact
        headers={['Tipo de perigo especial', 'hz']}
        rows={[
          ['Sem perigo especial', <strong>1</strong>],
          ['Baixo nível de pânico (ex.: estrutura limitada a 2 andares e ≤ 100 pessoas)', <strong>2</strong>],
          ['Nível médio de pânico (ex.: eventos culturais/esportivos com 100 a 1 000 pessoas)', <strong>5</strong>],
          ['Dificuldade de evacuação (ex.: pessoas imobilizadas, hospitais)', <strong>5</strong>],
          ['Alto nível de pânico (ex.: eventos culturais/esportivos com > 1 000 pessoas)', <strong>10</strong>],
        ]}
      />

      <DataTable
        id="tab-p2-c7"
        title="Tabela C.7 (Parte 2) — Fator estrutural rS (NOVO em 2026)"
        normRef="NBR 5419-2:2026, Anexo C, Tabela C.7 (p. 67)"
        compact
        headers={['Tipo de estrutura', 'rS']}
        rows={[
          ['Simples: madeira ou alvenaria simples', <strong>2</strong>],
          ['Robusta: estrutura metálica ou concreto armado', <strong>1</strong>],
        ]}
      />

      <DataTable
        id="tab-p2-c8"
        title="Tabela C.8 (Parte 2) — Tipo de perda L3 (patrimônio cultural) — Equação por zona"
        normRef="NBR 5419-2:2026, Anexo C, Tabela C.8 (p. 67)"
        compact
        headers={['Tipo de dano', 'Valor típico da perda', 'Equação']}
        rows={[['D2 danos físicos', <Katex key="c8-1" tex="L_B = L_V = r_p \times r_f \times L_F \times \dfrac{c_z}{c_t}" />, '(C.7)']]}
      />

      <DataTable
        id="tab-p2-c9"
        title="Tabela C.9 (Parte 2) — Tipo de perda L3 — Valor médio típico de LF"
        normRef="NBR 5419-2:2026, Anexo C, Tabela C.9 (p. 67)"
        compact
        headers={['Tipo de dano', 'Símbolo', 'Valor típico de perda', 'Tipo de estrutura ou zona']}
        rows={[['D2 danos físicos', <strong>LF</strong>, <Katex key="c9-1" tex="10^{-1}" />, 'Museus, galerias']]}
      />

      {/* TABELAS SEPARADAS DO ANEXO D (INFORMATIVO L4) */}
      <DataTable
        id="tab-p2-d1"
        title="Tabela D.1 (Parte 2 — Informativo) — Tipo de perda econômica L4 — Equações por zona"
        normRef="NBR 5419-2:2026, Anexo D, Tabela D.1 (p. 70)"
        compact
        headers={['Tipo de danos', 'Perda típica', 'Equação']}
        rows={[
          ['D1', <Katex key="d1-1" tex="L_A = r_t \times L_T \times \dfrac{c_a}{c_t}^a" />, '(D.1)'],
          ['D1', <Katex key="d1-2" tex="L_U = r_t \times L_T \times \dfrac{c_a}{c_t}^a" />, '(D.2)'],
          ['D2', <Katex key="d1-3" tex="L_B = L_V = r_p \times r_f \times L_F \times \dfrac{c_a + c_b + c_c + c_s}{c_t}^a" />, '(D.3)'],
          ['D3', <Katex key="d1-4" tex="L_C = L_M = L_W = L_Z = L_O \times \dfrac{c_s}{c_t}^a" />, '(D.4)'],
        ]}
        footnote="Nota a (Tabela D.1): ca = animais; cb = edificação; cc = conteúdo; cs = sistemas internos; ct = valor total. As relações ca/ct, (ca+cb+cc+cs)/ct e cs/ct só entram quando se faz análise econômica completa; ao usar apenas um valor representativo de R4 tolerável (10⁻³), substituir essas relações por 1."
      />

      <DataTable
        id="tab-p2-d2"
        title="Tabela D.2 (Parte 2 — Informativo) — Tipo de perda L4 — Valores médios típicos de LT, LF e LO"
        normRef="NBR 5419-2:2026, Anexo D, Tabela D.2 (p. 71)"
        compact
        headers={['Tipo de danos', 'Símbolo', 'Valor típico', 'Tipo de estrutura']}
        rows={[
          ['D1 ferimento devido a choque', <strong>LT</strong>, <Katex key="d2-lt" tex="10^{-2}" />, 'Todos os tipos em que somente animais estão presentes'],
          ['D2 danos físicos', <strong>LF</strong>, <strong>1</strong>, 'Risco de explosão'],
          ['D2 danos físicos', <strong>LF</strong>, <strong>0,5</strong>, 'Hospital, industrial, museu, agricultura'],
          ['D2 danos físicos', <strong>LF</strong>, <strong>0,2</strong>, 'Hotel, escola, escritório, igreja, entretenimento público, comercial'],
          ['D2 danos físicos', <strong>LF</strong>, <Katex key="d2-lf4" tex="10^{-1}" />, 'Outros'],
          ['D3 falha de sistemas internos', <strong>LO</strong>, <Katex key="d2-lo1" tex="10^{-1}" />, 'Risco de explosão'],
          ['D3 falha de sistemas internos', <strong>LO</strong>, <Katex key="d2-lo2" tex="10^{-2}" />, 'Hospital, industrial, escritório, hotel, comercial'],
          ['D3 falha de sistemas internos', <strong>LO</strong>, <Katex key="d2-lo3" tex="10^{-3}" />, 'Museu, agricultura, escola, igreja, entretenimento público'],
          ['D3 falha de sistemas internos', <strong>LO</strong>, <Katex key="d2-lo4" tex="10^{-4}" />, 'Outros'],
        ]}
        footnote="NOTA: Em estruturas com risco de explosão, LF e LO podem exigir avaliação mais detalhada considerando as zonas perigosas."
      />

      {/* ================================================================
          2.6 COMPONENTES DE RISCO (RA–RZ), FREQUÊNCIA (FB–FZ) E TABELAS 5, 6 E 7
      ================================================================ */}
      <SectionHeading
        id="composicao-riscos"
        title="Composição de R1, R3, Frequência F e R4 — termo por termo e Tabelas 5, 6 e 7"
        normRef="NBR 5419-2:2026, Seções 4.3, 6, 7, Tabelas 5, 6 e 7 e Anexo D"
      />
      <p>
        Cada risco total é a soma de suas componentes individuais{' '}
        <Katex tex="R_X = N_X \cdot P_X \cdot L_X" />, enquanto a{' '}
        <strong>Frequência de Danos <Katex tex="F" /></strong> (que substituiu o antigo{' '}
        <Katex tex="R_2" />) é a soma das frequências parciais{' '}
        <Katex tex="F_X = N_X \cdot P_X" />:
      </p>

      <Katex
        block
        tex="\begin{aligned}
R_1 &= R_{A1} + R_{B1} + R_{C1}^* + R_{M1}^* + R_{U1} + R_{V1} + R_{W1}^* + R_{Z1}^* && \text{(Eq. 1 — Vida humana)} \\[4pt]
R_3 &= R_{B3} + R_{V3} && \text{(Eq. 2 — Patrimônio cultural)} \\[4pt]
F &= F_B^{**} + F_C + F_M + F_V + F_W + F_Z && \text{(Eq. 14 — Frequência de danos)} \\[4pt]
R_4 &= R_{A4}^{\dagger} + R_{B4} + R_{C4} + R_{M4} + R_{U4}^{\dagger} + R_{V4} + R_{W4} + R_{Z4} && \text{(Anexo D informativo — Econômico)}
\end{aligned}"
        label="Composição de R1, R3, F e R4 — NBR 5419-2:2026"
      />

      <h3 className="mt-6 mb-2 text-base font-bold text-slate-900 dark:text-slate-100">
        As 8 Componentes de Risco (<Katex tex="R_A" /> a <Katex tex="R_Z" />) — uma por uma
      </h3>
      <TermList columns={2}>
        <TermCard
          id="term-ra"
          symbol={<Katex tex="R_A" />}
          title="Risco de ferimentos por choque elétrico devido a descarga na estrutura (S1 → D1)"
          category="risco"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, Tab. 6"
          formula={<Katex tex="R_A = N_D \cdot P_A \cdot L_A" />}
          meaning="Participa de R1 (obrigatório) e de R4 (somente se houver animais de criação). Não participa de R3."
        />
        <TermCard
          id="term-rb"
          symbol={<Katex tex="R_B" />}
          title="Risco de danos físicos devido a descarga direta na estrutura (S1 → D2)"
          category="risco"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, Tab. 6"
          formula={<Katex tex="R_B = N_D \cdot P_B \cdot L_B" />}
          meaning="Tipicamente a parcela mais alta sem SPDA. Participa de R1, R3 e R4. Reduzida principalmente pelo SPDA (PB) e combate a incêndio (rp)."
        />
        <TermCard
          id="term-rc"
          symbol={<Katex tex="R_C" />}
          title="Risco de falha de sistemas internos devido a descarga na estrutura (S1 → D3)"
          category="risco"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, Tab. 6"
          formula={<Katex tex="R_C = N_D \cdot P_C \cdot L_C" />}
          meaning="Em R1, entra somente em estruturas com risco de explosão ou onde falhas internas ameaçam diretamente a vida (ex.: hospitais). Entra sempre em R4."
        />
        <TermCard
          id="term-rm"
          symbol={<Katex tex="R_M" />}
          title="Risco de falha de sistemas internos por descarga próxima à estrutura (S2 → D3)"
          category="risco"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, Tab. 6"
          formula={<Katex tex="R_M = N_M \cdot P_M \cdot L_M" />}
          meaning="Mesma restrição de RC em R1 (explosão ou risco imediato à vida). Reduzida por DPS coordenado (PSPD), blindagem (KS1/KS2) e roteamento sem laços (KS3)."
        />
        <TermCard
          id="term-ru"
          symbol={<Katex tex="R_U" />}
          title="Risco de choque elétrico por descarga direta na linha conectada (S3 → D1)"
          category="risco"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, Tab. 6"
          formula={<Katex tex="R_U = (N_L + N_{DJ}) \cdot P_U \cdot L_U" />}
          meaning="Participa de R1 (e de R4 se houver animais). Reduzida por DPS Classe I na entrada (PEB), blindagem/interface isolante (CLD/PLD), piso isolante (rt) e PTU."
        />
        <TermCard
          id="term-rv"
          symbol={<Katex tex="R_V" />}
          title="Risco de danos físicos por descarga direta na linha conectada (S3 → D2)"
          category="risco"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, Tab. 6"
          formula={<Katex tex="R_V = (N_L + N_{DJ}) \cdot P_V \cdot L_V" />}
          meaning="Participa de R1, R3 e R4. Costuma dominar quando a linha é aérea rural sem DPS Classe I na entrada."
        />
        <TermCard
          id="term-rw"
          symbol={<Katex tex="R_W" />}
          title="Risco de falha de sistemas internos por descarga direta na linha (S3 → D3)"
          category="risco"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, Tab. 6"
          formula={<Katex tex="R_W = (N_L + N_{DJ}) \cdot P_W \cdot L_W" />}
          meaning="Em R1, somente em risco de explosão ou risco imediato à vida; sempre presente em R4."
        />
        <TermCard
          id="term-rz"
          symbol={<Katex tex="R_Z" />}
          title="Risco de falha de sistemas internos por descarga próxima à linha (S4 → D3)"
          category="risco"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, Tab. 6"
          formula={<Katex tex="R_Z = N_I \cdot P_Z \cdot L_Z" />}
          meaning="Em R1, somente em risco de explosão ou risco imediato à vida; sempre presente em R4."
        />
      </TermList>

      <h3 className="mt-6 mb-2 text-base font-bold text-slate-900 dark:text-slate-100">
        As 6 Frequências Parciais de Danos (<Katex tex="F_B, F_C, F_M, F_V, F_W, F_Z" />) — uma por uma
      </h3>
      <TermList columns={2}>
        <TermCard
          id="term-fb"
          symbol={<Katex tex="F_B" />}
          title="Frequência de dano por impacto direto em equipamento na ZPR 0A (S1)"
          category="frequencia"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, Tab. 7"
          formula={<Katex tex="F_B = N_D \cdot P_B^a" />}
          meaning="Nota a: Aplica-se APENAS a equipamentos instalados na ZPR 0A (expostos ao ar livre / no topo da cobertura). Para equipamentos no interior da estrutura, FB = 0."
        />
        <TermCard
          id="term-fc"
          symbol={<Katex tex="F_C" />}
          title="Frequência de falha de sistemas internos por descarga na estrutura (S1)"
          category="frequencia"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, Tab. 7"
          formula={<Katex tex="F_C = N_D \cdot P_C" />}
          meaning="Número médio anual de falhas eletrônicas devido a surtos causados por raios diretos na estrutura."
        />
        <TermCard
          id="term-fm"
          symbol={<Katex tex="F_M" />}
          title="Frequência de falha de sistemas internos por descarga próxima à estrutura (S2)"
          category="frequencia"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, Tab. 7"
          formula={<Katex tex="F_M = N_M \cdot P_M" />}
          meaning="Número anual de falhas eletrônicas por campo magnético irradiado de raios até 500 m. Frequentemente domina F quando há laços mal roteados (KS3 = 1)."
        />
        <TermCard
          id="term-fv"
          symbol={<Katex tex="F_V" />}
          title="Frequência de dano por corrente direta da linha sem DPS Classe I (S3)"
          category="frequencia"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, Tab. 7"
          formula={<Katex tex="F_V = (N_L + N_{DJ}) \cdot P_{EB}" />}
          meaning="Avalia falhas severas originadas por correntes diretas de linha na ausência ou subdimensionamento de DPS Classe I na entrada (PEB)."
        />
        <TermCard
          id="term-fw"
          symbol={<Katex tex="F_W" />}
          title="Frequência de falha de sistemas internos por descarga direta na linha (S3)"
          category="frequencia"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, Tab. 7"
          formula={<Katex tex="F_W = (N_L + N_{DJ}) \cdot P_W" />}
          meaning="Número anual de falhas por sobretensões conduzidas originadas de impactos diretos na linha."
        />
        <TermCard
          id="term-fz"
          symbol={<Katex tex="F_Z" />}
          title="Frequência de falha de sistemas internos por descarga próxima à linha (S4)"
          category="frequencia"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, Tab. 7"
          formula={<Katex tex="F_Z = N_I \cdot P_Z" />}
          meaning="Número anual de falhas por surtos induzidos ao longo da linha (NI costuma ser numericamente elevado em linhas aéreas longas sem blindagem)."
        />
      </TermList>

      {/* TABELAS 5, 6 E 7 SEPARADAS */}
      <DataTable
        id="tab-p2-5"
        title="Tabela 5 (Parte 2) — Parâmetros relevantes para avaliação das componentes de risco"
        normRef="NBR 5419-2:2026, Tabela 5 (p. 33)"
        compact
        headers={['Símbolo', 'Denominação normativa', 'Seção de referência']}
        rows={[
          [<strong>ND</strong>, 'Número médio anual de eventos perigosos — na estrutura', 'A.2'],
          [<strong>NM</strong>, 'Número médio anual de eventos perigosos — próximo da estrutura', 'A.3'],
          [<strong>NL</strong>, 'Número médio anual de eventos perigosos — na linha elétrica conectada à estrutura', 'A.4'],
          [<strong>NI</strong>, 'Número médio anual de eventos perigosos — próximo de uma linha elétrica conectada', 'A.5'],
          [<strong>NDJ</strong>, 'Número médio anual de eventos perigosos — na estrutura adjacente (Fig. A.5)', 'A.2'],
          [<strong>PA</strong>, 'Probabilidade (S1) de ferimentos em seres vivos por choque elétrico', 'B.2'],
          [<strong>PB</strong>, 'Probabilidade (S1) de danos físicos', 'B.3'],
          [<strong>PC</strong>, 'Probabilidade (S1) de falha na instalação ou equipamentos', 'B.4'],
          [<strong>PM</strong>, 'Probabilidade (S2) de falha na instalação ou equipamentos', 'B.4.5'],
          [<strong>PU</strong>, 'Probabilidade (S3) de ferimentos em seres vivos por choque elétrico', 'B.5'],
          [<strong>PV</strong>, 'Probabilidade (S3) de danos físicos', 'B.6'],
          [<strong>PW</strong>, 'Probabilidade (S3) de falha na instalação ou equipamentos', 'B.7'],
          [<strong>PZ</strong>, 'Probabilidade (S4) de falha na instalação ou equipamentos', 'B.8'],
          [<strong>LA = LU</strong>, 'Perda devido a ferimentos em seres vivos por choque elétrico', 'C.3'],
          [<strong>LB = LV</strong>, 'Perda devido a danos físicos', 'C.3, C.4, C.5, C.6'],
          [<strong>LC = LM = LW = LZ</strong>, 'Perda devido à falha na instalação ou equipamentos', 'C.3, C.4, C.6'],
        ]}
      />

      <DataTable
        id="tab-p2-6"
        title="Tabela 6 (Parte 2) — Componentes de risco para diferentes tipos de danos e fontes de danos"
        normRef="NBR 5419-2:2026, Tabela 6 (p. 34)"
        compact
        headers={['Tipo de dano', 'S1 (na estrutura)', 'S2 (próximo estr.)', 'S3 (na linha)', 'S4 (próximo linha)']}
        rows={[
          [
            'D1 — Choque elétrico',
            <Katex key="t6-ra" tex="R_A = N_D \cdot P_A \cdot L_A" />,
            '—',
            <Katex key="t6-ru" tex="R_U = (N_L + N_{DJ}) \cdot P_U \cdot L_U" />,
            '—',
          ],
          [
            'D2 — Danos físicos',
            <Katex key="t6-rb" tex="R_B = N_D \cdot P_B \cdot L_B" />,
            '—',
            <Katex key="t6-rv" tex="R_V = (N_L + N_{DJ}) \cdot P_V \cdot L_V" />,
            '—',
          ],
          [
            'D3 — Falha de sistemas internos',
            <Katex key="t6-rc" tex="R_C = N_D \cdot P_C \cdot L_C" />,
            <Katex key="t6-rm" tex="R_M = N_M \cdot P_M \cdot L_M" />,
            <Katex key="t6-rw" tex="R_W = (N_L + N_{DJ}) \cdot P_W \cdot L_W" />,
            <Katex key="t6-rz" tex="R_Z = N_I \cdot P_Z \cdot L_Z" />,
          ],
        ]}
      />

      <DataTable
        id="tab-p2-7"
        title="Tabela 7 (Parte 2) — Frequência parcial de danos para cada fonte de dano"
        normRef="NBR 5419-2:2026, Tabela 7 (p. 38)"
        compact
        headers={['Tipo de perda', 'S1 (na estrutura)', 'S2 (próximo estr.)', 'S3 (na linha)', 'S4 (próximo linha)']}
        rows={[
          [
            'D3 — Perda de serviço devido à falha dos sistemas internos',
            <div key="t7-s1" className="space-y-1">
              <div><Katex tex="F_C = N_D \cdot P_C" /></div>
              <div><Katex tex="F_B = N_D \cdot P_B^a" /></div>
            </div>,
            <Katex key="t7-s2" tex="F_M = N_M \cdot P_M" />,
            <div key="t7-s3" className="space-y-1">
              <div><Katex tex="F_W = (N_L + N_{DJ}) \cdot P_W" /></div>
              <div><Katex tex="F_V = (N_L + N_{DJ}) \cdot P_{EB}" /></div>
            </div>,
            <Katex key="t7-s4" tex="F_Z = N_I \cdot P_Z" />,
          ],
        ]}
        footnote="Nota a (Tabela 7): FB aplica-se apenas para equipamentos situados na ZPR 0A, isolados ou que pertençam ao topo de uma estrutura."
      />

      <Callout variant="nota" title="Análise de custo-benefício econômico (R4 — Anexo D informativo)" normRef="NBR 5419-2:2026, Anexo D (Eq. D.7–D.12)">
        <p>
          O risco econômico <Katex tex="R_4" /> confronta o custo anual da perda sem proteção (
          <Katex tex="C_L = R_4 \cdot c_t" />) com o custo residual (
          <Katex tex="C_{RL} = R'_4 \cdot c_t" />) somado ao custo anualizado das medidas (
          <Katex tex="C_{PM} = C_P(i + a + m)" />, com <Katex tex="i" /> = juros,{' '}
          <Katex tex="a" /> = amortização e <Katex tex="m" /> = manutenção). A proteção é
          economicamente vantajosa quando a economia anual líquida é positiva:{' '}
          <Katex tex="S_M = C_L - (C_{PM} + C_{RL}) > 0" />.
        </p>
      </Callout>

      {/* ================================================================
          2.7 LIMITES TOLERÁVEIS (TABELA 4, FT) E PROCESSO ITERATIVO
      ================================================================ */}
      <SectionHeading
        id="processo-iterativo"
        title="Limites toleráveis (Tabela 4 e FT) e seleção iterativa de medidas"
        normRef="NBR 5419-2:2026, Seções 5.3, 5.4.7, Tabela 4 e Seções 7.3.3–7.3.4"
      />

      <TermList columns={2}>
        <TermCard
          id="term-rt"
          symbol={<Katex tex="R_T" />}
          title="Risco tolerável normativo"
          category="risco"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, Tabela 4 (p. 27)"
          meaning="Valor máximo admissível de risco anual: 10⁻⁵ para R1 (vida humana — obrigatório) e 10⁻⁴ para R3 (patrimônio cultural — obrigatório quando aplicável). Se R > RT, medidas de proteção são obrigatórias."
        />
        <TermCard
          id="term-ft"
          symbol={<Katex tex="F_T" />}
          title="Frequência tolerável de danos (sistemas críticos vs. não críticos)"
          category="frequencia"
          unit="ano⁻¹"
          normRef="NBR 5419-2:2026, 7.3.3 e 7.3.4 (p. 38)"
          meaning="Para sistemas críticos (cuja falha afeta uma comunidade, gera perdas irreversíveis/longa duração ou risco indireto à vida), o limite máximo obrigatório é FT = 0,1 ano⁻¹ (não pode ser flexibilizado salvo imposição de autoridade com jurisdição). Para sistemas não críticos, o valor representativo é FT = 1 ano⁻¹."
        />
      </TermList>

      <DataTable
        id="tab-p2-4"
        title="Tabela 4 (Parte 2) — Valores típicos de risco tolerável RT"
        normRef="NBR 5419-2:2026, Tabela 4 (p. 27)"
        compact
        headers={['Risco', 'Descrição', 'RT (ano⁻¹)']}
        rows={[
          [<strong><Katex tex="R_1" /></strong>, 'Risco de perda de vida humana ou ferimentos permanentes', <strong><Katex tex="10^{-5}" /></strong>],
          [<strong><Katex tex="R_3" /></strong>, 'Risco de perda de patrimônio cultural', <strong><Katex tex="10^{-4}" /></strong>],
        ]}
        footnote="Complemento: Frequência tolerável FT (Seção 7.3.4): 0,1 ano⁻¹ (sistemas críticos — máximo obrigatório) e 1 ano⁻¹ (não críticos — representativo). Para R4 (Anexo D informativo): valor representativo 10⁻³ ano⁻¹."
      />

      <Callout variant="atencao" title="Regra especial para estruturas com risco de explosão" normRef="NBR 5419-2:2026, Seção 5.4.7">
        <p>
          Onde exigido pelas autoridades competentes em estruturas com risco de explosão, deve ser
          adotado no mínimo um <strong>SPDA Nível II</strong> (NP I é sempre aceito; NP III somente
          mediante justificativa técnica formal aceita pela autoridade).
        </p>
      </Callout>

      <RiskFlowchartDiagram />

      <DataTable
        title="Guia tático de diagnóstico — Em qual medida atuar conforme a parcela dominante"
        normRef="NBR 5419-2:2026, Seções 5.4 e 7.3 / Tabela 3"
        compact
        headers={['Parcela dominante', 'Causa física', 'Medidas corretivas mais eficazes']}
        rows={[
          [<strong><Katex tex="R_B" /></strong>, 'Incêndio/dano físico por raio direto na estrutura', 'Instalar/elevar classe do SPDA (reduz PB), melhorar combate a incêndio (reduz rp).'],
          [<strong><Katex tex="R_V" /> / <Katex tex="F_V" /></strong>, 'Dano físico por surto conduzido na linha (S3)', 'DPS Classe I na entrada (reduz PEB), blindagem da linha / interface isolante (reduz PLD/CLD).'],
          [<strong><Katex tex="R_A" /> / <Katex tex="R_U" /></strong>, 'Choque elétrico (toque/passo)', 'Descidas naturais, isolação XLPE, restrições físicas (PTA/PTU), piso isolante (rt), DPS Cl. I (PEB).'],
          [<strong><Katex tex="F_C" /> / <Katex tex="F_W" /> / <Katex tex="F_Z" /></strong>, 'Falha de eletrônicos por surtos conduzidos', 'Sistema coordenado de DPS (reduz PSPD), blindagem contínua de linhas (CLD/CLI = 0) ou fibra óptica.'],
          [<strong><Katex tex="F_M" /></strong>, 'Falha de eletrônicos por campo EM próximo (S2)', 'DPS coordenado (PSPD) + roteamento sem laços / eletrodutos metálicos (reduz KS3) + blindagem espacial (KS1/KS2).'],
        ]}
      />
    </article>
  )
}
