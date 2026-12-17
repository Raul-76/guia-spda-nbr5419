import { Callout } from '../components/ui/Callout'
import { DataTable } from '../components/ui/DataTable'
import { Math as Katex } from '../components/ui/Math'
import { NormBadge } from '../components/ui/NormBadge'
import { SectionHeading } from '../components/ui/SectionHeading'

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
          Entenda o fenômeno físico do raio, a separação conceitual entre SPDA e MPS, a cadeia
          causal entre fontes (<Katex tex="S_1" /> a <Katex tex="S_4" />), danos (<Katex tex="D_1" />{' '}
          a <Katex tex="D_3" />) e perdas, os parâmetros dos quatro Níveis de Proteção (NP I a IV) e
          a divisão das correntes parciais nas instalações.
        </p>
      </header>

      {/* 1.1 */}
      <SectionHeading
        id="fenomeno-descarga"
        title="Fenômeno da descarga atmosférica e formas de onda"
        normRef="NBR 5419-1:2026, Seções 3, 8.1 e Anexos A e B"
      />
      <p>
        Uma <strong>descarga atmosférica para a terra</strong> é uma descarga elétrica de origem
        atmosférica entre nuvem e terra consistindo em um ou mais impulsos de corrente (<em>strokes</em>).
        Conforme o Anexo A da ABNT NBR 5419-1:2026 (item A.2.2), aproximadamente{' '}
        <strong>90% das descargas nuvem-terra possuem polaridade negativa</strong> e{' '}
        <strong>10% possuem polaridade positiva</strong> — sendo estas últimas tipicamente
        responsáveis pelas maiores amplitudes de pico, maior carga transferida e maior energia
        específica, razão pela qual governam o dimensionamento severo dos componentes do SPDA.
      </p>
      <p className="mt-3">
        Para fins de engenharia e ensaio normalizado, a corrente do raio não é tratada como um
        simples número em kA, mas como a combinação de <strong>quatro componentes padronizadas</strong>{' '}
        (NBR 5419-1:2026, Seção 8.1 e Tabela 3):
      </p>
      <ul className="my-4">
        <li>
          <strong>Primeiro impulso positivo (<Katex tex="10/350\ \mu\text{s}" />):</strong> tempo de
          frente <Katex tex="T_1 = 10\ \mu\text{s}" /> e tempo de cauda até metade do valor de pico{' '}
          <Katex tex="T_2 = 350\ \mu\text{s}" />. Concentra a maior amplitude (até 200 kA no NP I) e
          energia específica (<Katex tex="10\text{ MJ}/\Omega" />), governando dimensionamento
          térmico, mecânico e de DPS Classe I.
        </li>
        <li>
          <strong>Primeiro impulso negativo (<Katex tex="1/200\ \mu\text{s}" />):</strong> empregado
          para fins de cálculo (Seção 8.1), com frente mais íngreme (<Katex tex="T_1 = 1\ \mu\text{s}" />)
          e elevada taxa <Katex tex="di/dt" /> (até <Katex tex="100\text{ kA}/\mu\text{s}" /> no NP I).
        </li>
        <li>
          <strong>Impulso subsequente (<Katex tex="0{,}25/100\ \mu\text{s}" />):</strong> menor
          amplitude (até 50 kA no NP I), porém frente ultrarrápida (<Katex tex="0{,}25\ \mu\text{s}" />)
          com <Katex tex="di/dt" /> de até <Katex tex="200\text{ kA}/\mu\text{s}" />, que é o
          principal gerador de <strong>tensões induzidas em laços de cabos internos</strong> e de
          centelhamentos indutivos (distância de segurança <Katex tex="s" />).
        </li>
        <li>
          <strong>Componente longa (<Katex tex="T_{\text{longa}} = 0{,}5\text{ s}" />):</strong>{' '}
          corrente contínua de baixa amplitude (centenas de ampères), mas longa duração, transferindo
          enorme carga elétrica <Katex tex="Q_{\text{longa}}" /> (até 200 C no NP I). É a causa
          física da <strong>fusão e perfuração de chapas metálicas</strong> no ponto de impacto do
          arco.
        </li>
      </ul>

      <p>
        A representação matemática analítica dos impulsos curtos adotada no Anexo B (Eq. B.1) é a{' '}
        <strong>função de Heidler</strong>:
      </p>
      <Katex
        block
        tex="i(t) = \frac{I}{k} \cdot \frac{(t/\tau_1)^{10}}{1 + (t/\tau_1)^{10}} \cdot e^{-t/\tau_2}"
        label="Eq. B.1 — NBR 5419-1:2026, Anexo B (Função de Heidler, expoente n = 10)"
      />
      <p>
        Onde <Katex tex="I" /> é a corrente de pico, <Katex tex="k" /> é o fator de correção da
        amplitude (Tabela B.1: <Katex tex="0{,}93" /> para 10/350 µs; <Katex tex="0{,}986" /> para
        1/200 µs; <Katex tex="0{,}993" /> para 0,25/100 µs), e <Katex tex="\tau_1, \tau_2" /> são
        as constantes de tempo de frente e cauda.
      </p>

      <DataTable
        title="Significado físico dos 4 parâmetros fundamentais da descarga atmosférica"
        normRef="NBR 5419-1:2026, Seção 8.1 e Anexo D"
        headers={['Parâmetro', 'Definição matemática', 'Efeito físico dominante no projeto']}
        rows={[
          [
            <strong>Valor de pico (I)</strong>,
            <Katex key="i" tex="I = \max\,i(t)\ [\text{kA}]" />,
            'Elevação de potencial do aterramento (GPR = R · I), tensões de toque e passo, e queda ôhmica em ligações equipotenciais.',
          ],
          [
            <strong>Carga elétrica (Q)</strong>,
            <Katex key="q" tex="Q = \int i(t)\,dt\ [\text{C}]" />,
            'Energia dissipada na raiz do arco elétrico (E = U_a,c · Q): governa a perfuração e fusão de telhas, tubos e chapas metálicas (Tabela 3 da Parte 3).',
          ],
          [
            <strong>Energia específica (W/R)</strong>,
            <Katex key="wr" tex="W/R = \int i^2(t)\,dt\ [\text{MJ}/\Omega]" />,
            'Aquecimento adiabático de condutores (seção mínima para não fundir) e esforços eletrodinâmicos de repulsão/atração mecânica.',
          ],
          [
            <strong>Taxa de variação (di/dt)</strong>,
            <Katex key="didt" tex="\frac{di}{dt}\ [\text{kA}/\mu\text{s}]" />,
            'Indução eletromagnética (LEMP) em laços de cabos internos (u = M · di/dt) e queda indutiva L · di/dt que causa centelhamento lateral.',
          ],
        ]}
      />

      {/* 1.2 */}
      <SectionHeading
        id="spda-vs-mps"
        title="Diferença entre PDA, SPDA e MPS"
        normRef="NBR 5419-1:2026, Introdução, Seções 3 e 7"
      />
      <p>
        Um erro recorrente na prática profissional é chamar todo o projeto de "para-raios" ou supor
        que a instalação de captores na cobertura protege quadros elétricos e servidores contra
        queima. A ABNT NBR 5419:2026 separa rigorosamente os conceitos:
      </p>

      <DataTable
        title="Comparativo técnico: SPDA (Parte 3) vs. MPS (Parte 4)"
        normRef="NBR 5419-1:2026, Seções 3 e 7"
        headers={['Critério', 'SPDA (Parte 3)', 'MPS (Parte 4)']}
        rows={[
          [
            <strong>Sigla e nome</strong>,
            'Sistema de Proteção contra Descargas Atmosféricas (Externo + Interno).',
            'Medidas de Proteção contra Surtos (LEMP — Lightning Electromagnetic Impulse).',
          ],
          [
            <strong>Tipos de dano combatidos</strong>,
            'D1 (choque elétrico / toque e passo) e D2 (danos físicos: incêndio, explosão, destruição mecânica, centelhamento).',
            'D3 (falha, mau funcionamento ou destruição de sistemas elétricos e eletrônicos internos).',
          ],
          [
            <strong>Fontes principais</strong>,
            'Predominantemente descargas diretas S1 (na estrutura) e S3 (nas linhas conectadas).',
            'Todas as fontes: S1, S2 (próximo à estrutura), S3 e S4 (próximo às linhas conectadas).',
          ],
          [
            <strong>Componentes típicos</strong>,
            'Captores (Franklin/malha), descidas, anéis, eletrodo de aterramento, BEP/BEL, distância de segurança s, isolação/asfalto.',
            'Zonas ZPR, blindagem espacial e de cabos, aterramento em rede (SS/MM), roteamento sem laços e DPS coordenados (Classes I, II e III).',
          ],
          [
            <strong>Ponto de interface</strong>,
            <span key="int" className="font-medium text-blue-700 dark:text-blue-300">
              Equipotencialização (BEP) e DPS Classe I na entrada de linhas (fronteira ZPR 0A → ZPR 1).
            </span>,
            <span key="int2" className="font-medium text-blue-700 dark:text-blue-300">
              Complementa a entrada com estágios Classe II/III, blindagem e controle de UP/F ≤ 0,8·UW (ou 0,5·UW).
            </span>,
          ],
        ]}
      />

      <Callout variant="atencao" title="Por que o SPDA sozinho não protege eletrônicos?" normRef="NBR 5419-1:2026, Seção 7">
        <p>
          O SPDA intercepta a descarga direta e a conduz à terra, impedindo incêndios e danos
          estruturais. Porém, a passagem de dezenas de kA pelas descidas gera campos magnéticos
          intensos e eleva o potencial do aterramento (GPR), forçando parcela da corrente (típica de
          50%, via fator <Katex tex="k_e" />) a sair pelas linhas metálicas conectadas. Sem{' '}
          <strong>MPS</strong> (DPS coordenados + blindagem + roteamento), equipamentos eletrônicos
          podem falhar tanto por descargas diretas quanto por descargas a até 500 m de distância (
          <Katex tex="S_2" />).
        </p>
      </Callout>

      {/* 1.3 */}
      <SectionHeading
        id="fontes-danos-perdas"
        title="Fontes de dano (S1–S4), tipos de dano (D1–D3) e perdas"
        normRef="NBR 5419-1:2026, Seções 5.1, 5.2, 6.2 e Tabela 2"
      />
      <p>
        Toda a metodologia de análise de risco da Parte 2 nasce da matriz causal definida na Parte 1,
        que conecta o <strong>ponto de impacto</strong> (Fonte <Katex tex="S" />), o{' '}
        <strong>mecanismo de falha</strong> (Dano <Katex tex="D" />) e a{' '}
        <strong>consequência final</strong> (Perda <Katex tex="L" /> ou Frequência de Danos{' '}
        <Katex tex="F" />):
      </p>

      <div className="my-5 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="text-xs font-bold tracking-wider text-blue-700 uppercase dark:text-blue-400">
            Fontes de Dano (5.1.3.1)
          </div>
          <ul className="mt-2 space-y-1.5 pl-4 text-xs">
            <li>
              <strong><Katex tex="S_1" />:</strong> Descarga direta <strong>na estrutura</strong>.
            </li>
            <li>
              <strong><Katex tex="S_2" />:</strong> Descarga <strong>próxima à estrutura</strong>{' '}
              (campo EM irradiado).
            </li>
            <li>
              <strong><Katex tex="S_3" />:</strong> Descarga direta{' '}
              <strong>nas linhas elétricas e tubulações metálicas conectadas</strong>.
            </li>
            <li>
              <strong><Katex tex="S_4" />:</strong> Descarga{' '}
              <strong>próxima às linhas conectadas</strong> (surtos induzidos).
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="text-xs font-bold tracking-wider text-amber-700 uppercase dark:text-amber-400">
            Tipos de Dano (5.1.3.6)
          </div>
          <ul className="mt-2 space-y-1.5 pl-4 text-xs">
            <li>
              <strong><Katex tex="D_1" />:</strong> Ferimentos a seres vivos por{' '}
              <strong>choque elétrico</strong> (acoplamento resistivo/indutivo — toque e passo).
            </li>
            <li>
              <strong><Katex tex="D_2" />:</strong> <strong>Danos físicos</strong> (fogo, explosão,
              destruição mecânica, liberação química, inclusive por centelhamento).
            </li>
            <li>
              <strong><Katex tex="D_3" />:</strong> <strong>Falhas de sistemas internos</strong>{' '}
              elétricos e eletrônicos devido ao LEMP.
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="text-xs font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
            Perdas & Frequência (5.2 / 6.3)
          </div>
          <ul className="mt-2 space-y-1.5 pl-4 text-xs">
            <li>
              <strong><Katex tex="L_1" />:</strong> Perda de vida humana (incl. ferimento
              permanente) → <strong>Risco <Katex tex="R_1" /></strong>.
            </li>
            <li>
              <strong><Katex tex="L_3" />:</strong> Perda de patrimônio cultural insubstituível →{' '}
              <strong>Risco <Katex tex="R_3" /></strong>.
            </li>
            <li>
              <strong>Frequência <Katex tex="F" /> (2026):</strong> Substitui a antiga perda{' '}
              <Katex tex="L_2" />/<Katex tex="R_2" /> para avaliar confiabilidade de sistemas
              internos.
            </li>
            <li>
              <strong><Katex tex="L_4" /> (Anexo D):</strong> Perda econômica (informativo /
              custo-benefício → <Katex tex="R_4" />).
            </li>
          </ul>
        </div>
      </div>

      <DataTable
        title="Tabela 2 — Relação entre ponto de impacto, fonte, tipo de dano e tipo de perda"
        normRef="NBR 5419-1:2026, Tabela 2 (p. 20–21)"
        headers={['Ponto de impacto', 'Fonte de dano', 'Tipo de dano', 'Tipos de perda aplicáveis']}
        rows={[
          [
            'Na estrutura',
            <strong>S1</strong>,
            'D1 (Choque) / D2 (Físico) / D3 (Sistemas internos)',
            'D1 → L1 | D2 → L1, L3 | D3 → L1ᵃ',
          ],
          [
            'Próximo da estrutura',
            <strong>S2</strong>,
            'D3 (Sistemas internos)',
            'D3 → L1ᵃ',
          ],
          [
            'Nas linhas conectadas à estrutura',
            <strong>S3</strong>,
            'D1 (Choque) / D2 (Físico) / D3 (Sistemas internos)',
            'D1 → L1 | D2 → L1ᵃ, L3 (na Parte 2 Tab. 1: L1, L3) | D3 → L1ᵃ',
          ],
          [
            'Próximo das linhas conectadas',
            <strong>S4</strong>,
            'D3 (Sistemas internos)',
            'D3 → L1ᵃ',
          ],
        ]}
        footnote={
          <span>
            <strong>Nota a (Tabela 2):</strong> Aplicável somente para estruturas com risco de
            explosão e para hospitais ou outras estruturas onde falhas de sistemas internos colocam
            diretamente a vida humana em perigo (ou provocam consequências ambientais imediatas).
          </span>
        }
      />

      {/* 1.4 */}
      <SectionHeading
        id="niveis-protecao"
        title="Níveis de Proteção contra Descargas Atmosféricas (NP I, II, III e IV)"
        normRef="NBR 5419-1:2026, Seção 8.2 e Tabelas 3, 4 e 5"
      />
      <p>
        A norma estabelece quatro <strong>Níveis de Proteção (NP I, II, III e IV)</strong>, sendo o{' '}
        <strong>NP I o mais severo</strong> e o <strong>NP IV o menos restritivo</strong>. Cada
        nível define simultaneamente:
      </p>
      <ol className="my-3">
        <li>
          <strong>Limites máximos (Tabela 3):</strong> garantem que condutores, conexões, chapas e
          DPS suportem a intensidade máxima provável sem fusão ou explosão. Em relação ao NP I, os
          parâmetros lineares (<Katex tex="I, Q, di/dt" />) valem <strong>75% no NP II</strong> e{' '}
          <strong>50% nos NP III e IV</strong>; já a energia específica (<Katex tex="W/R" />,
          quadrática em <Katex tex="i" />) vale <Katex tex="0{,}75^2 = 56{,}25\%" /> no NP II e{' '}
          <Katex tex="0{,}5^2 = 25\%" /> nos NP III e IV (Seção 8.2.3).
        </li>
        <li>
          <strong>Limites mínimos (Tabela 4):</strong> definem a menor corrente de descarga capaz de
          vencer o sistema de captação. Quanto menor a corrente de pico <Katex tex="I_{\text{mín}}" />,
          menor a distância de atração (raio da esfera rolante <Katex tex="r" />), exigindo malhas e
          captores mais fechados! A relação eletrogeométrica consta no Anexo A (Eq. A.1):
        </li>
      </ol>

      <Katex
        block
        tex="r = 10 \cdot I^{0{,}65}"
        label="Eq. A.1 — NBR 5419-1:2026, Anexo A (r em metros; I em kA)"
      />

      <DataTable
        title="Tabela 3 — Valores máximos dos parâmetros das descargas atmosféricas por NP"
        normRef="NBR 5419-1:2026, Tabela 3 (p. 26)"
        compact
        headers={['Componente / Parâmetro', 'Símbolo', 'Unidade', 'NP I', 'NP II', 'NP III', 'NP IV']}
        rows={[
          [<strong>1º impulso positivo (10/350 µs)</strong>, '', '', '', '', '', ''],
          ['Corrente de pico', <Katex key="i1" tex="I" />, 'kA', '200', '150', '100', '100'],
          ['Carga do impulso', <Katex key="q1" tex="Q_{\text{curta}}" />, 'C', '100', '75', '50', '50'],
          ['Energia específica', <Katex key="w1" tex="W/R" />, 'MJ/Ω', '10', '5,6', '2,5', '2,5'],
          ['Parâmetros de tempo', <Katex key="t1" tex="T_1 / T_2" />, 'µs', '10 / 350', '10 / 350', '10 / 350', '10 / 350'],
          [<strong>1º impulso negativo (1/200 µs — cálculos)</strong>, '', '', '', '', '', ''],
          ['Corrente de pico', <Katex key="in" tex="I" />, 'kA', '100', '75', '50', '50'],
          ['Taxa média de subida', <Katex key="dn" tex="di/dt" />, 'kA/µs', '100', '75', '50', '50'],
          [<strong>Impulso subsequente (0,25/100 µs)</strong>, '', '', '', '', '', ''],
          ['Corrente de pico', <Katex key="is" tex="I" />, 'kA', '50', '37,5', '25', '25'],
          ['Taxa média de subida', <Katex key="ds" tex="di/dt" />, 'kA/µs', '200', '150', '100', '100'],
          [<strong>Componente longa (0,5 s) e descarga total</strong>, '', '', '', '', '', ''],
          ['Carga da componente longa', <Katex key="ql" tex="Q_{\text{longa}}" />, 'C', '200', '150', '100', '100'],
          ['Carga total da descarga', <Katex key="qf" tex="Q_{\text{flash}}" />, 'C', '300', '225', '150', '150'],
        ]}
      />

      <DataTable
        title="Tabelas 4 e 5 — Valores mínimos de corrente, raio da esfera rolante e probabilidades"
        normRef="NBR 5419-1:2026, Tabelas 4 e 5 (p. 26–27)"
        headers={['Critério de interceptação / probabilidade', 'NP I', 'NP II', 'NP III', 'NP IV']}
        rows={[
          [
            <span>
              Valor mínimo de corrente de pico (<Katex tex="I_{\text{mín}}" />) — Tabela 4
            </span>,
            <strong>3 kA</strong>,
            <strong>5 kA</strong>,
            <strong>10 kA</strong>,
            <strong>16 kA</strong>,
          ],
          [
            <span>
              Raio da esfera rolante (<Katex tex="r" />) — Tabela 4
            </span>,
            <strong>20 m</strong>,
            <strong>30 m</strong>,
            <strong>45 m</strong>,
            <strong>60 m</strong>,
          ],
          [
            'Probabilidade de os parâmetros serem menores que os máximos (Tab. 3) — Tabela 5',
            '0,99 (99%)',
            '0,98 (98%)',
            '0,95 (95%)',
            '0,95 (95%)',
          ],
          [
            'Probabilidade de a corrente ser maior que o mínimo (Tab. 4) — Tabela 5',
            '0,99 (99%)',
            '0,97 (97%)',
            '0,91 (91%)',
            '0,84 (84%)',
          ],
        ]}
        footnote="Nota: Um SPDA Classe I tem eficiência estatística de interceptação de ~99% e suporta 99% das amplitudes máximas naturais, explicando o fator de probabilidade PB = 0,02 (Parte 2, Tabela B.2)."
      />

      {/* 1.5 */}
      <SectionHeading
        id="efeitos-divisao-corrente"
        title="Efeitos térmicos/mecânicos e divisão de corrente (Anexos D e E)"
        normRef="NBR 5419-1:2026, Anexos D e E (Tabelas E.1 e E.2)"
      />
      <p>
        Quando a corrente da descarga escoa por um condutor metálico durante microssegundos, não há
        tempo hábil para troca de calor com o ambiente (processo adiabático). O Anexo D demonstra
        que a elevação de temperatura <Katex tex="\Delta\theta" /> depende diretamente da razão{' '}
        <Katex tex="(W/R)/q^2" /> (onde <Katex tex="q" /> é a seção transversal do condutor — Eq. D.7)
        e que dois condutores paralelos de comprimento <Katex tex="l" /> afastados por{' '}
        <Katex tex="d" /> sofrem força eletrodinâmica instantânea (Eq. D.10):
      </p>
      <Katex
        block
        tex="F(t) = \frac{\mu_0}{4\pi} \cdot i^2(t) \cdot \frac{l}{d}"
        label="Eq. D.10 — NBR 5419-1:2026, Anexo D (força eletrodinâmica entre condutores paralelos)"
      />
      <p>
        Já o <strong>Anexo E</strong> estabelece como a corrente total <Katex tex="I" /> de uma
        descarga direta na estrutura (<Katex tex="S_1" />) se divide entre o aterramento da própria
        edificação e os serviços/linhas metálicas que dela saem. Adota-se tipicamente que{' '}
        <strong>50% da corrente total</strong> (<Katex tex="k_e = 0{,}5" />) escoa para o
        aterramento local e os outros <strong>50% dividem-se entre os <Katex tex="n" /> serviços
        conectados</strong> (energia, telecomunicações, tubulações metálicas):
      </p>
      <Katex
        block
        tex="I_F = \frac{k_e \cdot I}{n} \qquad \text{e por condutor:} \qquad I'_F = k'_e \cdot I, \quad \text{com } k'_e = \begin{cases} k_e / n' & (\text{cabo não blindado}) \\[4pt] \dfrac{k_e \cdot R_S}{n' R_S + R_C} & (\text{cabo blindado}) \end{cases}"
        label="Eq. E.1 — NBR 5419-1:2026, Anexo E (divisão de corrente em serviços conectados)"
      />
      <p>
        As <strong>Tabelas E.1 e E.2</strong> fornecem os valores orientativos de corrente esperada
        por condutor para dimensionamento de <strong>DPS</strong> em sistemas de baixa tensão (BT) e
        linhas de sinal/telecomunicações (assumindo cabos não blindados; caso a linha seja blindada
        e equipotencializada, o item E.6.2 permite multiplicar os valores das tabelas por{' '}
        <strong>0,5</strong>):
      </p>

      <DataTable
        title="Tabelas E.1 e E.2 — Correntes de surto esperadas por condutor (linhas não blindadas)"
        normRef="NBR 5419-1:2026, Tabelas E.1 e E.2 (p. 74–75)"
        compact
        headers={[
          'Fonte / Acoplamento (Forma de onda)',
          'Linha BT (NP III–IV / II / I)',
          'Linha de Sinal (NP III–IV / II / I)',
        ]}
        rows={[
          ['S1 — Acoplamento resistivo (10/350 µs)', '12,5 / 18,75 / 25 kA', '1,25 / 1,875 / 2,5 kA'],
          ['S1 — Acoplamento indutivo (8/20 µs)', '5 / 7,5 / 10 kA', '5 / 7,5 / 10 kA'],
          ['S2 — Campo magnético próximo (8/20 µs)', '0,1 / 0,15 / 0,2 kA', '0,1 / 0,15 / 0,2 kA'],
          ['S3 — Descarga direta na linha (10/350 µs)', '5 / 7,5 / 10 kA', '1 / 1,5 / 2 kA'],
          ['S4 — Descarga próxima à linha (8/20 µs)', '2,5 / 3,75 / 5 kA', '0,3 / 0,45 / 0,6 kA'],
        ]}
        footnote="Para linhas blindadas com blindagem equipotencializada, multiplicar os valores por 0,5 (NBR 5419-1:2026, E.6.2). Estes valores fundamentam a especificação de I_imp (Classe I) e I_n (Classe II) dos DPS."
      />

      {/* 1.6 */}
      <SectionHeading
        id="conceito-zpr-p1"
        title="Introdução às Zonas de Proteção contra Raios (ZPR)"
        normRef="NBR 5419-1:2026, Seção 8.3"
      />
      <p>
        Para integrar fisicamente o SPDA e as MPS, a Parte 1 introduz o conceito de{' '}
        <strong>Zonas de Proteção contra Raios (ZPR)</strong> — regiões sucessivas (semelhantes a
        "cascas concêntricas") onde o ambiente eletromagnético e a corrente de surto são
        progressivamente atenuados a cada fronteira atravessada:
      </p>
      <ul className="my-4">
        <li>
          <strong><Katex tex="\text{ZPR } 0_A" />:</strong> zona sujeita a descargas atmosféricas
          diretas e ao campo eletromagnético total (sem atenuação). Os sistemas internos podem ser
          submetidos à corrente total ou parcial do raio.
        </li>
        <li>
          <strong><Katex tex="\text{ZPR } 0_B" />:</strong> protegida contra descargas diretas
          (dentro do volume do subsistema de captação), porém ainda sujeita ao campo eletromagnético
          não atenuado.
        </li>
        <li>
          <strong><Katex tex="\text{ZPR } 1" />:</strong> correntes de surto limitadas por divisão
          de corrente e por <strong>DPS / interfaces isolantes na fronteira</strong>. A blindagem
          espacial da edificação pode atenuar o campo eletromagnético.
        </li>
        <li>
          <strong><Katex tex="\text{ZPR } 2, \dots, n" />:</strong> zonas internas adicionais
          (como salas técnicas, data centers ou racks blindados) com redução adicional de surtos e
          campos via DPS coordenados (Classes II/III) e blindagens internas.
        </li>
      </ul>
      <Callout variant="dica" title="Conexão direta com os próximos módulos">
        <p>
          No <strong>Módulo 2</strong>, usaremos as fontes <Katex tex="S_1" />–<Katex tex="S_4" />,
          os danos <Katex tex="D_1" />–<Katex tex="D_3" /> e os parâmetros de NP para executar a{' '}
          <strong>Análise de Risco completa (Parte 2)</strong>. Em seguida, no{' '}
          <strong>Módulo 3</strong>, traduziremos as ZPRs e o NP definido em projetos detalhados de
          captação, descidas, aterramento, distância <Katex tex="s" /> e coordenação de DPS.
        </p>
      </Callout>
    </article>
  )
}
