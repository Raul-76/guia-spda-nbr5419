import { DpsCoordinationCalc } from '../components/calculators/DpsCoordinationCalc'
import { EarthingLengthCalc } from '../components/calculators/EarthingLengthCalc'
import { SeparationDistanceCalc } from '../components/calculators/SeparationDistanceCalc'
import { CaptureMethodsDiagram } from '../components/diagrams/CaptureMethodsDiagram'
import { DpsLoopDiagram } from '../components/diagrams/DpsLoopDiagram'
import { ZprDiagram } from '../components/diagrams/ZprDiagram'
import { Callout } from '../components/ui/Callout'
import { DataTable } from '../components/ui/DataTable'
import { Math as Katex } from '../components/ui/Math'
import { NormBadge } from '../components/ui/NormBadge'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TermCard, TermList } from '../components/ui/TermCard'

export function Module3DesignMps() {
  return (
    <article className="doc-prose">
      <header className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-amber-300 dark:bg-slate-100 dark:text-slate-950">
            MÓDULO 03
          </span>
          <NormBadge>ABNT NBR 5419-3:2026 e NBR 5419-4:2026</NormBadge>
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Projeto do SPDA Externo, SPDA Interno e MPS
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Explicação individual, termo por termo, de todos os subsistemas e parâmetros de projeto do{' '}
          <strong>SPDA (Parte 3)</strong> e das <strong>MPS (Parte 4)</strong>, acompanhada de{' '}
          <strong>todas as tabelas oficiais separadas</strong> (Tabelas 1 a 13 e B.1 da Parte 3;
          Tabelas 1, A.1 a A.6, B.1–B.4 e D.1 da Parte 4) e três calculadoras interativas.
        </p>
      </header>

      {/* ================================================================
          PARTE A — SPDA EXTERNO (NBR 5419-3:2026)
      ================================================================ */}
      <SectionHeading
        id="spda-isolado-natural"
        title="SPDA isolado vs. não isolado e componentes naturais"
        normRef="NBR 5419-3:2026, Seções 4, 5.1, 5.3.2.16, 5.4.5 e Tabela 1"
      />
      <p>
        Definido o Nível de Proteção (Tabela 1) pela Análise de Risco da Parte 2, o projetista
        define a arquitetura física do SPDA externo. Veja cada conceito separadamente:
      </p>

      <DataTable
        id="tab-p3-1"
        title="Tabela 1 (Parte 3) — Níveis de proteção da PDA"
        normRef="NBR 5419-3:2026, Tabela 1 (p. 17)"
        compact
        headers={['Nível de proteção da PDA (Classe do SPDA)', 'Severidade relativa']}
        rows={[
          [<strong>I</strong>, 'Máxima proteção (esfera 20 m, malha 5×5 m, descidas 10 m)'],
          [<strong>II</strong>, 'Alta proteção (esfera 30 m, malha 10×10 m, descidas 10 m)'],
          [<strong>III</strong>, 'Proteção padrão/moderada (esfera 45 m, malha 15×15 m, descidas 15 m)'],
          [<strong>IV</strong>, 'Proteção básica (esfera 60 m, malha 20×20 m, descidas 20 m)'],
        ]}
      />

      <TermList>
        <TermCard
          id="term-spda-isolado"
          symbol="Isolado"
          title="SPDA externo isolado da estrutura a ser protegida"
          category="spda"
          normRef="NBR 5419-1:2026, 3.115 / NBR 5419-3:2026, 5.1.2"
          meaning="SPDA cujos subsistemas de captação e descida são afastados da edificação (por mastros independentes, cabos suspensos ou suportes isolantes) respeitando rigorosamente a distância de segurança s, impedindo que a corrente do raio tenha contato com a estrutura."
          whenApplies="Recomendado quando efeitos térmicos ou centelhamento no ponto de impacto podem causar incêndio ou explosão (coberturas combustíveis, tanques de inflamáveis, áreas classificadas)."
        />
        <TermCard
          id="term-spda-nao-isolado"
          symbol="Não isolado"
          title="SPDA externo não isolado da estrutura a ser protegida"
          category="spda"
          normRef="NBR 5419-1:2026, 3.116 / NBR 5419-3:2026, 5.1.2"
          meaning="SPDA instalado diretamente sobre a estrutura ou empregando elementos construtivos metálicos da própria edificação (componentes naturais), permitindo que a corrente flua pela envoltória estrutural de forma controlada e equipotencializada."
          whenApplies="Solução padrão na maioria das edificações em concreto armado, alvenaria e galpões metálicos, sempre associada a um SPDA interno (BEP/BEL e verificação de s)."
        />
        <TermCard
          id="term-comp-natural"
          symbol="Natural"
          title="Componente natural do SPDA (estrutural)"
          category="spda"
          normRef="NBR 5419-1:2026, 3.19 / NBR 5419-3:2026, 5.1.3.2, 5.3.2.16 e 5.4.5"
          meaning="Elemento metálico não instalado especificamente para proteção contra raios, mas que atende aos requisitos normativos e assume função de captação (telhas metálicas da Tab. 3), descida (pilares de aço ou armaduras de concreto armado) ou aterramento (fundações)."
          howToGet="Em concreto armado convencional (NÃO protendido): mínimo de 50% das conexões entre barras verticais e horizontais firmemente amarradas/soldadas, transpasse mínimo de 20φ e pelo menos uma linha vertical contínua por pilar, validada pelo ensaio de continuidade (Anexo F)."
          whenApplies="PROIBIDO usar armaduras de concreto protendido como componente natural de captação ou descida (5.3.2.16.6 e 5.4.5.2), pelo risco de fragilização térmica dos cabos tensionados."
        />
        <TermCard
          id="term-plano-ref"
          symbol="Plano ref."
          title="Plano de referência (para métodos de captação)"
          category="spda"
          normRef="NBR 5419-1:2026, 3.99 / NBR 5419-3:2026, 5.3"
          meaning="Superfície (geralmente plana) sobre a qual se projeta o volume de proteção do ângulo α ou sobre a qual rola a esfera rolante. Uma mesma edificação com múltiplos pavimentos, platibandas e casas de máquinas pode exigir vários planos de referência em cotas distintas."
        />
      </TermList>

      {/* 3.2 Captação */}
      <SectionHeading
        id="captacao-metodos"
        title="Subsistema de captação: Ângulo de Proteção, Malhas e Esfera Rolante"
        normRef="NBR 5419-3:2026, Seção 5.3, Tabelas 2, 3 e 4, Fig. 1"
      />
      <p>
        O <strong>subsistema de captação</strong> intercepta descargas diretas e cria a zona{' '}
        <Katex tex="\text{ZPR } 0_B" />. A norma reconhece três métodos de posicionamento — que
        podem ser combinados na mesma cobertura —, além das regras específicas para chapas metálicas
        naturais e descargas laterais em edifícios altos:
      </p>

      <TermList>
        <TermCard
          id="term-esfera-rolante"
          symbol={<Katex tex="R" />}
          title="Método da Esfera Rolante (Modelo Eletrogeométrico)"
          category="spda"
          unit="m"
          normRef="NBR 5419-3:2026, 5.3.2.2 / Tabela 2"
          formula={<Katex tex="R = 20\text{ m (NP I)} \quad | \quad 30\text{ m (NP II)} \quad | \quad 45\text{ m (NP III)} \quad | \quad 60\text{ m (NP IV)}" />}
          meaning="Consiste em rolar uma esfera fictícia de raio R em todas as direções sobre o solo, fachadas e cobertura. Todo ponto que a esfera NÃO consegue tocar sem antes encostar nos captores está protegido (ZPR 0B)."
          howToGet="Raio R obtido diretamente na Tabela 2 (derivado de r = 10·I^0,65 da Parte 1, Tabela 4)."
          whenApplies="É o método universal: aplica-se a qualquer geometria (inclusive coberturas curvas, saliências irregulares e edifícios altos)."
        />
        <TermCard
          id="term-angulo-prot"
          symbol={<Katex tex="\alpha(h_1)" />}
          title="Método do Ângulo de Proteção (Franklin)"
          category="spda"
          unit="graus (°)"
          normRef="NBR 5419-3:2026, 5.3.2.3 / Tabela 2 / Figura 1"
          meaning="Define um cone (mastro vertical) ou prisma triangular (cabo suspenso) com abertura angular α a partir da vertical, onde h1 é a altura do captor acima do plano de referência a ser protegido."
          howToGet="Ler α na Figura 1 da Parte 3 em função da altura h1 e do NP. Para h1 < 2 m, α mantém-se constante no valor de 2 m (≈ 71° a 79°); no limite máximo h1 = R, α cai para ≈ 23°."
          whenApplies="Restrito a estruturas simples com altura h1 ≤ R (20/30/45/60 m). Para h1 > R, o método NÃO pode ser usado — aplicar esfera rolante ou malhas."
        />
        <TermCard
          id="term-malhas"
          symbol={<Katex tex="w \times w" />}
          title="Método das Malhas (Gaiola de Faraday)"
          category="spda"
          unit="m × m"
          normRef="NBR 5419-3:2026, 5.3.2.5–5.3.2.7 / Tabela 2"
          meaning="Rede de condutores captores dispostos sobre bordas, platibandas, cumeeiras e superfície plana da cobertura formando retículos com dimensões máximas conforme a Tabela 2 (5×5, 10×10, 15×15 ou 20×20 m)."
          howToGet="Admite-se ampliar uma das dimensões da malha em até +25%, desde que o perímetro total do módulo não aumente (ex.: 15×15 m → 18,75×11,25 m). Em telhados com inclinação > 10%, é obrigatório instalar condutores nas cumeeiras."
          whenApplies="Adequado para superfícies planas. PROIBIDO para proteção de superfícies curvas (arcos, abóbadas e cúpulas)."
        />
        <TermCard
          id="term-descarga-lateral"
          symbol={<Katex tex="H > 60\text{ m}" />}
          title="Proteção contra descargas laterais em edifícios altos"
          category="spda"
          unit="m"
          normRef="NBR 5419-3:2026, 5.3.2.14.2"
          meaning="Edificações com altura superior a 60 m podem receber impactos laterais diretamente nas fachadas, especialmente no topo."
          howToGet="Aplicar a esfera rolante correspondente ao NP IV (R = 60 m) nos 20% superiores da altura total da estrutura (acima da cota de 60 m), posicionando captores laterais ou anéis captadores nos pontos onde a esfera tocar a fachada."
        />
        <TermCard
          id="term-espessura-t"
          symbol={<Katex tex="t / t' / t_{50}" />}
          title="Espessuras mínimas de chapas metálicas naturais e tempo térmico t50"
          category="spda"
          unit="mm / s"
          normRef="NBR 5419-3:2026, 5.3.2.16 / Tabelas 3 e 4"
          meaning="t é a espessura mínima da chapa metálica que previne perfuração sob arco elétrico da componente longa; t' é a espessura mínima quando perfuração ou ponto quente interno são aceitáveis; t50 é o tempo para a chapa dissipar 50% da elevação máxima de temperatura ΔT."
          howToGet="Consultar Tabela 3 (espessuras t e t' do metal-base, ignorando revestimentos finos) e Tabela 4 (elevações ΔT para espessuras t'' de 3 a 7 mm sob NP I, Q = 200 C)."
          whenApplies="Tinta ou verniz até 1 mm (ou PVC até 0,5 mm) não são considerados isolantes contra a descarga (5.3.2.16.5). Perda de espessura por corrosão deve ser considerada (Nota e da Tab. 3)."
        />
      </TermList>

      <CaptureMethodsDiagram />

      <DataTable
        id="tab-p3-2"
        title="Tabela 2 (Parte 3) — Valores máximos dos raios da esfera rolante, tamanho dos módulos da malha e ângulo de proteção"
        normRef="NBR 5419-3:2026, Tabela 2 (p. 21)"
        compact
        headers={[
          'Nível de proteção do SPDA',
          'Raio da esfera rolante R (m)',
          'Máximo afastamento dos condutores da malhaᵃ (m)',
          'Ângulo de proteção α°',
        ]}
        rows={[
          [<strong>I</strong>, '20', '5 × 5', 'Ver Figura 1 (H ≤ 20 m)'],
          [<strong>II</strong>, '30', '10 × 10', 'Ver Figura 1 (H ≤ 30 m)'],
          [<strong>III</strong>, '45', '15 × 15', 'Ver Figura 1 (H ≤ 45 m)'],
          [<strong>IV</strong>, '60', '20 × 20', 'Ver Figura 1 (H ≤ 60 m)'],
        ]}
        footnote="Nota a (Tabela 2): Ver também item 5.3.2.7 (regra de tolerância de +25% em uma dimensão mantendo o perímetro constante). Para ângulo α exato em função de h1, consultar Figura 1 (p. 22)."
      />

      <DataTable
        id="tab-p3-3"
        title="Tabela 3 (Parte 3) — Espessura mínima de chapas metálicas ou tubulações metálicas em subsistemas de captação"
        normRef="NBR 5419-3:2026, Tabela 3 (p. 24)"
        compact
        headers={[
          'Nível de proteção do SPDA',
          'Componente principal do materialᶜ',
          'Espessuraᵃ t (mm)',
          "Espessuraᵇ t' (mm)",
        ]}
        rows={[
          ['I a IV', 'Chumbo', '—', '2,0'],
          ['I a IV', 'Aço (inoxidável, zincado a quente)', '4ᵈ', '0,5'],
          ['I a IV', 'Titânio', '4', '0,5'],
          ['I a IV', 'Cobre', '5', '0,5'],
          ['I a IV', 'Alumínio', '7', '0,65'],
          ['I a IV', 'Zinco', '—', '0,7'],
        ]}
        footnote={
          <div className="space-y-1">
            <div><strong>a:</strong> <em>t</em> previne perfuração, mas a possibilidade de problemas de ignição deve ser analisada.</div>
            <div><strong>b:</strong> <em>t&apos;</em> somente para chapas metálicas, se não for necessário prevenir perfuração, ponto quente ou problemas com ignição.</div>
            <div><strong>c:</strong> Em chapas recobertas com ligas metálicas (ex.: aço revestido com Al-Zn-Si), considerar a espessura do material principal.</div>
            <div><strong>d:</strong> Em estruturas com áreas classificadas, estudos específicos podem ser necessários para evitar pontos quentes e ignição.</div>
            <div><strong>e:</strong> Eventuais diminuições de espessura devido à corrosão do metal devem ser consideradas.</div>
          </div>
        }
      />

      <DataTable
        id="tab-p3-4"
        title="Tabela 4 (Parte 3) — Elevações máximas de temperatura ΔT da superfície interna e tempo t50 sob NP I (Q = 200 C)"
        normRef="NBR 5419-3:2026, Tabela 4 (p. 25)"
        compact
        headers={[
          'Componente principal do material',
          't\'\' = 3 mm (ΔT)',
          't\'\' = 4 mm (ΔT)',
          't\'\' = 5 mm (ΔT)',
          't\'\' = 6 mm (ΔT)',
          't\'\' = 7 mm (ΔT)',
          't50 (s)',
        ]}
        rows={[
          ['Cobre', '1 050', '890', '670', '520', '430', '0,65'],
          ['Latão', '860', '730', '550', '400', '290', '0,80'],
          ['Alumínio', '640', '630', '590', '520', '440', '0,95'],
          ['Aço (St37)', '1 430', '1 080', '830', '660', '520', '3,6'],
          ['Aço inoxidável (V2A)', '1 360', '940', '620', '410', '290', '8,0'],
        ]}
        footnote="NOTA: Se os metais forem revestidos com isolante térmico na superfície interna (PTFE ou borracha de 2 mm), as temperaturas não excedem 200 °C para chapas ≥ 4 mm e 260 °C para chapas de 3 mm. t50 indica o tempo para o material dissipar 50% da elevação máxima alcançada."
      />

      {/* 3.3 Descidas */}
      <SectionHeading
        id="descidas-aneis"
        title="Subsistema de descidas, anéis intermediários e fixação"
        normRef="NBR 5419-3:2026, Seção 5.4, Tabela 5 e Seção 5.6"
      />
      <p>
        O subsistema de descidas divide a corrente total em múltiplos caminhos paralelos para reduzir
        a queda indutiva (distância <Katex tex="s" />) e o campo magnético interno. Veja cada termo
        separadamente:
      </p>

      <TermList>
        <TermCard
          id="term-descida"
          symbol="Descida"
          title="Condutor de descida (natural ou não natural)"
          category="spda"
          normRef="NBR 5419-3:2026, 5.4.3 / Tabela 5"
          formula={<Katex tex="n_{\text{mín}} = \max\!\left(2,\;\left\lceil \frac{\text{Perímetro}}{d_{\text{Tab.5}}} \right\rceil\right)" />}
          meaning="Caminho condutivo vertical que liga a captação ao aterramento. Deve ser distribuído simetricamente no perímetro, preferencialmente nos cantos (5.4.3.2), com o trajeto mais curto e retilíneo possível."
          howToGet="Espaçamento médio máximo dado pela Tabela 5 (10/10/15/20 m). Admite-se variação de até +20% entre duas descidas adjacentes, sem reduzir o número mínimo total de descidas (5.4.3.3)."
          whenApplies="Número mínimo absoluto: 2 descidas para qualquer estrutura não isolada (5.4.3.1). Não são permitidas emendas ao longo das descidas externas (5.4.6.1), salvo na conexão de ensaio."
        />
        <TermCard
          id="term-anel-interm"
          symbol="Anel"
          title="Condutor de interligação em anel (anel intermediário)"
          category="spda"
          normRef="NBR 5419-1:2026, 3.22 / NBR 5419-3:2026, 5.4.3 / Tabela 5"
          meaning="Condutor horizontal formando laço fechado ao redor do perímetro da estrutura que interliga todas as descidas em intervalos verticais regulares."
          howToGet="Mesmo espaçamento vertical da Tabela 5 (a cada 10 m em NP I/II; 15 m em NP III; 20 m em NP IV)."
          whenApplies="Equaliza a divisão da corrente entre as descidas, reduzindo o coeficiente kc e a distância de segurança s nos pavimentos elevados."
        />
        <TermCard
          id="term-conexao-ensaio"
          symbol="Ensaio"
          title="Conexão de ensaio (caixa de inspeção / medição)"
          category="spda"
          normRef="NBR 5419-1:2026, 3.23 / NBR 5419-3:2026, 5.4.6.1 e 5.6.3.2"
          meaning="Conector desmontável instalado em cada descida não natural para permitir inspeção e ensaios elétricos de continuidade."
          howToGet="Sugerida a cerca de 1,5 m de altura acima do nível do solo (protegida contra danos mecânicos e acessível). Não se exige conexão de ensaio em descidas naturais (pilares em concreto armado/aço)."
        />
        <TermCard
          id="term-fixacao"
          symbol="Fixação"
          title="Espaçamento de componentes de fixação mecânica"
          category="spda"
          normRef="NBR 5419-3:2026, 5.6.2.2"
          meaning="Presilhas, suportes e isoladores que sustentam os condutores frente a esforços eletrodinâmicos, vento e dilatação térmica."
          howToGet="Espaçamento máximo de 1,0 m em trechos horizontais e 1,5 m em trechos verticais ou inclinados."
        />
      </TermList>

      <DataTable
        id="tab-p3-5"
        title="Tabela 5 (Parte 3) — Distância entre os condutores de descida e entre anéis intermediários (SPDA não isolado)"
        normRef="NBR 5419-3:2026, Tabela 5 (p. 27)"
        compact
        headers={['Nível de proteção do SPDA', 'I', 'II', 'III', 'IV']}
        rows={[[<strong>Distâncias típicas (m)</strong>, '10', '10', '15', '20']]}
        footnote="Número mínimo de descidas: 2 (5.4.3.1). Tolerância individual de até +20% entre descidas adjacentes sem reduzir o total mínimo (5.4.3.3)."
      />

      {/* 3.4 Aterramento */}
      <SectionHeading
        id="aterramento-spda"
        title="Subsistema de aterramento (atualização 2026) e cálculo de l1"
        normRef="NBR 5419-3:2026, Seção 5.5, Figura 3 e Equações 1–3"
      />

      <Callout
        variant="atencao"
        title="Mudança estrutural em 2026: extinção da nomenclatura 'Tipo A' e 'Tipo B'"
        normRef="NBR 5419-3:2026, Seção 5.5.2.1 e Nota 1"
      >
        <p>
          A edição 2026 <strong>extinguiu</strong> a classificação "Tipo A" e "Tipo B". Em seu
          lugar, estabelece uma <strong>ordem preferencial obrigatória</strong>: (a) armaduras das
          fundações com interligação horizontal (baldrames/radier); (b) armaduras das fundações sem
          interligação horizontal (interligadas por condutor enterrado ou mitigadas pela Seção 8);
          (c) anel condutor fechado externo (com ou sem malha interna), enterrado a ≥ <strong>0,5 m</strong>{' '}
          de profundidade e cerca de <strong>1 m das paredes externas</strong> (5.5.3). Hastes
          verticais cravadas passaram a ser enquadradas exclusivamente como{' '}
          <strong>eletrodos complementares</strong> (Nota 1).
        </p>
      </Callout>

      <TermList>
        <TermCard
          id="term-rho"
          symbol={<Katex tex="\rho" />}
          title="Resistividade elétrica do solo"
          category="spda"
          unit="Ω·m"
          normRef="NBR 5419-3:2026, 5.5.2.3 / Fig. 3"
          meaning="Propriedade física do terreno que mede sua oposição à dispersão de corrente elétrica. Solos arenosos ou rochosos (alto ρ) exigem eletrodos de maior extensão para dissipar a corrente impulsiva sem elevar excessivamente os potenciais."
          howToGet="Obtida em campo por prospecção geoelétrica (método de Wenner ou Schlumberger — ABNT NBR 7117-1)."
          whenApplies="Em NP I (acima de 500 Ω·m) e NP II (acima de 800 Ω·m), determina diretamente o comprimento mínimo l1."
        />
        <TermCard
          id="term-l1"
          symbol={<Katex tex="l_1" />}
          title="Comprimento mínimo de referência do eletrodo de aterramento"
          category="spda"
          unit="m"
          normRef="NBR 5419-3:2026, 5.5.2.3 / Fig. 3 / Eq. 1a e 1b"
          formula={
            <Katex tex="l_1 = \begin{cases} 5\text{ m} & \text{NP III e NP IV (qualquer }\rho\text{)} \\ \max(5,\; 0{,}03\,\rho - 10) & \text{NP I (Eq. 1a; cresce para }\rho > 500\ \Omega\cdot\text{m)} \\ \max(5,\; 0{,}02\,\rho - 11) & \text{NP II (Eq. 1b; cresce para }\rho > 800\ \Omega\cdot\text{m)} \end{cases}" />
          }
          meaning="Parâmetro geométrico mínimo que garante impedância impulsiva de aterramento segura para o NP adotado, substituindo critérios arbitrários de '10 Ω'."
          whenApplies="Para fundações naturais com ≥ 10 descidas naturais interligadas, dispensam-se eletrodos complementares independentemente de l1."
        />
        <TermCard
          id="term-re"
          symbol={<Katex tex="r_e" />}
          title="Raio equivalente da área cercada pelo eletrodo em anel/fundação"
          category="spda"
          unit="m"
          normRef="NBR 5419-3:2026, 5.5.2.3, Eq. 1"
          formula={<Katex tex="r_e = \sqrt{\frac{A}{\pi}} \ge l_1" />}
          meaning="Raio de um círculo com a mesma área A (em m²) delimitada pelo anel de aterramento ou fundações interligadas da estrutura."
          howToGet="Calcular A da projeção do anel e comparar re com l1. Se re ≥ l1, o anel/fundação já atende sem necessidade de eletrodos complementares."
        />
        <TermCard
          id="term-lr-lv"
          symbol={<Katex tex="l_r / l_v" />}
          title="Eletrodos complementares horizontais radiais (lr) e verticais (lv)"
          category="spda"
          unit="m"
          normRef="NBR 5419-3:2026, 5.5.2.4, Eq. 2 e 3"
          formula={<Katex tex="l_r = l_1 - r_e \quad \text{(Eq. 2 — horizontal radial)} \qquad | \qquad l_v = \frac{l_1 - r_e}{2} \quad \text{(Eq. 3 — vertical cravado)}" />}
          meaning="Extensão adicional obrigatória a ser conectada ao anel em cada ponto de descida (ou distribuída simetricamente, mínimo 2 eletrodos) quando re < l1."
          whenApplies="Se não houver espaço físico externo para instalar lr ou lv, aplicar medidas de toque/passo (Seção 8) combinadas com reavaliação da corrente I_imp dos DPS na entrada (5.5.2.4)."
        />
      </TermList>

      <SectionHeading
        id="calc-aterramento"
        level={3}
        title="Calculadora interativa: Verificação do eletrodo de aterramento (l1, re, lr, lv)"
        normRef="NBR 5419-3:2026, Seção 5.5.2.3"
      />
      <EarthingLengthCalc />

      {/* 3.5 Materiais */}
      <SectionHeading
        id="materiais-secoes"
        title="Materiais, corrosão e seções mínimas (Tabelas 6, 7 e 8 completas)"
        normRef="NBR 5419-3:2026, Seção 5.6 e Tabelas 6, 7 e 8 (pp. 33–37)"
      />
      <p>
        As <strong>Tabelas 6, 7 e 8</strong> da Parte 3 especificam integralmente a compatibilidade
        de uso/corrosão e as dimensões mínimas de todos os condutores não naturais. Observe o grande
        marco de 2026 na Tabela 7: a <strong>unificação do cobre para 35 mm²</strong> tanto na
        captação quanto nas descidas.
      </p>

      <DataTable
        id="tab-p3-6"
        title="Tabela 6 (Parte 3) — Materiais para componentes não naturais para SPDA e condições de utilização"
        normRef="NBR 5419-3:2026, Tabela 6 (pp. 33–34)"
        compact
        headers={[
          'Material',
          'Ao ar livre',
          'Na terra',
          'No reboco',
          'No concreto',
          'Resistência à corrosão',
          'Corrosão aumentada por',
          'Destruídos por acoplamento galvânico',
        ]}
        rows={[
          [
            <strong>Cobre</strong>,
            'Maciço / Encordoado / Cobertura',
            'Maciço / Encordoado / Cobertura',
            'Maciço / Encordoado / Cobertura',
            'Maciço / Encordoado / Cobertura',
            'Adequada em muitos ambientes',
            'Compostos sulfurados / Materiais orgânicos / Altos cloretos',
            '—',
          ],
          [
            <strong>Aço zincado a quente</strong>,
            'Maciço / Encordoado',
            'Maciço / Encordoado (Não permitido na transição concreto–terra)',
            'Maciço / Encordoado',
            'Maciço / Encordoado',
            'Aceitável no ar, em concreto e solos salubres',
            'Altos conteúdos de cloretos',
            'Cobre ao ar livre ou enterrado',
          ],
          [
            <strong>Aço inoxidável</strong>,
            'Maciço / Encordoado',
            'Maciço / Encordoado',
            'Maciço / Encordoado',
            'Maciço / Encordoado',
            'Adequada em muitos ambientes',
            'Altos conteúdos de cloretos',
            '—',
          ],
          [
            <strong>Aço cobreado</strong>,
            'Maciço / Encordoado',
            'Maciço / Encordoado',
            'Maciço / Encordoado',
            'Maciço / Encordoado',
            'Adequada em muitos ambientes',
            'Compostos sulfurados',
            '—',
          ],
          [
            <strong>Alumínio</strong>,
            'Maciço / Encordoado',
            <strong key="al-t" className="text-red-600 dark:text-red-400">Não permitido</strong>,
            <strong key="al-r" className="text-red-600 dark:text-red-400">Não permitido</strong>,
            <strong key="al-c" className="text-red-600 dark:text-red-400">Não permitido</strong>,
            'Adequada em atmosferas com baixos sulfurados e cloretos',
            'Soluções alcalinas',
            'Cobre',
          ],
        ]}
        footnote={
          <div className="space-y-1">
            <div><strong>NOTA 1:</strong> Guia geral; em circunstâncias especiais, medidas anticorrosão mais rigorosas podem ser requeridas.</div>
            <div><strong>NOTA 2:</strong> Condutores encordoados são mais vulneráveis à corrosão do que sólidos, especialmente na entrada/saída concreto–terra.</div>
            <div><strong>NOTA 3:</strong> Aço zincado a quente pode oxidar-se em solo argiloso, úmido ou salgado.</div>
            <div><strong>NOTA 4:</strong> Não utilizar aço zincado a quente na transição concreto–terra evita corrosão galvânica acelerada.</div>
          </div>
        }
      />

      <DataTable
        id="tab-p3-7"
        title="Tabela 7 (Parte 3) — Material, configuração e área de seção mínima de captação, mastros e descidas não naturais"
        normRef="NBR 5419-3:2026, Tabela 7 (pp. 35–36)"
        compact
        headers={['Material', 'Configuração', 'Seção mín.ᶜ (mm²)', 'Dimensão mín.ᶜ (mm)', 'Normas Aplicáveis']}
        rows={[
          ['Cobre', 'Fita maciça', '35', 'Espessura 1,75', 'ABNT NBR 16462'],
          ['Cobre', 'Cilíndrico maciço', '35', 'Diâmetro 6,7', 'ABNT NBR 16462'],
          ['Cobre', 'Encordoadoʰ', '35', '—', 'ABNT NBR 5349 / NBR 6524'],
          ['Cobre', 'Captores verticais maciçosᵃ', '200', 'Diâmetro 16,0', 'ABNT NBR 16462'],
          ['Cobre', 'Captores verticais tubularesᵃ', '100', 'Espessura 1,2', '—'],
          ['Alumínio', 'Fita maciçaᵈ', '70', 'Espessura 3,0', 'ABNT NBR ISO 209'],
          ['Alumínio', 'Cilíndrico maciçoᵈ', '70', 'Diâmetro 9,5', 'ABNT NBR ISO 209'],
          ['Alumínio', 'Encordoadoʰ', '70', '—', 'ABNT NBR 7271'],
          ['Alumínio', 'Captores verticais maciçosᵃ,ᵈ', '200', 'Diâmetro 16,0', 'ABNT NBR ISO 209'],
          ['Alumínio', 'Captores verticais tubularesᵃ,ᵈ', '100', 'Espessura 1,2', 'ABNT NBR ISO 209'],
          ['Aço cobreado', 'Cilíndrico maciço', '35', 'Diâmetro 6,7', 'ABNT NBR 8120'],
          ['Aço cobreado', 'Encordoadoᶠ,ʰ', '35', '—', 'ABNT NBR 8121'],
          ['Aço cobreado', 'Captores verticais maciçosᵃ', '200', 'Diâmetro 16,0', 'ABNT NBR 13571'],
          ['Alumínio cobreado', 'Cilíndrico maciço', '50', 'Diâmetro 8,0', 'ABNT NBR 16219'],
          ['Alumínio cobreado', 'Encordoadoᵉ,ʰ', '70', '—', 'ABNT NBR 16362'],
          ['Aço zincado a quente', 'Fita maciça', '50', 'Espessura 2,5', 'ABNT NBR 7007 / NBR 6323'],
          ['Aço zincado a quente', 'Cilíndrico maciço', '50', 'Diâmetro 8,0', 'ABNT NBR 6323'],
          ['Aço zincado a quente', 'Encordoadoʰ', '50', '—', 'ABNT NBR 16730'],
          ['Aço zincado a quente', 'Captores verticais maciçosᵃ', '200', 'Diâmetro 16,0', 'ABNT NBR 6323'],
          ['Aço zincado a quente', 'Captores verticais tubularesᵃ', '100', 'Espessura 1,2', 'ABNT NBR 6323'],
          ['Aço inoxᵇ,ᵍ', 'Fita maciça', '50', 'Espessura 2,5', 'ABNT NBR 5601'],
          ['Aço inoxᵇ,ᵍ', 'Cilíndrico maciço', '50', 'Diâmetro 8,0', 'ABNT NBR 5601'],
          ['Aço inoxᵇ,ᵍ', 'Encordoadoʰ', '50', '—', 'ABNT NBR 5601'],
          ['Aço inoxᵇ,ᵍ', 'Captores verticais maciçosᵃ', '200', 'Diâmetro 16,0', 'ABNT NBR 5601'],
          ['Aço inoxᵇ,ᵍ', 'Captores verticais tubularesᵃ', '100', 'Espessura 1,2', 'ABNT NBR 5601'],
        ]}
        footnote={
          <div className="space-y-1">
            <div><strong>a:</strong> Quando esforços mecânicos (vento) não forem críticos, permite-se Ø mín. 9,5 mm com comprimento máx. 1 m; caso contrário, dimensionar mecanicamente pela ABNT NBR 6123.</div>
            <div><strong>b:</strong> Composição AISI 304 ou superior. <strong>c:</strong> Tolerância conforme norma de produto ou 5% da seção nominal na ausência desta.</div>
            <div><strong>d:</strong> Ligas de alumínio ≥ 50% IACS. <strong>e:</strong> Cordoalha alumínio cobreado ≥ 64% IACS. <strong>f:</strong> Cordoalha aço cobreado ≥ 30% IACS.</div>
            <div><strong>g:</strong> Aço inox a menos de 10 cm de material prontamente combustível requer cuidados térmicos (item 5.3.4). <strong>h:</strong> Aceito encordoamento com 7 fios.</div>
          </div>
        }
      />

      <DataTable
        id="tab-p3-8"
        title="Tabela 8 (Parte 3) — Material, configuração e dimensões mínimas de eletrodos de aterramento não naturais"
        normRef="NBR 5419-3:2026, Tabela 8 (p. 37)"
        compact
        headers={[
          'Material',
          'Configuração',
          'Eletrodo cravado (seção ou Ø)',
          'Eletrodo não cravado (mm²)',
          'Espessura (mm)',
          'Normas Aplicáveis',
        ]}
        rows={[
          ['Cobre', 'Encordoadoᵈ,ᵉ (cabo)', '—', '50', '—', 'ABNT NBR 5349 / NBR 6524'],
          ['Cobre', 'Cilíndrico maciço (não cravado)', '—', '50', '—', 'ABNT NBR 5111'],
          ['Cobre', 'Cilíndrico maciço (cravado)', 'Ø 15 mm', '—', '—', 'ABNT NBR 16462'],
          ['Cobre', 'Fita maciça (ou barra chata)', '—', '50', '2', 'ABNT NBR 16462'],
          ['Aço zincado a quente', 'Cilíndrico maciço', 'Ø 14 mm', '78', '—', 'ABNT NBR 6323'],
          ['Aço zincado a quente', 'Perfil L (cantoneira)', '290 mm²', '—', '3', 'ABNT NBR 6323'],
          ['Aço zincado a quente', 'Fita maciçaᶠ', '—', '90', '3', 'ABNT NBR 7007 / NBR 6323'],
          ['Aço zincado a quente', 'Encordoado', '—', '74', '—', 'ABNT NBR 16730'],
          ['Aço cobreadoᵇ', 'Cilíndrico maciçoᵃ', 'Ø 12,7 mm', '50', '—', 'ABNT NBR 13571'],
          ['Aço cobreadoᵇ', 'Encordoado', '—', '50ᵈ', '—', 'ABNT NBR 8121'],
          ['Aço inoxidávelᶜ', 'Cilíndrico maciço', 'Ø 15 mm', '—', '—', 'ABNT NBR 5601'],
          ['Aço inoxidávelᶜ', 'Fita maciça', '—', '100', '3', 'ABNT NBR 5601'],
        ]}
        footnote={
          <div className="space-y-1">
            <div><strong>a:</strong> Eletrodo cravado conforme ABNT NBR 13571. <strong>b:</strong> Não cravados conforme ABNT NBR 8120 / NBR 8121 (≥ 30% IACS).</div>
            <div><strong>c:</strong> AISI 304 ou superior. <strong>d:</strong> Consultar também ABNT NBR 16254. <strong>e:</strong> Aceito encordoamento com 7 ou 19 fios. <strong>f:</strong> Camada mínima de zinco de 70 µm.</div>
          </div>
        }
      />

      {/* ================================================================
          PARTE B — SPDA INTERNO, TOQUE/PASSO E INSPEÇÕES (NBR 5419-3:2026)
      ================================================================ */}
      <SectionHeading
        id="equipotencializacao"
        title="SPDA interno: Equipotencialização (BEP / BEL) e Tabelas 9, 10 e B.1"
        normRef="NBR 5419-3:2026, Seção 6.2, Tabelas 9, 10 e Anexo B (Tabela B.1)"
      />
      <p>
        O SPDA interno elimina diferenças de potencial perigosas entre partes metálicas e evita
        centelhamentos no interior da edificação. Veja cada elemento individualmente:
      </p>

      <TermList>
        <TermCard
          id="term-bep"
          symbol="BEP"
          title="Barramento de Equipotencialização Principal"
          category="spda"
          normRef="NBR 5419-1:2026, 3.7 / NBR 5419-3:2026, 6.2"
          meaning="Barramento principal instalado o mais próximo possível do ponto de entrada das linhas na edificação, conectado diretamente ao subsistema de aterramento, onde convergem massas metálicas, tubulações, condutores PE e DPS Classe I."
          howToGet="Seção mínima da barra: 50 mm² em cobre ou aço (Parte 4, Tabela 1); condutor de ligação ao aterramento conforme Tabela 9 (não enterrado) ou Tabela 8 (enterrado)."
        />
        <TermCard
          id="term-bel"
          symbol="BEL"
          title="Barramento de Equipotencialização Local"
          category="spda"
          normRef="NBR 5419-1:2026, 3.6 / NBR 5419-3:2026, 6.2"
          meaning="Barramentos secundários replicados em pavimentos superiores, salas técnicas, casas de máquinas ou edifícios extensos, interligados ao SPDA/aterramento e às massas locais."
          howToGet="Interligação entre BEP e BEL dimensionada pela Tabela 9 (16 mm² Cu / 25 mm² Al / 50 mm² aço zincado não enterrado)."
        />
        <TermCard
          id="term-le-direta-indireta"
          symbol="LE"
          title="Ligação equipotencial direta vs. indireta (DPS / centelhador de separação)"
          category="spda"
          normRef="NBR 5419-1:2026, 3.14 e 3.79 / NBR 5419-3:2026, 6.2"
          meaning="Ligação direta conecta permanentemente massas mortas (tubulações de água, estruturas metálicas, blindagens) ao BEP/BEL. Ligação indireta usa DPS Classe I (para condutores vivos de energia/sinal) ou centelhador de separação (para tubulações com proteção catódica ou restrição de corrente contínua), conduzindo apenas durante o surto."
        />
        <TermCard
          id="term-sc-min"
          symbol={<Katex tex="S_{C,\text{mín}} / L_c" />}
          title="Verificação de seção de blindagem por queda de tensão e comprimento Lc"
          category="spda"
          unit="mm² / m"
          normRef="NBR 5419-3:2026, Anexo B (Eq. B.1 / Tabela B.1)"
          formula={<Katex tex="S_{C,\text{mín}} = \frac{I_F \cdot \rho_c \cdot L_c \cdot 10^6}{U_W}\ [\text{mm}^2] \qquad (\text{limite térmico em cobre: } I_F \le 8 \cdot S_c)" />}
          meaning="Garante que a queda de tensão ôhmica ao longo do comprimento Lc da blindagem de um cabo externo submetido à parcela de corrente IF não ultrapasse a suportabilidade UW do equipamento."
          howToGet="Determinar Lc pela Tabela B.1 abaixo conforme o cabo esteja em contato com o solo ou isolado/no ar."
        />
      </TermList>

      <DataTable
        id="tab-p3-9"
        title="Tabela 9 (Parte 3) — Seções mínimas dos condutores não naturais entre barras de equipotencialização ou barras ao aterramento"
        normRef="NBR 5419-3:2026, Tabela 9 (p. 40)"
        compact
        headers={['Nível de proteção do SPDA', 'Modo de instalaçãoᵃ', 'Material', 'Área da seção (mm²)']}
        rows={[
          ['I a IV', 'Não enterrado', 'Cobre / Aço cobreado', <strong>16</strong>],
          ['I a IV', 'Não enterrado', 'Alumínio', <strong>25</strong>],
          ['I a IV', 'Não enterrado', 'Aço zincado a quente', <strong>50</strong>],
          ['I a IV', 'Enterrado', 'Conforme a Tabela 8', 'Conforme a Tabela 8'],
        ]}
        footnote="Nota a (Tabela 9): Quando esses condutores tiverem outras aplicações especificadas em outras normas (ex.: ABNT NBR 5410), o dimensionamento deve considerar as condições mais críticas."
      />

      <DataTable
        id="tab-p3-10"
        title="Tabela 10 (Parte 3) — Seções mínimas dos condutores que ligam as instalações metálicas internas às barras de equipotencialização"
        normRef="NBR 5419-3:2026, Tabela 10 (p. 40)"
        compact
        headers={['Nível de proteção do SPDA', 'Material', 'Área da seção (mm²)']}
        rows={[
          ['I a IV', 'Cobre', <strong>6</strong>],
          ['I a IV', 'Alumínio', <strong>10</strong>],
          ['I a IV', 'Aço zincado a quente', <strong>16</strong>],
        ]}
      />

      <DataTable
        id="tab-p3-b1"
        title="Tabela B.1 (Parte 3) — Comprimento Lc da linha elétrica a ser considerado conforme a condição da blindagem"
        normRef="NBR 5419-3:2026, Anexo B, Tabela B.1 (p. 55)"
        compact
        headers={['Condição da blindagem', 'Comprimento Lc']}
        rows={[
          ['Em contato com um solo de resistividade ρ (Ω·m)', <Katex key="lc1" tex="L_c \le 8 \times \sqrt{\rho}" />],
          ['Isolado do solo ou no ar', 'Distância entre a estrutura e o ponto de aterramento mais próximo da blindagem'],
        ]}
      />

      {/* 3.7 Distância de segurança s */}
      <SectionHeading
        id="distancia-seguranca"
        title="Distância de segurança (s) — termo por termo e Tabelas 11, 12 e 13"
        normRef="NBR 5419-3:2026, Seção 6.3, Tabelas 11, 12 e 13 e Anexo C"
      />
      <p>
        Quando uma parte metálica ou equipamento elétrico (denominado{' '}
        <strong>elemento-vítima</strong>, NBR 5419-1 item 3.56) não está equipotencializado ao
        captor ou à descida do SPDA, o afastamento físico <Katex tex="d" /> deve ser maior ou igual à{' '}
        <strong>distância de segurança <Katex tex="s" /></strong> para evitar ruptura dielétrica
        (arco lateral):
      </p>

      <Katex
        block
        tex="s = \frac{k_i}{k_m}(k_{c1} l_1 + k_{c2} l_2 + \dots + k_{cn} l_n) \quad \text{(Eq. 4)} \qquad \Longrightarrow \qquad s = \frac{k_i}{k_m}\cdot k_c \cdot l \quad \text{(Eq. 5 — Simplificada)}"
        label="Equações 4 e 5 — NBR 5419-3:2026, Seção 6.3.1.2"
      />

      <TermList>
        <TermCard
          id="term-s"
          symbol={<Katex tex="s" />}
          title="Distância de segurança contra centelhamento perigoso"
          category="spda"
          unit="m"
          normRef="NBR 5419-1:2026, 3.44 / NBR 5419-3:2026, 6.3"
          meaning="Menor afastamento aceitável entre um condutor do SPDA (captor ou descida) e um elemento-vítima (tubulações, quadros, estruturas FV, condensadoras, antenas) para impedir flashover devido à tensão indutiva L·di/dt."
          whenApplies="Dispensada em estruturas com cobertura metálica contínua, laje/estrutura de concreto armado com continuidade validada ou estrutura metálica contínua (Seção 6.3.1.4)."
        />
        <TermCard
          id="term-ki"
          symbol={<Katex tex="k_i" />}
          title="Coeficiente dependente do Nível de Proteção (NP) selecionado"
          category="fator"
          unit="adimensional"
          normRef="NBR 5419-3:2026, Tabela 11 (p. 43)"
          meaning="Incorpora a taxa máxima di/dt do impulso subsequente correspondente ao NP (200 / 150 / 100 kA/µs)."
          howToGet="Tabela 11: 0,08 (NP I), 0,06 (NP II) e 0,04 (NP III e IV)."
        />
        <TermCard
          id="term-km"
          symbol={<Katex tex="k_m" />}
          title="Coeficiente dependente do material isolante entre o SPDA e o elemento-vítima"
          category="fator"
          unit="adimensional"
          normRef="NBR 5419-3:2026, Tabela 12 (p. 43)"
          meaning="Representa a rigidez dielétrica relativa do meio interposto. Materiais sólidos (alvenaria, concreto, madeira) têm rigidez impulsiva menor que o ar (~50%), dobrando a distância s necessária."
          howToGet="Tabela 12: Ar = 1; Sólido = 0,5. Com vários materiais em série, ponderar ou adotar conservadoramente o menor km (Nota 1)."
        />
        <TermCard
          id="term-kc"
          symbol={<Katex tex="k_c" />}
          title="Coeficiente de divisão da corrente da descarga atmosférica nas descidas"
          category="fator"
          unit="adimensional"
          normRef="NBR 5419-3:2026, Tabela 13 (p. 44) e Anexo C"
          formula={<Katex tex="\text{Anexo C (Fig. C.7, } n \ge 4\text{):}\quad k_c = \frac{1}{2n} + 0{,}1 + 0{,}2\cdot\sqrt[3]{\frac{c}{h}}" />}
          meaning="Fração da corrente total do raio que efetivamente circula pelo trecho de descida ou captação próximo ao elemento-vítima."
          howToGet="Método aproximado na Tabela 13 (1 / 0,66 / 0,44) ou método detalhado no Anexo C (Eq. 4 somando trechos kci·li em malhas e anéis intermediários)."
        />
        <TermCard
          id="term-l-dist"
          symbol={<Katex tex="l" />}
          title="Comprimento ao longo do SPDA até o ponto de equipotencialização mais próximo"
          category="spda"
          unit="m"
          normRef="NBR 5419-3:2026, 6.3.1.2"
          meaning="Distância real percorrida pela corrente ao longo dos condutores do SPDA, desde o ponto onde se verifica a proximidade até o ponto de equipotencialização mais próximo (geralmente o nível do BEP/anel de aterramento ou um anel intermediário equipotencializado)."
        />
      </TermList>

      <DataTable
        id="tab-p3-11"
        title="Tabela 11 (Parte 3) — Isolação do SPDA externo — Valores do coeficiente ki"
        normRef="NBR 5419-3:2026, Tabela 11 (p. 43)"
        compact
        headers={['Nível de proteção do SPDA', 'I', 'II', 'III e IV']}
        rows={[[<strong><Katex tex="k_i" /></strong>, '0,08', '0,06', '0,04']]}
      />

      <DataTable
        id="tab-p3-12"
        title="Tabela 12 (Parte 3) — Isolação do SPDA externo — Valores do coeficiente km"
        normRef="NBR 5419-3:2026, Tabela 12 (p. 43)"
        compact
        headers={['Meio', 'Valor de km']}
        rows={[
          ['Ar', <strong>1</strong>],
          ['Sólido (concreto, alvenaria, madeira etc.)', <strong>0,5</strong>],
        ]}
        footnote={
          <div className="space-y-1">
            <div><strong>NOTA 1:</strong> No caso de vários materiais isolantes dispostos consecutivamente, km pode ser calculado considerando os isolantes envolvidos ou, conservadoramente, adotando o menor valor.</div>
            <div><strong>NOTA 2:</strong> Outros valores de km para &ldquo;sólido&rdquo; podem ser assumidos, desde que dimensionados e justificados.</div>
          </div>
        }
      />

      <DataTable
        id="tab-p3-13"
        title="Tabela 13 (Parte 3) — Isolação do SPDA externo — Valores aproximados do coeficiente kc"
        normRef="NBR 5419-3:2026, Tabela 13 (p. 44)"
        compact
        headers={['Número de descidas ou de derivações na captação (n)', 'Valor aproximado de kc']}
        rows={[
          ['1 (somente para SPDA isolado)', <strong>1</strong>],
          ['2', <strong>0,66</strong>],
          ['3 ou mais', <strong>0,44</strong>],
        ]}
        footnote="Para projetos com múltiplas descidas (n ≥ 4), malhas ou anéis intermediários, o Anexo C fornece valores de kc significativamente mais econômicos."
      />

      <SectionHeading
        id="calc-distancia-s"
        level={3}
        title="Calculadora interativa: Distância de segurança (s)"
        normRef="NBR 5419-3:2026, Seção 6.3 e Anexo C"
      />
      <SeparationDistanceCalc />

      {/* 3.8 Toque e Passo */}
      <SectionHeading
        id="toque-passo"
        title="Proteção contra tensões de toque e passo (Seção 8)"
        normRef="NBR 5419-3:2026, Seção 8 (pp. 48–49)"
      />
      <TermList>
        <TermCard
          id="term-tensao-toque"
          symbol="Toque"
          title="Medidas contra tensões de toque perigosas (raio de 3 m das descidas)"
          category="spda"
          normRef="NBR 5419-3:2026, 8.1"
          meaning="Diferença de potencial entre um condutor de descida percorrido pela corrente do raio e o solo sob os pés de uma pessoa que toca a descida."
          howToGet="Dispensam-se medidas extras se houver acesso restrito, ≥ 10 descidas naturais interligadas ou camada isolante (≥ 5 cm de asfalto / ≥ 15 cm de brita) num raio de 3 m. Caso contrário (8.1.3): isolar a descida até 3 m de altura para suportar impulso de 100 kV (1,2/50 µs), ex.: ≥ 3 mm de XLPE, ou instalar barreiras físicas / avisos."
          whenApplies="ATENÇÃO: Eletroduto rígido de PVC comercial oferece proteção mecânica, mas NÃO garante isolação elétrica de 100 kV."
        />
        <TermCard
          id="term-tensao-passo"
          symbol="Passo"
          title="Medidas contra tensões de passo perigosas (raio de 3 m das descidas)"
          category="spda"
          normRef="NBR 5419-3:2026, 8.2"
          meaning="Diferença de potencial no solo entre os pés de uma pessoa (passo ~1 m) devido ao gradiente de dispersão da corrente impulsiva ao redor das descidas."
          howToGet="Mitigada por malha de equipotencialização do solo (raio ≥ 3 m — 3.83), revestimento isolante de alta resistividade (≥ 5 cm de asfalto ou ≥ 15 cm de brita) ou barreiras físicas/avisos."
        />
      </TermList>

      {/* 3.9 Inspeções */}
      <SectionHeading
        id="inspecoes-manutencao"
        title="Inspeções, periodicidade e ensaio de continuidade (Seção 7 e Anexo F)"
        normRef="NBR 5419-3:2026, Seções 5.5.1.2, 7.1.4, 7.3.2-f e Anexo F"
      />
      <DataTable
        title="Periodicidade máxima das inspeções periódicas e critérios de continuidade elétrica"
        normRef="NBR 5419-3:2026, Seção 7.3.2-f e Anexo F (F.1.3, F.4.4)"
        compact
        headers={['Requisito de Inspeção / Ensaio', 'Critério normativo (ABNT NBR 5419-3:2026)']}
        rows={[
          [
            <strong>Periodicidade: 1 ano</strong>,
            'Estruturas com áreas classificadas (Zonas 0, 1, 20, 21), munição/explosivos, ambientes sujeitos à corrosão severa e serviços essenciais (hospitais, energia, água, telecom).',
          ],
          [
            <strong>Periodicidade: 3 anos</strong>,
            'Demais estruturas comerciais, industriais e residenciais (e sempre após reforma estrutural/elétrica ou suspeita de impacto direto).',
          ],
          [
            <strong>Resistência ôhmica do aterramento</strong>,
            'NÃO é necessária em inspeções periódicas (5.5.1.2 e 7.1.4). Avalia-se o projeto, a integridade física e a continuidade elétrica.',
          ],
          [
            <strong>Ensaio de continuidade (Anexo F)</strong>,
            'Instrumento a 4 fios com corrente de 1 A a 5 A (CC ou frequência ≠ 60 Hz). PROIBIDO usar multímetro comum ou terrômetro de alicate (F.1.3). Critérios: ≤ 1 Ω (primeira verificação de armaduras) e ≤ 0,2 Ω corroborativo entre topo e BEP (F.4.4).',
          ],
        ]}
      />

      {/* ================================================================
          PARTE C — MPS: ZPR, BLINDAGEM E COORDENAÇÃO DE DPS (NBR 5419-4:2026)
      ================================================================ */}
      <SectionHeading
        id="mps-zpr"
        title="MPS: Zonas de Proteção contra Raios (ZPR 0A, 0B, 1, 2...)"
        normRef="NBR 5419-4:2026, Seção 4.3 (Figuras 1 a 4)"
      />
      <p>
        As <strong>Medidas de Proteção contra Surtos (MPS)</strong> da Parte 4 dividem a edificação
        em <strong>Zonas de Proteção contra Raios (ZPR)</strong>. Toda linha condutiva ou tubulação
        metálica que cruza uma fronteira entre ZPRs deve ser equipotencializada nessa fronteira
        (diretamente ou por DPS / interface isolante).
      </p>

      <ZprDiagram />

      <TermList columns={2}>
        <TermCard
          id="term-zpr-intercon"
          symbol="ZPR interc."
          title="ZPR interconectadas (entre duas edificações)"
          category="mps"
          normRef="NBR 5419-4:2026, 4.3 / Figura 3"
          meaning="Quando duas estruturas distintas precisam trocar cabos sem perder o nível de proteção, suas ZPR 1 podem ser interligadas por duto metálico fechado ou cabo blindado equipotencializado nas duas extremidades."
        />
        <TermCard
          id="term-zpr-estendida"
          symbol="ZPR estend."
          title="ZPR estendida (ex.: subestação interna)"
          category="mps"
          normRef="NBR 5419-4:2026, 4.3 / Figura 4"
          meaning="Quando uma linha externa não protegida (ex.: ramal de média/alta tensão entrando até um transformador interno) penetra na edificação, seu envoltório é tratado como extensão da ZPR 0A até o ponto onde se instala a equipotencialização/DPS."
        />
      </TermList>

      {/* 3.11 Blindagem e Roteamento */}
      <SectionHeading
        id="blindagem-roteamento"
        title="Aterramento em rede, blindagem magnética, roteamento e Tabelas 1, A.3–A.6"
        normRef="NBR 5419-4:2026, Seções 5, 6, Tabela 1 e Anexo A"
      />
      <p>
        Veja cada conceito e fórmula de equipotencialização de alta frequência e blindagem
        eletromagnética da Parte 4 explicados separadamente:
      </p>

      <TermList>
        <TermCard
          id="term-ss-mm"
          symbol={<Katex tex="S_S / M_M" />}
          title="Topologias de equipotencialização em estrela (SS) e em malha (MM)"
          category="mps"
          normRef="NBR 5419-4:2026, Seção 5.3 / Figuras 6 a 8"
          meaning="SS (estrela): todas as massas de uma pequena zona ligam-se a um único ponto de referência (exige entrada única de linhas). MM (malha): todas as partes metálicas, pisos elevados e racks interligam-se em malha tridimensional de baixa impedância (típico ~5 m no aterramento em rede), indispensável para grandes áreas e data centers."
          whenApplies="As Combinações 1 e 2 permitem integrar pequenos sistemas em estrela (SS) dentro de uma malha geral (MM)."
        />
        <TermCard
          id="term-sf"
          symbol={<Katex tex="SF" />}
          title="Fator de blindagem magnética da grade espacial"
          category="mps"
          unit="dB"
          normRef="NBR 5419-4:2026, Anexo A.3.2 / Tabela A.4"
          formula={<Katex tex="SF_{\text{Cu/Al}} = 20\log_{10}\!\left(\frac{8{,}5}{w_m}\right) \qquad \text{(+6 dB se houver malha de equipotencialização interna)}" />}
          meaning="Atenuação em decibéis imposta pela blindagem espacial em grade (de largura de malha wm) sobre o campo magnético externo H0. Só há atenuação efetiva quando wm < 5 m (se o cálculo der negativo, adota-se SF = 0)."
          howToGet="Fórmulas oficiais para cobre/alumínio e aço (25 kHz e 1 MHz/250 kHz) na Tabela A.4 abaixo."
        />
        <TermCard
          id="term-ds"
          symbol={<Katex tex="d_{s/1} / d_{s/2} / H_1" />}
          title="Afastamento para a blindagem (ds) e campo magnético interno (H1)"
          category="mps"
          unit="m / (A/m)"
          normRef="NBR 5419-1:2026, 3.1 / NBR 5419-4:2026, Anexo A (Eq. A.1–A.11)"
          formula={
            <Katex tex="d_{s/1} = \begin{cases} w_m \cdot (SF/10) & (SF \ge 10) \\ w_m & (SF < 10) \end{cases} \qquad | \qquad H_1 = \frac{H_0}{10^{SF/20}}" />
          }
          meaning="ds é a distância mínima que equipamentos sensíveis devem manter das paredes/pilares que formam a blindagem espacial da ZPR para que a atenuação SF seja válida (perto demais da grade, o campo local de cada barra ainda é intenso). H1 é o campo atenuado no volume útil interno."
          howToGet="Calcular SF pela Tabela A.4; conferir exemplos normativos nas Tabelas A.3 e A.6."
        />
        <TermCard
          id="term-roteamento"
          symbol="Laços"
          title="Roteamento de cabos e redução da área de laço de indução"
          category="mps"
          normRef="NBR 5419-4:2026, Seção 6.3"
          meaning="Traçar cabos de energia, sinal e condutores de equipotencialização juntos (mesma eletrocalha metálica ou eletroduto metálico contínuo), minimizando a área S do laço fechado onde u_ind = μ0 · S · (dH/dt)."
          whenApplies="Reduz drasticamente KS3 (Parte 2, Tabela B.5) de 1 (laço 50 m²) até 0,01 (sem laços) ou 0,0001 (cabo blindado / eletroduto metálico equipotencializado nas duas extremidades)."
        />
      </TermList>

      <DataTable
        id="tab-p4-1"
        title="Tabela 1 (Parte 4) — Seção transversal mínima para componentes de equipotencialização"
        normRef="NBR 5419-4:2026, Tabela 1 (p. 31)"
        compact
        headers={['Componente de equipotencialização', 'Subclasse', 'Materialᵃ', 'Seção (mm²)']}
        rows={[
          ['Barras de equipotencialização', '—', 'Cobre', <strong>50</strong>],
          ['Barras de equipotencialização', '—', 'Açoᵈ', <strong>50</strong>],
          ['Condutores de barras de equipotencialização ao subsistema de aterramento', '—', 'Cobre', <strong>50</strong>],
          ['Condutores de barras de equipotencialização ao subsistema de aterramento', '—', 'Açoᵈ', <strong>70</strong>],
          ['Condutores entre barras de equipotencialização (corrente total ou parcela significativa)', '—', 'Cobre', <strong>16</strong>],
          ['Condutores entre barras de equipotencialização (corrente total ou parcela significativa)', '—', 'Alumínio', <strong>25</strong>],
          ['Condutores entre barras de equipotencialização (corrente total ou parcela significativa)', '—', 'Açoᵈ', <strong>50</strong>],
          ['Condutores de partes metálicas internas às barras (parcela da corrente)', '—', 'Cobre', <strong>6</strong>],
          ['Condutores de partes metálicas internas às barras (parcela da corrente)', '—', 'Alumínio', <strong>10</strong>],
          ['Condutores de partes metálicas internas às barras (parcela da corrente)', '—', 'Açoᵈ', <strong>16</strong>],
          [<strong>Condutores para interligação dos DPSᵇ,ᵉ</strong>, <strong>Classe I</strong>, 'Cobre', <strong>16</strong>],
          [<strong>Condutores para interligação dos DPSᵇ,ᵉ</strong>, <strong>Classe II</strong>, 'Cobre', <strong>6</strong>],
          [<strong>Condutores para interligação dos DPSᵇ,ᵉ</strong>, <strong>Classe III</strong>, 'Cobre', <strong>2,5ᶜ</strong>],
        ]}
        footnote={
          <div className="space-y-1">
            <div><strong>a:</strong> Outros materiais devem assegurar resistência mecânica e condutância equivalentes. <strong>b:</strong> Para DPS de sinal, observar características construtivas do dispositivo.</div>
            <div><strong>c:</strong> Admite-se usar condutores incorporados ao DPS Classe III desde que ≥ 1 mm². <strong>d:</strong> Aço com tratamento anticorrosivo (cobre, zinco, estanho, níquel etc.).</div>
            <div><strong>e:</strong> Para DPS em linhas de energia, os condutores ligados aos dispositivos de proteção contra curto-circuito também devem atender à ABNT NBR 5410.</div>
          </div>
        }
      />

      <DataTable
        id="tab-p4-a4"
        title="Tabela A.4 (Parte 4) — Fator de blindagem SF da blindagem em forma de grade para uma onda plana"
        normRef="NBR 5419-4:2026, Anexo A, Tabela A.4 (p. 50)"
        compact
        headers={[
          'Material',
          'SF (dB)ᵃ,ᵇ — 25 kHz (1ª componente positiva)',
          'SF (dB)ᵃ,ᵇ — 1 MHz (subsequentes) ou 250 kHz (1ª negativa)',
        ]}
        rows={[
          [
            <strong>Cobre ou alumínio</strong>,
            <Katex key="sf1" tex="20 \times \log\!\left(\frac{8{,}5}{w_m}\right)" />,
            <Katex key="sf2" tex="20 \times \log\!\left(\frac{8{,}5}{w_m}\right)" />,
          ],
          [
            <strong>Açoᶜ</strong>,
            <Katex key="sf3" tex="20 \times \log\!\left(\frac{8{,}5 / w_m}{\sqrt{1 + 18 \times 10^{-6}/r_c^2}}\right)" />,
            <Katex key="sf4" tex="20 \times \log\!\left(\frac{8{,}5}{w_m}\right)" />,
          ],
        ]}
        footnote="Legenda: wm = largura da malha da blindagem (m); rc = raio do condutor da grade (m). Notas: (a) SF = 0 se o resultado for negativo; (b) somar +6 dB se houver malha de equipotencialização conforme 5.2 e 5.3; (c) aço com permeabilidade μr ≈ 200."
      />

      <DataTable
        id="tab-p4-a5"
        title="Tabela A.5 (Parte 4) — Raio da esfera rolante correspondente à corrente máxima I0/MÁX"
        normRef="NBR 5419-4:2026, Anexo A, Tabela A.5 (p. 53)"
        compact
        headers={['Nível de proteção', 'Corrente máxima I0/MÁX (kA)', 'Raio da esfera rolante r (m)']}
        rows={[
          [<strong>I</strong>, '200', '313'],
          [<strong>II</strong>, '150', '260'],
          [<strong>III e IV</strong>, '100', '200'],
        ]}
        footnote="Usada no cálculo do campo magnético de descargas próximas (S2) para definir a distância mínima de impacto Sa à estrutura."
      />

      <DataTable
        id="tab-p4-a3"
        title="Tabela A.3 (Parte 4) — Exemplos de campo interno para descarga direta (I0/MÁX = 100 kA, wm = 2 m)"
        normRef="NBR 5419-4:2026, Anexo A, Tabela A.3 (p. 49)"
        compact
        headers={['Tipo da blindagem (Fig. A.10)', 'L × W × H (m)', 'H1/MÁX no centro (A/m)', 'H1/MÁX em dw = ds/1 (A/m)']}
        rows={[
          ['Tipo 1', '10 × 10 × 10', '179', '447'],
          ['Tipo 2', '50 × 50 × 10', '36', '447'],
          ['Tipo 3', '10 × 10 × 50', '80', '200'],
        ]}
      />

      <DataTable
        id="tab-p4-a6"
        title="Tabela A.6 (Parte 4) — Exemplos de campo interno para descarga próxima (I0/MÁX = 100 kA, wm = 2 m, SF = 12,6 dB)"
        normRef="NBR 5419-4:2026, Anexo A, Tabela A.6 (p. 53)"
        compact
        headers={['Tipo da blindagem (Fig. A.10)', 'L × W × H (m)', 'Sa (m)', 'H0/MÁX (A/m)', 'H1/MÁX (A/m)']}
        rows={[
          ['Tipo 1', '10 × 10 × 10', '67', '236', '56'],
          ['Tipo 2', '50 × 50 × 10', '87', '182', '43'],
          ['Tipo 3', '10 × 10 × 50', '137', '116', '27'],
        ]}
      />

      {/* 3.12 Coordenação de DPS */}
      <SectionHeading
        id="coordenacao-dps"
        title="Coordenação de DPS (Classes I, II e III), UW e UP/F — termo por termo"
        normRef="NBR 5419-4:2026, Seção 7, Anexo A (Tab. A.1–A.2), Anexo C (Normativo) e Anexo D (Tab. D.1)"
      />
      <p>
        Na edição 2026, o <strong>Anexo C da Parte 4 tornou-se NORMATIVO</strong> (obrigatório),
        incluindo requisitos específicos para sistemas fotovoltaicos (ABNT NBR IEC 61643-31 e
        61643-32). Entenda cada parâmetro de especificação e coordenação separadamente:
      </p>

      <TermList>
        <TermCard
          id="term-dps-cl1"
          symbol="DPS Cl. I"
          title="DPS Classe I — Ensaiado com corrente impulsiva Iimp (10/350 µs)"
          category="mps"
          unit="kA (10/350 µs)"
          normRef="NBR 5419-1:2026, 3.28, 3.50 / NBR 5419-4:2026, C.1.7 / Tab. D.1"
          meaning="Dispositivo capaz de desviar correntes parciais diretas da descarga atmosférica (alta energia específica W/R e carga Q, forma 10/350 µs) sem se destruir."
          howToGet="OBRIGATÓRIO na fronteira ZPR 0A → ZPR 1 sempre que a estrutura possuir SPDA ou estiver exposta a fontes S1/S3 diretas. Valores preferenciais de I_imp na Tabela D.1: 1, 2, 5, 10, 12,5, 20 e 25 kA. Ligação mínima: 16 mm² Cu (Tab. 1)."
        />
        <TermCard
          id="term-dps-cl2"
          symbol="DPS Cl. II"
          title="DPS Classe II — Ensaiado com corrente nominal In (8/20 µs)"
          category="mps"
          unit="kA (8/20 µs)"
          normRef="NBR 5419-1:2026, 3.29, 3.51 / NBR 5419-4:2026, C.1.8"
          meaning="Dispositivo projetado para surtos induzidos (S2, S4) ou correntes residuais a jusante de um DPS Classe I, com forma de onda 8/20 µs."
          howToGet="Instalado na entrada (quando NÃO há risco de descarga direta S1/S3) ou em quadros de distribuição internos na fronteira ZPR 1 → ZPR 2. Ligação mínima: 6 mm² Cu (Tab. 1)."
        />
        <TermCard
          id="term-dps-cl3"
          symbol="DPS Cl. III"
          title="DPS Classe III — Ensaiado com onda combinada (UOC / ISC)"
          category="mps"
          unit="kV / kA"
          normRef="NBR 5419-1:2026, 3.52 / NBR 5419-4:2026, C.1.8"
          meaning="Estágio de proteção fina instalado junto a cargas sensíveis (Categoria I — servidores, equipamentos médicos, CLPs) para limitar a tensão residual a valores compatíveis com baixo UW (0,8 ou 1,5 kV)."
          howToGet="Ligação mínima: 2,5 mm² Cu (ou ≥ 1 mm² se cabos incorporados ao DPS — Tabela 1, Nota c)."
        />
        <TermCard
          id="term-dps-tipos"
          symbol="MOV / Cent."
          title="Tecnologias de DPS: Limitador, Comutador, Combinado e Duas Portas"
          category="mps"
          normRef="NBR 5419-1:2026, 3.45–3.49 / NBR 5419-4:2026, C.2.1.4"
          meaning="Limitador de tensão (ex.: varistor MOV): reduz impedância continuamente com a tensão; gera UP/F = UP + ΔU. Comutador de tensão (ex.: centelhador a gás/ar): chaveia bruscamente para baixa impedância; gera UP/F = max(UP, ΔU). Combinado reúne ambos. DPS de duas portas possui impedância série interna entre entrada e saída."
        />
        <TermCard
          id="term-uw"
          symbol={<Katex tex="U_W" />}
          title="Tensão suportável de impulso nominal do equipamento"
          category="mps"
          unit="kV"
          normRef="NBR 5419-1:2026, 3.126 / NBR 5419-4:2026, A.2.3 / Tab. A.1"
          meaning="Máxima tensão impulsiva (1,2/50 µs) que a isolação de um equipamento ou componente suporta sem falhar. Divide-se em Categorias IV (origem), III (quadros), II (utilização/TI) e I (eletrônicos sensíveis)."
          howToGet="Tabela A.1 (ex.: em 220/380 V: Cat. IV = 6 kV; Cat. III = 4 kV; Cat. II = 2,5 kV; Cat. I = 1,5 kV). Em portas de sinal ETI: 1,5 kV (externas) e 1,0 kV (internas não blindadas)."
        />
        <TermCard
          id="term-uc"
          symbol={<Katex tex="U_C" />}
          title="Tensão máxima de operação contínua do DPS"
          category="mps"
          unit="V (rms / CC)"
          normRef="NBR 5419-1:2026, 3.124 / NBR 5419-4:2026, C.2.1"
          meaning="Maior tensão eficaz (ou contínua, em FV) que pode permanecer aplicada continuamente nos terminais do DPS sem provocar disparo indevido nem degradação térmica."
          howToGet="Selecionar sempre acima da tensão nominal do sistema acrescida das tolerâncias de sobretensão da concessionária (ex.: em rede 220 V F-N, tipicamente UC = 275 V; em 127 V F-N, UC ≥ 175 V)."
        />
        <TermCard
          id="term-up"
          symbol={<Katex tex="U_P" />}
          title="Nível de tensão de proteção do DPS (catálogo)"
          category="mps"
          unit="kV"
          normRef="NBR 5419-1:2026, 3.89"
          meaning="Tensão máxima residual medida diretamente nos bornes do DPS durante a condução da corrente de surto especificada. ATENÇÃO: sozinho, UP NÃO representa a tensão que chega ao equipamento!"
        />
        <TermCard
          id="term-du"
          symbol={<Katex tex="\Delta U" />}
          title="Queda de tensão indutiva nos condutores de ligação e OCPD"
          category="mps"
          unit="kV"
          normRef="NBR 5419-4:2026, Anexo C, C.2.1.3–C.2.1.4"
          formula={<Katex tex="\Delta U \approx 0{,}1\ \frac{\text{kV}}{\text{kA}\cdot\text{m}} \cdot I \cdot (L_1 + L_2)" />}
          meaning="Sobretensão adicional gerada pela indutância (~1 µH/m) dos trechos de cabo que ligam o DPS à fase (L1) e ao barramento PE/BEP (L2), somada à queda no disjuntor/fusível de retaguarda (OCPD)."
          howToGet="Manter L1 + L2 o menor possível (idealmente ≤ 0,5 m, usando ligação em V quando viável). Preferir fusível a disjuntor termomagnético como proteção de retaguarda (C.2.1.3 Nota 3)."
        />
        <TermCard
          id="term-upf"
          symbol={<Katex tex="U_{P/F}" />}
          title="Nível de tensão de proteção efetivo do conjunto de DPS"
          category="mps"
          unit="kV"
          normRef="NBR 5419-1:2026, 3.90 / NBR 5419-4:2026, C.2.1.4 e C.2.1.9"
          formula={
            <Katex tex="U_{P/F} = \begin{cases} U_P + \Delta U & \text{(DPS limitador — varistor)} \\ \max(U_P,\,\Delta U) & \text{(DPS comutador — centelhador)} \end{cases}" />
          }
          meaning="Tensão real aplicada sobre a isolação do equipamento protegido. Deve obedecer aos critérios obrigatórios de C.2.1.9: ≤ UW (distância desprezível), ≤ 0,8·UW (≤ 10 m normal) ou ≤ 0,5·UW (≤ 10 m em sistema crítico — novidade 2026!)."
          whenApplies="Para cabos com comprimento > 10 m entre DPS e carga, reflexões de onda podem dobrar a tensão até 2·UP/F, exigindo DPS adicional junto à carga."
        />
        <TermCard
          id="term-interface-isolante"
          symbol="Isolação"
          title="Interfaces isolantes (bloqueio galvânico de surtos)"
          category="mps"
          normRef="NBR 5419-1:2026, 3.74 / NBR 5419-4:2026, Seção 7"
          meaning="Dispositivos capazes de bloquear surtos conduzidos nas fronteiras de ZPR sem caminho metálico direto: cabos de fibra óptica dielétricos, optoacopladores e transformadores isoladores com blindagem eletrostática aterrada."
          whenApplies="Na Parte 2 (Tabela B.4), interfaces isolantes adequadas reduzem CLD e CLI a 0 e anulam PMS."
        />
      </TermList>

      <DataTable
        id="tab-p4-a1"
        title="Tabela A.1 (Parte 4) — Suportabilidade a impulso requerida (UW) dos componentes da instalação"
        normRef="NBR 5419-4:2026, Anexo A, Tabela A.1 (p. 38)"
        compact
        headers={[
          'Tensão de fase F-N / F-PE (V)',
          'Tensão de linha F-F (V)',
          'Cat. IV — Entrada (kV)',
          'Cat. III — Distribuição/Terminais (kV)',
          'Cat. II — Equip. utilização (kV)',
          'Cat. I — Especialmente protegidos (kV)',
        ]}
        rows={[
          ['110 a 127', '220 a 254', '4', '2,5', '1,5', '0,8'],
          [<strong>220 a 254</strong>, <strong>380 a 480</strong>, <strong>6</strong>, <strong>4</strong>, <strong>2,5</strong>, <strong>1,5</strong>],
          ['380 a 480', '658 a 830', '8', '6', '4', '2,5'],
        ]}
        footnote="Para portas de sinal/telecomunicações de ETI (A.2.3): UW = 1,5 kV em linhas externas e UW = 1,0 kV em linhas internas não blindadas."
      />

      <DataTable
        id="tab-p4-a2"
        title="Tabela A.2 (Parte 4) — Parâmetros aplicáveis para fonte de danos (LEMP) e ensaio de equipamentos sem norma de produto"
        normRef="NBR 5419-4:2026, Anexo A, Tabela A.2 (pp. 39–40)"
        compact
        headers={['Fonte / Norma', 'Grandeza e Forma de onda', 'NP I / Nível 4', 'NP II / Nível 3', 'NP III / Nível 2', 'NP IV / Nível 1', 'Efeito aplicável']}
        rows={[
          ['LEMP (NBR 5419-1)', 'I — 10/350 µs (amplitude / inclinação)', '200 kA / 20 kA/µs', '150 kA / 15 kA/µs', '100 kA / 10 kA/µs', '100 kA / 10 kA/µs', 'Corrente parcial conduzida'],
          ['LEMP (NBR 5419-1)', 'I — 1/200 µs (amplitude / inclinação)', '100 kA / 100 kA/µs', '75 kA / 75 kA/µs', '50 kA / 50 kA/µs', '50 kA / 50 kA/µs', 'Indução'],
          ['LEMP (NBR 5419-1)', 'I — 0,25/100 µs (amplitude / inclinação)', '50 kA / 200 kA/µs', '37,5 kA / 150 kA/µs', '25 kA / 100 kA/µs', '25 kA / 100 kA/µs', 'Indução'],
          ['Telecom (ITU-T)', 'Recomendações ITU-T K.20, K.21 e K.45', '—', '—', '—', '—', 'Suportabilidade telecom'],
          ['IEC 61000-4-5', 'Tensão U — 1,2/50 µs (Níveis 4 a 1)', '4 kV', '2 kV', '1 kV', '0,5 kV', 'Equip. sem norma de produto'],
          ['IEC 61000-4-5', 'Corrente I — 8/20 µs (Níveis 4 a 1)', '2 kA', '1 kA', '0,5 kA', '0,25 kA', 'Equip. sem norma de produto'],
        ]}
        footnote="Na Parte 1 da Tabela A.2, o campo magnético H é derivado da corrente I0 correspondente."
      />

      <DataTable
        id="tab-p4-d1"
        title="Tabela D.1 (Parte 4) — Valores preferenciais para Iimpᵃ (DPS conexão CT1)"
        normRef="NBR 5419-4:2026, Anexo D, Tabela D.1 (p. 90)"
        compact
        headers={['Parâmetro', '1', '2', '3', '4', '5', '6', '7']}
        rows={[
          [<strong><Katex tex="I_{\text{imp}}^b\ [\text{kA}]" /></strong>, '1', '2', '5', '10', '12,5', '20', '25'],
          [<strong><Katex tex="Q\ [\text{C}]" /></strong>, '0,5', '1', '2,5', '5', '6,25', '10', '12,5'],
          [<strong><Katex tex="W/R\ [\text{kJ}/\Omega]" /></strong>, '0,25', '1', '6,25', '25', '39', '100', '156'],
        ]}
        footnote="Nota a: Refere-se aos DPS conectados entre linha e neutro (conexão CT1). Nota b: Em geral, I_imp associa-se a formas de onda de maior duração (ex.: 10/350 µs) do que I_máx."
      />

      <DpsLoopDiagram />

      <DataTable
        title="Critérios normativos obrigatórios de proteção de tensão (UP/F vs. UW)"
        normRef="NBR 5419-4:2026, Anexo C (Normativo), C.2.1.9 (p. 78)"
        compact
        headers={['Alínea', 'Condição do circuito protegido (DPS → Equipamento)', 'Critério obrigatório']}
        rows={[
          [<strong>a)</strong>, 'Comprimento do circuito desprezível (DPS junto aos bornes)', <strong><Katex tex="U_{P/F} \le U_W" /></strong>],
          [<strong>b)</strong>, 'Comprimento do circuito ≤ 10 m (sistemas convencionais)', <strong><Katex tex="U_{P/F} \le 0{,}8 \cdot U_W" /></strong>],
          [
            <strong>c) NOVO</strong>,
            'Comprimento ≤ 10 m E sistema interno CRÍTICO (conforme NBR 5419-2)',
            <strong><Katex tex="U_{P/F} \le 0{,}5 \cdot U_W" /></strong>,
          ],
          [
            <strong>d)</strong>,
            'Comprimento > 10 m (reflexão/oscilação pode dobrar a tensão até 2·UP/F)',
            'Instalar DPS adicional próximo ao equipamento OU usar DPS de duas portas com cabos blindados/agrupados.',
          ],
        ]}
        footnote="C.2.1.3 Nota 3: Sempre que possível, preferir fusível como proteção de retaguarda do DPS em vez de disjuntor termomagnético, pois a bobina do disjuntor aumenta a queda indutiva ΔU."
      />

      <SectionHeading
        id="calc-dps"
        level={3}
        title="Calculadora interativa: Coordenação de tensão de DPS (UP/F vs. UW)"
        normRef="NBR 5419-4:2026, Anexo C"
      />
      <DpsCoordinationCalc />

      <DataTable
        id="tab-p4-b1-b4"
        title="Tabelas B.1 a B.4 (Parte 4) — Checklist normativo de levantamento para concepção do projeto de MPS"
        normRef="NBR 5419-4:2026, Anexo B, Tabelas B.1, B.2, B.3 e B.4 (pp. 62–63)"
        compact
        headers={['Tabela', 'Grupo de levantamento', 'Principais itens exigidos para o projeto / Memorial']}
        rows={[
          [
            <strong>Tabela B.1</strong>,
            'Características estruturais e complementares (12 itens)',
            'Material estrutural (alvenaria, madeira, concreto armado, aço), juntas de dilatação, dimensões, continuidade de armaduras, espessura da cobertura metálica, fachadas/janelas metálicas, SPDA existente, tipo de solo e estruturas adjacentes.',
          ],
          [
            <strong>Tabela B.2</strong>,
            'Características da instalação (7 itens)',
            'Entrada aérea/subterrânea de energia, sinal e tubulações; antenas/equipamentos externos; tensão de fornecimento (AT/MT/BT); dutos e roteamento; tipo de blindagem dos cabos; posicionamento interno dos equipamentos; interligações a outras estruturas.',
          ],
          [
            <strong>Tabela B.3</strong>,
            'Características dos equipamentos (2 itens)',
            'Meios de interligação interna (multivias blindados/não blindados, coaxiais, balanceados/não balanceados, fibra óptica) e suportabilidade UW dos sistemas eletrônicos (ITU-T K.21, IEC 61000-4-5/9/10).',
          ],
          [
            <strong>Tabela B.4</strong>,
            'Outras questões de concepção (3 itens)',
            'Esquema de aterramento da entrada de energia (TN-S, TN-C, TT ou IT), localização exata dos equipamentos nas ZPRs e interconexão do aterramento funcional à malha de equipotencialização.',
          ],
        ]}
      />
    </article>
  )
}
