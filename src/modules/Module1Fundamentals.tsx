import { Callout } from '../components/ui/Callout'
import { DataTable } from '../components/ui/DataTable'
import { Math as Katex } from '../components/ui/Math'
import { NormBadge } from '../components/ui/NormBadge'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TermCard, TermList } from '../components/ui/TermCard'

export function Module1Fundamentals() {
  return (
    <article className="doc-prose">
      <header className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-amber-300 dark:bg-slate-100 dark:text-slate-950">
            MÓDULO 01
          </span>
          <NormBadge>ABNT NBR 5419-1:2026 (2ª Edição)</NormBadge>
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Fundamentos da Proteção contra Descargas Atmosféricas
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Explicação individual, termo por termo, dos parâmetros físicos da corrente do raio, da
          arquitetura <strong>PDA = SPDA + MPS</strong>, das fontes (<Katex tex="S_1" /> a{' '}
          <Katex tex="S_4" />), danos (<Katex tex="D_1" /> a <Katex tex="D_3" />), perdas (
          <Katex tex="L_1, L_3, F, L_4" />), Níveis de Proteção (<strong>NP I a IV</strong>), ZPRs e{' '}
          <strong>todas as tabelas normativas oficiais da Parte 1 separadas</strong>.
        </p>
      </header>

      {/* 1.1 */}
      <SectionHeading
        id="fenomeno-descarga"
        title="Fenômeno da descarga atmosférica, parâmetros e formas de onda"
        normRef="NBR 5419-1:2026, Seções 3, 4, 8.1 e Anexos A, B e C"
      />
      <p>
        Uma <strong>descarga atmosférica para a terra</strong> (<em>lightning flash to earth</em>,
        item 3.38) é uma descarga elétrica entre nuvem e solo composta por uma ou mais descargas
        singelas (<em>strokes</em>, item 3.32). Podem ser <strong>descendentes</strong> (iniciadas
        por líder descendente da nuvem para o solo, predominantes em estruturas comuns) ou{' '}
        <strong>ascendentes</strong> (iniciadas por líder ascendente da estrutura aterrada para a
        nuvem, relevantes em torres e estruturas muito altas — Anexo A.1.1 e A.1.2). Conforme o item
        A.2.2, assume-se a proporção estatística de <strong>90% de descargas negativas</strong> e{' '}
        <strong>10% de descargas positivas</strong>.
      </p>
      <p className="mt-3">
        Abaixo estão explicados, <strong>termo por termo</strong>, todos os parâmetros da corrente
        da descarga atmosférica usados nos cálculos e ensaios da norma:
      </p>

      <TermList>
        <TermCard
          id="term-i"
          symbol={<Katex tex="I" />}
          title="Valor de pico da corrente da descarga atmosférica"
          category="parametro"
          unit="kA"
          normRef="NBR 5419-1:2026, 3.129 / Tab. 3 e 4"
          formula={<Katex tex="I = \max\,|i(t)|" />}
          meaning="Máximo valor instantâneo atingido pela corrente da descarga no ponto de impacto. Governa a elevação de potencial do aterramento (GPR = R · I), as tensões de passo e toque, esforços mecânicos instantâneos e a distância de atração (raio da esfera rolante)."
          howToGet="Limites máximos na Tabela 3 (200 kA no NP I; 150 kA no NP II; 100 kA nos NP III e IV para o 1º impulso positivo) e limites mínimos de interceptação na Tabela 4 (3, 5, 10 e 16 kA)."
          whenApplies="Os valores de pico máximos dimensionam DPS, conexões e suportabilidade mecânica; os mínimos definem o raio da esfera rolante r = 10 · I^0,65."
        />

        <TermCard
          id="term-qcurta"
          symbol={<Katex tex="Q_{\text{curta}}" />}
          title="Carga do impulso (componente curta)"
          category="parametro"
          unit="C"
          normRef="NBR 5419-1:2026, 3.13 / A.3.2.3 / Tab. 3"
          formula={<Katex tex="Q_{\text{curta}} = \int_{\text{impulso}} i(t)\,dt \approx \frac{1}{0{,}7} \cdot I \cdot T_2" />}
          meaning="Integral no tempo da corrente associada apenas às descargas curtas (duração típica T2 < 2 ms). Mede a quantidade de eletricidade transferida durante o impulso rápido de retorno."
          howToGet="Tabela 3: 100 C (NP I), 75 C (NP II) e 50 C (NP III e IV) para o primeiro impulso positivo 10/350 µs."
          whenApplies="Parâmetro obrigatório para ensaio de centelhadores e DPS Classe I (Tabela D.1 e Tabela C.1), pois a sobrecarga térmica em varistores e a erosão impulsiva dependem da carga."
        />

        <TermCard
          id="term-qlonga"
          symbol={<Katex tex="Q_{\text{longa}}" />}
          title="Carga da descarga longa (corrente de continuidade)"
          category="parametro"
          unit="C"
          normRef="NBR 5419-1:2026, 3.11 / A.3.2.5 / Tab. 3"
          formula={<Katex tex="Q_{\text{longa}} = \int_{\text{longa}} i(t)\,dt \approx Q_{\text{flash}} - Q_{\text{curta}}" />}
          meaning="Carga elétrica transferida pela componente longa (corrente contínua de baixa amplitude — centenas de ampères — com duração típica de 0,5 s). É a principal causa de fusão, perfuração e erosão térmica no ponto de impacto do arco elétrico."
          howToGet="Tabela 3: 200 C (NP I), 150 C (NP II) e 100 C (NP III e IV)."
          whenApplies="Determina a espessura mínima t de chapas metálicas e telhas utilizadas como captores naturais quando não se admite perfuração (NBR 5419-3, Tabela 3 e Tabela 4)."
        />

        <TermCard
          id="term-qflash"
          symbol={<Katex tex="Q_{\text{flash}}" />}
          title="Carga total da descarga atmosférica"
          category="parametro"
          unit="C"
          normRef="NBR 5419-1:2026, 3.12 / Tab. 3"
          formula={<Katex tex="Q_{\text{flash}} = \int_{\text{total}} i(t)\,dt = Q_{\text{curta}} + Q_{\text{longa}}" />}
          meaning="Valor resultante da integral de toda a corrente da descarga atmosférica (soma das componentes curtas e da componente longa) durante sua duração total T."
          howToGet="Tabela 3: 300 C (NP I), 225 C (NP II) e 150 C (NP III e IV)."
          whenApplies="Representa a carga total máxima esperada no ponto de impacto de uma descarga atmosférica positiva severa."
        />

        <TermCard
          id="term-wr"
          symbol={<Katex tex="W/R" />}
          title="Energia específica da descarga atmosférica"
          category="parametro"
          unit="MJ/Ω"
          normRef="NBR 5419-1:2026, 3.61 / A.3.2.3 / Tab. 3"
          formula={<Katex tex="W/R = \int i^2(t)\,dt \approx \frac{1}{2} \cdot \frac{1}{0{,}7} \cdot I^2 \cdot T_2" />}
          meaning="Energia dissipada por unidade de resistência (1 Ω) ao longo da passagem da corrente do raio. Por ser proporcional ao quadrado da corrente, governa o aquecimento adiabático (efeito Joule) de condutores e os esforços eletrodinâmicos acumulados."
          howToGet="Tabela 3: 10 MJ/Ω (NP I), 5,6 MJ/Ω (NP II — fator 0,75² = 56,25%) e 2,5 MJ/Ω (NP III e IV — fator 0,5² = 25%)."
          whenApplies="Usada diretamente na Eq. D.7 e na Tabela D.3 para verificar a elevação de temperatura de condutores do SPDA e garantir que não ocorra fusão nem ignição de materiais combustíveis adjacentes."
        />

        <TermCard
          id="term-didt"
          symbol={<Katex tex="di/dt" />}
          title="Taxa média de variação da frente de onda do impulso"
          category="parametro"
          unit="kA/µs"
          normRef="NBR 5419-1:2026, 3.121 / A.3.4 / Tab. 3"
          formula={<Katex tex="\frac{di}{dt} = \frac{0{,}9\,I - 0{,}1\,I}{t_{90\%} - t_{10\%}} = \frac{\Delta i}{\Delta t}" />}
          meaning="Inclinação média da corrente na subida entre 10% e 90% do valor de pico. É o parâmetro que governa a indução eletromagnética (LEMP) em laços de cabos internos (u = M · di/dt) e a queda de tensão indutiva (L · di/dt) responsável pelo centelhamento perigoso lateral."
          howToGet="Tabela 3: no impulso subsequente (0,25/100 µs), atinge 200 kA/µs (NP I), 150 kA/µs (NP II) e 100 kA/µs (NP III e IV). No 1º impulso negativo (1/200 µs), vale 100 / 75 / 50 kA/µs; no 1º positivo, 20 / 15 / 10 kA/µs (Tab. C.3)."
          whenApplies="O impulso subsequente negativo (0,25/100 µs) domina o cálculo da distância de segurança s (Parte 3) e das tensões induzidas em sistemas eletrônicos (Parte 4)."
        />

        <TermCard
          id="term-t1-t2-o1"
          symbol={<Katex tex="T_1 / T_2 / O_1" />}
          title="Parâmetros temporais do impulso curto (frente, cauda e origem virtual)"
          category="parametro"
          unit="µs"
          normRef="NBR 5419-1:2026, 3.96, 3.122, 3.123 / Fig. A.1"
          formula={<Katex tex="T_1 = 1{,}25 \cdot (t_{90\%} - t_{10\%}) \qquad | \qquad O_1 = t_{10\%} - 0{,}1\,T_1" />}
          meaning="T1 é o tempo virtual de frente da onda de impulso; O1 é a origem virtual (interseção da reta que passa por 10% e 90% do pico com o eixo do tempo); T2 é o tempo entre O1 e o instante na cauda onde a corrente decresce a 50% do valor de pico."
          howToGet="Notação T1/T2 da Tabela 3: 10/350 µs (1º impulso positivo), 1/200 µs (1º impulso negativo — somente cálculos) e 0,25/100 µs (impulso subsequente). Os tempos não mudam com o NP (item 8.2.3)."
          whenApplies="Permite distinguir impulsos de descarga direta (10/350 µs, alta energia, ensaio DPS Classe I) de impulsos induzidos/remanescentes (8/20 µs, ensaio DPS Classe II)."
        />

        <TermCard
          id="term-tlonga"
          symbol={<Katex tex="T_{\text{longa}}" />}
          title="Duração da corrente da descarga longa"
          category="parametro"
          unit="s"
          normRef="NBR 5419-1:2026, 3.53 / Fig. A.2 / Tab. 3"
          meaning="Intervalo de tempo durante o qual a componente longa de continuidade permanece acima de 10% do seu valor de pico no crescimento até 10% do pico no decréscimo."
          howToGet="Padronizada na Tabela 3 e Tabela C.2 em T_longa = 0,5 s (tolerância ±10% em ensaio), tipicamente na faixa 2 ms < T_longa < 1 s."
          whenApplies="Controla o tempo disponível para condução térmica no metal durante a incidência do arco elétrico em chapas finas e eletrodos."
        />

        <TermCard
          id="term-heidler"
          symbol={<Katex tex="i(t)" />}
          title="Equação analítica da corrente de descarga (Função de Heidler)"
          category="parametro"
          unit="kA"
          normRef="NBR 5419-1:2026, Anexo B, Eq. B.1 / Tab. B.1"
          formula={
            <Katex tex="i(t) = \frac{I}{k} \cdot \frac{(t/\tau_1)^{10}}{1 + (t/\tau_1)^{10}} \cdot e^{-t/\tau_2}" />
          }
          meaning="Expressão matemática adotada pela norma para simular no domínio do tempo e da frequência (Figura B.7) as três formas de onda curtas: 1ª componente positiva (10/350 µs), 1ª componente negativa (1/200 µs) e componente subsequente negativa (0,25/100 µs)."
          howToGet="Substituir I (valor de pico), k (fator de correção de amplitude), τ1 (constante de tempo de frente — grafada T1 na Tab. B.1) e τ2 (constante de tempo de cauda — grafada T2 na Tab. B.1) diretamente da Tabela B.1 abaixo."
          whenApplies="Utilizada em estudos de campos eletromagnéticos, simulações de LEMP e modelagem de transitórios em sistemas internos (Parte 4)."
        />
      </TermList>

      <DataTable
        id="tab-p1-b1"
        title="Tabela B.1 — Parâmetros para a Equação B.1 (Função de Heidler)"
        normRef="NBR 5419-1:2026, Anexo B, Tabela B.1 (p. 41)"
        compact
        headers={[
          'Parâmetros',
          '1ª Pos. (NP I)',
          '1ª Pos. (NP II)',
          '1ª Pos. (III–IV)',
          '1ª Neg. (NP I)',
          '1ª Neg. (NP II)',
          '1ª Neg. (III–IV)',
          'Subseq. (NP I)',
          'Subseq. (NP II)',
          'Subseq. (III–IV)',
        ]}
        rows={[
          [<strong>I (kA)</strong>, '200', '150', '100', '100', '75', '50', '50', '37,5', '25'],
          [<strong>k</strong>, '0,93', '0,93', '0,93', '0,986', '0,986', '0,986', '0,993', '0,993', '0,993'],
          [<strong>T1 (µs)</strong>, '19,0', '19,0', '19,0', '1,82', '1,82', '1,82', '0,454', '0,454', '0,454'],
          [<strong>T2 (µs)</strong>, '485', '485', '485', '285', '285', '285', '143', '143', '143'],
        ]}
        footnote="Na Equação B.1, T1 e T2 da Tabela B.1 correspondem às constantes de tempo de frente (τ1) e de cauda (τ2) da função analítica. A componente longa é descrita como onda retangular com carga Q_longa e duração T_longa = 0,5 s (item B.3)."
      />

      <DataTable
        id="tab-p1-c1"
        title="Tabela C.1 — Parâmetros de ensaios para a primeira componente positiva"
        normRef="NBR 5419-1:2026, Anexo C, Tabela C.1 (p. 47)"
        compact
        headers={['Parâmetros de ensaio', 'Unidade', 'NP I', 'NP II', 'NP III–IV', 'Tolerância (%)']}
        rows={[
          ['Valor de pico da corrente I', 'kA', '200', '150', '100', '−10 até +10'],
          ['Carga Q_curta', 'C', '100', '75', '50', '−10 até +20'],
          ['Energia específica W/R', 'MJ/Ω', '10', '5,6', '2,5', '−10 até +45'],
        ]}
        footnote="Nota (C.2.5): A primeira componente negativa não é utilizada com propósitos de ensaio de laboratório."
      />

      <DataTable
        id="tab-p1-c2"
        title="Tabela C.2 — Parâmetros de ensaios para a componente longa"
        normRef="NBR 5419-1:2026, Anexo C, Tabela C.2 (p. 47)"
        compact
        headers={['Parâmetros de ensaio', 'Unidade', 'NP I', 'NP II', 'NP III–IV', 'Tolerância (%)']}
        rows={[
          ['Carga Q_longa', 'C', '200', '150', '100', '± 20'],
          ['Duração T_longa', 's', '0,5', '0,5', '0,5', '± 10'],
        ]}
      />

      <DataTable
        id="tab-p1-c3"
        title="Tabela C.3 — Parâmetros de ensaios dos impulsos (taxa de variação da frente)"
        normRef="NBR 5419-1:2026, Anexo C, Tabela C.3 (p. 48)"
        compact
        headers={['Parâmetros de ensaio', 'NP I', 'NP II', 'NP III–IV', 'Tolerância (%)']}
        rows={[
          ['Primeira componente positiva — Δi/Δt (kA/µs)', '20', '15', '10', '± 30'],
          ['Componentes subsequentes negativas — Δi/Δt (kA/µs)', '200', '150', '100', '± 30'],
        ]}
        footnote="Nota (C.3.2): Esta simulação cobre apenas a taxa de variação da frente de onda dos impulsos; a cauda não tem influência neste ensaio."
      />

      {/* 1.2 */}
      <SectionHeading
        id="spda-vs-mps"
        title="Arquitetura da Proteção: PDA, SPDA Externo, SPDA Interno e MPS"
        normRef="NBR 5419-1:2026, Introdução, Seções 3, 5.1.2, 7 e 8.4"
      />
      <p>
        A ABNT NBR 5419:2026 organiza a proteção completa em blocos bem definidos. Conhecer cada
        sigla separadamente evita o erro clássico de confundir o "para-raios" com a proteção contra
        surtos em equipamentos eletrônicos:
      </p>

      <TermList>
        <TermCard
          id="term-pda"
          symbol="PDA"
          title="Proteção contra Descargas Atmosféricas (Lightning Protection)"
          category="arquitetura"
          normRef="NBR 5419-1:2026, 3.103 / 7.5.1 / Fig. 1"
          formula={<Katex tex="\text{PDA} = \text{SPDA externo} + \text{SPDA interno} + \text{MPS}" />}
          meaning="Sistema completo para proteção de estruturas contra todos os efeitos das descargas atmosféricas (choques, danos físicos e falhas eletroeletrônicas)."
          howToGet="A composição exata da PDA é definida pela Análise de Risco e pela avaliação da Frequência de Danos F (NBR 5419-2)."
          whenApplies="Aplica-se a novos projetos, reformas de PDA existentes ou alterações construtivas/de uso/elétricas que afetem a proteção (Seção 1 — Escopo)."
        />

        <TermCard
          id="term-spda-ext"
          symbol="SPDA ext."
          title="Sistema de Proteção contra Descargas Atmosféricas Externo"
          category="arquitetura"
          normRef="NBR 5419-1:2026, 3.110 / 8.4.1.3"
          meaning="Parte do SPDA composta por três subsistemas físicos: (a) Subsistema de captação — intercepta a descarga atmosférica; (b) Subsistema de descida — conduz a corrente com segurança da captação ao solo; (c) Subsistema de aterramento — dispersa a corrente no solo."
          howToGet="Dimensionado na ABNT NBR 5419-3 de acordo com a Classe do SPDA (I, II, III ou IV), podendo ser isolado (3.115) ou não isolado (3.116) da estrutura."
          whenApplies="Combate primariamente danos físicos (D2) e risco à vida por descarga direta na estrutura (S1), criando o volume ZPR 0B."
        />

        <TermCard
          id="term-spda-int"
          symbol="SPDA int."
          title="Sistema de Proteção contra Descargas Atmosféricas Interno"
          category="arquitetura"
          normRef="NBR 5419-1:2026, 3.111 / 8.4.1.4"
          meaning="Parte do SPDA responsável por evitar centelhamentos perigosos no interior da estrutura e reduzir choques elétricos, atuando por duas vias: distância de segurança s (isolação elétrica) ou ligação equipotencial (LE) entre o SPDA, massas metálicas e linhas."
          howToGet="Projetado pela Seção 6 da ABNT NBR 5419-3 (BEP, BEL, condutores de equipotencialização, DPS Classe I na entrada e cálculo de s)."
          whenApplies="Obrigatório sempre que houver SPDA externo, para impedir descargas laterais (flashover) entre descidas/captores e instalações internas."
        />

        <TermCard
          id="term-mps"
          symbol="MPS"
          title="Medidas de Proteção contra Surtos causados por LEMP"
          category="arquitetura"
          normRef="NBR 5419-1:2026, 3.87 / 7.4 / 8.4.2"
          meaning="Conjunto de medidas destinadas a proteger os sistemas internos elétricos e eletrônicos contra falhas (D3) causadas pelo pulso eletromagnético (LEMP): ZPRs, blindagem espacial e de cabos, aterramento em malha, roteamento de baixo laço, interfaces isolantes e sistema coordenado de DPS."
          howToGet="Projetadas conforme a ABNT NBR 5419-4, garantindo que a tensão de proteção efetiva (Up/f) permaneça abaixo da suportabilidade de impulso (Uw) dos equipamentos."
          whenApplies="Atua sobre todas as quatro fontes (S1, S2, S3 e S4). Nota de 7.4: para S1, MPS só são efetivas se a estrutura possuir SPDA ou estrutura metálica/concreto armado contínuo."
        />

        <TermCard
          id="term-lemp"
          symbol="LEMP"
          title="Pulso Eletromagnético causado por Descarga Atmosférica"
          category="arquitetura"
          normRef="NBR 5419-1:2026, 3.104 / 3.120"
          meaning="Efeito eletromagnético transitório gerado pela corrente da descarga atmosférica (acoplamentos resistivo, indutivo e capacitivo), manifestando-se como surtos de sobretensão ou sobrecorrente nas instalações e campos magnéticos irradiados."
          howToGet="Avaliado pelas formas de onda da Parte 1 (especialmente 0,25/100 µs e 1/200 µs) e atenuado pelas ZPRs da Parte 4."
          whenApplies="É o agente físico exclusivo do dano tipo D3 (falha de sistemas elétricos e eletrônicos internos)."
        />
      </TermList>

      <DataTable
        title="Comparativo técnico: SPDA (Parte 3) vs. MPS (Parte 4)"
        normRef="NBR 5419-1:2026, Seções 3, 7 e 8.4"
        headers={['Critério', 'SPDA (Parte 3)', 'MPS (Parte 4)']}
        rows={[
          [
            <strong>Tipos de dano combatidos</strong>,
            'D1 (choque elétrico / toque e passo) e D2 (danos físicos: incêndio, explosão, destruição mecânica, centelhamento).',
            'D3 (falha permanente ou temporária de sistemas elétricos e eletrônicos internos).',
          ],
          [
            <strong>Fontes principais</strong>,
            'Descargas diretas S1 (na estrutura) e S3 (nas linhas conectadas — via BEP/DPS Cl. I).',
            'Todas as fontes: S1, S2 (próximo à estrutura), S3 e S4 (próximo às linhas conectadas).',
          ],
          [
            <strong>Componentes típicos</strong>,
            'Captores, descidas, anéis, aterramento (Tipo A/B), BEP/BEL, distância de segurança s, isolação e controle de passo/toque.',
            'Zonas ZPR, blindagem espacial/de cabos, malha de equipotencialização (SS/MM), roteamento sem laços, interfaces isolantes e DPS coordenados (Classes I, II e III).',
          ],
          [
            <strong>Fronteira de atuação</strong>,
            'Estabelece ZPR 0B (proteção contra impacto direto) e a ligação equipotencial na fronteira ZPR 0A → ZPR 1.',
            'Garante ZPR 1, ZPR 2... n, limitando sobretensões abaixo de Uw (Up/f ≤ 0,8·Uw ou 0,5·Uw).',
          ],
        ]}
      />

      <DataTable
        id="tab-p1-1"
        title="Tabela 1 — Efeitos das descargas atmosféricas nos vários tipos de estruturas"
        normRef="NBR 5419-1:2026, Tabela 1 (p. 17–18)"
        compact
        headers={['Nº', 'Tipo de estrutura (finalidade ou conteúdo)', 'Efeitos das descargas atmosféricas']}
        rows={[
          [
            '1',
            'Residência de estrutura robusta: concreto armado ou metálica',
            'Rompimento da isolação dos componentes das instalações elétricas, incêndio e danos materiais. Danos normalmente limitados a objetos expostos no ponto de impacto ou no caminho da corrente. Falha de equipamentos elétricos e eletrônicos (TV, computadores, modems, telefones etc.).',
          ],
          [
            '2',
            'Residência de estrutura simples: madeira ou alvenaria (sem armaduras metálicas)',
            'Rompimento da isolação das instalações elétricas, incêndio e danos materiais. Incêndio e tensões de passo e toque perigosas, assim como danos materiais. Falha de equipamentos e sistemas elétricos e eletrônicos instalados.',
          ],
          [
            '3',
            'Edificação em zona rural',
            'Risco principal: incêndio e tensões de passo e toque perigosas, assim como danos materiais. Risco secundário: perda de energia elétrica e risco de perda dos animais de criação devido à falha de sistemas de controles eletrônicos (automação) etc.',
          ],
          [
            '4',
            'Teatro ou cinema, hotel, escola, shopping centers, áreas de esportes',
            'Efeitos da residência adicionando: danos em instalações elétricas que tendem a causar pânico (ex.: iluminação elétrica); falhas em sistemas de alarme de incêndio, resultando em atrasos nas ações de combate a incêndio.',
          ],
          [
            '5',
            'Banco, empresa de seguros, estabelecimento comercial etc.',
            'Conforme a linha 4, adicionando: problemas resultantes da perda de comunicação, falha de equipamentos de tecnologia da informação (ETI) e perda de dados.',
          ],
          [
            '6',
            'Hospital, casa de tratamento médico, casa para idosos, creche, prisão',
            'Conforme a linha 4, adicionando: problemas relacionados a pessoas em tratamento médico intensivo e a dificuldade de resgatar pessoas incapazes de se locomover.',
          ],
          [
            '7',
            'Indústria',
            'Efeitos adicionais dependendo do conteúdo das fábricas, que vão desde os menos graves até danos inaceitáveis e perda de produção.',
          ],
          [
            '8',
            'Museu, sítio arqueológico, igreja',
            'Perda de patrimônio cultural insubstituível.',
          ],
          [
            '9',
            'Estação de telecomunicações, estação de geração e transmissão de energia elétrica',
            'Interrupções inaceitáveis dos serviços.',
          ],
          [
            '10',
            'Fábrica de fogos de artifícios, trabalhos com munição',
            'Incêndio e explosão com consequências à planta e aos arredores.',
          ],
          [
            '11',
            'Indústria química, refinaria, usina nuclear, indústria e laboratório de bioquímica',
            'Incêndio e mau funcionamento da planta com consequências prejudiciais ao meio ambiente local e global.',
          ],
          [
            '12',
            'Mineração: Minas de superfície',
            'Risco de tensões de passo e toque perigosas; risco de danos à planta e a máquinas móveis, incluindo explosões de pneus.',
          ],
          [
            '13',
            'Mineração: Minas enterradas',
            'Risco de tensões de passo e toque perigosas; risco devido à perda de energia elétrica; risco de explosão de gás metano ou incêndio em pó de carvão.',
          ],
        ]}
        footnote="Nota (5.1.2.1 g): A edição 2026 também inclui expressamente sistemas fotovoltaicos, sistemas de carregamento de veículos elétricos e instalações de telefonia móvel entre as características relevantes da estrutura."
      />

      {/* 1.3 */}
      <SectionHeading
        id="fontes-danos-perdas"
        title="Fontes de dano (S1–S4), tipos de dano (D1–D3) e perdas — termo por termo"
        normRef="NBR 5419-1:2026, Seções 5.1.3, 5.2, 6 e Tabela 2"
      />
      <p>
        A estrutura lógica da norma liga sempre um <strong>ponto de impacto</strong> (Fonte{' '}
        <Katex tex="S" />) a um <strong>mecanismo de falha</strong> (Tipo de Dano <Katex tex="D" />)
        e a uma <strong>consequência final</strong> (Perda <Katex tex="L" /> ou Frequência{' '}
        <Katex tex="F" />). A seguir, cada elemento é detalhado separadamente:
      </p>

      <h3 className="mt-6 mb-2 text-base font-bold text-slate-900 dark:text-slate-100">
        Fontes de Dano (<Katex tex="S_1" /> a <Katex tex="S_4" />)
      </h3>
      <TermList>
        <TermCard
          id="term-s1"
          symbol={<Katex tex="S_1" />}
          title="Descargas atmosféricas diretas na estrutura"
          category="fonte"
          normRef="NBR 5419-1:2026, 5.1.3.1 a) / 5.1.3.2"
          meaning="Impacto direto do canal da descarga sobre a própria edificação ou sobre seu subsistema de captação."
          howToGet="Na Parte 2, quantificada pelo número anual de eventos diretos ND (a partir de NG, área AD e fator de localização CD)."
          whenApplies="Pode causar todos os três tipos de dano: D1 (choque por passo/toque), D2 (danos mecânicos/térmicos pelo plasma, aquecimento resistivo, erosão por arco ou centelhamento) e D3 (falha de sistemas internos por LEMP)."
        />
        <TermCard
          id="term-s2"
          symbol={<Katex tex="S_2" />}
          title="Descargas atmosféricas próximo da estrutura"
          category="fonte"
          normRef="NBR 5419-1:2026, 5.1.3.1 b) / 5.1.3.3"
          meaning="Impacto no solo ou em objetos nas cercanias da estrutura (até 500 m de distância do perímetro), sem tocar a edificação, mas irradiando campo eletromagnético intenso."
          howToGet="Na Parte 2, quantificada por NM (a partir de NG e área de exposição AM com raio de 500 m)."
          whenApplies="Causa exclusivamente D3 (falha ou mau funcionamento de sistemas internos devido ao LEMP induzido em laços internos). Não provoca D1 nem D2."
        />
        <TermCard
          id="term-s3"
          symbol={<Katex tex="S_3" />}
          title="Descargas atmosféricas nas linhas elétricas e tubulações metálicas conectadas"
          category="fonte"
          normRef="NBR 5419-1:2026, 5.1.3.1 c) / 5.1.3.4"
          meaning="Impacto direto sobre linhas aéreas ou enterradas (energia, telecomunicações, sinal) ou tubulações metálicas que entram ou saem da estrutura, conduzindo parcela da corrente até o interior."
          howToGet="Na Parte 2, quantificada por NL (descarga na própria linha) somada a NDJ (descarga na estrutura adjacente conectada pela linha)."
          whenApplies="Pode causar os três danos no interior da estrutura: D1 (choque por tensão de toque interna), D2 (incêndio/explosão por centelhamento na entrada) e D3 (falha de equipamentos por sobretensões conduzidas)."
        />
        <TermCard
          id="term-s4"
          symbol={<Katex tex="S_4" />}
          title="Descargas atmosféricas próximo das linhas elétricas e tubulações metálicas"
          category="fonte"
          normRef="NBR 5419-1:2026, 5.1.3.1 d) / 5.1.3.5"
          meaning="Impacto no solo próximo a uma linha conectada à estrutura, induzindo sobretensões transitórias que se propagam pela linha até os quadros e equipamentos internos."
          howToGet="Na Parte 2, quantificada por NI (a partir de NG, área AI = 4000 · LL e fatores CI, CE, CT)."
          whenApplies="Causa exclusivamente D3 (falha de sistemas internos por sobretensões induzidas conduzidas pela linha). Não provoca D1 nem D2."
        />
      </TermList>

      <h3 className="mt-6 mb-2 text-base font-bold text-slate-900 dark:text-slate-100">
        Tipos de Dano (<Katex tex="D_1" /> a <Katex tex="D_3" />)
      </h3>
      <TermList>
        <TermCard
          id="term-d1"
          symbol={<Katex tex="D_1" />}
          title="Ferimentos em seres vivos por choque elétrico"
          category="dano"
          normRef="NBR 5419-1:2026, 3.69 / 5.1.3.6 a)"
          meaning="Danos a pessoas ou animais (incluindo morte) causados por choque elétrico devido às tensões de toque e de passo resultantes de acoplamento resistivo e indutivo da corrente de descarga."
          howToGet="Associado às fontes S1 (componente de risco RA) e S3 (componente de risco RU)."
          whenApplies="Combatido por SPDA, isolação das descidas, equipotencialização, malha de aterramento reticulada, revestimento isolante do solo/piso (asfalto/brita) e restrições físicas/avisos (Seção 7.2)."
        />
        <TermCard
          id="term-d2"
          symbol={<Katex tex="D_2" />}
          title="Danos físicos à estrutura e seu conteúdo"
          category="dano"
          normRef="NBR 5419-1:2026, 3.31 / 5.1.3.6 b)"
          meaning="Fogo, explosão, destruição mecânica ou liberação de produtos químicos perigosos causados pelos efeitos térmicos, mecânicos, químicos ou explosivos da corrente do raio, inclusive por centelhamento perigoso."
          howToGet="Associado às fontes S1 (componente RB) e S3 (componente RV)."
          whenApplies="Combatido por SPDA externo e interno (Parte 3), ligação equipotencial por DPS Classe I nas entradas de linhas e medidas de proteção contra incêndio (Seção 7.3)."
        />
        <TermCard
          id="term-d3"
          symbol={<Katex tex="D_3" />}
          title="Falhas de sistemas internos elétricos e eletrônicos"
          category="dano"
          normRef="NBR 5419-1:2026, 3.68 / 5.1.3.6 c)"
          meaning="Danos permanentes ou mau funcionamento temporário de sistemas elétricos (BT) e eletrônicos (TI, automação, CFTV, alarme, hospitalares, inversores FV) devido ao LEMP."
          howToGet="Associado a todas as 4 fontes: S1 (RC), S2 (RM), S3 (RW) e S4 (RZ)."
          whenApplies="Combatido por MPS conforme Parte 4 (ZPRs, blindagens, roteamento e DPS coordenados). Em R1, só entra para estruturas com risco de explosão ou onde falhas internas colocam a vida em risco direto."
        />
      </TermList>

      <h3 className="mt-6 mb-2 text-base font-bold text-slate-900 dark:text-slate-100">
        Tipos de Perda (<Katex tex="L_1, L_3, L_4" />) e Frequência de Danos (<Katex tex="F" />)
      </h3>
      <TermList>
        <TermCard
          id="term-l1"
          symbol={<Katex tex="L_1" />}
          title="Perda de vida humana (incluindo ferimento permanente)"
          category="perda"
          normRef="NBR 5419-1:2026, 5.2.2 a) / 6.2.2 a)"
          meaning="Tipo de perda obrigatório que quantifica a perda de vidas humanas ou ferimentos permanentes decorrentes de D1, D2 e (em casos críticos) D3."
          howToGet="Origina o risco R1, cujo valor tolerável normativo é RT = 10⁻⁵ ano⁻¹ (NBR 5419-2, Tabela 4)."
          whenApplies="Deve ser avaliado em toda e qualquer estrutura ocupada por pessoas. Se R1 > 10⁻⁵, medidas de proteção são obrigatórias."
        />
        <TermCard
          id="term-l3"
          symbol={<Katex tex="L_3" />}
          title="Perda de patrimônio cultural insubstituível"
          category="perda"
          normRef="NBR 5419-1:2026, 5.2.2 b) / 6.2.2 b)"
          meaning="Perda de bens históricos, museus, igrejas tombadas ou sítios arqueológicos cujo valor cultural e econômico (estrutura + conteúdo) é insubstituível."
          howToGet="Origina o risco R3 (composto apenas por danos físicos RB + RV), com valor tolerável RT = 10⁻⁴ ano⁻¹ (NBR 5419-2, Tabela 4)."
          whenApplies="Avaliado quando a estrutura abriga ou constitui patrimônio cultural. Quando coexistem L1 e L3, R1 ≤ RT e R3 ≤ RT devem ser atendidos individualmente (item 6.2.5)."
        />
        <TermCard
          id="term-f-p1"
          symbol={<Katex tex="F" />}
          title="Frequência de danos (substitui L2 / R2 na edição 2026)"
          category="frequencia"
          unit="ano⁻¹"
          normRef="NBR 5419-1:2026, 3.70 / 6.1.3 / 6.2.2 Nota 1 / 6.3"
          formula={<Katex tex="F = \sum F_X = \sum (N_X \cdot P_X) \le F_T" />}
          meaning="Número anual esperado de danos (falhas) em sistemas internos e equipamentos de uma estrutura devido a descargas atmosféricas. Avalia a disponibilidade de serviços prestados."
          howToGet="Calculada pela soma das frequências parciais FB, FC, FM, FV, FW e FZ (NBR 5419-2, Seção 7 e Tabela 7) e comparada à frequência tolerável FT (0,1 ano⁻¹ para sistemas críticos; 1,0 ano⁻¹ para demais — ou critério do cliente)."
          whenApplies="Novidade central da ABNT NBR 5419:2026: o antigo risco R2 (perda de serviço ao público) foi oficialmente substituído pela avaliação da Frequência de Danos F."
        />
        <TermCard
          id="term-l4"
          symbol={<Katex tex="L_4" />}
          title="Perda de valores econômicos (informativo / opcional)"
          category="perda"
          normRef="NBR 5419-1:2026, 6.2.2 Nota 2 / NBR 5419-2, Anexo D"
          meaning="Perda financeira envolvendo estrutura, conteúdo, sistemas internos e animais de criação, utilizada para análise de custo-benefício (justificativa econômica de medidas adicionais além das exigidas por R1/R3)."
          howToGet="Origina o risco R4 (Anexo D da Parte 2 — Tabelas D.1 e D.2), confrontando o custo das perdas evitadas com o custo anualizado das medidas de proteção (SM = CL − (CRL + CPM))."
          whenApplies="Caráter informativo e de uso opcional (acordado entre projetista e proprietário/seguradora)."
        />
      </TermList>

      <DataTable
        id="tab-p1-2"
        title="Tabela 2 — Danos e perdas relevantes para uma estrutura para diferentes pontos de impacto"
        normRef="NBR 5419-1:2026, Tabela 2 (p. 21)"
        headers={['Ponto de impacto', 'Fonte de dano', 'Tipo de dano', 'Tipo de perda']}
        rows={[
          ['Estrutura', <strong>S1</strong>, 'D1', 'L1'],
          ['Estrutura', <strong>S1</strong>, 'D2', 'L1, L3'],
          ['Estrutura', <strong>S1</strong>, 'D3', 'L1ᵃ'],
          ['Próximo de uma estrutura', <strong>S2</strong>, 'D3', 'L1ᵃ'],
          ['Linhas elétricas ou tubulações metálicas conectadas à estrutura', <strong>S3</strong>, 'D1', 'L1'],
          ['Linhas elétricas ou tubulações metálicas conectadas à estrutura', <strong>S3</strong>, 'D2', 'L1ᵃ, L3'],
          ['Linhas elétricas ou tubulações metálicas conectadas à estrutura', <strong>S3</strong>, 'D3', 'L1ᵃ'],
          ['Proximidades de linha elétrica ou tubulação metálica', <strong>S4</strong>, 'D3', 'L1ᵃ'],
        ]}
        footnote={
          <span>
            <strong>Nota a (Tabela 2):</strong> Somente para estruturas com risco de explosão ou
            outras estruturas nas quais falhas em sistemas internos colocam a vida humana
            diretamente em perigo. <em>(Observação: na Tabela 1 da Parte 2, S3 → D2 aparece como L1,
            L3 sem a restrição da nota a.)</em>
          </span>
        }
      />

      {/* 1.4 */}
      <SectionHeading
        id="niveis-protecao"
        title="Níveis de Proteção (NP I, II, III e IV) e probabilidades — termo por termo"
        normRef="NBR 5419-1:2026, Seção 8.2, Tabelas 3, 4, 5 e Anexo A (Tabela A.3)"
      />
      <p>
        A norma fixa quatro <strong>Níveis de Proteção contra Descargas Atmosféricas (NP)</strong>{' '}
        (item 3.88). Cada NP amarra simultaneamente os <strong>limites máximos</strong> de corrente
        (para dimensionar componentes sem colapso térmico/mecânico) e os{' '}
        <strong>limites mínimos</strong> de interceptação (que definem o raio da esfera rolante{' '}
        <Katex tex="r = 10 \cdot I^{0{,}65}" />, Eq. A.1). Em relação ao NP I, os parâmetros
        lineares (<Katex tex="I, Q, di/dt" />) reduzem-se a <strong>75% no NP II</strong> e{' '}
        <strong>50% nos NP III e IV</strong>, enquanto <Katex tex="W/R" /> reduz-se quadraticamente
        para <strong>56,25% (5,6 MJ/Ω)</strong> e <strong>25% (2,5 MJ/Ω)</strong> (item 8.2.3).
      </p>

      <Katex
        block
        tex="r = 10 \times I^{0{,}65}"
        label="Eq. A.1 — NBR 5419-1:2026, Anexo A.4.2 (r em metros; I em kA)"
      />

      <TermList columns={2}>
        <TermCard
          id="term-np1"
          symbol="NP I"
          title="Nível de Proteção I (Severidade Máxima)"
          category="np"
          normRef="NBR 5419-1:2026, 8.2 / Tab. 3, 4 e 5"
          meaning="Mais alto grau de proteção padronizado. Limite máximo de 200 kA (10/350 µs), W/R = 10 MJ/Ω e limite mínimo de interceptação de 3 kA (esfera rolante r = 20 m, malha 5 m × 5 m, descidas a cada 10 m)."
          howToGet="Eficiência estatística: 99% contra máximos e 99% de interceptação dos mínimos (probabilidade fora da faixa < 2% — Nota 2 de 8.2.1; PB = 0,02 na Parte 2)."
          whenApplies="Indicado pela análise de risco em estruturas com risco de explosão (Zonas 0/20/explosivos sólidos), hospitais críticos, data centers vitais e indústrias químicas/nucleares."
        />
        <TermCard
          id="term-np2"
          symbol="NP II"
          title="Nível de Proteção II (Severidade Elevada)"
          category="np"
          normRef="NBR 5419-1:2026, 8.2 / Tab. 3, 4 e 5"
          meaning="75% dos parâmetros lineares do NP I: pico máximo de 150 kA, W/R = 5,6 MJ/Ω e corrente mínima interceptada de 5 kA (esfera rolante r = 30 m, malha 10 m × 10 m, descidas a cada 10 m)."
          howToGet="Eficiência estatística: 98% abaixo dos máximos e 97% acima dos mínimos (PB = 0,05 na Parte 2)."
          whenApplies="Frequente em indústrias com alta carga de incêndio, edifícios públicos de grande concentração, hospitais gerais, shoppings e museus de grande valor."
        />
        <TermCard
          id="term-np3"
          symbol="NP III"
          title="Nível de Proteção III (Severidade Moderada / Padrão)"
          category="np"
          normRef="NBR 5419-1:2026, 8.2 / Tab. 3, 4 e 5"
          meaning="50% dos parâmetros lineares do NP I: pico máximo de 100 kA, W/R = 2,5 MJ/Ω e corrente mínima interceptada de 10 kA (esfera rolante r = 45 m, malha 15 m × 15 m, descidas a cada 15 m)."
          howToGet="Eficiência estatística: 95% abaixo dos máximos e 91% acima dos mínimos (PB = 0,10 na Parte 2)."
          whenApplies="Mais comum em edifícios residenciais, comerciais, escolares e galpões industriais comuns onde a análise de risco exige SPDA."
        />
        <TermCard
          id="term-np4"
          symbol="NP IV"
          title="Nível de Proteção IV (Severidade Básica)"
          category="np"
          normRef="NBR 5419-1:2026, 8.2 / Tab. 3, 4 e 5"
          meaning="Mesmos parâmetros máximos do NP III (100 kA; 2,5 MJ/Ω), porém com critério de interceptação menos restritivo: corrente mínima de 16 kA (esfera rolante r = 60 m, malha 20 m × 20 m, descidas a cada 20 m)."
          howToGet="Eficiência estatística: 95% abaixo dos máximos e 84% acima dos mínimos (PB = 0,20 na Parte 2)."
          whenApplies="Aplicado quando a análise de risco indica necessidade moderada de redução de R1 ou R3, evitando superdimensionamento injustificável."
        />
      </TermList>

      <DataTable
        id="tab-p1-3"
        title="Tabela 3 — Valores máximos dos parâmetros das descargas atmosféricas correspondentes aos NP"
        normRef="NBR 5419-1:2026, Tabela 3 (p. 26)"
        compact
        headers={['Componente / Parâmetros da corrente', 'Símbolo', 'Unidade', 'NP I', 'NP II', 'NP III', 'NP IV']}
        rows={[
          [<strong>Primeiro impulso positivo</strong>, '', '', '', '', '', ''],
          ['Corrente de pico', <Katex key="p3-i1" tex="I" />, 'kA', '200', '150', '100', '100'],
          ['Carga do impulso', <Katex key="p3-q1" tex="Q_{\text{curta}}" />, 'C', '100', '75', '50', '50'],
          ['Energia específica', <Katex key="p3-w1" tex="W/R" />, 'MJ/Ω', '10', '5,6', '2,5', '2,5'],
          ['Parâmetros de tempo', <Katex key="p3-t1" tex="T_1 / T_2" />, 'µs / µs', '10/350', '10/350', '10/350', '10/350'],
          [<strong>Primeiro impulso negativoᵃ</strong>, '', '', '', '', '', ''],
          ['Corrente de pico', <Katex key="p3-in" tex="I" />, 'kA', '100', '75', '50', '50'],
          ['Taxa média de variação', <Katex key="p3-dn" tex="di/dt" />, 'kA/µs', '100', '75', '50', '50'],
          ['Parâmetros de tempo', <Katex key="p3-tn" tex="T_1 / T_2" />, 'µs / µs', '1/200', '1/200', '1/200', '1/200'],
          [<strong>Impulso subsequente</strong>, '', '', '', '', '', ''],
          ['Corrente de pico', <Katex key="p3-is" tex="I" />, 'kA', '50', '37,5', '25', '25'],
          ['Taxa média de variação', <Katex key="p3-ds" tex="di/dt" />, 'kA/µs', '200', '150', '100', '100'],
          ['Parâmetros de tempo', <Katex key="p3-ts" tex="T_1 / T_2" />, 'µs / µs', '0,25/100', '0,25/100', '0,25/100', '0,25/100'],
          [<strong>Componente longa da descarga atmosférica</strong>, '', '', '', '', '', ''],
          ['Carga da componente longa', <Katex key="p3-ql" tex="Q_{\text{longa}}" />, 'C', '200', '150', '100', '100'],
          ['Parâmetros de tempo', <Katex key="p3-tl" tex="T_{\text{longa}}" />, 's', '0,5', '0,5', '0,5', '0,5'],
          [<strong>Descarga atmosférica (total)</strong>, '', '', '', '', '', ''],
          ['Carga da descarga atmosférica', <Katex key="p3-qf" tex="Q_{\text{flash}}" />, 'C', '300', '225', '150', '150'],
        ]}
        footnote="Nota a (Tabela 3): O uso desta forma de onda de corrente (primeiro impulso negativo 1/200 µs) é de interesse para cálculos somente, não para ensaios."
      />

      <DataTable
        id="tab-p1-4"
        title="Tabela 4 — Valores mínimos dos parâmetros das descargas atmosféricas e respectivos raios da esfera rolante"
        normRef="NBR 5419-1:2026, Tabela 4 (p. 26)"
        compact
        headers={['Critérios de interceptação', 'Símbolo', 'Unidade', 'NP I', 'NP II', 'NP III', 'NP IV']}
        rows={[
          ['Corrente de pico mínima', <Katex key="p4-i" tex="I" />, 'kA', <strong>3</strong>, <strong>5</strong>, <strong>10</strong>, <strong>16</strong>],
          ['Raio da esfera rolante', <Katex key="p4-r" tex="r" />, 'm', <strong>20</strong>, <strong>30</strong>, <strong>45</strong>, <strong>60</strong>],
        ]}
        footnote="Calculado pelo modelo eletrogeométrico r = 10 × I^0,65 (Eq. A.1). Usado para posicionar o subsistema de captação e estabelecer a zona protegida ZPR 0B (item 8.2.5)."
      />

      <DataTable
        id="tab-p1-5"
        title="Tabela 5 — Probabilidades para os limites dos parâmetros das correntes das descargas atmosféricas"
        normRef="NBR 5419-1:2026, Tabela 5 (p. 27)"
        compact
        headers={['Probabilidade de que os parâmetros da corrente sejam:', 'NP I', 'NP II', 'NP III', 'NP IV']}
        rows={[
          ['Menores que os máximos valores estabelecidos na Tabela 3', '0,99', '0,98', '0,95', '0,95'],
          ['Maiores que os mínimos valores estabelecidos na Tabela 4', '0,99', '0,97', '0,91', '0,84'],
        ]}
        footnote="A eficiência de uma medida de proteção corresponde à probabilidade de os parâmetros reais da descarga situarem-se dentro da faixa coberta pelo NP adotado (item 8.2.7)."
      />

      <DataTable
        id="tab-p1-a3"
        title="Tabela A.3 — Valores da probabilidade P em função da corrente I da descarga atmosférica"
        normRef="NBR 5419-1:2026, Anexo A, Tabela A.3 (p. 37)"
        compact
        headers={['I (kA)', '0', '3', '5', '10', '20', '30', '35', '40', '50', '60', '80', '100', '150', '200']}
        rows={[
          [<strong>P</strong>, '1', '0,99', '0,95', '0,91', '0,8', '0,6', '0,5', '0,4', '0,3', '0,2', '0,1', '0,05', '0,02', '0,01'],
        ]}
        footnote="Probabilidade P de a corrente de pico de uma descarga atmosférica exceder o valor I indicado (base estatística CIGRÉ considerando 10% positivas e 90% negativas — Figura A.5)."
      />

      {/* 1.5 */}
      <SectionHeading
        id="efeitos-divisao-corrente"
        title="Efeitos térmicos, mecânicos e divisão de corrente (Anexos D e E)"
        normRef="NBR 5419-1:2026, Anexos D e E (Tabelas D.1, D.2, D.3, E.1 e E.2)"
      />
      <p>
        Os <strong>Anexos D e E</strong> fornecem os modelos físicos que justificam as seções
        mínimas da Parte 3 e as correntes de dimensionamento dos DPS na Parte 4. Veja cada grandeza
        separadamente:
      </p>

      <TermList>
        <TermCard
          id="term-dtheta"
          symbol={<Katex tex="\theta - \theta_0" />}
          title="Elevação adiabática de temperatura em condutores do SPDA"
          category="parametro"
          unit="K"
          normRef="NBR 5419-1:2026, D.4.1.2, Eq. D.7 / Tab. D.2 e D.3"
          formula={
            <Katex tex="\theta - \theta_0 = \frac{1}{\alpha}\left[\exp\!\left(\frac{(W/R)\cdot \alpha \cdot \rho_0}{q^2 \cdot \gamma \cdot C_w}\right) - 1\right]" />
          }
          meaning="Aumento instantâneo de temperatura do condutor submetido à energia específica W/R sem tempo hábil para dissipação de calor ao ambiente (processo adiabático). Depende inversamente do quadrado da seção q (m²)."
          howToGet="Utilizar as propriedades físicas da Tabela D.2 (ρ0, α, γ, Cw) ou consultar diretamente os resultados pré-calculados na Tabela D.3."
          whenApplies="Demonstra por que o aço inoxidável (alta resistividade ρ0 = 700×10⁻⁹ Ω·m) aquece drasticamente mais do que o cobre (17,8×10⁻⁹ Ω·m) na mesma seção transversal."
        />

        <TermCard
          id="term-vol-fusao"
          symbol={<Katex tex="V" />}
          title="Volume de metal fundido no ponto de impacto do arco"
          category="parametro"
          unit="m³"
          normRef="NBR 5419-1:2026, D.4.1.4, Eq. D.8 e D.9"
          formula={<Katex tex="W = U_{a,c}\int_0^\infty |i(t)|\,dt = U_{a,c}\cdot Q \qquad \Longrightarrow \qquad V = \frac{U_{a,c}\cdot Q}{\gamma\left[C_w(\theta_s - \theta_u) + L_f\right]}" />}
          meaning="Estimativa conservativa do volume fundido em chapas metálicas finas pelo modelo da queda de tensão anodo-catodo (Ua,c, da ordem de dezenas de volts), onde Q é a carga total (dominada pela componente longa)."
          howToGet="Parâmetros γ, Cw e temperatura de fusão θs constam na Tabela D.2; Lf é o calor latente de fusão (Cs na Tabela D.2)."
          whenApplies="Explica fisicamente os limites de espessura t da Tabela 3 da Parte 3 (ex.: alumínio exige t = 7 mm contra perfuração por ter baixo ponto de fusão θs = 658 °C)."
        />

        <TermCard
          id="term-forca-ed"
          symbol={<Katex tex="F(t)" />}
          title="Força eletrodinâmica instantânea entre condutores paralelos"
          category="parametro"
          unit="N"
          normRef="NBR 5419-1:2026, D.4.2.3, Eq. D.10"
          formula={<Katex tex="F(t) = \frac{\mu_0}{4\pi}\cdot i^2(t)\cdot \frac{l}{d}" />}
          meaning="Força magnética de atração/repulsão (ou esforço de abertura em dobras de 90°) proporcional ao quadrado da corrente instantânea, ao comprimento paralelo l e inversamente proporcional à distância d entre condutores."
          howToGet="Com μ0 = 4π × 10⁻⁷ H/m, resulta F(t) = 10⁻⁷ · i²(t) · (l/d). Para estruturas com baixa frequência mecânica natural, o esforço efetivo é menor que F(t) de pico (D.4.2.4.2)."
          whenApplies="Governa o dimensionamento mecânico de fixações, abraçadeiras e conexões em curvas de 90° (Figuras D.2 a D.4)."
        />

        <TermCard
          id="term-ke"
          symbol={<Katex tex="k_e / k'_e" />}
          title="Fatores de divisão de corrente em linhas e partes condutivas externas"
          category="fator"
          unit="adimensional"
          normRef="NBR 5419-1:2026, Anexo E, E.2.1–E.2.3 (Eq. E.1–E.4)"
          formula={
            <Katex tex="I_F = \frac{k_e \cdot I}{n} \qquad | \qquad I'_F = k'_e \cdot I, \quad k'_e = \begin{cases} k_e / n' & (\text{não blindado}) \\[4pt] \dfrac{k_e \cdot R_S}{n' R_S + R_C} & (\text{blindado}) \end{cases}" />
          }
          meaning="ke é a fração da corrente total do raio (S1) que abandona a estrutura pelas n linhas/serviços conectados em vez de escoar pelo aterramento local; k'e é a fração individual em cada um dos n' condutores de uma linha."
          howToGet="Para estrutura com aterramento conforme NBR 5419-3, adota-se tipicamente ke = 0,5 (50% vai para o aterramento e 50% divide-se nos n serviços externos — E.2.1.4). Para linhas blindadas com equipotencialização na entrada, usa-se RS (resistência da blindagem) e RC (do condutor interno)."
          whenApplies="Exemplo clássico (Tabela E.1, Nota e): NP I (I = 200 kA), ke = 0,5, n = 1 linha trifásica com neutro (n' = 4) → I'F = (0,5 × 200) / 4 = 25 kA (10/350 µs) por condutor!"
        />

        <TermCard
          id="term-kc-linha"
          symbol={<Katex tex="k'_c / I'_F" />}
          title="Divisão de corrente em linhas internas ou ligadas a dois pontos do aterramento"
          category="fator"
          unit="kA"
          normRef="NBR 5419-1:2026, E.2.4 e E.2.5 (Eq. E.5–E.9)"
          formula={
            <Katex tex="\text{Cobertura→solo: } k'_c = \frac{k_c}{2n'} \quad | \quad \text{Dois pontos do aterramento (não blind.): } I'_F = 0{,}1\cdot I \cdot \frac{n'}{2n'-1}" />
          }
          meaning="Quantifica a parcela I'F que circula por condutores internos ligados ao SPDA na cobertura e no solo (quando não há distância de segurança s — ex.: painéis fotovoltaicos ou antenas na cobertura) ou por cabos interligando dois pontos distintos do aterramento."
          howToGet="Usar Eq. E.5–E.7 (com kc da Parte 3) para linhas da cobertura ao solo, e Eq. E.8–E.9 para cabos entre pontos distintos do aterramento."
          whenApplies="Essencial em usinas fotovoltaicas de telhado e torres de telecomunicações quando os cabos CC/sinal não conseguem respeitar a distância de segurança s."
        />
      </TermList>

      <DataTable
        id="tab-p1-d1"
        title="Tabela D.1 — Resumo dos parâmetros da descarga atmosférica para cálculos de ensaio de componentes do SPDA"
        normRef="NBR 5419-1:2026, Anexo D, Tabela D.1 (p. 51)"
        compact
        headers={['Componente', 'Problema principal', 'NP I / II / III–IV — Parâmetros críticos', 'Notas normativas']}
        rows={[
          [
            <strong>Captação</strong>,
            'Erosão no ponto de impacto (chapas metálicas finas)',
            'Q_longa = 200 / 150 / 100 C; T < 1 s (pulso único)',
            'Componente longa governa a perfuração.',
          ],
          [
            <strong>Captação e descidas</strong>,
            'Aquecimento resistivo',
            'W/R = 10 000 / 5 600 / 2 500 kJ/Ω (adiabático)',
            'Dimensionamento conforme NBR 5419-3 dispensa estes ensaios.',
          ],
          [
            <strong>Captação e descidas</strong>,
            'Efeitos mecânicos',
            'I = 200 / 150 / 100 kA; W/R = 10 000 / 5 600 / 2 500 kJ/Ω',
            'Avalia deformação elástica e plástica.',
          ],
          [
            <strong>Componentes de conexão</strong>,
            'Efeitos combinados (térmicos, mecânicos e de arco)',
            'I = 200 / 150 / 100 kA; W/R = 10 000 / 5 600 / 2 500 kJ/Ω; T < 2 ms (pulso único)',
            'Aplicar I e W/R juntos no mesmo pulso.',
          ],
          [
            <strong>Aterramento</strong>,
            'Erosão no eletrodo de aterramento',
            'Q_longa = 200 / 150 / 100 C; T < 1 s (pulso único)',
            'Dimensionamento geralmente governado por corrosão e resistência mecânica.',
          ],
          [
            <strong>Centelhador</strong>,
            'Efeitos combinados (térmicos, mecânicos e de arco)',
            'I = 200 / 150 / 100 kA; Q_curta = 100 / 75 / 50 C; W/R = 10 000 / 5 600 / 2 500 kJ/Ω; di/dt = 200 / 150 / 100 kA/µs',
            'Aplicar I, Q_curta e W/R em pulso único (T < 2 ms); aplicar di/dt em pulso separado.',
          ],
          [
            <strong>DPS</strong>,
            'Sobrecarga, arco e suportabilidade',
            'Ver série ABNT NBR IEC 61643',
            'Considerar divisão de corrente (Eq. D.1 a D.4).',
          ],
        ]}
      />

      <DataTable
        id="tab-p1-d2"
        title="Tabela D.2 — Características físicas de materiais típicos utilizados em componentes de SPDA"
        normRef="NBR 5419-1:2026, Anexo D, Tabela D.2 (p. 54)"
        compact
        headers={[
          'Grandeza',
          'Alumínio',
          'Aço doce',
          'Cobre',
          'Aço inoxᵃ',
          'Aço cobr. 53% IACS',
          'Aço cobr. 40% IACS',
          'Aço cobr. 30% IACS',
        ]}
        rows={[
          [<Katex key="d2-r0" tex="\rho_0\ [\Omega\cdot\text{m}]" />, '29×10⁻⁹', '120×10⁻⁹', '17,8×10⁻⁹', '700×10⁻⁹', '32×10⁻⁹', '40×10⁻⁹', '50×10⁻⁹'],
          [<Katex key="d2-al" tex="\alpha\ [1/\text{K}]" />, '4,0×10⁻³', '6,5×10⁻³', '3,92×10⁻³', '0,8×10⁻³', '4,24×10⁻³', '4,43×10⁻³', '4,65×10⁻³'],
          [<Katex key="d2-ga" tex="\gamma\ [\text{kg/m}^3]" />, '2 700', '7 700', '8 920', '8 000', '8 350', '8 200', '8 080'],
          [<Katex key="d2-ts" tex="\theta_s\ [^\circ\text{C}]" />, '658', '1 530', '1 080', '1 500', '—', '—', '—'],
          [<Katex key="d2-cs" tex="C_s\ [\text{J/kg}]" />, '397×10⁻³', '272×10⁻³', '209×10⁻³', '—', '—', '—', '—'],
          [<Katex key="d2-cw" tex="C_w\ [\text{J/(kg}\cdot\text{K)}]" />, '908', '469', '385', '500', '419', '417', '408'],
        ]}
        footnote="Nota a (Tabela D.2): Material não magnético (aço inoxidável austenítico). Na norma, ρ0 aparece grafado r0 na primeira coluna da Tabela D.2."
      />

      <DataTable
        id="tab-p1-d3"
        title="Tabela D.3 — Elevação de temperatura Δθ [K] para condutores de diferentes seções em função de W/R"
        normRef="NBR 5419-1:2026, Anexo D, Tabela D.3 (p. 55)"
        compact
        headers={[
          'Seção [mm²]',
          'Alumínio (2,5 / 5,6 / 10)',
          'Aço doce (2,5 / 5,6 / 10)',
          'Cobre (2,5 / 5,6 / 10)',
          'Aço inoxᵃ (2,5 / 5,6 / 10)',
          'Aço cobr. 53% (2,5 / 5,6 / 10)',
          'Aço cobr. 40% (2,5 / 5,6 / 10)',
          'Aço cobr. 30% (2,5 / 5,6 / 10)',
        ]}
        rows={[
          ['4', '— / — / —', '— / — / —', '— / — / —', '— / — / —', '— / — / —', '— / — / —', '— / — / —'],
          ['10', '566 / — / —', '— / — / —', '169 / 541 / —', '— / — / —', '368 / — / —', '604 / — / —', '1 021 / — / —'],
          ['16', '147 / 454 / —', '1 114 / — / —', '56 / 143 / 309', '— / — / —', '105 / 301 / 787', '150 / 479 / —', '211 / 779 / —'],
          ['25', '52 / 132 / 283', '211 / 912 / —', '22 / 51 / 98', '938 / — / —', '38 / 94 / 194', '52 / 134 / 294', '69 / 187 / 444'],
          ['35', '25 / 60 / 118', '85 / 259 / 743', '11 / 25 / 46', '413 / — / —', '19 / 44 / 85', '25 / 61 / 120', '33 / 81 / 166'],
          ['50', '12 / 28 / 52', '37 / 96 / 211', '5 / 12 / 22', '188 / 460 / 938', '9 / 21 / 38', '12 / 28 / 52', '16 / 36 / 69'],
          ['100', '3 / 7 / 12', '9 / 20 / 37', '1 / 3 / 5', '45 / 102 / 188', '2 / 5 / 9', '3 / 7 / 12', '4 / 9 / 16'],
        ]}
        footnote="Valores de elevação de temperatura em kelvin (K) para W/R = 2,5 MJ/Ω (NP III–IV) / 5,6 MJ/Ω (NP II) / 10 MJ/Ω (NP I). Traço (—) indica fusão ou ultrapassagem do limite térmico do material. Nota a: Material não magnético."
      />

      <DataTable
        id="tab-p1-e1"
        title="Tabela E.1 — Correntes típicas de surto devido a descargas atmosféricas em linhas de energia em baixa tensão"
        normRef="NBR 5419-1:2026, Anexo E, Tabela E.1 (p. 74)"
        compact
        headers={[
          'NP',
          'Fonte S3ᶜ (10/350 µs)',
          'Fonte S4ᵈ (8/20 µs)',
          'Fonte S2ᵃ (8/20 µs)',
          'Fonte S1 indutivoᵇ,ᶠ (8/20 µs)',
          'Fonte S1 resistivoᵉ (10/350 µs)',
        ]}
        rows={[
          [<strong>III e IV</strong>, '5 kA', '2,5ᵍ kA', '0,1ᶠ kA', '5 kA', '12,5 kA'],
          [<strong>II</strong>, '7,5 kA', '3,75ᵍ kA', '0,15ᶠ kA', '7,5 kA', '18,75 kA'],
          [<strong>I</strong>, '10 kA', '5ᵍ kA', '0,2ᶠ kA', '10 kA', '25 kA'],
        ]}
        footnote={
          <div className="space-y-1">
            <div>
              <strong>NOTA:</strong> Todos os valores referem-se a <strong>cada condutor da linha</strong> (não blindada). Para linhas blindadas com blindagem equipotencializada, multiplicar por <strong>0,5</strong> (item E.6.2).
            </div>
            <div>
              <strong>a, b:</strong> Para outras características de laço e estrutura (base: área ~50 m², largura 0,5 m), multiplicar pelos fatores <Katex tex="k_{S1}, k_{S2}, k_{S3}" /> (NBR 5419-2:2026, B.4).
            </div>
            <div>
              <strong>c:</strong> Impacto direto em linha aérea trifásica com neutro (<Katex tex="Z_p = 50\ \Omega" />). Para linhas de 2 condutores, dobrar os valores; para linhas enterradas em solo de baixa resistividade (<Katex tex="\rho < 250\ \Omega\cdot\text{m}" />), reduzir à metade.
            </div>
            <div>
              <strong>d:</strong> Linhas aéreas em solos de alta resistividade (<Katex tex="\rho \ge 3\,000\ \Omega\cdot\text{m}" />); em linhas enterradas ou solos de baixa resistividade, os valores reduzem-se significativamente.
            </div>
            <div>
              <strong>e:</strong> Aplicável para <Katex tex="n = 1" /> linha trifásica com neutro (<Katex tex="n' = 4" />) e fator de divisão <Katex tex="k_e = 0{,}5" />.
            </div>
            <div>
              <strong>f:</strong> Geralmente, os DPS projetados para S1 (acoplamento indutivo) já cobrem os eventos S2 e S4.
            </div>
            <div>
              <strong>g:</strong> Valores da IEC 60364-5-53 (probabilidades mais baixas); usar apenas quando não há análise de risco específica.
            </div>
          </div>
        }
      />

      <DataTable
        id="tab-p1-e2"
        title="Tabela E.2 — Correntes típicas de surto devido a descargas atmosféricas em linhas de sinal"
        normRef="NBR 5419-1:2026, Anexo E, Tabela E.2 (p. 75)"
        compact
        headers={[
          'NP',
          'Fonte S3ᵈ (10/350 µs)',
          'Fonte S4ᵉ (8/20 µs)',
          'Fonte S2ᵇ (8/20 µs)',
          'Fonte S1 indutivoᶜ (8/20 µs)',
          'Fonte S1 resistivoᵈ (10/350 µs)',
        ]}
        rows={[
          [<strong>III e IV</strong>, '1 kA', '0,3 kA', '0,1 kA', '5 kA', '1,25 kA'],
          [<strong>II</strong>, '1,5 kA', '0,45 kA', '0,15 kA', '7,5 kA', '1,875 kA'],
          [<strong>I</strong>, '2 kA', '0,6 kA', '0,2 kA', '10 kA', '2,5 kA'],
        ]}
        footnote={
          <div className="space-y-1">
            <div>
              <strong>NOTA:</strong> Todos os valores referem-se a <strong>cada condutor da linha</strong>. Conforme <strong>E.6.2</strong>, para linhas blindadas, multiplicar os valores das Tabelas E.1 e E.2 por <strong>0,5</strong>.
            </div>
            <div>
              <strong>a:</strong> Ver Recomendação K.67 da UIT-T. <strong>b, c:</strong> Para outras características de laço/estrutura, multiplicar por <Katex tex="k_{S1}, k_{S2}, k_{S3}" /> (NBR 5419-2, B.4).
            </div>
            <div>
              <strong>d:</strong> Aplicável a linhas aéreas não blindadas multipares ou 1–2 linhas metálicas convencionais. Em linhas enterradas em solo de baixa resistividade (<Katex tex="\rho < 250\ \Omega\cdot\text{m}" />), reduzir à metade.
            </div>
            <div>
              <strong>e:</strong> Primeiras descargas negativas em linhas aéreas não blindadas; para enterradas em solo <Katex tex="\rho < 250\ \Omega\cdot\text{m}" />, reduzir à metade.
            </div>
          </div>
        }
      />

      {/* 1.6 */}
      <SectionHeading
        id="conceito-zpr-p1"
        title="Zonas de Proteção contra Raios (ZPR) — definição termo por termo"
        normRef="NBR 5419-1:2026, 3.137 / Seção 8.3 (Figuras 2 e 3)"
      />
      <p>
        Uma <strong>Zona de Proteção contra Raios (ZPR)</strong> é o volume no qual o ambiente
        eletromagnético causado pelo raio é definido e controlado (item 3.137). A cada fronteira
        atravessada no sentido interno, reduzem-se tanto as correntes conduzidas (por divisão,
        equipotencialização, interfaces isolantes e DPS) quanto o campo magnético irradiado (por
        blindagem espacial):
      </p>

      <TermList columns={2}>
        <TermCard
          id="term-zpr-0a"
          symbol={<Katex tex="\text{ZPR } 0_A" />}
          title="Zona externa desprotegida contra impacto direto"
          category="mps"
          normRef="NBR 5419-1:2026, 8.3.3 a)"
          meaning="Região onde a ameaça é devida à descarga atmosférica direta e ao campo eletromagnético total (sem atenuação). Equipamentos e cabos nesta zona podem receber a corrente total ou parcial da descarga."
          whenApplies="Coberturas sem captação, áreas abertas, postes externos e fachadas fora do volume da esfera rolante ou ângulo de proteção."
        />
        <TermCard
          id="term-zpr-0b"
          symbol={<Katex tex="\text{ZPR } 0_B" />}
          title="Zona protegida contra impacto direto, mas sem blindagem magnética"
          category="mps"
          normRef="NBR 5419-1:2026, 8.3.3 b)"
          meaning="Região dentro do volume protegido pelo subsistema de captação (baixa probabilidade de impacto direto), porém ainda sujeita ao campo eletromagnético total e a correntes parciais."
          whenApplies="Equipamentos na cobertura protegidos por mastros/malha (ex.: condensadoras, arranjos FV sob captores) e fachadas protegidas. A estrutura toda deve estar no mínimo em ZPR 0B (8.4.1.1)."
        />
        <TermCard
          id="term-zpr-1"
          symbol={<Katex tex="\text{ZPR } 1" />}
          title="Primeira zona interna (correntes de surto limitadas na fronteira)"
          category="mps"
          normRef="NBR 5419-1:2026, 8.3.3 c)"
          meaning="Volume interno onde não há descarga direta e as correntes de surto são limitadas por divisão de corrente, ligação equipotencial (BEP), interfaces isolantes e DPS Classe I na fronteira ZPR 0 → ZPR 1. A blindagem espacial da estrutura pode atenuar o campo magnético."
          whenApplies="O volume útil da ZPR 1 deve respeitar a distância de segurança s (em relação ao SPDA) ou o afastamento ds (em relação à blindagem espacial). Todo sistema interno a ser protegido deve estar em ZPR 1 ou superior (8.4.2.2)."
        />
        <TermCard
          id="term-zpr-2"
          symbol={<Katex tex="\text{ZPR } 2\dots n" />}
          title="Zonas internas subsequentes (atenuação em cascata)"
          category="mps"
          normRef="NBR 5419-1:2026, 8.3.3 d)"
          meaning="Volumes mais internos onde a corrente de surto remanescente e o campo magnético sofrem redução adicional por novos estágios de DPS coordenados (Classes II e III), interfaces isolantes e blindagens locais (salas técnicas, racks metálicos)."
          whenApplies="Quanto maior o índice da ZPR, menor a solicitação eletromagnética. Essencial para equipamentos sensíveis de Categoria I (Uw = 0,8 ou 1,5 kV), data centers e instrumentação médica."
        />
      </TermList>

      <Callout variant="dica" title="Conexão direta com os próximos módulos">
        <p>
          No <strong>Módulo 2</strong>, cada símbolo, área, evento, probabilidade, fator de perda,
          componente de risco e frequência de danos da <strong>ABNT NBR 5419-2:2026</strong> é
          explicado separadamente junto a todas as suas tabelas oficiais. No{' '}
          <strong>Módulo 3</strong>, detalhamos o projeto completo de SPDA (Parte 3) e MPS (Parte 4).
        </p>
      </Callout>
    </article>
  )
}
