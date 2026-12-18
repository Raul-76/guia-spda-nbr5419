import { AirTerminationCalc } from '../components/calculators/AirTerminationCalc'
import { CaptureMethodsDiagram } from '../components/diagrams/CaptureMethodsDiagram'
import { Callout } from '../components/ui/Callout'
import { DataTable } from '../components/ui/DataTable'
import { Math as Katex } from '../components/ui/Math'
import { NormBadge } from '../components/ui/NormBadge'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TermCard, TermList } from '../components/ui/TermCard'

export function Module5Captores() {
  return (
    <article className="doc-prose">
      <header className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-amber-300 dark:bg-slate-100 dark:text-slate-950">
            MÓDULO 05 · GUIA DEDICADO
          </span>
          <NormBadge>ABNT NBR 5419-3:2026 (Seção 5.3, Tab. 2–4, 6–7 e Anexo A)</NormBadge>
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Guia Completo de Captores (Subsistema de Captação)
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Tudo sobre <strong>captores naturais e não naturais</strong>: física da interceptação,
          tipos construtivos (mastros, minicaptores, cabos suspensos e malhas), proibição de
          captores radioativos e não convencionais (ESE/PDC), posicionamento detalhado pelos 3
          métodos da norma (incluindo tabela da <strong>Figura 1</strong> e flecha da esfera
          rolante), captação lateral acima de 60 m, instalação sobre coberturas combustíveis e
          dimensionamento mecânico e de materiais.
        </p>
      </header>

      {/* 5.1 */}
      <SectionHeading
        id="cap-tipos"
        title="Tipos de captores e a regra das dimensões físicas reais"
        normRef="NBR 5419-3:2026, Seção 5.3.1 e Anexo A.1.2.1"
      />
      <p>
        O <strong>subsistema de captação</strong> é a parte do SPDA externo projetada e posicionada
        para interceptar descargas atmosféricas diretas, reduzindo drasticamente a probabilidade de
        o canal do raio penetrar na estrutura (5.3.1.1) e criando a zona protegida{' '}
        <Katex tex="\text{ZPR } 0_B" />. Segundo o item <strong>5.3.1.2</strong>, ele pode combinar
        livremente três famílias de elementos não naturais (além dos componentes naturais):
      </p>

      <TermList>
        <TermCard
          id="term-cap-vertical"
          symbol="Mastros"
          title="Condutores verticais (mastros e minicaptores)"
          category="spda"
          normRef="NBR 5419-3:2026, 5.3.1.2 a), 5.3.1.5, A.1.2.1 e Tab. 7"
          meaning="Elementos metálicos verticais posicionados no topo da edificação, em saliências (caixas d'água, antenas, condensadoras, painéis FV) ou em mastros autoportantes ao redor da estrutura (SPDA isolado). Conforme A.1.2.1, qualquer barra ou tubo metálico que atenda à Tabela 7 funciona como captor vertical, SEM necessidade de terminal especial ('Franklin de 4 pontas') em sua extremidade."
          howToGet="Tabela 7: maciços com seção mínima 200 mm² (Ø 16,0 mm) ou tubulares com 100 mm² (parede ≥ 1,2 mm). Quando esforços de vento não forem críticos, a Nota a permite Ø mín. 9,5 mm até comprimento máximo de 1 m; acima disso, verificar mecanicamente pela ABNT NBR 6123."
          whenApplies="Captores verticais individuais devem ser interligados entre si no topo da estrutura para assegurar a divisão de corrente (5.3.1.5)."
        />

        <TermCard
          id="term-cap-suspenso"
          symbol="Suspenso"
          title="Condutores suspensos (cabos aéreos / catenárias)"
          category="spda"
          normRef="NBR 5419-3:2026, 5.3.1.2 b) e Anexo A.1.3"
          meaning="Cabos metálicos esticados entre mastros ou torres acima do volume a proteger, muito empregados em SPDA isolado, subestações abertas, pátios de tanques e coberturas leves ou combustíveis."
          howToGet="Pelo Anexo A.1.3, seu volume de proteção equivale à envoltória contínua de infinitos mastros virtuais alinhados ao longo da flecha do cabo (Figura A.3). Deve considerar a flecha térmica/mecânica real do vão."
          whenApplies="Ideal quando se exige manter a distância de segurança s sobre grandes áreas abertas sem apoiar condutores diretamente na cobertura."
        />

        <TermCard
          id="term-cap-malha"
          symbol="Malha"
          title="Condutores em malha (Gaiola de Faraday)"
          category="spda"
          normRef="NBR 5419-3:2026, 5.3.1.2 c), 5.3.2.5–5.3.2.7 e Anexo A.3"
          meaning="Rede de fitas ou cabos metálicos instalada sobre bordas, platibandas, cumeeiras e superfície plana da cobertura formando retículos fechados (5×5 m, 10×10 m, 15×15 m ou 20×20 m conforme Tabela 2)."
          howToGet="Deve garantir pelo menos 2 rotas condutoras distintas a partir de qualquer ponto (A.3-c), seguir o trajeto mais curto e retilíneo (A.3-e) e respeitar tolerância de +25% em uma dimensão sem aumentar o perímetro do módulo (5.3.2.7)."
          whenApplies="PROIBIDO em superfícies curvas (5.3.2.5). O Anexo A.3 Nota 2 recomenda instalar minicaptores nos vértices da malha para reduzir manutenção dos condutores."
        />

        <TermCard
          id="term-cap-dim-real"
          symbol="Dim. real"
          title="Princípio normativo das dimensões físicas reais (sem ESE / PDC)"
          category="spda"
          normRef="NBR 5419-3:2026, 5.3.1.3, 5.3.1.4, 5.3.2.3 e A.1.1.3"
          meaning="A norma determina categoricamente em quatro itens distintos que APENAS as dimensões físicas reais dos elementos metálicos podem ser utilizadas para calcular o volume de proteção. Não são reconhecidos raios fictícios de proteção alegados por captores ionizantes, ESE (Early Streamer Emission) ou PDC."
        />
      </TermList>

      <Callout
        variant="atencao"
        title="Proibição de captores radioativos (CNEN) e invalidade de captores não convencionais (ESE)"
        normRef="NBR 5419-1:2026 (Introdução) e NBR 5419-3:2026 (5.3.1.4 e 5.3.1.5 Nota)"
      >
        <p>
          <strong>Captores radioativos:</strong> a Nota de <strong>5.3.1.5</strong> destaca que a{' '}
          <strong>Resolução CNEN nº 04/1989</strong> torna obrigatória a retirada de para-raios com
          material radioativo e seu recolhimento/destinação junto à Comissão Nacional de Energia
          Nuclear.
        </p>
        <p>
          <strong>Dispositivos não convencionais (ESE / ionizantes / dissipadores):</strong> a{' '}
          <strong>Introdução da Parte 1</strong> afirma que não há dispositivos capazes de modificar
          fenômenos climáticos para impedir descargas, e os itens{' '}
          <strong>5.3.1.3, 5.3.1.4 e 5.3.2.3</strong> da Parte 3 exigem que todos os captores sejam
          dimensionados estritamente por suas <strong>dimensões físicas reais</strong> segundo os
          três métodos da norma.
        </p>
      </Callout>

      {/* 5.2 */}
      <SectionHeading
        id="cap-metodos-detalhe"
        title="Posicionamento pelos 3 métodos (Tabela 2, Figura 1 e Anexo A)"
        normRef="NBR 5419-3:2026, Seção 5.3.2, Tabela 2, Figura 1 e Anexo A"
      />
      <p>
        Os componentes de captação devem ser priorizados nos <strong>cantos salientes, pontas
        expostas e beiradas</strong> (especialmente no topo das fachadas — item 5.3.2.1). A norma
        admite três métodos de posicionamento — que podem ser usados separadamente ou combinados na
        mesma edificação (embora o método das malhas e o da esfera rolante tenham fundamentos
        distintos e não validem um ao outro, conforme 5.3.2.10):
      </p>

      <CaptureMethodsDiagram />

      <DataTable
        id="tab-cap-2"
        title="Tabela 2 (Parte 3) — Parâmetros dos três métodos de captação por Nível de Proteção"
        normRef="NBR 5419-3:2026, Tabela 2 (p. 21)"
        compact
        headers={[
          'Nível de Proteção (NP)',
          'Raio da Esfera Rolante R (m)',
          'Largura máxima da Malhaᵃ (m)',
          'Ângulo de Proteção α° (Fig. 1)',
        ]}
        rows={[
          [<strong>I</strong>, '20 m', '5 × 5 m', 'H ≤ 20 m (≈ 70° em 2 m → 23° em 20 m)'],
          [<strong>II</strong>, '30 m', '10 × 10 m', 'H ≤ 30 m (≈ 74° em 2 m → 23° em 30 m)'],
          [<strong>III</strong>, '45 m', '15 × 15 m', 'H ≤ 45 m (≈ 77° em 2 m → 23° em 45 m)'],
          [<strong>IV</strong>, '60 m', '20 × 20 m', 'H ≤ 60 m (≈ 79° em 2 m → 23° em 60 m)'],
        ]}
        footnote="Nota a: Tolerância de até +25% em uma das dimensões da malha mantendo o perímetro constante (5.3.2.7). Acima dos limites H = R de cada curva, apenas esfera rolante ou malhas podem ser aplicados (5.3.2.11)."
      />

      <DataTable
        id="tab-cap-fig1"
        title="Valores de referência do Ângulo de Proteção α(h₁) — leitura da Figura 1 (NBR 5419-3:2026)"
        normRef="NBR 5419-3:2026, Figura 1 e 5.3.2.11–5.3.2.13 (p. 22)"
        compact
        headers={[
          'Altura h₁ acima do plano de ref.',
          'NP I (R = 20 m)',
          'NP II (R = 30 m)',
          'NP III (R = 45 m)',
          'NP IV (R = 60 m)',
        ]}
        rows={[
          ['≤ 2 m (trecho constante — 5.3.2.13)', '≈ 70°', '≈ 74°', '≈ 77°', '≈ 79°'],
          ['5 m', '≈ 59°', '≈ 65°', '≈ 70°', '≈ 73°'],
          ['10 m', '≈ 45°', '≈ 54°', '≈ 61°', '≈ 65°'],
          ['15 m', '≈ 34°', '≈ 45°', '≈ 54°', '≈ 59°'],
          ['20 m', '≈ 23° (limite NP I)', '≈ 38°', '≈ 48°', '≈ 54°'],
          ['30 m', 'Não aplicável', '≈ 23° (limite NP II)', '≈ 37°', '≈ 45°'],
          ['45 m', 'Não aplicável', 'Não aplicável', '≈ 23° (limite NP III)', '≈ 34°'],
          ['60 m', 'Não aplicável', 'Não aplicável', 'Não aplicável', '≈ 23° (limite NP IV)'],
        ]}
        footnote="A norma apresenta a Figura 1 em formato gráfico. Os valores acima correspondem à leitura direta das curvas da Figura 1 (p. 22). Atenção (Figura A.2): quando o cone ultrapassa a borda da cobertura até o solo, o plano de referência muda para o solo e a altura passa a h₂ = h₁ + H, reduzindo o ângulo de α₁ para α₂!"
      />

      <Callout
        variant="dica"
        title="Fórmula prática da flecha (penetração p) da esfera rolante entre dois captores"
        normRef="Geometria da Esfera Rolante — NBR 5419-3:2026, Anexo A.2"
      >
        <p>
          Entre dois mastros ou cabos paralelos de mesma altura <Katex tex="h_1" /> afastados por uma
          distância horizontal <Katex tex="d" /> (com <Katex tex="d < 2R" />), o ponto mais baixo da
          esfera rolante de raio <Katex tex="R" /> penetra verticalmente abaixo do topo dos captores
          de uma flecha <Katex tex="p" /> dada por:
        </p>
        <Katex
          block
          tex="p = R - \sqrt{R^2 - \left(\frac{d}{2}\right)^2} \qquad \Longrightarrow \qquad h_{\text{protegida}} = h_1 - p"
        />
        <p>
          Qualquer equipamento, tubulação, painel solar fotovoltaico ou cumeeira no centro do vão
          com altura inferior a <Katex tex="h_{\text{protegida}}" /> fica integralmente na{' '}
          <Katex tex="\text{ZPR } 0_B" /> (livre de impacto direto).
        </p>
      </Callout>

      <SectionHeading
        id="calc-captores"
        level={3}
        title="Calculadora interativa: Ângulo de Proteção (α) e Flecha da Esfera Rolante (p)"
        normRef="NBR 5419-3:2026, Tabela 2, Figura 1 e Anexo A"
      />
      <AirTerminationCalc />

      {/* 5.3 */}
      <SectionHeading
        id="cap-laterais"
        title="Captação contra descargas laterais em edifícios altos (H > 60 m)"
        normRef="NBR 5419-3:2026, Seção 5.3.2.14 e Anexo A.2 (Figura A.4)"
      />
      <TermList>
        <TermCard
          id="term-cap-menor60"
          symbol={<Katex tex="H \le 60\text{ m}" />}
          title="Estruturas com altura até 60 m (5.3.2.14.1)"
          category="spda"
          normRef="NBR 5419-3:2026, 5.3.2.14.1"
          meaning="A probabilidade de impacto lateral direto na fachada é suficientemente baixa para ser desconsiderada. A captação concentra-se na cobertura, platibandas e saliências horizontais conforme o NP definido na Parte 2."
        />
        <TermCard
          id="term-cap-maior60"
          symbol={<Katex tex="H > 60\text{ m}" />}
          title="Estruturas acima de 60 m — Regra dos 20% superiores (5.3.2.14.2)"
          category="spda"
          normRef="NBR 5419-3:2026, 5.3.2.14.2.1–5.3.2.14.2.3 e Fig. A.4"
          formula={<Katex tex="\text{Trecho crítico de fachada} = \text{de } \max(60\text{ m},\; 0{,}8\,H) \text{ até } H \quad (\text{esfera NP IV: } R = 60\text{ m})" />}
          meaning="Em edifícios altos, descargas laterais atingem principalmente cantos, quinas, varandas e marquises no topo. Deve-se aplicar a esfera rolante de NP IV (R = 60 m) nos 20% superiores da altura total que excedam 60 m."
          howToGet="A captação lateral pode ser atendida por fachadas/revestimentos metálicos naturais (Tabela 3), anéis captadores horizontais ou descidas não naturais nas arestas verticais, sempre interligados às descidas ou pilares contínuos (5.3.2.14.2.2–5.3.2.14.2.3)."
        />
      </TermList>

      {/* 5.4 */}
      <SectionHeading
        id="cap-construcao-combustiveis"
        title="Instalação sobre coberturas e materiais combustíveis (Seção 5.3.2.15)"
        normRef="NBR 5419-3:2026, Seção 5.3.2.15 e Tabela 7 Nota g"
      />
      <p>
        Em um SPDA não isolado, o contato direto do condutor captor com o telhado depende do
        comportamento térmico do material da cobertura durante a passagem da descarga (5.3.2.15.1):
      </p>

      <DataTable
        id="tab-cap-combustivel"
        title="Afastamentos mínimos obrigatórios de captores sobre superfícies de cobertura"
        normRef="NBR 5419-3:2026, Seção 5.3.2.15.1 e 5.3.2.15.2 (p. 23)"
        compact
        headers={['Alínea', 'Material da superfície da cobertura', 'Posicionamento obrigatório do captor']}
        rows={[
          [<strong>a)</strong>, 'Concreto, cerâmica, argila, metal (materiais não combustíveis)', 'Permitido em contato direto sobre a superfície da cobertura.'],
          [<strong>b)</strong>, 'Madeira, vidro, polímeros em geral (telhas de PVC, policarbonato, mantas)', 'Instalar com espaçadores distando pelo menos 0,10 m (10 cm) da superfície.'],
          [<strong>c)</strong>, 'Têxteis, fibras de celulose, palhas, sapé e prontamente combustíveis', 'Instalar com espaçadores distando pelo menos 0,15 m (15 cm). Proibido manter componentes metálicos que possam fundir acima desses materiais.'],
          [<strong>d)</strong>, 'Qualquer superfície com comprovação térmica', 'Permitido conforme a) se cálculo da elevação de temperatura (NBR 5419-1, Anexo D) demonstrar ausência de risco à superfície.'],
          [<strong>5.3.2.15.2</strong>, 'Coberturas planas com possível acúmulo de água', 'Recomenda-se instalar os captores acima do provável nível máximo de lâmina d\'água.'],
        ]}
        footnote="Atenção (Tabela 7 Nota g + NBR 5419-1 Tabela D.3): o aço inoxidável possui elevada resistividade (700×10⁻⁹ Ω·m) e aquece fortemente (até 938 K em 50 mm² sob NP I); evitar sua instalação em contato ou a menos de 10 cm de materiais prontamente combustíveis sem avaliação térmica."
      />

      {/* 5.5 */}
      <SectionHeading
        id="cap-naturais"
        title="Captores naturais: telhas metálicas, estruturas e restrições"
        normRef="NBR 5419-3:2026, Seção 5.3.2.16 e Tabelas 3 e 4"
      />
      <p>
        Elementos metálicos permanentes da própria edificação podem atuar como{' '}
        <strong>captores naturais</strong> (reduzindo custos e simplificando a estética da obra),
        desde que atendam rigorosamente às condições de <strong>5.3.2.16.1.1</strong>:
      </p>
      <ul className="my-4">
        <li>
          <strong>Continuidade elétrica duradoura (alínea a):</strong> união entre chapas garantida
          por solda forte, caldeamento, frisamento, costura, parafusos ou porcas.
        </li>
        <li>
          <strong>Espessura mínima do metal-base (alíneas b, c, d — Tabelas 3 e 4):</strong> usar{' '}
          <Katex tex="t'" /> (ex.: 0,5 mm em aço ou 0,65 mm em alumínio) apenas quando perfuração e
          ponto quente sob a telha não causarem risco; exigir <Katex tex="t" /> (4 mm aço, 5 mm
          cobre, 7 mm alumínio) quando for necessário prevenir perfuração; e verificar{' '}
          <Katex tex="t''" /> / <Katex tex="\Delta T" /> (Tabela 4) quando houver material inflamável
          ou atmosfera explosiva sob a chapa.
        </li>
        <li>
          <strong>Revestimentos finos (alínea f e 5.3.2.16.5):</strong> pintura, asfalto ou PVC de
          até <strong>1 mm</strong> de espessura <strong>não</strong> são considerados isolantes
          para correntes impulsivas.
        </li>
        <li>
          <strong>Tubulações e tanques com inflamáveis (5.3.2.16.2–5.3.2.16.4):</strong> não podem
          ser usados como captor natural se as gaxetas de flanges não forem metálicas ou se não
          houver ponte de continuidade nos flanges; quando a espessura não atingir <Katex tex="t" />,
          todo o tanque/tubulação e a zona de gases emitidos devem ficar no volume de proteção de um
          SPDA isolado.
        </li>
        <li>
          <strong>Concreto protendido — PROIBIÇÃO EXPRESSA (5.3.2.16.6):</strong> armaduras
          protendidas <strong>não podem</strong> ser utilizadas como elemento natural do SPDA e
          devem ser protegidas contra impactos diretos e centelhamentos que exponham os cabos à
          corrosão.
        </li>
      </ul>

      <DataTable
        id="tab-cap-3"
        title="Tabela 3 (Parte 3) — Espessuras mínimas t e t' para chapas e tubulações metálicas como captores naturais"
        normRef="NBR 5419-3:2026, Tabela 3 (p. 24)"
        compact
        headers={['Material principalᶜ (NP I a IV)', 't — previne perfuraçãoᵃ (mm)', "t' — sem prevenir perfuraçãoᵇ (mm)"]}
        rows={[
          ['Chumbo', '—', '2,0'],
          ['Aço (inoxidável, zincado a quente)', '4ᵈ', '0,5'],
          ['Titânio', '4', '0,5'],
          ['Cobre', '5', '0,5'],
          ['Alumínio', '7', '0,65'],
          ['Zinco', '—', '0,7'],
        ]}
        footnote="Consultar também a Tabela 4 no Módulo 3 para ΔT da superfície interna e tempo t50 sob NP I (Q = 200 C). Considerar perdas de espessura por corrosão (Nota e)."
      />

      {/* 5.6 */}
      <SectionHeading
        id="cap-materiais-dimensoes"
        title="Seções mínimas, materiais e fixação dos captores (Tabela 7 e 5.6.2.2)"
        normRef="NBR 5419-3:2026, Tabela 7 (pp. 35–36) e Seção 5.6.2.2"
      />
      <p>
        Abaixo estão consolidadas as dimensões mínimas de condutores e mastros de captação da{' '}
        <strong>Tabela 7</strong> (destaque 2026: cobre <strong>35 mm²</strong>; alumínio{' '}
        <strong>70 mm²</strong>; aço zincado/inox <strong>50 mm²</strong>; mastros maciços{' '}
        <strong>200 mm² / Ø 16 mm</strong> e tubulares <strong>100 mm² / esp. 1,2 mm</strong>), com
        suportes a cada <strong>1,0 m</strong> na horizontal e <strong>1,5 m</strong> na vertical:
      </p>

      <DataTable
        id="tab-cap-7-resumo"
        title="Resumo executivo da Tabela 7 — Materiais e dimensões mínimas de captores e mastros"
        normRef="NBR 5419-3:2026, Tabela 7 (pp. 35–36)"
        compact
        headers={['Material', 'Fita / Cilíndrico / Cabo (mm²)', 'Captores verticais maciçosᵃ', 'Captores tubularesᵃ', 'Restrição crítica (Tab. 6)']}
        rows={[
          [<strong>Cobre</strong>, '35 mm² (fita 1,75 / Ø 6,7)', '200 mm² (Ø 16 mm)', '100 mm² (esp. 1,2 mm)', 'Acoplamento galvânico ataca Al e aço zincado'],
          [<strong>Alumínio (≥ 50% IACS)</strong>, '70 mm² (fita 3,0 / Ø 9,5)', '200 mm² (Ø 16 mm)', '100 mm² (esp. 1,2 mm)', 'Proibido em solo, reboco e concreto'],
          [<strong>Aço cobreado (≥ 30% IACS)</strong>, '35 mm² (Ø 6,7 / cabo)', '200 mm² (Ø 16 mm)', '—', 'Atenção em ambientes com sulfurados'],
          [<strong>Alumínio cobreado (≥ 64% IACS)</strong>, '50 mm² (Ø 8,0) / 70 mm² cabo', '—', '—', 'Uso aéreo/cobertura'],
          [<strong>Aço zincado a quente</strong>, '50 mm² (fita 2,5 / Ø 8,0)', '200 mm² (Ø 16 mm)', '100 mm² (esp. 1,2 mm)', 'Proibido na transição concreto–solo'],
          [<strong>Aço inox (AISI 304+)</strong>, '50 mm² (fita 2,5 / Ø 8,0)', '200 mm² (Ø 16 mm)', '100 mm² (esp. 1,2 mm)', 'Atenção térmica perto de combustível'],
        ]}
        footnote="Nota a: Permite-se Ø ≥ 9,5 mm para hastes de até 1 m sem esforços críticos de vento; caso contrário, dimensionar mecanicamente pela ABNT NBR 6123. Para a Tabela 7 completa com todas as 25 linhas e normas NBR de produto, consulte o Módulo 3."
      />
    </article>
  )
}
