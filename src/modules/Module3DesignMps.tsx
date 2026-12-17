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
          Critérios completos de dimensionamento executivo: SPDA externo (captação, descidas, anéis,
          aterramento sem Tipo A/B e materiais), SPDA interno (BEP/BEL, distância de segurança{' '}
          <Katex tex="s" /> e toque/passo), inspeções (Anexo F) e MPS (ZPR, blindagem, roteamento e
          coordenação normativa de DPS).
        </p>
      </header>

      {/* ================================================================
          PARTE A — SPDA EXTERNO (NBR 5419-3:2026)
      ================================================================ */}
      <SectionHeading
        id="spda-isolado-natural"
        title="SPDA isolado vs. não isolado e componentes naturais"
        normRef="NBR 5419-3:2026, Seções 5.1, 5.3.2.16 e 5.4.5"
      />
      <p>
        Uma vez definido o Nível de Proteção (NP I, II, III ou IV) pela Parte 2, a primeira decisão
        arquitetônica e elétrica da Parte 3 é escolher entre <strong>SPDA isolado</strong> e{' '}
        <strong>SPDA não isolado</strong> (Seção 5.1.2):
      </p>
      <ul className="my-4">
        <li>
          <strong>SPDA isolado:</strong> captores e descidas posicionados de modo que o percurso da
          corrente do raio não tenha contato com a estrutura protegida, mantendo sempre a{' '}
          <strong>distância de segurança <Katex tex="s" /></strong> (Seção 6.3). É recomendado
          quando efeitos térmicos ou centelhamentos no ponto de impacto podem causar incêndio ou
          explosão (coberturas combustíveis, tanques ou atmosferas explosivas).
        </li>
        <li>
          <strong>SPDA não isolado:</strong> fixado diretamente sobre a estrutura ou utilizando
          elementos metálicos/estruturais da própria edificação como{' '}
          <strong>componentes naturais</strong> (coberturas metálicas, pilares de aço, armaduras de
          concreto armado e fundações), integrando-se à equipotencialização.
        </li>
      </ul>

      <Callout
        variant="atencao"
        title="Proibição expressa em 2026: concreto protendido NÃO pode ser usado no SPDA"
        normRef="NBR 5419-3:2026, 5.3.2.16.6 e 5.4.5.2"
      >
        <p>
          Armaduras de <strong>concreto protendido</strong> são explicitamente proibidas como
          componentes naturais de captação ou descida devido ao risco de fragilização térmica e
          ruptura mecânica dos cabos tensionados. Já para concreto armado convencional (não
          protendido), a continuidade natural exige ≥ 50% das conexões entre barras horizontais e
          verticais firmemente amarradas/soldadas, transpasse mínimo de{' '}
          <strong><Katex tex="20\phi" /></strong> e pelo menos uma linha vertical contínua por
          pilar (5.1.3.2 e 5.4.5.1-b).
        </p>
      </Callout>

      {/* 3.2 Captação */}
      <SectionHeading
        id="captacao-metodos"
        title="Subsistema de captação: Ângulo de Proteção, Malhas e Esfera Rolante"
        normRef="NBR 5419-3:2026, Seção 5.3, Tabelas 2, 3 e 4, Fig. 1"
      />
      <p>
        A função física do subsistema de captação é fornecer pontos de impacto preferenciais para a
        descarga atmosférica, reduzindo a probabilidade de impacto direto em elementos vulneráveis
        da edificação. A norma admite <strong>três métodos</strong> (que podem ser combinados na
        mesma obra), parametrizados pela <strong>Tabela 2</strong>:
      </p>

      <CaptureMethodsDiagram />

      <DataTable
        title="Tabela 2 — Parâmetros de captação (Raio da Esfera Rolante, Malha e Ângulo) por NP"
        normRef="NBR 5419-3:2026, Tabela 2 e Figura 1 (pp. 21–22)"
        headers={[
          'Classe do SPDA',
          'Raio da Esfera Rolante R (m)',
          'Largura máxima da Malha w × w (m)',
          'Limite de altura H para Ângulo α (Fig. 1)',
        ]}
        rows={[
          [<strong>Classe I (NP I)</strong>, '20 m', '5 m × 5 m', 'H ≤ 20 m (α ≈ 71° em 2 m → 23° em 20 m)'],
          [<strong>Classe II (NP II)</strong>, '30 m', '10 m × 10 m', 'H ≤ 30 m (α ≈ 74° em 2 m → 23° em 30 m)'],
          [<strong>Classe III (NP III)</strong>, '45 m', '15 m × 15 m', 'H ≤ 45 m (α ≈ 77° em 2 m → 23° em 45 m)'],
          [<strong>Classe IV (NP IV)</strong>, '60 m', '20 m × 20 m', 'H ≤ 60 m (α ≈ 79° em 2 m → 23° em 60 m)'],
        ]}
        footnote="Para alturas inferiores a 2 m, o ângulo α da Figura 1 permanece constante no valor correspondente a 2 m. Para valores exatos intermediários de α(h1), consultar as curvas da NBR 5419-3:2026, Figura 1 (p. 22)."
      />

      <ul className="my-4">
        <li>
          <strong>Regras do Método das Malhas (5.3.2.5–5.3.2.7):</strong> aplicável a superfícies
          planas; <strong>não é permitido em superfícies curvas</strong> (arcos/cúpulas). Em
          telhados com inclinação <strong>superior a 10%</strong>, é obrigatório instalar condutores
          captores ao longo das cumeeiras. Admite-se ampliar uma das dimensões da malha em até{' '}
          <strong>+25%</strong> desde que o perímetro total da malha não aumente (ex.: malha NP III
          de 15×15 m pode virar 18,75×11,25 m).
        </li>
        <li>
          <strong>Descargas laterais em edifícios altos (<Katex tex="H > 60\text{ m}" /> — 5.3.2.14.2):</strong>{' '}
          para estruturas com altura acima de 60 m, deve-se verificar a exposição lateral aplicando a{' '}
          <strong>esfera rolante de NP IV (<Katex tex="R = 60\text{ m}" />)</strong> nos{' '}
          <strong>20% superiores da altura total</strong> acima da cota de 60 m, instalando captores
          laterais ou anéis captadores onde a esfera tocar a fachada.
        </li>
      </ul>

      <DataTable
        title="Tabela 3 — Espessuras mínimas de chapas/telhas metálicas como captores naturais"
        normRef="NBR 5419-3:2026, Tabela 3 (p. 24) e Tabela 4 (p. 25)"
        compact
        headers={[
          'Material (NP I a IV)',
          'Espessura t (previne perfuração / ponto quente)',
          "Espessura t' (sem exigir prevenção de perfuração)",
        ]}
        rows={[
          ['Chumbo', '—', '2,0 mm'],
          ['Aço (inoxidável ou zincado a quente)', '4,0 mm', '0,5 mm'],
          ['Titânio', '4,0 mm', '0,5 mm'],
          ['Cobre', '5,0 mm', '0,5 mm'],
          ['Alumínio', '7,0 mm', '0,65 mm'],
          ['Zinco', '—', '0,7 mm'],
        ]}
        footnote="Revestimentos de tinta ou verniz até 1 mm (ou PVC até 0,5 mm) não são considerados isolantes para a descarga atmosférica (5.3.2.16.5). A Tabela 4 detalha a elevação térmica ΔT e tempo t50 para chapas de 3 a 7 mm sob NP I (Q = 200 C)."
      />

      {/* 3.3 Descidas */}
      <SectionHeading
        id="descidas-aneis"
        title="Subsistema de descidas, anéis intermediários e continuidade"
        normRef="NBR 5419-3:2026, Seção 5.4, Tabela 5 e Seção 5.6"
      />
      <p>
        Para dividir a corrente do raio em múltiplos caminhos paralelos — reduzindo tanto a queda
        indutiva (logo a distância de segurança <Katex tex="s" />) quanto o campo magnético interno
        —, as descidas devem ser distribuídas simetricamente ao redor do perímetro da estrutura,
        preferencialmente nos cantos (5.4.3.2), respeitando o espaçamento médio máximo da{' '}
        <strong>Tabela 5</strong>:
      </p>

      <DataTable
        title="Tabela 5 — Distâncias típicas entre descidas e entre anéis horizontais intermediários"
        normRef="NBR 5419-3:2026, Tabela 5 (p. 27)"
        headers={['Classe do SPDA', 'NP I', 'NP II', 'NP III', 'NP IV']}
        rows={[
          [<strong>Espaçamento típico (descidas e anéis)</strong>, '10 m', '10 m', '15 m', '20 m'],
        ]}
        footnote="Número mínimo absoluto: 2 descidas (5.4.3.1). Admite-se variação de até +20% no espaçamento individual entre duas descidas adjacentes, desde que o número total mínimo (Perímetro ÷ Espaçamento, arredondado para cima) não seja reduzido (5.4.3.3)."
      />

      <ul className="my-4">
        <li>
          <strong>Fixação mecânica (5.6.2.2):</strong> espaçamento máximo entre suportes de{' '}
          <strong>1,0 m em trechos horizontais</strong> e <strong>1,5 m em trechos verticais ou inclinados</strong>.
        </li>
        <li>
          <strong>Emendas e conexão de ensaio (5.4.6.1 e 5.6.3.2):</strong> <strong>não são permitidas emendas</strong>{' '}
          ao longo das descidas externas, com exceção exclusiva da conexão de ensaio/medição
          (sugerida a <strong>1,5 m de altura</strong> do nível do solo) em descidas não naturais.
        </li>
        <li>
          <strong>Anéis intermediários:</strong> interligam horizontalmente todas as descidas a
          cada intervalo vertical da Tabela 5 (10/10/15/20 m), equalizando a corrente entre os
          condutores e reduzindo drasticamente <Katex tex="k_c" /> e o risco de centelhamento.
        </li>
      </ul>

      {/* 3.4 Aterramento */}
      <SectionHeading
        id="aterramento-spda"
        title="Subsistema de aterramento (atualização 2026) e cálculo de l1"
        normRef="NBR 5419-3:2026, Seção 5.5, Figura 3 e Equações 1–3"
      />

      <Callout
        variant="atencao"
        title="Mudança importante em 2026: extinção da nomenclatura 'Tipo A' e 'Tipo B'"
        normRef="NBR 5419-3:2026, Seção 5.5.2.1 e Nota 1"
      >
        <p>
          A edição 2026 <strong>removeu</strong> a antiga classificação em eletrodos "Tipo A"
          (hastes/radiais por descida) e "Tipo B" (anel). Em seu lugar, a Seção 5.5.2.1 estabelece
          uma <strong>ordem preferencial obrigatória</strong>: (a) armaduras das fundações com
          interligação horizontal (baldrames/radier); (b) armaduras das fundações sem interligação
          horizontal (interligadas por condutor enterrado ou mitigadas conforme Seção 8); (c) anel
          condutor fechado externo (com ou sem malha interna), enterrado a profundidade mínima de{' '}
          <strong>0,5 m</strong> e a cerca de <strong>1 m das paredes externas</strong> (5.5.3).
          Hastes verticais cravadas passaram a ser enquadradas estritamente como{' '}
          <strong>eletrodos complementares</strong> (Nota 1).
        </p>
      </Callout>

      <p>
        Para garantir dispersão segura da corrente impulsiva sem elevar excessivamente o potencial,
        a norma dispensa eletrodos complementares caso a estrutura utilize fundação natural com{' '}
        <strong><Katex tex="\ge 10" /> descidas naturais interligadas</strong> OU caso o raio
        equivalente <Katex tex="r_e" /> da área <Katex tex="A" /> cercada pelo anel/fundação atenda
        ao comprimento mínimo <Katex tex="l_1" /> (Seção 5.5.2.3, Figura 3 e Equações 1 a 3):
      </p>

      <Katex
        block
        tex="\begin{aligned}
r_e &= \sqrt{\frac{A}{\pi}} \ge l_1 && \text{(Eq. 1 — Condição sem complementação)} \\[4pt]
l_1 &= \begin{cases}
5\ \text{m} & \text{NP III e NP IV (qualquer } \rho\text{)} \\[2pt]
5\ \text{m} \ (\rho \le 500) \quad \text{ou} \quad 0{,}03\,\rho - 10 \ (\rho > 500) & \text{NP I (Eq. 1a)} \\[2pt]
5\ \text{m} \ (\rho \le 800) \quad \text{ou} \quad 0{,}02\,\rho - 11 \ (\rho > 800) & \text{NP II (Eq. 1b)}
\end{cases} \\[6pt]
\text{Se } r_e < l_1: &\quad l_r = l_1 - r_e \ \text{(radial, Eq. 2)} \qquad \text{ou} \qquad l_v = \frac{l_1 - r_e}{2} \ \text{(vertical, Eq. 3)}
\end{aligned}"
        label="Equações 1, 1a, 1b, 2 e 3 — NBR 5419-3:2026, Seção 5.5.2.3–5.5.2.4 e Fig. 3"
      />

      <p>
        Alternativamente, se <Katex tex="r_e < l_1" /> e não houver espaço físico para eletrodos
        complementares, a Seção 5.5.2.4 permite adotar medidas de proteção contra tensões de toque e
        passo (Seção 8) combinadas com avaliação de acréscimo na capacidade <Katex tex="I_{\text{imp}}" />{' '}
        dos DPS na entrada.
      </p>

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
        title="Materiais, corrosão e seções mínimas (Tabelas 6, 7 e 8)"
        normRef="NBR 5419-3:2026, Seção 5.6 e Tabelas 6, 7 e 8"
      />
      <p>
        Os materiais do SPDA devem suportar simultaneamente esforços eletrodinâmicos, aquecimento
        adiabático e corrosão atmosférica/química/galvânica (Tabela 6). Duas restrições críticas
        precisam ser rigorosamente respeitadas:
      </p>
      <ul className="my-3">
        <li>
          <strong>Alumínio (Tabela 6):</strong> <strong>proibido em contato direto com solo, reboco/gesso ou concreto</strong>;
          exige conectores bimetálicos quando conectado ao cobre (corrosão galvânica severa).
        </li>
        <li>
          <strong>Aço zincado a quente (Tabela 6):</strong> <strong>proibido na transição concreto-solo</strong>{' '}
          (onde sofre corrosão acelerada pela célula galvânica aço no concreto vs. aço no solo); não
          conectar diretamente com cobre sem transição adequada em ambiente úmido.
        </li>
      </ul>

      <DataTable
        title="Tabelas 7 e 8 — Seções mínimas de condutores para captação, descidas e aterramento"
        normRef="NBR 5419-3:2026, Tabelas 7 e 8 (pp. 35–37)"
        compact
        headers={['Material', 'Captação e Descidas (Tabela 7)', 'Eletrodos Enterrados no Solo (Tabela 8)']}
        rows={[
          [
            <strong>Cobre</strong>,
            '35 mm² unificado (fita esp. ≥ 1,75 mm; cil. Ø 6,7 mm; cabo 35 mm²)',
            '50 mm² (fita esp. ≥ 2 mm; haste Ø 15 mm; cabo 50 mm²)',
          ],
          [
            <strong>Alumínio (≥ 50% IACS)</strong>,
            '70 mm² (fita esp. ≥ 3,0 mm; cil. Ø 9,5 mm; cabo 70 mm²)',
            'PROIBIDO no solo / concreto (Tabela 6)',
          ],
          [
            <strong>Aço cobreado (≥ 30% IACS)</strong>,
            '35 mm² (cil. Ø 6,7 mm; cabo 35 mm²)',
            'Haste Ø 12,7 mm (NBR 13571); cabo não cravado 50 mm²',
          ],
          [
            <strong>Alumínio cobreado (≥ 64% IACS)</strong>,
            'Cilíndrico 50 mm² (Ø 8,0 mm); cabo encordoado 70 mm²',
            'Não aplicável ao solo',
          ],
          [
            <strong>Aço zincado a quente</strong>,
            '50 mm² (fita esp. ≥ 2,5 mm; cil. Ø 8,0 mm; cabo 50 mm²)',
            'Haste Ø 14 mm; cil. 78 mm²; fita 90 mm² (esp. 3 mm, zinco ≥ 70 µm); cabo 74 mm²; perfil L 290 mm²',
          ],
          [
            <strong>Aço inox (AISI 304 ou sup.)</strong>,
            '50 mm² (fita esp. ≥ 2,5 mm; cil. Ø 8,0 mm; cabo 50 mm²)',
            'Haste Ø 15 mm; fita 100 mm² (esp. 3 mm); cil. 78 mm²',
          ],
        ]}
        footnote="Captores verticais / hastes de captação (Tab. 7): maciços 200 mm² (Ø 16 mm, ou Ø 9,5 mm com altura máx. 1 m se esforços mecânicos não forem críticos) e tubulares 100 mm² (espessura mínima de parede 1,2 mm)."
      />

      {/* ================================================================
          PARTE B — SPDA INTERNO, TOQUE/PASSO E INSPEÇÕES (NBR 5419-3:2026)
      ================================================================ */}
      <SectionHeading
        id="equipotencializacao"
        title="SPDA interno: Equipotencialização (BEP / BEL)"
        normRef="NBR 5419-3:2026, Seção 6.2, Tabelas 9–10 e Anexo B"
      />
      <p>
        O SPDA interno impede <strong>centelhamentos perigosos</strong> no interior da edificação
        entre o SPDA e massas metálicas, sistemas internos ou linhas entrantes. Isso é alcançado por
        meio de dois mecanismos complementares: <strong>equipotencialização</strong> (BEP/BEL) ou{' '}
        <strong>isolação elétrica por distância de segurança <Katex tex="s" /></strong>.
      </p>
      <p className="mt-3">
        No <strong>BEP (Barramento de Equipotencialização Principal)</strong> — localizado o mais
        próximo possível do ponto de entrada das linhas e conectado diretamente ao eletrodo de
        aterramento — interligam-se todas as tubulações metálicas, massas estruturais, condutores PE
        e, por meio de <strong>DPS Classe I</strong>, todos os condutores vivos das linhas entrantes
        de energia e sinal. Em edifícios altos ou extensos, replicam-se{' '}
        <strong>BELs (Barramentos Locais)</strong> interligados ao SPDA/aterramento.
      </p>

      <DataTable
        title="Tabelas 9 e 10 — Seções mínimas de condutores de ligação equipotencial (SPDA interno)"
        normRef="NBR 5419-3:2026, Tabelas 9 e 10 (p. 40)"
        compact
        headers={['Aplicação (não enterrado)', 'Cobre / Aço cobreado', 'Alumínio', 'Aço zincado a quente']}
        rows={[
          [
            <strong>Tabela 9 — Entre BEP/BEL ou barra ao aterramento</strong>,
            '16 mm²',
            '25 mm²',
            '50 mm²',
          ],
          [
            <strong>Tabela 10 — Instalações metálicas internas às barras</strong>,
            '6 mm²',
            '10 mm²',
            '16 mm²',
          ],
        ]}
        footnote="Para condutores de ligação equipotencial enterrados diretamente no solo, aplicam-se as seções mais severas da Tabela 8 (ex.: 50 mm² em cobre). O Anexo B (Eq. B.1) define ainda a verificação por queda de tensão máxima: SC,mín = (IF · ρc · Lc · 10⁶) / UW [mm²], com Lc ≤ 8√ρ quando enterrado e limite térmico IF = 8·Sc para cobre."
      />

      {/* 3.7 Distância de segurança s */}
      <SectionHeading
        id="distancia-seguranca"
        title="Distância de segurança (s) e fator de divisão kc"
        normRef="NBR 5419-3:2026, Seção 6.3, Tabelas 11–13 e Anexo C"
      />
      <p>
        Sempre que uma parte metálica interna ou um equipamento elétrico (como unidades condensadoras
        de ar-condicionado, painéis solares FV ou tubulações na cobertura) não puder ser
        equipotencializado diretamente ao captor/descida, deve-se manter um afastamento físico{' '}
        <Katex tex="d \ge s" /> para evitar ruptura dielétrica (arco lateral) causada pela queda
        indutiva <Katex tex="L \cdot di/dt" /> ao longo do comprimento <Katex tex="l" /> até o
        próximo ponto de equipotencialização:
      </p>

      <Katex
        block
        tex="s = \frac{k_i}{k_m}(k_{c1} l_1 + k_{c2} l_2 + \dots + k_{cn} l_n) \quad \text{(Eq. 4)} \qquad \Longrightarrow \qquad s = \frac{k_i}{k_m} \cdot k_c \cdot l \quad \text{(Eq. 5 — Simplificada)}"
        label="Equações 4 e 5 — NBR 5419-3:2026, Seção 6.3.1.2"
      />

      <DataTable
        title="Tabelas 11, 12 e 13 — Fatores ki (NP), km (meio) e kc (simplificado)"
        normRef="NBR 5419-3:2026, Tabelas 11, 12 e 13 (pp. 43–44)"
        compact
        headers={['Fator ki (Tab. 11)', 'Fator km (Tab. 12)', 'Fator kc simplificado (Tab. 13)']}
        rows={[
          ['NP I → ki = 0,08', 'Ar → km = 1,0', 'n = 1 descida (isolado) → kc = 1,00'],
          ['NP II → ki = 0,06', 'Concreto, alvenaria, sólido → km = 0,5', 'n = 2 descidas → kc = 0,66'],
          ['NP III e NP IV → ki = 0,04', 'Sólido + ar em série: ponderar', 'n ≥ 3 descidas → kc = 0,44'],
        ]}
        footnote="No método detalhado do Anexo C (Fig. C.7), para estruturas retangulares/cúbicas com n ≥ 4 descidas (dimensões entre 3 e 20 m): kc = 1/(2n) + 0,1 + 0,2·∛(c/h). Em captação em malha (C.3.5 / Fig. C.8), a corrente se divide pelos caminhos no nó de impacto (50% em cada nó/descida, limitado ao mínimo de 1/n)."
      />

      <Callout
        variant="dica"
        title="Quando o cálculo da distância de segurança s NÃO é aplicável?"
        normRef="NBR 5419-3:2026, Seção 6.3.1.4"
      >
        <p>
          A verificação de <Katex tex="s" /> é dispensada em estruturas com{' '}
          <strong>cobertura metálica contínua</strong>,{' '}
          <strong>lajes de cobertura em concreto armado contínuo</strong>,{' '}
          <strong>estruturas de concreto armado com continuidade validada</strong> (Anexo F) ou{' '}
          <strong>estruturas de aço com cobertura metálica</strong>, pois toda a envoltória já atua
          como gaiola equipotencial.
        </p>
      </Callout>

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
      <p>
        Nas proximidades das descidas (raio de <strong>3 m</strong>), a corrente do raio cria
        diferenças de potencial perigosas entre o condutor e o solo (<strong>tensão de toque</strong>)
        e entre os pés de uma pessoa caminhando sobre o terreno (<strong>tensão de passo</strong>).
        A Seção 8 considera o risco tolerável se <strong>pelo menos uma</strong> das seguintes
        condições existir:
      </p>
      <ol className="my-3">
        <li>Acesso de pessoas fortemente restrito ou probabilidade desprezível de presença na faixa de 3 m;</li>
        <li>Uso de <strong>≥ 10 descidas naturais interligadas</strong> (estrutura metálica ou concreto armado contínuo);</li>
        <li>Camada superficial isolante de resistividade elevada, como <strong>≥ 5 cm de asfalto</strong> (ou ≥ 15 cm de brita) num raio de 3 m ao redor da descida.</li>
      </ol>
      <p>
        Caso nenhuma dessas condições seja atendida, devem ser aplicadas medidas específicas:
      </p>
      <ul className="my-3">
        <li>
          <strong>Para tensão de toque (8.1.3):</strong> isolação elétrica da descida exposta com
          tensão suportável mínima de <strong>100 kV (impulso 1,2/50 µs)</strong> — por exemplo,{' '}
          <strong>≥ 3 mm de polietileno reticulado (XLPE)</strong> — ou barreiras físicas / avisos
          de alerta. <em>Atenção:</em> eletroduto rígido de PVC comercial oferece proteção mecânica,{' '}
          <strong>NÃO</strong> constitui isolação elétrica de 100 kV!
        </li>
        <li>
          <strong>Para tensão de passo (8.2.2):</strong> equipotencialização do solo por eletrodo em
          malha complementar (raio ≥ 3 m) ou barreiras físicas / avisos restringindo a permanência na
          faixa de 3 m durante tempestades.
        </li>
      </ul>

      {/* 3.9 Inspeções */}
      <SectionHeading
        id="inspecoes-manutencao"
        title="Inspeções, periodicidade e ensaio de continuidade (Seção 7 e Anexo F)"
        normRef="NBR 5419-3:2026, Seções 5.5.1.2, 7.1.4, 7.3.2-f e Anexo F"
      />
      <DataTable
        title="Periodicidade máxima das inspeções periódicas e critérios de continuidade"
        normRef="NBR 5419-3:2026, Seção 7.3.2-f e Anexo F (F.1.3, F.4.4)"
        compact
        headers={['Categoria / Requisito', 'Critério normativo (2026)']}
        rows={[
          [
            <strong>Periodicidade: 1 ano</strong>,
            'Estruturas com áreas classificadas (Zonas 0, 1, 20, 21), munição/explosivos, locais sujeitos à corrosão severa e serviços essenciais (hospitais, energia, água, telecom).',
          ],
          [
            <strong>Periodicidade: 3 anos</strong>,
            'Demais estruturas comerciais, industriais e residenciais (ou após reforma estrutural/elétrica ou suspeita de descarga direta).',
          ],
          [
            <strong>Medição de resistência ôhmica</strong>,
            'NÃO é necessária em inspeções periódicas (Seções 5.5.1.2 e 7.1.4). O valor ôhmico é calculado na etapa de projeto; em campo, valida-se a integridade física e a continuidade elétrica.',
          ],
          [
            <strong>Ensaio de continuidade (Anexo F)</strong>,
            'Instrumento a 4 fios com corrente de 1 A a 5 A (CC ou frequência diferente de 60 Hz). PROIBIDO usar multímetro comum ou terrômetro de alicate (F.1.3). Critério: ≤ 1 Ω na primeira verificação de armaduras e ≤ 0,2 Ω corroborativo entre topo e BEP (F.4.4).',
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
        As <strong>Medidas de Proteção contra Surtos (MPS)</strong> da ABNT NBR 5419-4:2026
        organizam a edificação em <strong>Zonas de Proteção contra Raios (ZPR)</strong>. A regra de
        ouro da Parte 4 é simples: <em>toda linha condutiva (energia, dados, tubulação metálica) que
        cruza uma fronteira entre duas ZPRs deve ser equipotencializada na fronteira</em> —
        diretamente (partes metálicas) ou via <strong>DPS / interface isolante</strong> (condutores
        vivos).
      </p>

      <ZprDiagram />

      <p>
        A norma também prevê <strong>ZPR interconectadas</strong> (Figura 3 — quando duas estruturas
        distintas têm suas ZPR 1 ligadas por duto metálico ou cabo blindado equipotencializado nas
        duas pontas) e <strong>ZPR estendida</strong> (Figura 4 — por exemplo, um transformador
        AT/BT instalado dentro da edificação cuja carcaça e cabos AT são tratados como extensão da
        ZPR <Katex tex="0_A" /> até o quadro principal).
      </p>

      {/* 3.11 Blindagem e Roteamento */}
      <SectionHeading
        id="blindagem-roteamento"
        title="Aterramento em rede, blindagem magnética e roteamento de cabos"
        normRef="NBR 5419-4:2026, Seções 5, 6, Tabela 1 e Anexo A"
      />
      <p>
        Para sistemas eletrônicos modernos de alta frequência, uma única haste ou um cabo longo de
        aterramento apresenta impedância indutiva proibitiva. Por isso, a Parte 4 adota:
      </p>
      <ul className="my-4">
        <li>
          <strong>Aterramento em rede (Seção 5.2.2):</strong> eletrodos interligados formando malha
          com largura típica de <strong>~5 m</strong> sob/ao redor de instalações sensíveis.
        </li>
        <li>
          <strong>Topologias de equipotencialização (Figuras 6 a 8):</strong>{' '}
          <strong><Katex tex="S_S" /> (estrela)</strong> para zonas pequenas com entrada única de
          linhas; <strong><Katex tex="M_M" /> (malha)</strong> para grandes áreas, data centers e
          múltiplas entradas; além das <strong>Combinações 1 e 2</strong> integrando racks em
          estrela a uma malha equipotencial de piso.
        </li>
        <li>
          <strong>Blindagem magnética espacial (Anexo A.3.2):</strong> uma blindagem em grade só
          atenua efetivamente o campo magnético se a malha for <strong><Katex tex="w_m < 5\text{ m}" /></strong>.
          O fator de blindagem <Katex tex="SF" /> (em dB — Tabela A.4) e as distâncias de segurança{' '}
          <Katex tex="d_s" /> dos equipamentos em relação às paredes blindadas valem:
        </li>
      </ul>

      <Katex
        block
        tex="\begin{aligned}
SF_{\text{Cu/Al}} &= 20\log_{10}\!\left(\frac{8{,}5}{w_m}\right)\ [\text{dB}] \qquad (+6\text{ dB com rede de equipotencialização em malha}) \\[4pt]
d_{s/1} &= \begin{cases} w_m \cdot \dfrac{SF}{10} & (SF \ge 10) \\ w_m & (SF < 10) \end{cases} \qquad \text{(descarga direta)} \qquad\qquad H_1 = \frac{H_0}{10^{SF/20}} \quad \text{(descarga próxima)}
\end{aligned}"
        label="Tabela A.4 e Equações A.1–A.11 — NBR 5419-4:2026, Anexo A"
      />

      <DataTable
        title="Tabela 1 (Parte 4) — Seções mínimas de condutores de equipotencialização e ligação de DPS"
        normRef="NBR 5419-4:2026, Tabela 1 (p. 31)"
        compact
        headers={['Componente de ligação (MPS)', 'Cobre', 'Alumínio', 'Aço']}
        rows={[
          ['Barramentos de equipotencialização (BEP / BEL)', '50 mm²', '—', '50 mm²'],
          ['Condutor da barra ao eletrodo de aterramento', '50 mm²', '—', '70 mm²'],
          ['Interligação entre barras (BEP ↔ BEL)', '16 mm²', '25 mm²', '50 mm²'],
          ['Partes metálicas internas às barras', '6 mm²', '10 mm²', '16 mm²'],
          [<strong>Interligação de DPS Classe I (fronteira 0/1)</strong>, <strong>16 mm²</strong>, '—', '—'],
          [<strong>Interligação de DPS Classe II (fronteira 1/2)</strong>, <strong>6 mm²</strong>, '—', '—'],
          [<strong>Interligação de DPS Classe III (junto à carga)</strong>, <strong>2,5 mm²*</strong>, '—', '—'],
        ]}
        footnote="*Para DPS Classe III integrado a tomadas ou equipamentos, admite-se condutor ≥ 1 mm² conforme especificação do fabricante (Tab. 1)."
      />

      {/* 3.12 Coordenação de DPS */}
      <SectionHeading
        id="coordenacao-dps"
        title="Coordenação de DPS (Classes I, II e III), UW e UP/F"
        normRef="NBR 5419-4:2026, Seção 7, Anexo A (Tab. A.1) e Anexo C (Normativo)"
      />
      <p>
        Na edição 2026, o <strong>Anexo C da Parte 4 tornou-se NORMATIVO</strong>, estabelecendo
        regras vinculantes para seleção, instalação e coordenação de{' '}
        <strong>Dispositivos de Proteção contra Surtos (DPS)</strong> (incluindo sistemas
        fotovoltaicos conforme ABNT NBR IEC 61643-31 e 61643-32):
      </p>
      <ul className="my-4">
        <li>
          <strong>DPS Classe I (ensaio 10/350 µs, <Katex tex="I_{\text{imp}}" />):</strong>{' '}
          <strong>obrigatório</strong> na fronteira ZPR <Katex tex="0_A \to 1" /> sempre que houver
          SPDA ou fontes de corrente direta de descarga (C.1.7). Valores preferenciais de{' '}
          <Katex tex="I_{\text{imp}}" /> (Tabela D.1): <strong>1, 2, 5, 10, 12,5, 20 e 25 kA</strong>.
        </li>
        <li>
          <strong>DPS Classe II (ensaio 8/20 µs, <Katex tex="I_n" />):</strong> instalado na entrada
          (quando não há risco de descarga direta na estrutura/linha) ou em quadros de distribuição
          internos (fronteira ZPR <Katex tex="1 \to 2" />) para limitar surtos induzidos e residuais
          (C.1.8).
        </li>
        <li>
          <strong>DPS Classe III (onda combinada <Katex tex="U_{OC} / I_{SC}" />):</strong>{' '}
          proteção fina instalada próximo a equipamentos eletrônicos sensíveis (Categoria I) para
          garantir <Katex tex="U_{P/F}" /> compatível com baixa suportabilidade <Katex tex="U_W" />.
        </li>
      </ul>

      <DataTable
        title="Tabela A.1 — Tensão suportável de impulso (UW) dos equipamentos de baixa tensão"
        normRef="NBR 5419-4:2026, Anexo A.2.3 e Tabela A.1 (pp. 37–38)"
        compact
        headers={[
          'Tensão nominal do sistema',
          'Cat. IV (origem/medidor)',
          'Cat. III (quadros/fixos)',
          'Cat. II (eletrodomést./TI)',
          'Cat. I (eletrônicos sens.)',
        ]}
        rows={[
          ['110 – 127 V (F-N)', '4,0 kV', '2,5 kV', '1,5 kV', '0,8 kV'],
          [<strong>220 – 254 V (F-N) / 380 – 480 V (F-F)</strong>, <strong>6,0 kV</strong>, <strong>4,0 kV</strong>, <strong>2,5 kV</strong>, <strong>1,5 kV</strong>],
          ['380 – 480 V (F-N)', '8,0 kV', '6,0 kV', '4,0 kV', '2,5 kV'],
        ]}
        footnote="Para equipamentos de tecnologia da informação (ETI) em portas de sinal/telecomunicações (A.2.3): UW = 1,5 kV para linhas externas (modo comum e diferencial) e UW = 1,0 kV para linhas internas não blindadas."
      />

      <DpsLoopDiagram />

      <p>
        O erro mais grave na instalação de DPS é comparar apenas o valor de catálogo{' '}
        <Katex tex="U_P" /> com <Katex tex="U_W" />, ignorando a <strong>queda indutiva{' '}
        <Katex tex="\Delta U" /> nos cabos de ligação</strong> (<Katex tex="L_1 + L_2" />) e no
        dispositivo de desconexão (OCPD). A norma define o{' '}
        <strong>nível de proteção efetivo <Katex tex="U_{P/F}" /></strong> (C.2.1.3–C.2.1.4) e os
        quatro critérios obrigatórios de coordenação de tensão (C.2.1.9):
      </p>

      <Katex
        block
        tex="\begin{aligned}
\Delta U &\approx 0{,}1\ \frac{\text{kV}}{\text{kA}\cdot\text{m}} \cdot I \cdot (L_1 + L_2) \qquad \text{(1 m de cabos a 10 kA gera } \Delta U \approx 1{,}0\text{ kV!)} \\[4pt]
U_{P/F} &= \begin{cases} U_P + \Delta U & \text{DPS limitador de tensão (varistor MOV)} \\ \max(U_P,\,\Delta U) & \text{DPS comutador de tensão (centelhador)} \end{cases}
\end{aligned}"
        label="Anexo C (Normativo), C.2.1.3 e C.2.1.4 Nota — NBR 5419-4:2026"
      />

      <DataTable
        title="Critérios normativos de proteção de tensão (UP/F vs. UW)"
        normRef="NBR 5419-4:2026, Anexo C, item C.2.1.9 (p. 78)"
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
            'Comprimento > 10 m (fenômeno de reflexão/oscilação pode dobrar a tensão até 2·UP/F)',
            'Instalar DPS adicional próximo ao equipamento OU usar DPS de duas portas com cabos blindados/agrupados.',
          ],
        ]}
        footnote="C.2.1.3 Nota 3: Sempre que possível, preferir fusível como proteção de retaguarda do DPS em vez de disjuntor termomagnético, pois a bobina magnética do disjuntor introduz queda indutiva ΔU significativamente maior."
      />

      <SectionHeading
        id="calc-dps"
        level={3}
        title="Calculadora interativa: Coordenação de tensão de DPS (UP/F vs. UW)"
        normRef="NBR 5419-4:2026, Anexo C"
      />
      <DpsCoordinationCalc />
    </article>
  )
}
