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
          Análise de Risco e Frequência de Danos
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Passo a passo completo da metodologia probabilística da Parte 2: definição de zonas de
          estudo (<Katex tex="Z_S" />), coleta obrigatória de <Katex tex="N_G" /> (Anexo F), áreas
          de exposição (<Katex tex="A_D, A_M, A_L, A_I" />), eventos anuais, todos os fatores de
          probabilidade (<Katex tex="P_A" /> a <Katex tex="P_Z" />) e perda (<Katex tex="L_A" /> a{' '}
          <Katex tex="L_Z" />), composição de <Katex tex="R_1, R_3, F" /> e <Katex tex="R_4" /> e
          processo iterativo de proteção.
        </p>
      </header>

      {/* 2.1 */}
      <SectionHeading
        id="estrutura-zonas"
        title="Definição da estrutura, linhas entrantes e zonas de estudo (ZS)"
        normRef="NBR 5419-2:2026, Seções 3, 5.1, 6.2 e Anexo A.2.2"
      />
      <p>
        A análise inicia-se delimitando com exatidão a <strong>estrutura a proteger</strong>, todas
        as <strong>linhas entrantes</strong> (energia elétrica em BT/AT, telecomunicações, dados,
        CFTV externo, automação e tubulações metálicas de água/gás) e quaisquer{' '}
        <strong>estruturas adjacentes</strong> interligadas por essas linhas (que contribuem com{' '}
        <Katex tex="N_{DJ}" />).
      </p>
      <p className="mt-3">
        Na edição 2026, a norma formaliza o particionamento da edificação em{' '}
        <strong>zonas de estudo (<Katex tex="Z_S" />)</strong> (Seção 6.2). Uma estrutura pode ser
        tratada como zona única (conservadoramente adotando os piores parâmetros em toda a
        edificação) ou dividida em múltiplas zonas <Katex tex="Z_S" /> sempre que houver variação
        significativa de:
      </p>
      <ul className="my-4">
        <li>
          <strong>Tipo de piso ou superfície</strong> (altera o fator de redução{' '}
          <Katex tex="r_t" /> para choque elétrico, Tabela C.3);
        </li>
        <li>
          <strong>Compartimentação contra incêndio</strong> ou variação de carga de incêndio /
          proteção ativa (altera <Katex tex="r_f" /> e <Katex tex="r_p" />, Tabelas C.4 e C.5);
        </li>
        <li>
          <strong>Blindagem espacial</strong> ou existência de salas técnicas/blindadas (altera{' '}
          <Katex tex="K_{S1}, K_{S2}" /> e define fronteiras de ZPR);
        </li>
        <li>
          <strong>Ocupação de pessoas e tempo de permanência</strong> (<Katex tex="n_z / n_t" /> e{' '}
          <Katex tex="t_z / 8\,760" />) ou presença de sistemas internos distintos (altera{' '}
          <Katex tex="L_O, U_W" /> e <Katex tex="P_{SPD}" />).
        </li>
      </ul>
      <p>
        Analogamente, uma linha entrante que muda de característica ao longo do trajeto (por exemplo,
        parte aérea rural e parte enterrada urbana) é subdividida em{' '}
        <strong>seções de linha (<Katex tex="S_L" />)</strong>, somando-se o número de eventos de
        cada seção e aplicando os parâmetros correspondentes.
      </p>

      <Callout
        variant="nota"
        title="Quando é permitido analisar apenas parte de uma estrutura?"
        normRef="NBR 5419-2:2026, Anexo A.2.2.1"
      >
        <p>
          Uma fração da edificação (como uma loja em centro comercial ou um galpão geminado) só pode
          ser avaliada separadamente se atender <strong>simultaneamente a 4 condições</strong>: (1)
          ocupar um volume vertical separado completo da fundação à cobertura; (2) não possuir risco
          de explosão; (3) ser separada das demais partes por paredes corta-fogo com tempo requerido
          de resistência ao fogo <strong>TRRF ≥ 120 min</strong> (ou proteção equivalente); e (4)
          todas as linhas elétricas/sinais compartilhadas com outras partes possuírem{' '}
          <strong>DPS</strong> no ponto de entrada da fração analisada.
        </p>
      </Callout>

      {/* 2.2 */}
      <SectionHeading
        id="densidade-ng"
        title="Coleta de NG — Densidade de descargas atmosféricas (Anexo F)"
        normRef="NBR 5419-2:2026, A.1.3 e Anexo F (Normativo)"
      />
      <p>
        A grandeza climática de entrada de toda a Parte 2 é a{' '}
        <strong>densidade de descargas atmosféricas para a terra (<Katex tex="N_G" />)</strong>,
        expressa em <Katex tex="\text{raios}/(\text{km}^2\cdot\text{ano})" />. Na edição 2026, o{' '}
        <strong>Anexo F é normativo e obrigatório</strong> (A.1.3 e F.1.1): <em>apenas</em> os
        valores tabelados na <strong>Tabela F.1</strong> podem ser empregados em projetos e
        memoriais no Brasil.
      </p>
      <p className="mt-3">
        A base foi produzida pelo <strong>DISSM/INPE em parceria com a UFMT</strong>, integrando
        dados orbitais do sensor LIS/TRMM (1998–2013) com a rede de sensores em solo Brasil DAT
        (2018–2022) sobre grade interpolada IDW de <Katex tex="12{,}5 \times 12{,}5\text{ km}" />{' '}
        cruzada com os polígonos municipais do IBGE (2021), discretizada em{' '}
        <strong>16 classes pares de 2 a 32 raios/(km²·ano)</strong> (além de 0 para Fernando de
        Noronha/PE).
      </p>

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
            Exibindo amostra verificada de 40 capitais e polos regionais extraída diretamente da
            Tabela F.1. Para qualquer outro dos 5.570 municípios brasileiros, consulte a lista
            completa em <strong>ABNT NBR 5419-2:2026, Anexo F, Tabela F.1 (pp. 82–256)</strong>.
          </p>
        </div>
      </div>

      {/* 2.3 */}
      <SectionHeading
        id="areas-eventos"
        title="Áreas de exposição equivalente (AD, AM, AL, AI) e eventos anuais"
        normRef="NBR 5419-2:2026, Anexo A (Eq. A.1–A.10, Tab. A.1–A.4)"
      />
      <p>
        Fisicamente, uma estrutura mais alta atrai descargas que cairiam no solo ao seu redor num
        raio aproximado igual a <Katex tex="3H" /> (inclinação 1:3 a partir do perímetro da
        cobertura). A área projetada no plano horizontal resultante dessa atração é a{' '}
        <strong>área de exposição equivalente</strong>, convertida em eventos anuais multiplicando-se
        por <Katex tex="N_G \cdot 10^{-6}" /> (pois <Katex tex="1\text{ km}^2 = 10^6\text{ m}^2" />)
        e pelos fatores de entorno:
      </p>

      <Katex
        block
        tex="\begin{aligned}
A_D &= L \cdot W + 2(3H)(L + W) + \pi(3H)^2 \quad [\text{m}^2] && \text{(Eq. A.1)} \\[4pt]
A'_D &= \pi(3H_P)^2 \quad \text{(saliência de altura } H_P\text{; adotar } \max(A_{D\text{Mín}},\,A'_D)\text{)} && \text{(Eq. A.2)} \\[4pt]
N_D &= N_G \cdot A_D \cdot C_D \cdot 10^{-6} \qquad \text{e} \qquad N_{DJ} = N_G \cdot A_{DJ} \cdot C_{DJ} \cdot C_T \cdot 10^{-6} && \text{(Eq. A.3 e A.4)} \\[4pt]
A_M &= 2 \cdot 500 \cdot (L + W) + \pi \cdot 500^2 \quad [\text{m}^2], \qquad N_M = N_G \cdot A_M \cdot 10^{-6} && \text{(Eq. A.5 e A.6)} \\[4pt]
A_L &= 40 \cdot L_L \quad [\text{m}^2], \qquad N_L = N_G \cdot A_L \cdot C_I \cdot C_E \cdot C_T \cdot 10^{-6} && \text{(Eq. A.7 e A.8)} \\[4pt]
A_I &= 4\,000 \cdot L_L \quad [\text{m}^2], \qquad N_I = N_G \cdot A_I \cdot C_I \cdot C_E \cdot C_T \cdot 10^{-6} && \text{(Eq. A.9 e A.10)}
\end{aligned}"
        label="Equações A.1 a A.10 — NBR 5419-2:2026, Anexo A"
      />

      <Callout variant="dica" title="Comprimento da linha LL e linhas enterradas em solo resistivo" normRef="NBR 5419-2:2026, A.4 e Tab. A.2 Nota 1">
        <p>
          Quando o comprimento real <Katex tex="L_L" /> da linha externa até o primeiro nó de
          derivação/transformador for desconhecido, adota-se o valor padrão{' '}
          <strong><Katex tex="L_L = 1\,000\text{ m}" /></strong> (A.4). Para linhas subterrâneas em
          solos com resistividade elevada (<Katex tex="\rho > 400\ \Omega\cdot\text{m}" />), a Nota
          1 da Tabela A.2 indica considerar o aumento da área de captação da linha enterrada (
          <Katex tex="A_L = 0{,}6\sqrt{\rho}\cdot L_L" />).
        </p>
      </Callout>

      <DataTable
        title="Tabelas A.1 a A.4 — Fatores de localização (CD), instalação (CI), tipo (CT) e ambiente (CE)"
        normRef="NBR 5419-2:2026, Tabelas A.1, A.2, A.3 e A.4 (pp. 46–50)"
        compact
        headers={['Tabela / Fator', 'Condição física / ambiental', 'Valor']}
        rows={[
          [<strong>Tab. A.1 — CD, CDJ</strong>, 'Estrutura cercada por objetos significativamente mais altos', <strong>0,25</strong>],
          ['(Localização)', 'Estrutura cercada por objetos da mesma altura ou ligeiramente mais baixos', <strong>0,5</strong>],
          ['', 'Estrutura isolada: nenhum outro objeto nas vizinhanças (distância > 3H)', <strong>1</strong>],
          ['', 'Estrutura isolada no topo de uma colina ou monte', <strong>2</strong>],
          [<strong>Tab. A.2 — CI</strong>, 'Linha aérea', <strong>1</strong>],
          ['(Instalação da linha)', 'Linha enterrada', <strong>0,5</strong>],
          ['', 'Linha enterrada correndo inteiramente dentro de eletrodo de aterramento em malha (5419-4, 5.2)', <strong>0,01</strong>],
          [<strong>Tab. A.3 — CT</strong>, 'Linha de energia em baixa tensão (BT), telecomunicações ou dados', <strong>1</strong>],
          ['(Tipo de linha)', 'Linha de energia em alta tensão (AT) com transformador AT/BT de enrolamentos separados', <strong>0,2</strong>],
          [<strong>Tab. A.4 — CE</strong>, 'Rural', <strong>1</strong>],
          ['(Fator ambiental)', 'Suburbano', <strong>0,5</strong>],
          ['', 'Urbano', <strong>0,1</strong>],
          ['', 'Urbano com estruturas mais altas que 20 m', <strong>0,01</strong>],
        ]}
      />

      <SectionHeading
        id="calc-areas"
        level={3}
        title="Calculadora interativa: Áreas de exposição e eventos perigosos"
        normRef="NBR 5419-2:2026, Anexo A"
      />
      <ExposureAreaCalc />

      {/* 2.4 */}
      <SectionHeading
        id="fatores-probabilidade"
        title="Fatores de probabilidade de dano (PA, PB, PC, PM, PU, PV, PW, PZ)"
        normRef="NBR 5419-2:2026, Anexo B (Eq. B.1–B.11, Tab. B.1–B.9)"
      />
      <p>
        Dado que um evento perigoso ocorreu (<Katex tex="N_X" />), o fator{' '}
        <strong><Katex tex="P_X" /></strong> expressa a probabilidade condicional (entre 0 e 1) de
        que esse evento efetivamente cause dano físico, choque elétrico ou falha de sistema interno.
        É diretamente sobre os fatores <Katex tex="P_X" /> que atuam o SPDA, os DPS, a blindagem e o
        roteamento de cabos:
      </p>

      <Katex
        block
        tex="\begin{aligned}
P_A &= P_{TA} \cdot P_B && \text{(Eq. B.1 — Choque por } S_1\text{)} \\
P_B &= \text{Tabela B.2} && \text{(Dano físico por } S_1\text{)} \\
P_C &= P_{SPD} \cdot C_{LD} && \text{(Eq. B.2 — Falha interna por } S_1\text{)} \\
P_M &= P_{SPD} \cdot P_{MS}, \quad P_{MS} = (K_{S1} \cdot K_{S2} \cdot K_{S3} \cdot K_{S4})^2 && \text{(Eq. B.3 e B.4 — Falha interna por } S_2\text{)} \\
P_U &= P_{TU} \cdot P_{EB} \cdot P_{LD} \cdot C_{LD} && \text{(Eq. B.8 — Choque por } S_3\text{)} \\
P_V &= P_{EB} \cdot P_{LD} \cdot C_{LD} && \text{(Eq. B.9 — Dano físico por } S_3\text{)} \\
P_W &= P_{SPD} \cdot P_{LD} \cdot C_{LD} && \text{(Eq. B.10 — Falha interna por } S_3\text{)} \\
P_Z &= P_{SPD} \cdot P_{LI} \cdot C_{LI} && \text{(Eq. B.11 — Falha interna por } S_4\text{)}
\end{aligned}"
        label="Equações B.1 a B.11 — NBR 5419-2:2026, Anexo B"
      />

      <p>
        Quando uma zona contém <strong>mais de um sistema interno</strong> (por exemplo, energia +
        dados + alarme), a probabilidade combinada de ao menos um sistema falhar é calculada pelas
        Equações 12 e 13 da Seção 6.6:
      </p>
      <Katex
        block
        tex="P_C = 1 - \prod_{i}(1 - P_{Ci}) \qquad \text{e} \qquad P_M = 1 - \prod_{i}(1 - P_{Mi})"
        label="Equações 12 e 13 — NBR 5419-2:2026, Seção 6.6"
      />

      <DataTable
        title="Tabelas B.1 e B.2 — Probabilidades PTA (toque/passo em S1) e PB (classe de SPDA)"
        normRef="NBR 5419-2:2026, Tabelas B.1 e B.2 (pp. 51–52)"
        compact
        headers={['Fator', 'Medida de proteção adotada', 'Valor']}
        rows={[
          [<strong>PTA (Tab. B.1)</strong>, 'Nenhuma medida de proteção', '1'],
          ['', 'Avisos de alerta visíveis', <Katex key="pta1" tex="10^{-1}" />],
          ['', 'Isolação elétrica de partes expostas (ex.: ≥ 3 mm XLPE — somente tensão de toque)', <Katex key="pta2" tex="10^{-2}" />],
          ['', 'Equipotencialização efetiva do solo (malha — somente tensão de passo)', <Katex key="pta3" tex="10^{-2}" />],
          ['', 'Estrutura metálica contínua ou concreto armado atuando como descida natural', <Katex key="pta4" tex="10^{-3}" />],
          ['', 'Restrições físicas fixas (impedindo aproximação dentro de 3 m — toque e passo)', '0'],
          [<strong>PB (Tab. B.2)</strong>, 'Estrutura não protegida por SPDA', '1'],
          ['', 'SPDA Classe IV (NP IV)', '0,2'],
          ['', 'SPDA Classe III (NP III)', '0,1'],
          ['', 'SPDA Classe II (NP II)', '0,05'],
          ['', 'SPDA Classe I (NP I)', '0,02'],
          ['', 'Captação NP I + estrutura metálica ou concreto armado contínuo como descida natural (5419-3, 8.1.2-b)', '0,01'],
          ['', 'Cobertura metálica natural (com proteção de saliências) + estrutura metálica/concreto armado contínuo', '0,001'],
        ]}
        footnote="Se mais de uma medida de PTA (Tab. B.1) for adotada, o valor resultante é o produto dos fatores individuais (B.2.2)."
      />

      <DataTable
        title="Tabelas B.3, B.6 e B.7 — PSPD (DPS coordenado), PTU (toque em S3) e PEB (equipotencialização S3)"
        normRef="NBR 5419-2:2026, Tabelas B.3, B.6 e B.7 (pp. 53, 58–59)"
        compact
        headers={['Nível / Medida', 'PSPD (Tab. B.3)', 'PEB (Tab. B.7 — DPS Cl. I na entrada)', 'PTU (Tab. B.6)']}
        rows={[
          ['Nenhuma medida / Sem DPS coordenado', '1', '1', 'Nenhuma: 1'],
          ['Projetado para NP III ou IV', '0,05', '0,05', 'Avisos de alerta: 10⁻¹'],
          ['Projetado para NP II', '0,02', '0,02', 'Isolação elétrica: 10⁻²'],
          ['Projetado para NP I', '0,01', '0,01', 'Restrições físicas: 0'],
          ['Características melhores que NP I (maior suportabilidade)', '0,005 a 0,001', '0,005 a 0,001', '—'],
        ]}
      />

      <DataTable
        title="Tabela B.4 — Fatores CLD e CLI conforme blindagem, aterramento e interface das linhas"
        normRef="NBR 5419-2:2026, Tabela B.4 (p. 54)"
        compact
        headers={['Tipo de linha externa', 'Condição de conexão na entrada', 'CLD', 'CLI']}
        rows={[
          ['Linha aérea não blindada', 'Indefinida', '1', '1'],
          ['Linha enterrada não blindada', 'Indefinida', '1', '1'],
          ['Linha de energia com neutro multiaterrado', 'Nenhuma', '1', '0,2'],
          ['Linha enterrada blindada (energia ou sinal)', 'Blindagem NÃO interligada ao mesmo barramento do equip.', '1', '0,3'],
          ['Linha aérea blindada (energia ou sinal)', 'Blindagem NÃO interligada ao mesmo barramento do equip.', '1', '0,1'],
          ['Linha aérea ou enterrada blindada', 'Blindagem interligada ao mesmo barramento equipotencial', '1', '0'],
          ['Cabo de proteção contra raios ou em duto metálico', 'Blindagem interligada ao mesmo barramento equipotencial', '0', '0'],
          ['Nenhuma linha externa (ou fibra óptica dielétrica)', 'Sem conexão condutiva externa', '0', '0'],
          ['Qualquer tipo com interface isolante (5419-4)', 'Interface isolante na entrada', '0ᵃ', '0ᵃ'],
        ]}
        footnote="Nota B.4.4: Ao avaliar PC (descarga direta na estrutura S1), para sistemas internos não blindados sem interface isolante, adota-se CLD = 1 mesmo se a linha externa for blindada. Nota a: Interfaces isolantes reduzem PC, PV, PW e PZ conforme sua tensão suportável de impulso."
      />

      <p>
        Para os fatores de blindagem e roteamento que compõem{' '}
        <Katex tex="P_{MS} = (K_{S1} K_{S2} K_{S3} K_{S4})^2" /> (Eq. B.4):
      </p>
      <ul className="my-3">
        <li>
          <strong><Katex tex="K_{S1} = 0{,}12 \cdot w_{m1}" /></strong> (Eq. B.5) e{' '}
          <strong><Katex tex="K_{S2} = 0{,}12 \cdot w_{m2}" /></strong> (Eq. B.6), limitados ao
          máximo de <Katex tex="1" />. Para blindagens metálicas contínuas com espessura{' '}
          <Katex tex="\ge 0{,}1\text{ mm}" />, adota-se <Katex tex="10^{-4}" />. Se houver rede de
          equipotencialização em malha interna, <Katex tex="K_{S1}, K_{S2}" /> podem ser reduzidos à
          metade; se equipamentos ficarem próximos à blindagem (entre <Katex tex="0{,}1\,w_m" /> e{' '}
          <Katex tex="0{,}2\,w_m" />), dobram-se os valores (até 1).
        </li>
        <li>
          <strong><Katex tex="K_{S3}" /></strong> depende da área dos laços da fiação interna
          (Tabela B.5 abaixo, válida para circuito típico de 100 m e escalável proporcionalmente).
        </li>
        <li>
          <strong><Katex tex="K_{S4} = 1 / U_W" /></strong> (Eq. B.7), com <Katex tex="U_W" /> em kV
          (menor suportabilidade da zona), limitado ao máximo de <Katex tex="1" />.
        </li>
        <li>
          Se o sistema utilizar <strong>transformador isolador com blindagem aterrada</strong> ou{' '}
          <strong>cabos de fibra óptica / optoacopladores</strong>, admite-se{' '}
          <Katex tex="P_{MS} = 0" /> (B.4.11).
        </li>
      </ul>

      <DataTable
        title="Tabela B.5 — Fator KS3 conforme fiação interna e área de laço (referência 100 m)"
        normRef="NBR 5419-2:2026, Tabela B.5 (p. 57)"
        compact
        headers={['Tipo de fiação interna', 'Área típica de laço / espaçamento', 'KS3']}
        rows={[
          ['Cabo não blindado — sem preocupação de roteamento', 'Laços da ordem de 50 m²', <strong>1</strong>],
          ['Cabo não blindado — roteamento evitando grandes laços', 'Laços ~25 m² (espaç. ≤ 0,25 m)', <strong>0,5</strong>],
          ['Cabo não blindado — roteamento evitando laços médios', 'Laços ~10 m² (espaç. ≤ 0,10 m)', <strong>0,2</strong>],
          ['Cabo não blindado — condutores no mesmo cabo / sem laços', 'Laços ~0,5 m² (espaç. ≤ 0,005 m)', <strong>0,01</strong>],
          ['Cabos blindados ou em eletrodutos metálicos contínuos', 'Blindagem/eletroduto equipotencializado nas duas extremidades', <strong>0,0001</strong>],
        ]}
      />

      <SectionHeading
        id="calc-pms"
        level={3}
        title="Calculadora interativa: Blindagem, roteamento e probabilidade PM"
        normRef="NBR 5419-2:2026, Eq. B.3–B.7"
      />
      <PmsCalculator />

      <DataTable
        title="Tabelas B.8 e B.9 — Fatores PLD (descarga na linha S3) e PLI (próxima à linha S4)"
        normRef="NBR 5419-2:2026, Tabelas B.8 e B.9 (pp. 60–61)"
        compact
        headers={['Parâmetro / Condição', '0,35 kV', '0,5 kV', '1 kV', '1,5 kV', '2,5 kV', '4 kV', '6 kV']}
        rows={[
          [<strong>PLD — Não blindada ou não interligada</strong>, '1', '1', '1', '1', '1', '1', '1'],
          [<strong>PLD — Blindada (5 &lt; RS ≤ 20 Ω/km)</strong>, '1', '1', '1', '1', '0,95', '0,9', '0,8'],
          [<strong>PLD — Blindada (1 &lt; RS ≤ 5 Ω/km)</strong>, '1', '1', '0,9', '0,8', '0,6', '0,3', '0,1'],
          [<strong>PLD — Blindada (RS ≤ 1 Ω/km)*</strong>, '1', '0,85', '0,6', '0,4', '0,2', '0,04', '0,02'],
          [<strong>PLI — Linha de Energia (Tab. B.9)</strong>, '—', '—', '1', '0,6', '0,3', '0,16', '0,1'],
          [<strong>PLI — Linha de Sinal / Dados (Tab. B.9)</strong>, '—', '—', '1', '0,5', '0,2', '0,08', '0,04'],
        ]}
        footnote="*Na impressão da Tabela B.8 da NBR 5419-2:2026 aparece a grafia 'RS ≤ 20 ≤ 1', correspondendo à faixa de menor resistência de blindagem RS ≤ 1 Ω/km."
      />

      {/* 2.5 */}
      <SectionHeading
        id="fatores-perda"
        title="Fatores de perda (LA a LZ) e o novo fator estrutural rS"
        normRef="NBR 5419-2:2026, Anexo C (Tabelas C.1 a C.9)"
      />
      <p>
        Os fatores de perda <Katex tex="L_X" /> representam a fração média relativa de perda
        resultante de um dano específico. Para perda de vida humana (<Katex tex="L_1" />), a edição
        2026 introduz o fator estrutural <strong><Katex tex="r_S" /></strong> (Tabela C.7),
        penalizando em dobro estruturas construtivamente simples (madeira ou alvenaria simples sem
        armação) em relação a estruturas robustas (aço ou concreto armado):
      </p>

      <Katex
        block
        tex="\begin{aligned}
L_A = L_U &= r_t \cdot L_T \cdot \frac{n_z}{n_t} \cdot \frac{t_z}{8\,760} \cdot r_s && \text{(Eq. C.1 e C.2)} \\[4pt]
L_B = L_V &= r_p \cdot r_f \cdot h_z \cdot L_F \cdot \frac{n_z}{n_t} \cdot \frac{t_z}{8\,760} \cdot r_s && \text{(Eq. C.3)} \\[4pt]
L_C = L_M = L_W = L_Z &= L_O \cdot \frac{n_z}{n_t} \cdot \frac{t_z}{8\,760} \cdot r_s && \text{(Eq. C.4)} \\[4pt]
L_{B3} = L_{V3} &= r_p \cdot r_f \cdot L_{F3} \cdot \frac{c_z}{c_t} \quad (\text{Patrimônio cultural } L_3\text{, } L_{F3} = 10^{-1}) && \text{(Eq. C.7)}
\end{aligned}"
        label="Equações C.1 a C.4 e C.7 — NBR 5419-2:2026, Anexo C (Tabelas C.1 e C.8)"
      />

      <DataTable
        title="Tabela C.2 — Valores típicos médios de LT, LF e LO para perda de vida humana (L1)"
        normRef="NBR 5419-2:2026, Tabela C.2 (p. 63)"
        compact
        headers={['Tipo de dano', 'Tipo de estrutura / ocupação', 'Parâmetro', 'Valor típico']}
        rows={[
          ['D1 (Choque elétrico)', 'Todos os tipos de estruturas', <strong>LT</strong>, <Katex key="lt" tex="10^{-2}" />],
          ['D2 (Danos físicos)', 'Risco de explosão', <strong>LF</strong>, <Katex key="lf1" tex="10^{-1}" />],
          ['D2 (Danos físicos)', 'Hospital, hotel, escola, edifício cívico', <strong>LF</strong>, <Katex key="lf2" tex="10^{-1}" />],
          ['D2 (Danos físicos)', 'Entretenimento público, igreja, museu', <strong>LF</strong>, <Katex key="lf3" tex="5 \times 10^{-2}" />],
          ['D2 (Danos físicos)', 'Industrial, comercial', <strong>LF</strong>, <Katex key="lf4" tex="2 \times 10^{-2}" />],
          ['D2 (Danos físicos)', 'Outros (ex.: residencial)', <strong>LF</strong>, <Katex key="lf5" tex="10^{-2}" />],
          ['D3 (Sistemas internos)', 'Risco de explosão', <strong>LO</strong>, <Katex key="lo1" tex="10^{-1}" />],
          ['D3 (Sistemas internos)', 'UTI e bloco cirúrgico de hospital', <strong>LO</strong>, <Katex key="lo2" tex="10^{-2}" />],
          ['D3 (Sistemas internos)', 'Outras partes de hospital', <strong>LO</strong>, <Katex key="lo3" tex="10^{-3}" />],
        ]}
      />

      <DataTable
        title="Tabelas C.3 a C.7 — Fatores de redução rt, rp, rf, aumento hz e fator estrutural rS (2026)"
        normRef="NBR 5419-2:2026, Tabelas C.3, C.4, C.5, C.6 e C.7 (pp. 64–66)"
        compact
        headers={['Tabela / Fator', 'Característica da zona / estrutura', 'Valor']}
        rows={[
          [<strong>Tab. C.3 — rt</strong>, 'Agrícola, terra, concreto (resistência de contato ≤ 1 kΩ)', <Katex key="rt1" tex="10^{-2}" />],
          ['(Superfície / piso)', 'Mármore, cerâmica (1 a 10 kΩ)', <Katex key="rt2" tex="10^{-3}" />],
          ['', 'Brita, tapete, carpete (10 a 100 kΩ)', <Katex key="rt3" tex="10^{-4}" />],
          ['', 'Asfalto, linóleo, madeira (≥ 100 kΩ)', <Katex key="rt4" tex="10^{-5}" />],
          [<strong>Tab. C.4 — rp</strong>, 'Nenhuma providência OU estrutura com risco de explosão', <strong>1</strong>],
          ['(Combate a incêndio)', 'Extintores, instalações fixas manuais, alarme manual, hidrantes, compartimentação ou rotas de escape', <strong>0,5</strong>],
          ['', 'Instalações fixas automáticas ou alarme automático (protegidos contra surtos + brigada)', <strong>0,2</strong>],
          [<strong>Tab. C.5 — rf</strong>, 'Explosão: Zonas 0, 20 ou explosivos sólidos', <strong>1</strong>],
          ['(Risco de explosão', 'Explosão: Zonas 1 ou 21', <Katex key="rf1" tex="10^{-1}" />],
          ['ou incêndio)', 'Explosão: Zonas 2 ou 22', <Katex key="rf2" tex="10^{-3}" />],
          ['', 'Incêndio ALTO (carga q ≥ 800 MJ/m² ou estrutura/cobertura combustível)', <Katex key="rf3" tex="10^{-1}" />],
          ['', 'Incêndio NORMAL (400 ≤ q < 800 MJ/m²)', <Katex key="rf4" tex="10^{-2}" />],
          ['', 'Incêndio BAIXO (q < 400 MJ/m²)', <Katex key="rf5" tex="10^{-3}" />],
          ['', 'Nenhum risco de incêndio ou explosão', <strong>0</strong>],
          [<strong>Tab. C.6 — hz</strong>, 'Nenhum perigo especial', <strong>1</strong>],
          ['(Perigo especial /', 'Baixo nível de pânico (≤ 2 pavimentos e ≤ 100 pessoas)', <strong>2</strong>],
          ['pânico)', 'Médio nível de pânico (entre 100 e 1 000 pessoas)', <strong>5</strong>],
          ['', 'Dificuldade de evacuação (hospitais, pessoas imobilizadas)', <strong>5</strong>],
          ['', 'Alto nível de pânico (> 1 000 pessoas)', <strong>10</strong>],
          [<strong>Tab. C.7 — rS (NOVO)</strong>, 'Estrutura simples (madeira ou alvenaria simples)', <strong>2</strong>],
          ['(Fator estrutural)', 'Estrutura robusta (estrutura metálica ou concreto armado)', <strong>1</strong>],
        ]}
      />

      {/* 2.6 */}
      <SectionHeading
        id="composicao-riscos"
        title="Composição de R1, R3, Frequência F e R4 (informativo)"
        normRef="NBR 5419-2:2026, Seções 4.3, 6, 7 e Anexo D"
      />
      <p>
        Cada componente individual de risco segue a estrutura canônica{' '}
        <Katex tex="R_X = N_X \cdot P_X \cdot L_X" /> (Seção 6, Eq. 3 a 11), enquanto cada
        componente da <strong>Frequência de Danos <Katex tex="F" /></strong> (que substitui o antigo{' '}
        <Katex tex="R_2" />) mede o número esperado de falhas por ano{' '}
        <Katex tex="F_X = N_X \cdot P_X" /> (Seção 7, Eq. 14 a 18):
      </p>

      <Katex
        block
        tex="\begin{aligned}
R_1 &= R_{A1} + R_{B1} + R_{C1}^* + R_{M1}^* + R_{U1} + R_{V1} + R_{W1}^* + R_{Z1}^* && \text{(Eq. 1 — Vida humana)} \\[4pt]
R_3 &= R_{B3} + R_{V3} && \text{(Eq. 2 — Patrimônio cultural)} \\[4pt]
F &= F_B^{**} + F_C + F_M + F_V + F_W + F_Z && \text{(Eq. 14 — Frequência de danos)} \\[4pt]
R_4 &= R_{A4}^{\dagger} + R_{B4} + R_{C4} + R_{M4} + R_{U4}^{\dagger} + R_{V4} + R_{W4} + R_{Z4} && \text{(Anexo D informativo — Econômico)}
\end{aligned}"
        label="Composição dos Riscos e Frequência de Danos — NBR 5419-2:2026"
      />

      <DataTable
        title="Mapa completo das equações de componentes de Risco (Tab. 6) e Frequência F (Tab. 7)"
        normRef="NBR 5419-2:2026, Tabelas 2, 6 e 7 (pp. 25, 34 e 39)"
        compact
        headers={['Fonte', 'Dano', 'Componente de Risco RX', 'Componente de Frequência FX']}
        rows={[
          ['S1 (estrutura)', 'D1 (choque)', <Katex key="ra" tex="R_A = N_D \cdot P_A \cdot L_A" />, '—'],
          ['S1 (estrutura)', 'D2 (físico)', <Katex key="rb" tex="R_B = N_D \cdot P_B \cdot L_B" />, <Katex key="fb" tex="F_B = N_D \cdot P_B\ (\text{só equip. em ZPR } 0_A)" />],
          ['S1 (estrutura)', 'D3 (interno)', <Katex key="rc" tex="R_C = N_D \cdot P_C \cdot L_C^*" />, <Katex key="fc" tex="F_C = N_D \cdot P_C" />],
          ['S2 (próx. estr.)', 'D3 (interno)', <Katex key="rm" tex="R_M = N_M \cdot P_M \cdot L_M^*" />, <Katex key="fm" tex="F_M = N_M \cdot P_M" />],
          ['S3 (na linha)', 'D1 (choque)', <Katex key="ru" tex="R_U = (N_L + N_{DJ}) \cdot P_U \cdot L_U" />, '—'],
          ['S3 (na linha)', 'D2 (físico)', <Katex key="rv" tex="R_V = (N_L + N_{DJ}) \cdot P_V \cdot L_V" />, <Katex key="fv" tex="F_V = (N_L + N_{DJ}) \cdot P_{EB}" />],
          ['S3 (na linha)', 'D3 (interno)', <Katex key="rw" tex="R_W = (N_L + N_{DJ}) \cdot P_W \cdot L_W^*" />, <Katex key="fw" tex="F_W = (N_L + N_{DJ}) \cdot P_W" />],
          ['S4 (próx. linha)', 'D3 (interno)', <Katex key="rz" tex="R_Z = N_I \cdot P_Z \cdot L_Z^*" />, <Katex key="fz" tex="F_Z = N_I \cdot P_Z" />],
        ]}
        footnote="*Em R1, os termos RC1, RM1, RW1 e RZ1 só entram em estruturas com risco de explosão ou onde falhas de sistemas internos colocam diretamente vidas em perigo (hospitais/UTI). **Na Frequência F (Seção 7.1.5), FB = 0 para equipamentos instalados no interior da estrutura (fora de ZPR 0A). †Em R4, RA4 e RU4 aplicam-se apenas quando há criação comercial de animais."
      />

      <Callout variant="nota" title="Análise de custo-benefício econômico (R4 — Anexo D informativo)" normRef="NBR 5419-2:2026, Anexo D (Eq. D.7–D.12)">
        <p>
          O risco econômico <Katex tex="R_4" /> não é mandatório para segurança de vidas, mas é
          ferramenta valiosa para justificar investimentos em MPS/SPDA. Compara-se o custo anual da
          perda sem proteção (<Katex tex="C_L = R_4 \cdot c_t" />) com a soma do custo residual (
          <Katex tex="C_{RL} = R'_4 \cdot c_t" />) mais o custo anualizado das medidas (
          <Katex tex="C_{PM} = C_P(i + a + m)" />, onde <Katex tex="i" /> = taxa de juros,{' '}
          <Katex tex="a" /> = amortização e <Katex tex="m" /> = manutenção). A proteção é
          economicamente vantajosa quando a economia anual líquida satisfaz{' '}
          <Katex tex="S_M = C_L - (C_{PM} + C_{RL}) > 0" />.
        </p>
      </Callout>

      {/* 2.7 */}
      <SectionHeading
        id="processo-iterativo"
        title="Comparação com RT e FT e seleção iterativa de medidas"
        normRef="NBR 5419-2:2026, Seções 5.3, 5.4.7, Tabela 4 e Seção 7.3.4"
      />
      <p>
        Calculados os valores totais (somando-se todas as zonas <Katex tex="Z_S" /> e linhas
        conectadas), confrontam-se os resultados com os <strong>limites toleráveis</strong> da
        norma:
      </p>

      <DataTable
        title="Limites toleráveis de Risco (RT) e Frequência de Danos (FT) na ABNT NBR 5419-2:2026"
        normRef="NBR 5419-2:2026, Tabela 4 (p. 27), Seção 7.3.4 (p. 40) e Anexo D.1.2"
        headers={['Grandeza', 'Aplicação', 'Limite tolerável', 'Caráter']}
        rows={[
          [<strong><Katex tex="R_1" /></strong>, 'Perda de vida humana (incl. ferimento permanente)', <strong><Katex tex="R_T = 10^{-5}\ \text{ano}^{-1}" /></strong>, 'Obrigatório'],
          [<strong><Katex tex="R_3" /></strong>, 'Perda de patrimônio cultural insubstituível', <strong><Katex tex="R_T = 10^{-4}\ \text{ano}^{-1}" /></strong>, 'Obrigatório (se aplicável)'],
          [<strong><Katex tex="F" /> (crítico)</strong>, 'Sistemas internos críticos (serviços públicos/essenciais, dano grave ou risco indireto à vida)', <strong><Katex tex="F_T = 0{,}1\ \text{ano}^{-1}" /></strong>, 'Obrigatório (máximo)'],
          [<strong><Katex tex="F" /> (não crítico)</strong>, 'Sistemas internos não críticos (comércio, escritório, indústria geral)', <strong><Katex tex="F_T = 1\ \text{ano}^{-1}" /></strong>, 'Valor representativo'],
          [<strong><Katex tex="R_4" /></strong>, 'Perda de valor econômico', <Katex key="r4t" tex="R_T = 10^{-3}\ \text{ano}^{-1}" />, 'Informativo (Anexo D)'],
        ]}
      />

      <Callout variant="atencao" title="Regra especial para estruturas com risco de explosão" normRef="NBR 5419-2:2026, Seção 5.4.7">
        <p>
          Onde exigido pelas autoridades competentes em estruturas com risco de explosão, deve ser
          adotado no mínimo um <strong>SPDA Nível II</strong> (NP I é sempre aceito; NP III somente
          mediante justificativa técnica formal aceita pela autoridade).
        </p>
      </Callout>

      <RiskFlowchartDiagram />

      <p>
        Se algum limite for excedido (<Katex tex="R > R_T" /> ou <Katex tex="F > F_T" />), o
        engenheiro analisa a <strong>participação percentual de cada parcela</strong> e aplica
        medidas direcionadas à parcela dominante, recalculando iterativamente até atender todos os
        critérios:
      </p>

      <DataTable
        title="Guia tático de diagnóstico — Em qual medida atuar conforme a parcela dominante"
        normRef="NBR 5419-2:2026, Seções 5.4 e 7.3"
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
