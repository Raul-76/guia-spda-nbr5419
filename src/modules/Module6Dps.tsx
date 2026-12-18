import { DpsCoordinationCalc } from '../components/calculators/DpsCoordinationCalc'
import { DpsArchitectureDiagram } from '../components/diagrams/DpsArchitectureDiagram'
import { DpsLoopDiagram } from '../components/diagrams/DpsLoopDiagram'
import { Callout } from '../components/ui/Callout'
import { DataTable } from '../components/ui/DataTable'
import { Math as Katex } from '../components/ui/Math'
import { NormBadge } from '../components/ui/NormBadge'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TermCard, TermList } from '../components/ui/TermCard'

export function Module6Dps() {
  return (
    <article className="doc-prose">
      <header className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-amber-300 dark:bg-slate-100 dark:text-slate-950">
            MÓDULO 06 · GUIA DEDICADO
          </span>
          <NormBadge>ABNT NBR 5419-1 (D.6, Anexo E) e NBR 5419-4:2026 (Seção 7, Anexos C e D)</NormBadge>
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Guia Completo de DPS (Dispositivos de Proteção contra Surtos)
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Manual técnico completo sobre <strong>DPS</strong> fundamentado na{' '}
          <strong>ABNT NBR 5419:2026</strong> (com destaque para o <strong>Anexo C normativo</strong>{' '}
          da Parte 4): tecnologias internas (limitador, comutador, combinado, duas portas), Classes
          I, II e III, parâmetros nominais termo por termo, dimensionamento de corrente (divisão
          50%/50% e Tabelas E.1/E.2), instalação com mínimo <Katex tex="\Delta U" />, proteção de
          retaguarda, coordenação de tensão (<Katex tex="U_{P/F}" /> vs. <Katex tex="U_W" />),
          linhas de sinal e sistemas fotovoltaicos CC.
        </p>
      </header>

      {/* 6.1 */}
      <SectionHeading
        id="dps-fundamentos"
        title="O que é DPS e suas tecnologias internas — termo por termo"
        normRef="NBR 5419-1:2026, 3.43–3.49, D.6 e NBR 5419-4:2026, Anexo C"
      />
      <p>
        Um <strong>Dispositivo de Proteção contra Surtos (DPS)</strong> (item 3.43) é um
        dispositivo dotado de pelo menos um componente não linear, destinado a{' '}
        <strong>limitar sobretensões transitórias</strong> e{' '}
        <strong>desviar correntes de surto</strong> para o sistema de equipotencialização/aterramento.
        A norma classifica suas arquiteturas e modos de atuação separadamente:
      </p>

      <TermList>
        <TermCard
          id="term-dps-limitador"
          symbol="Limitador"
          title="DPS do tipo limitador de tensão (ex.: Varistor de Óxido Metálico — MOV)"
          category="mps"
          normRef="NBR 5419-1:2026, 3.49 e D.6.3 / NBR 5419-4:2026, C.2.1.3 a)"
          formula={<Katex tex="U_{P/F} = U_P + \Delta U" />}
          meaning="Apresenta alta impedância em regime normal e reduz sua impedância de forma contínua e proporcional ao aumento da tensão/corrente de surto, grampeando a tensão em seus terminais no nível UP."
          whenApplies="Segundo D.6.3, os dois modos de falha de varistores são sobrecarga térmica (governada pela carga Q e eventual corrente subsequente) e descarga disruptiva/trincas (amplitude máxima e duração). Muito usado em DPS Classe II, Classe III e Classe I+II."
        />

        <TermCard
          id="term-dps-comutador"
          symbol="Comutador"
          title="DPS do tipo comutador de tensão (ex.: Centelhador a gás / ar — GDT / Spark Gap)"
          category="mps"
          normRef="NBR 5419-1:2026, 3.48 e D.6.2 / NBR 5419-4:2026, C.2.1.3 b)"
          formula={<Katex tex="U_{P/F} = \max(U_P,\; \Delta U) \quad (\text{somar tensão de arco se aplicável — Nota 1})" />}
          meaning="Apresenta alta impedância em regime normal, mas muda bruscamente para impedância muito baixa (arco elétrico) ao disparar, suportando enormes correntes impulsivas 10/350 µs."
          whenApplies="Segundo D.6.2, exige atenção à erosão de eletrodos (carga Q), esforços mecânicos de onda de choque (pico I) e capacidade de extinção da corrente subsequente à frequência industrial (50/60 Hz). Comum em DPS Classe I de alta capacidade e entre N–PE."
        />

        <TermCard
          id="term-dps-combinado"
          symbol="Combinado"
          title="DPS do tipo combinado (comutador + limitador)"
          category="mps"
          normRef="NBR 5419-1:2026, 3.47 e D.6.1.2"
          meaning="Reúne componentes comutadores (centelhadores) e limitadores (varistores/diodos) em série ou paralelo no mesmo invólucro, combinando elevada capacidade energética (10/350 µs), baixo nível de proteção UP e ausência de corrente subsequente."
        />

        <TermCard
          id="term-dps-portas"
          symbol="1P / 2P"
          title="DPS com uma porta vs. DPS com duas portas e DPS multifunção"
          category="mps"
          normRef="NBR 5419-1:2026, 3.45–3.46 / NBR 5419-4:2026, C.2.1.9 d) e C.2.2.2"
          meaning="DPS de uma porta conecta-se em paralelo à linha (sem impedância série interna). DPS de duas portas possui impedância série (indutor/filtro) entre entrada e saída separadas, facilitando a coordenação e atenuando surtos em circuitos longos (> 10 m). DPS multifunção protege simultaneamente portas de energia e de sinal do mesmo equipamento (C.2.2.2)."
        />
      </TermList>

      {/* 6.2 */}
      <SectionHeading
        id="dps-classes"
        title="Classes de DPS (Classe I, II e III), normas de ensaio e seções mínimas"
        normRef="NBR 5419-1 (3.50–3.52), NBR 5419-4 (5.4.2, Tab. 1, 7.2, C.1.7–C.1.8, Tab. D.1)"
      />
      <p>
        A escolha da <strong>classe de ensaio do DPS</strong> é determinada pela presença de
        correntes diretas de descarga atmosférica (<Katex tex="S_1" /> / <Katex tex="S_3" />) versus
        surtos induzidos/residuais (<Katex tex="S_2" /> / <Katex tex="S_4" />), conforme{' '}
        <strong>C.1.7</strong> e <strong>C.1.8</strong> do Anexo C normativo:
      </p>

      <DataTable
        id="tab-dps-classes"
        title="Comparativo normativo completo — DPS Classe I, Classe II e Classe III"
        normRef="NBR 5419-1 (3.50–3.52) e NBR 5419-4:2026 (Tab. 1, 7.2, C.1.7–C.1.8, D.1)"
        compact
        headers={['Critério', 'DPS Classe I', 'DPS Classe II', 'DPS Classe III']}
        rows={[
          [<strong>Forma de onda de ensaio</strong>, '10/350 µs (impulso direto de alta energia)', '8/20 µs (impulso induzido / residual)', 'Onda combinada (1,2/50 µs Uoc + 8/20 µs Isc)'],
          [<strong>Parâmetro de corrente</strong>, <Katex key="cl1p" tex="I_{\text{imp}}\ [\text{kA}],\; Q\ [\text{C}],\; W/R" />, <Katex key="cl2p" tex="I_n\ \text{e}\ I_{\text{máx}}\ [\text{kA}]" />, <Katex key="cl3p" tex="U_{OC}\ [\text{kV}]\ \text{e}\ I_{SC}\ [\text{kA}]" />],
          [<strong>Localização / Fronteira ZPR</strong>, 'Entrada da instalação (QGBT / BEP): fronteira ZPR 0A → ZPR 1', 'Entrada (sem S1/S3) ou quadros parciais: fronteira ZPR 1 → ZPR 2', 'Próximo à carga sensível (Cat. I): fronteira ZPR 2 → ZPR 3'],
          [<strong>Quando é obrigatório</strong>, 'Obrigatório sempre que a análise exigir SPDA ou houver fontes diretas S1/S3 (C.1.7)', 'Proteção contra tensões induzidas (S2/S4), chaveamento e redução de residual (C.1.8)', 'Quando UP/F do estágio anterior não atende UW ou distância > 10 m (C.2.1.9-d)'],
          [<strong>Condutor mínimo Cu (Tab. 1)</strong>, <strong>16 mm²</strong>, <strong>6 mm²</strong>, <strong>2,5 mm² (≥ 1 mm² se incorporado)</strong>],
          [<strong>Normas de produto (7.2.1)</strong>, 'ABNT NBR IEC 61643-11 (energia) / 61643-31 (FV) / IEC 61643-21 (sinal)', 'ABNT NBR IEC 61643-11 / 61643-31 / IEC 61643-21', 'ABNT NBR IEC 61643-11 / IEC 61643-21'],
        ]}
      />

      <DataTable
        id="tab-dps-d1"
        title="Tabela D.1 (Parte 4) — Valores preferenciais para Iimpᵃ (DPS Classe I — conexão CT1)"
        normRef="NBR 5419-4:2026, Anexo D, Tabela D.1 (p. 90)"
        compact
        headers={['Grandeza', '1', '2', '3', '4', '5', '6', '7']}
        rows={[
          [<strong><Katex tex="I_{\text{imp}}^b\ [\text{kA}]" /></strong>, '1', '2', '5', '10', '12,5', '20', '25'],
          [<strong><Katex tex="Q\ [\text{C}]" /></strong>, '0,5', '1', '2,5', '5', '6,25', '10', '12,5'],
          [<strong><Katex tex="W/R\ [\text{kJ}/\Omega]" /></strong>, '0,25', '1', '6,25', '25', '39', '100', '156'],
        ]}
        footnote="Nota a: Refere-se aos DPS conectados entre linha e neutro (conexão CT1). Nota b: I_imp associa-se a ondas de maior duração (10/350 µs) do que I_máx (8/20 µs). Relações exatas: Q = 0,5·I_imp e W/R = 0,25·I_imp²."
      />

      {/* 6.3 */}
      <SectionHeading
        id="dps-parametros"
        title="Parâmetros de especificação do DPS — termo por termo"
        normRef="NBR 5419-1 (3.28–3.30, 3.89–3.90, 3.124, 3.126) e NBR 5419-4 (Anexos C e D)"
      />
      <TermList columns={2}>
        <TermCard
          id="term-dps-iimp"
          symbol={<Katex tex="I_{\text{imp}}" />}
          title="Corrente de impulso de descarga (DPS Classe I)"
          category="mps"
          unit="kA (10/350 µs)"
          normRef="NBR 5419-1:2026, 3.28 / Tab. D.1"
          meaning="Valor de pico de corrente impulsiva 10/350 µs (com carga Q e energia específica W/R associadas) que o DPS Classe I suporta em ensaio sem falhar. Deve ser ≥ à parcela de corrente esperada no ponto (C.1.12)."
        />
        <TermCard
          id="term-dps-in-imax"
          symbol={<Katex tex="I_n / I_{\text{máx}}" />}
          title="Corrente nominal (In) e máxima (Imáx) de descarga (Classe II)"
          category="mps"
          unit="kA (8/20 µs)"
          normRef="NBR 5419-1:2026, 3.29 / NBR 5419-4:2026, D.1.1"
          meaning="In é o pico 8/20 µs que o DPS Classe II suporta repetidamente em ensaio (define o nível UP nominal); Imáx é o pico único máximo 8/20 µs suportado antes de degradação."
        />
        <TermCard
          id="term-dps-uc-tov"
          symbol={<Katex tex="U_C / \text{TOV}" />}
          title="Tensão máxima de operação contínua (UC) e Sobretensão Temporária (TOV)"
          category="mps"
          unit="V"
          normRef="NBR 5419-1:2026, 3.124 / NBR 5419-4:2026, D.3.3.6"
          meaning="UC é a maior tensão eficaz permanente admissível no modo de proteção. Segundo D.3.3.6, escolher UP excessivamente baixo (associado a UC apertado) torna o DPS vulnerável a sobretensões temporárias (TOV) em redes mal reguladas ou com rompimento de neutro."
        />
        <TermCard
          id="term-dps-up-upf"
          symbol={<Katex tex="U_P / \Delta U / U_{P/F}" />}
          title="Nível de proteção (UP), queda indutiva (ΔU) e proteção efetiva (UP/F)"
          category="mps"
          unit="kV"
          normRef="NBR 5419-4:2026, C.1.10, C.2.1.3–C.2.1.4"
          meaning="UP é a tensão residual nos bornes do DPS; ΔU ≈ 0,1 kV/(kA·m) é a queda nos condutores de ligação (L1+L2+L3) e no OCPD; UP/F é a tensão real entregue à instalação que precisa ser comparada à suportabilidade UW."
        />
      </TermList>

      {/* 6.4 */}
      <SectionHeading
        id="dps-selecao-corrente"
        title="Como dimensionar a corrente do DPS (Divisão 50%/50% e Tabelas E.1–E.2)"
        normRef="NBR 5419-1:2026 (Anexo E, Tab. E.1–E.2) e NBR 5419-4:2026 (Anexo D.3.2)"
      />
      <p>
        Conforme <strong>C.1.12</strong>, a capacidade de corrente do DPS deve ser igual ou superior
        à corrente parcial esperada no ponto de instalação — caso contrário, a tensão nos bornes
        sobe acima de <Katex tex="U_P" /> e o equipamento perde proteção. Na ausência de simulação
        detalhada, o <strong>Anexo D.3.2.1</strong> da Parte 4 e o <strong>Anexo E</strong> da
        Parte 1 adotam a regra prática <strong>50% / 50%</strong> (<Katex tex="k_e = 0{,}5" />):
      </p>
      <ul className="my-4">
        <li>
          <strong>Caso base (1 serviço — linha trifásica + neutro, <Katex tex="n' = 4" /> — D.3.2.1):</strong>{' '}
          50% da corrente total do raio escoa pelo aterramento da estrutura e 50% sai pela linha de
          energia através dos DPS e do condutor PEN/PE. No <strong>NP I</strong> (200 kA), metade
          (100 kA) divide-se pelos 4 condutores, resultando em{' '}
          <strong><Katex tex="I_{\text{imp}} = 25\text{ kA}" /> (10/350 µs) por condutor</strong>{' '}
          (18,75 kA no NP II; 12,5 kA nos NP III–IV — Tabela E.1 da Parte 1).
        </li>
        <li>
          <strong>Múltiplos serviços externos (D.3.2.2):</strong> se existirem 3 serviços metálicos
          conectados (ex.: energia + água metálica + telecom), a parcela na linha de energia reduz-se
          (no exemplo da norma para NP I: <Katex tex="100 / (3 \times 4) = 8{,}3\text{ kA}" /> por
          condutor).
        </li>
        <li>
          <strong>Influência do esquema TN vs. TT (D.3.2.3):</strong> em esquema{' '}
          <strong>TN com neutro multiaterrado</strong>, existe um caminho de menor impedância à
          terra, concentrando maior parcela da corrente no neutro/PEN em comparação a um esquema{' '}
          <strong>TT</strong>.
        </li>
        <li>
          <strong>Linhas blindadas (NBR 5419-1, E.6.2):</strong> quando a linha externa é blindada e
          equipotencializada na entrada, os valores das Tabelas E.1 e E.2 podem ser multiplicados
          por <strong>0,5</strong>.
        </li>
      </ul>

      <DataTable
        id="tab-dps-e1-e2"
        title="Resumo de dimensionamento de corrente por condutor (Tabelas E.1 e E.2 — linhas não blindadas)"
        normRef="NBR 5419-1:2026, Tabelas E.1 e E.2 (pp. 74–75)"
        compact
        headers={['Cenário / Fonte (Onda)', 'Energia BT (NP III–IV / II / I)', 'Linha de Sinal (NP III–IV / II / I)']}
        rows={[
          [<strong>S1 resistivo — estrutura com SPDA (10/350 µs)</strong>, '12,5 / 18,75 / 25 kA', '1,25 / 1,875 / 2,5 kA'],
          [<strong>S3 — impacto direto na linha (10/350 µs)</strong>, '5 / 7,5 / 10 kA', '1 / 1,5 / 2 kA'],
          ['S1 indutivo — laço interno (8/20 µs)', '5 / 7,5 / 10 kA', '5 / 7,5 / 10 kA'],
          ['S4 — descarga próxima à linha (8/20 µs)', '2,5 / 3,75 / 5 kA', '0,3 / 0,45 / 0,6 kA'],
          ['S2 — descarga próxima à estrutura (8/20 µs)', '0,1 / 0,15 / 0,2 kA', '0,1 / 0,15 / 0,2 kA'],
        ]}
        footnote="Para todas as notas a–g (E.1) e a–e (E.2) completas, consulte o Módulo 1. Valores mínimos regulamentares em BT também devem observar a ABNT NBR 5410 (conforme D.3.2.2 Nota e 7.2.2-a)."
      />

      {/* 6.5 */}
      <SectionHeading
        id="dps-instalacao-coordenacao"
        title="Instalação correta, queda ΔU, OCPD e coordenação (Anexo C normativo)"
        normRef="NBR 5419-4:2026, Seções 5.4.2-d, 7.2.2 e Anexo C (C.2.1, C.2.2 e C.3)"
      />
      <p>
        Mais da metade das falhas em campo com DPS corretamente especificados ocorre por{' '}
        <strong>erro de instalação</strong> (cabos de ligação compridos, disjuntor indutivo no ramal
        ou distância &gt; 10 m até a carga). O diagrama abaixo consolida a arquitetura em cascata
        das ZPRs e o circuito de queda de tensão da <strong>Figura C.1</strong>:
      </p>

      <DpsArchitectureDiagram />

      <DpsLoopDiagram />

      <DataTable
        id="tab-dps-c219"
        title="Condições normativas obrigatórias de proteção de tensão (C.2.1.9)"
        normRef="NBR 5419-4:2026, Anexo C (Normativo), item C.2.1.9 (p. 87)"
        compact
        headers={['Condição', 'Comprimento / Criticidade do circuito (DPS → Equipamento)', 'Critério obrigatório']}
        rows={[
          [<strong>a)</strong>, 'Comprimento do circuito desprezível (DPS junto aos bornes)', <strong><Katex tex="U_{P/F} \le U_W" /></strong>],
          [<strong>b)</strong>, 'Comprimento do circuito ≤ 10 m (sistema não crítico)', <strong><Katex tex="U_{P/F} \le 0{,}8 \cdot U_W" /></strong>],
          [<strong>c) NOVO 2026</strong>, 'Comprimento ≤ 10 m E sistema interno CRÍTICO (NBR 5419-2)', <strong><Katex tex="U_{P/F} \le 0{,}5 \cdot U_W" /></strong>],
          [<strong>d)</strong>, 'Comprimento > 10 m (oscilação/reflexão pode elevar tensão a até 2·UP/F — C.2.1.6)', 'Instalar DPS adicional próximo ao equipamento OU usar DPS de duas portas na origem com cabos blindados / vivos+PE no mesmo conduto.'],
        ]}
        footnote="Proteção de retaguarda (C.2.1.3 Nota 3): preferir FUSÍVEL no ramal do DPS (DP2) para diminuir ΔU em comparação a disjuntores termomagnéticos. Em sistemas com estágios em cascata (C.3.4), a coordenação energética deve seguir informações do fabricante conforme IEC 61643-12 (energia) e IEC 61643-22 (sinal)."
      />

      <Callout
        variant="nota"
        title="Esquemas de ligação (TN-C, TN-S, TT, IT) e proteção de retaguarda — remissão normativa"
        normRef="NBR 5419-4:2026, Seção 7.2.2 e Anexo C, item C.2.1.7"
      >
        <p>
          A ABNT NBR 5419-4:2026 estabelece os requisitos de ZPR, <Katex tex="I_{\text{imp}}/I_n" />,
          seções mínimas (Tabela 1) e proteção efetiva <Katex tex="U_{P/F}" />, e{' '}
          <strong>delega expressamente</strong> em <strong>7.2.2-a)</strong> e{' '}
          <strong>C.2.1.7</strong> o detalhamento das configurações de conexão nos esquemas TN-C,
          TN-S, TT e IT (ex.: conexões CT1 / CT2) e o dimensionamento dos dispositivos de proteção
          contra sobrecorrente (OCPD) para a <strong>ABNT NBR 5410</strong> e a{' '}
          <strong>IEC 61643-12</strong>.
        </p>
      </Callout>

      <Callout
        variant="atencao"
        title="Equipamentos ligados a dois serviços (Energia + Sinal) — Regra C.2.2"
        normRef="NBR 5419-4:2026, Anexo C, item C.2.2 e Figura C.2 (pp. 87–88)"
      >
        <p>
          Equipamentos alimentados simultaneamente por energia elétrica e por cabos metálicos de
          dados/telecomunicações (ex.: servidores, CLPs, CFTV, centrais de alarme, inversores FV)
          <strong> não podem</strong> ter seus serviços aterrados em pontos distintos do sistema de
          aterramento, salvo se: (1) os pontos forem equipotencializados em malha densa (~1 m × 1 m
          nas fundações); (2) os cabos correrem em blindagem/duto metálico aterrado nas duas pontas;
          ou (3) for instalado um <strong>DPS multifunção</strong> entre as portas de energia e
          sinal capaz de suportar os estresses de <Katex tex="S_1" /> e <Katex tex="S_3" />.
        </p>
      </Callout>

      {/* 6.6 */}
      <SectionHeading
        id="dps-sinal-fv"
        title="DPS para linhas de sinal/telecom e sistemas fotovoltaicos (CC)"
        normRef="NBR 5419-4:2026, Seção 7.2, Anexo A.2.3 e Anexo C"
      />
      <TermList columns={2}>
        <TermCard
          id="term-dps-sinal"
          symbol="Sinal / ETI"
          title="DPS para linhas de telecomunicações, dados e automação"
          category="mps"
          normRef="NBR 5419-4:2026, 7.2.1-b, 7.2.2-b e A.2.3"
          meaning="Ensaiados conforme IEC 61643-21 e selecionados/instalados conforme IEC 61643-22. Devem respeitar a suportabilidade de impulso das portas ETI (A.2.3): UW = 1,5 kV (modo comum e diferencial) para portas ligadas a linhas externas e UW = 1,0 kV para linhas internas não blindadas."
          whenApplies="Observar características construtivas da conexão à equipotencialização (Tab. 1 Nota b) e compatibilidade com a frequência/taxa de dados do protocolo (Ethernet, RS-485, coaxial, 4–20 mA)."
        />
        <TermCard
          id="term-dps-fv"
          symbol="FV (CC)"
          title="DPS para sistemas de geração fotovoltaica (NOVIDADE 2026)"
          category="mps"
          normRef="NBR 5419-1 (Seção 2) e NBR 5419-4:2026 (7.2.1-c, 7.2.2-c)"
          meaning="A edição 2026 incorpora formalmente a ABNT NBR IEC 61643-31 (ensaios de DPS específicos para corrente contínua fotovoltaica) e a ABNT NBR IEC 61643-32 (seleção e aplicação em sistemas FV). Lado CC exige DPS próprios para arco em corrente contínua e tensão UCPV compatível com Voc corrigida à temperatura mínima."
          whenApplies="Quando módulos FV estão na cobertura e não é possível manter a distância de segurança s em relação ao SPDA, impõe-se equipotencialização + DPS CC Classe I (correntes calculadas por NBR 5419-1, E.2.4)."
        />
      </TermList>

      {/* 6.7 */}
      <SectionHeading
        id="dps-calc-interativa"
        title="Calculadora interativa: Coordenação de tensão de DPS (UP/F vs. UW)"
        normRef="NBR 5419-4:2026, Anexo C (Normativo)"
      />
      <DpsCoordinationCalc />
    </article>
  )
}
