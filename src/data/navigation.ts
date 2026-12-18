export type ModuleId =
  | 'inicio'
  | 'modulo-1'
  | 'modulo-2'
  | 'modulo-3'
  | 'modulo-4'
  | 'modulo-5'
  | 'modulo-6'

export interface SectionItem {
  id: string
  title: string
  level?: 2 | 3
}

export interface ModuleConfig {
  id: ModuleId
  code: string
  title: string
  shortTitle: string
  normRef: string
  description: string
  sections: SectionItem[]
}

export interface SearchEntry {
  id: string
  moduleId: ModuleId
  sectionId: string
  title: string
  keywords: string[]
  snippet: string
  normRef: string
}

export const MODULES: ModuleConfig[] = [
  {
    id: 'inicio',
    code: '00',
    title: 'Início e Mapa da Norma',
    shortTitle: 'Início e Mapa da Norma',
    normRef: 'ABNT NBR 5419:2026 (Partes 1 a 4)',
    description:
      'Visão sistêmica da proteção contra descargas atmosféricas (PDA), arquitetura das quatro partes da ABNT NBR 5419:2026 (2ª edição), principais atualizações frente a 2015 e fluxo de um projeto executivo.',
    sections: [
      { id: 'visao-geral', title: 'Visão geral da PDA (SPDA + MPS)', level: 2 },
      { id: 'mapa-norma', title: 'Como as Partes 1, 2, 3 e 4 se conectam', level: 2 },
      { id: 'fluxo-projeto', title: 'Fluxo completo do projeto executivo', level: 2 },
      { id: 'mudancas-2026', title: 'Principais mudanças da edição 2026', level: 2 },
      { id: 'fontes-normativas', title: 'Base normativa mapeada', level: 2 },
    ],
  },
  {
    id: 'modulo-1',
    code: '01',
    title: 'Módulo 1 — Fundamentos do SPDA',
    shortTitle: 'Fundamentos (Parte 1)',
    normRef: 'ABNT NBR 5419-1:2026',
    description:
      'Explicação termo por termo dos parâmetros da descarga, PDA/SPDA/MPS, fontes (S1–S4), danos (D1–D3), perdas (L1, L3, F, L4), Níveis de Proteção (NP I–IV), ZPRs e todas as tabelas da Parte 1 separadas.',
    sections: [
      { id: 'fenomeno-descarga', title: 'Fenômeno, parâmetros e formas de onda (Tab. B.1, C.1–C.3)', level: 2 },
      { id: 'spda-vs-mps', title: 'Arquitetura PDA, SPDA e MPS + Tabela 1', level: 2 },
      { id: 'fontes-danos-perdas', title: 'Fontes (S1–S4), danos (D1–D3), perdas e Tabela 2', level: 2 },
      { id: 'niveis-protecao', title: 'Níveis de Proteção (NP I–IV) e Tabelas 3, 4, 5 e A.3', level: 2 },
      { id: 'efeitos-divisao-corrente', title: 'Efeitos térmicos/mecânicos e divisão (Tab. D.1–D.3, E.1–E.2)', level: 2 },
      { id: 'conceito-zpr-p1', title: 'Zonas de Proteção contra Raios (ZPR 0A a ZPR n)', level: 2 },
    ],
  },
  {
    id: 'modulo-2',
    code: '02',
    title: 'Módulo 2 — Análise de Risco Detalhada',
    shortTitle: 'Análise de Risco (Parte 2)',
    normRef: 'ABNT NBR 5419-2:2026',
    description:
      'Explicação termo por termo de cada área, evento, probabilidade (PA–PZ), fator de perda (LA–LZ), componente de risco (RA–RZ), frequência (FB–FZ) e todas as 31 tabelas da Parte 2 separadas.',
    sections: [
      { id: 'estrutura-zonas', title: 'Estrutura, linhas, zonas (ZS) e Tabelas 1 a 3', level: 2 },
      { id: 'densidade-ng', title: 'Densidade de descargas NG (Anexo F normativo)', level: 2 },
      { id: 'areas-eventos', title: 'Áreas (AD–AI), eventos (ND–NI) e Tabelas A.1 a A.4', level: 2 },
      { id: 'calc-areas', title: 'Calculadora interativa: Áreas e eventos perigosos', level: 3 },
      { id: 'fatores-probabilidade', title: 'Probabilidades (PA–PZ) e Tabelas B.1 a B.9', level: 2 },
      { id: 'calc-pms', title: 'Calculadora interativa: Blindagem e roteamento (PMS e PM)', level: 3 },
      { id: 'fatores-perda', title: 'Perdas (LA–LZ), novo rS e Tabelas C.1–C.9 e D.1–D.2', level: 2 },
      { id: 'composicao-riscos', title: 'Componentes RA–RZ, Frequência FB–FZ e Tabelas 5 a 7', level: 2 },
      { id: 'processo-iterativo', title: 'Limites RT (Tab. 4), FT e seleção iterativa', level: 2 },
    ],
  },
  {
    id: 'modulo-3',
    code: '03',
    title: 'Módulo 3 — SPDA Externo, Interno e MPS',
    shortTitle: 'SPDA e MPS (Partes 3 e 4)',
    normRef: 'ABNT NBR 5419-3:2026 e 5419-4:2026',
    description:
      'Explicação termo por termo de SPDA externo, interno e MPS com todas as tabelas separadas da Parte 3 (Tabelas 1–13 e B.1) e Parte 4 (Tabelas 1, A.1–A.6, B.1–B.4 e D.1).',
    sections: [
      { id: 'spda-isolado-natural', title: 'SPDA isolado vs. não isolado, naturais e Tabela 1', level: 2 },
      { id: 'captacao-metodos', title: 'Captação (Ângulo, Malhas, Esfera) e Tabelas 2, 3 e 4', level: 2 },
      { id: 'descidas-aneis', title: 'Descidas, anéis intermediários, fixação e Tabela 5', level: 2 },
      { id: 'aterramento-spda', title: 'Aterramento (atualização 2026) e cálculo de l1, re, lr, lv', level: 2 },
      { id: 'calc-aterramento', title: 'Calculadora interativa: Verificação de aterramento (l1, re)', level: 3 },
      { id: 'materiais-secoes', title: 'Materiais, corrosão e seções (Tabelas 6, 7 e 8 completas)', level: 2 },
      { id: 'equipotencializacao', title: 'Equipotencialização (BEP/BEL) e Tabelas 9, 10 e B.1', level: 2 },
      { id: 'distancia-seguranca', title: 'Distância de segurança (s) e Tabelas 11, 12 e 13', level: 2 },
      { id: 'calc-distancia-s', title: 'Calculadora interativa: Distância de segurança (s)', level: 3 },
      { id: 'toque-passo', title: 'Proteção contra tensões de toque e passo (Seção 8)', level: 2 },
      { id: 'inspecoes-manutencao', title: 'Inspeções, periodicidade e continuidade (Anexo F)', level: 2 },
      { id: 'mps-zpr', title: 'MPS: Zonas de Proteção contra Raios (ZPR 0A–2)', level: 2 },
      { id: 'blindagem-roteamento', title: 'Aterramento em rede, blindagem (SF) e Tab. 1, A.3–A.6', level: 2 },
      { id: 'coordenacao-dps', title: 'Coordenação de DPS, UW, UP/F e Tab. A.1, A.2, D.1', level: 2 },
      { id: 'calc-dps', title: 'Calculadora interativa: Coordenação de DPS (UP/F vs. UW)', level: 3 },
    ],
  },
  {
    id: 'modulo-4',
    code: '04',
    title: 'Módulo 4 — Como Fazer um Memorial de Cálculo',
    shortTitle: 'Memorial de Cálculo',
    normRef: 'NBR 5419-3 (7.5) e 5419-4 (9.4)',
    description:
      'Estrutura profissional completa de um Memorial de Cálculo de SPDA/MPS, exemplo numérico guiado e auditado do início ao fim (Galpão Logístico em Campinas/SP), template copiável e checklist interativo de revisão.',
    sections: [
      { id: 'estrutura-memorial', title: 'Estrutura padrão de um Memorial de Cálculo profissional', level: 2 },
      { id: 'exemplo-guiado', title: 'Exemplo numérico guiado do início ao fim', level: 2 },
      { id: 'exemplo-dados', title: 'Etapa 1 — Premissas, geometria e NG (Campinas/SP)', level: 3 },
      { id: 'exemplo-risco-inicial', title: 'Etapa 2 — Análise de risco inicial (sem proteção)', level: 3 },
      { id: 'exemplo-medidas', title: 'Etapa 3 — Seleção de medidas e recálculo (R1 ≤ RT e F ≤ FT)', level: 3 },
      { id: 'exemplo-dimensionamento', title: 'Etapa 4 — Dimensionamento físico, distância s e DPS', level: 3 },
      { id: 'template-memorial', title: 'Modelo / template copiável de Memorial de Cálculo', level: 2 },
      { id: 'checklist-revisao', title: 'Checklist interativo de revisão antes da emissão', level: 2 },
    ],
  },
  {
    id: 'modulo-5',
    code: '05',
    title: 'Módulo 5 — Guia Completo de Captores',
    shortTitle: 'Captores (Guia Completo)',
    normRef: 'NBR 5419-3:2026 (5.3 e Anexo A)',
    description:
      'Seção dedicada aos captores naturais e não naturais: mastros, cabos suspensos, malhas, regra das dimensões físicas reais (CNEN / sem ESE), Figura 1, calculadora de ângulo α e flecha da esfera rolante, descargas laterais > 60 m e coberturas combustíveis.',
    sections: [
      { id: 'cap-tipos', title: 'Tipos de captores e dimensões físicas reais (sem ESE / CNEN)', level: 2 },
      { id: 'cap-metodos-detalhe', title: 'Posicionamento pelos 3 métodos (Tab. 2, Fig. 1 e Anexo A)', level: 2 },
      { id: 'calc-captores', title: 'Calculadora interativa: Ângulo α e Flecha da Esfera Rolante', level: 3 },
      { id: 'cap-laterais', title: 'Captação contra descargas laterais (H > 60 m)', level: 2 },
      { id: 'cap-construcao-combustiveis', title: 'Instalação sobre coberturas e materiais combustíveis', level: 2 },
      { id: 'cap-naturais', title: 'Captores naturais (telhas, estruturas e concreto protendido)', level: 2 },
      { id: 'cap-materiais-dimensoes', title: 'Seções mínimas, materiais e fixação (Tabela 7)', level: 2 },
    ],
  },
  {
    id: 'modulo-6',
    code: '06',
    title: 'Módulo 6 — Guia Completo de DPS',
    shortTitle: 'DPS (Guia Completo)',
    normRef: 'NBR 5419-4:2026 (Seção 7, Anexos C e D)',
    description:
      'Seção dedicada aos Dispositivos de Proteção contra Surtos (DPS): tecnologias (MOV, centelhador, combinado, duas portas), Classes I, II e III, parâmetros nominais, divisão 50%/50%, instalação e ΔU (Fig. C.1), coordenação (C.2.1.9), linhas de sinal e fotovoltaico CC.',
    sections: [
      { id: 'dps-fundamentos', title: 'Tecnologias internas de DPS (MOV, Centelhador, 1P/2P)', level: 2 },
      { id: 'dps-classes', title: 'Classes I, II e III, normas de ensaio e seções mínimas', level: 2 },
      { id: 'dps-parametros', title: 'Parâmetros nominais (Iimp, In, Imáx, UC, TOV, UP, UP/F)', level: 2 },
      { id: 'dps-selecao-corrente', title: 'Dimensionamento de corrente (divisão 50%/50% e Tab. E.1–E.2)', level: 2 },
      { id: 'dps-instalacao-coordenacao', title: 'Instalação, queda ΔU, OCPD e coordenação (Anexo C)', level: 2 },
      { id: 'dps-sinal-fv', title: 'DPS para linhas de sinal/ETI e sistemas fotovoltaicos CC', level: 2 },
      { id: 'dps-calc-interativa', title: 'Calculadora interativa: Coordenação de tensão de DPS', level: 3 },
    ],
  },
]

export const SEARCH_INDEX: SearchEntry[] = [
  // Início
  {
    id: 's-mudancas-2026',
    moduleId: 'inicio',
    sectionId: 'mudancas-2026',
    title: 'Principais mudanças da ABNT NBR 5419:2026',
    keywords: ['2026', '2015', 'R2', 'Frequência F', 'rS', 'Tipo A', 'Tipo B', 'Anexo F', 'cobre 35 mm2', 'protendido'],
    snippet: 'Substituição de R2 por F, novo fator rS, Anexo F obrigatório para NG, fim de Tipo A/B e cobre 35 mm².',
    normRef: 'NBR 5419:2026 (Partes 1 a 4)',
  },

  // Módulo 1 — Termos e Tabelas da Parte 1
  {
    id: 's-parametros-corrente',
    moduleId: 'modulo-1',
    sectionId: 'term-i',
    title: 'Parâmetros da descarga: I, Qcurta, Qlonga, Qflash, W/R, di/dt, T1/T2, Heidler',
    keywords: ['I', 'Qcurta', 'Qlonga', 'Qflash', 'W/R', 'di/dt', 'T1', 'T2', 'O1', 'Tlonga', 'Heidler', '10/350', '0,25/100', 'Tabela B.1', 'Tabela C.1', 'Tabela C.2', 'Tabela C.3'],
    snippet: 'Explicação termo por termo de cada parâmetro da corrente do raio e Tabelas B.1, C.1, C.2 e C.3.',
    normRef: 'NBR 5419-1:2026, Seções 3, 8 e Anexos A–C',
  },
  {
    id: 's-pda-spda-mps',
    moduleId: 'modulo-1',
    sectionId: 'term-pda',
    title: 'PDA, SPDA externo, SPDA interno, MPS, LEMP e Tabela 1 (13 tipos de estruturas)',
    keywords: ['PDA', 'SPDA', 'MPS', 'LEMP', 'Tabela 1', 'efeitos', 'danos físicos', 'surtos', 'mineração', 'hospital'],
    snippet: 'Definição individual de PDA, SPDA externo/interno, MPS, LEMP e Tabela 1 completa (13 tipos de edificações).',
    normRef: 'NBR 5419-1:2026, Seções 3, 5.1.2, 7 e Tabela 1',
  },
  {
    id: 's-fontes-danos-perdas',
    moduleId: 'modulo-1',
    sectionId: 'fontes-danos-perdas',
    title: 'Fontes (S1–S4), Danos (D1–D3), Perdas (L1, L3, F, L4) e Tabela 2',
    keywords: ['S1', 'S2', 'S3', 'S4', 'D1', 'D2', 'D3', 'L1', 'L2', 'L3', 'L4', 'Frequência F', 'Tabela 2'],
    snippet: 'Cada fonte S1–S4, dano D1–D3 e perda L1/L3/F/L4 explicados separadamente com a Tabela 2 oficial.',
    normRef: 'NBR 5419-1:2026, Seções 5.1–6 e Tabela 2',
  },
  {
    id: 's-np-tabelas-3-4-5-a3',
    moduleId: 'modulo-1',
    sectionId: 'niveis-protecao',
    title: 'Níveis de Proteção (NP I–IV) e Tabelas 3, 4, 5 e A.3 (Parte 1)',
    keywords: ['NP', 'NP I', 'NP II', 'NP III', 'NP IV', '200 kA', '150 kA', '100 kA', 'Tabela 3', 'Tabela 4', 'Tabela 5', 'Tabela A.3', 'esfera rolante'],
    snippet: 'Cards separados para NP I a IV + Tabelas 3 (máximos), 4 (mínimos/raios), 5 (probabilidades) e A.3.',
    normRef: 'NBR 5419-1:2026, Seção 8.2 e Tabelas 3, 4, 5, A.3',
  },
  {
    id: 's-divisao-corrente',
    moduleId: 'modulo-1',
    sectionId: 'efeitos-divisao-corrente',
    title: 'Aquecimento adiabático, força eletrodinâmica, ke, IF e Tabelas D.1–D.3, E.1 e E.2',
    keywords: ['Tabela D.1', 'Tabela D.2', 'Tabela D.3', 'Tabela E.1', 'Tabela E.2', 'ke', 'IF', 'elevação temperatura', 'fusão', 'força eletrodinâmica', 'surtos BT', 'surtos sinal'],
    snippet: 'Termos Δθ, V, F(t), ke/IF + Tabelas D.1, D.2, D.3 e Tabelas E.1 e E.2 separadas com todas as notas.',
    normRef: 'NBR 5419-1:2026, Anexos D e E',
  },

  // Módulo 2 — Termos e todas as 31 Tabelas da Parte 2
  {
    id: 's-zonas-tab1-3',
    moduleId: 'modulo-2',
    sectionId: 'estrutura-zonas',
    title: 'Zonas de estudo (ZS), trechos (SL) e Tabelas 1, 2 e 3 da Parte 2',
    keywords: ['ZS', 'SL', 'nó', 'estrutura adjacente', 'TRRF', 'Tabela 1', 'Tabela 2', 'Tabela 3', 'componentes de risco', 'fatores que influenciam'],
    snippet: 'Definição de ZS, SL, condição A.2.2.1 (TRRF ≥ 120 min) e Tabelas 1, 2 e 3 (matriz completa 16×8).',
    normRef: 'NBR 5419-2:2026, Seções 4–6 e Tabelas 1–3',
  },
  {
    id: 's-ng',
    moduleId: 'modulo-2',
    sectionId: 'term-ng',
    title: 'Densidade de descargas atmosféricas NG (Anexo F / Tabela F.1)',
    keywords: ['NG', 'Anexo F', 'Tabela F.1', 'INPE', 'raios/km2/ano', 'município', 'Campinas', 'São Paulo', 'Manaus'],
    snippet: 'Anexo F normativo obrigatório com 16 classes de 2 a 32 raios/(km²·ano) e consulta rápida de municípios.',
    normRef: 'NBR 5419-2:2026, A.1.3 e Tabela F.1',
  },
  {
    id: 's-ad-am-al-ai',
    moduleId: 'modulo-2',
    sectionId: 'areas-eventos',
    title: 'Áreas (AD, A\'D, ADJ, AM, AL, AI), Eventos (ND–NI) e Tabelas A.1, A.2, A.3, A.4',
    keywords: ['AD', 'ADJ', 'AM', 'AL', 'AI', 'ND', 'NDJ', 'NM', 'NL', 'NI', 'CD', 'CDJ', 'CI', 'CT', 'CE', 'LL', 'Tabela A.1', 'Tabela A.2', 'Tabela A.3', 'Tabela A.4'],
    snippet: 'Explicação individual de cada área, evento e fator de correção + 4 tabelas separadas A.1 a A.4.',
    normRef: 'NBR 5419-2:2026, Anexo A (Eq. A.1–A.10)',
  },
  {
    id: 's-pa-pb-tab-b1-b2',
    moduleId: 'modulo-2',
    sectionId: 'term-pa',
    title: 'Probabilidades PA, PTA e PB — Tabelas B.1 e B.2 separadas',
    keywords: ['PA', 'PTA', 'PB', 'Tabela B.1', 'Tabela B.2', 'toque', 'passo', 'XLPE', 'descida natural', 'SPDA'],
    snippet: 'PA = PTA·PB; Tabela B.1 (avisos, 3 mm XLPE, malha, natural, restrições) e Tabela B.2 (PB por NP).',
    normRef: 'NBR 5419-2:2026, B.2–B.3 e Tabelas B.1–B.2',
  },
  {
    id: 's-pc-pspd-cld-tab-b3-b4',
    moduleId: 'modulo-2',
    sectionId: 'term-pc',
    title: 'Probabilidade PC, PSPD, CLD e CLI — Tabelas B.3 e B.4 separadas',
    keywords: ['PC', 'PSPD', 'CLD', 'CLI', 'Tabela B.3', 'Tabela B.4', 'DPS coordenado', 'blindagem linha', 'interface isolante', 'fibra óptica'],
    snippet: 'PC = PSPD·CLD; Tabela B.3 (PSPD por NP) e Tabela B.4 completa (CLD e CLI com Nota a e Nota 1).',
    normRef: 'NBR 5419-2:2026, B.4 e Tabelas B.3–B.4',
  },
  {
    id: 's-pm-pms-ks1-ks4-tab-b5',
    moduleId: 'modulo-2',
    sectionId: 'term-pm',
    title: 'PM, PMS, KS1, KS2, KS3, KS4 e Tabela B.5 (roteamento e laços)',
    keywords: ['PM', 'PMS', 'KS1', 'KS2', 'KS3', 'KS4', 'Ks1', 'Ks2', 'Ks3', 'Ks4', 'Tabela B.5', 'wm1', 'wm2', 'roteamento', 'laço', 'Eq. B.4'],
    snippet: 'Nova fórmula 2026 PMS = (KS1·KS2·KS3·KS4)² explicada termo a termo + Tabela B.5 com notas a–f e calculadora.',
    normRef: 'NBR 5419-2:2026, B.4.5 (Eq. B.3–B.7) e Tabela B.5',
  },
  {
    id: 's-pu-pv-pw-pz-tab-b6-b9',
    moduleId: 'modulo-2',
    sectionId: 'term-pu',
    title: 'Probabilidades PU, PV, PW, PZ, PTU, PEB, PLD, PLI — Tabelas B.6 a B.9',
    keywords: ['PU', 'PV', 'PW', 'PZ', 'PTU', 'PEB', 'PLD', 'PLI', 'Tabela B.6', 'Tabela B.7', 'Tabela B.8', 'Tabela B.9', 'RS', 'UW'],
    snippet: 'Cada probabilidade de linha explicada separadamente + Tabelas B.6 (PTU), B.7 (PEB), B.8 (PLD) e B.9 (PLI).',
    normRef: 'NBR 5419-2:2026, B.5–B.8 e Tabelas B.6–B.9',
  },
  {
    id: 's-perdas-rs-tab-c1-c9',
    moduleId: 'modulo-2',
    sectionId: 'fatores-perda',
    title: 'Fatores de Perda (LA–LZ), rt, rp, rf, hz, novo rS, LE/LFT — Tabelas C.1 a C.9',
    keywords: ['LA', 'LB', 'LC', 'LM', 'LU', 'LV', 'LW', 'LZ', 'LT', 'LF', 'LO', 'rt', 'rp', 'rf', 'hz', 'rS', 'LE', 'LFE', 'LFT', 'nz', 'tz', 'Tabela C.1', 'Tabela C.2', 'Tabela C.3', 'Tabela C.4', 'Tabela C.5', 'Tabela C.6', 'Tabela C.7', 'Tabela C.8', 'Tabela C.9'],
    snippet: 'Explicação termo por termo + todas as 9 tabelas separadas C.1 a C.9 (incluindo novo rS = 2 ou 1).',
    normRef: 'NBR 5419-2:2026, Anexo C (Tabelas C.1–C.9)',
  },
  {
    id: 's-perda-economica-d1-d2',
    moduleId: 'modulo-2',
    sectionId: 'tab-p2-d1',
    title: 'Perda econômica L4 / R4, custo-benefício (SM) e Tabelas D.1 e D.2',
    keywords: ['R4', 'L4', 'Tabela D.1', 'Tabela D.2', 'Anexo D', 'custo-benefício', 'CL', 'CRL', 'CPM', 'SM', 'econômico'],
    snippet: 'Tabelas D.1 e D.2 separadas para perda econômica L4 e equações de viabilidade SM = CL − (CPM + CRL).',
    normRef: 'NBR 5419-2:2026, Anexo D (Tabelas D.1–D.2)',
  },
  {
    id: 's-riscos-freq-tab-4-7',
    moduleId: 'modulo-2',
    sectionId: 'composicao-riscos',
    title: 'Componentes RA–RZ, Frequências FB–FZ, RT (Tab. 4), FT e Tabelas 5, 6 e 7',
    keywords: ['RA', 'RB', 'RC', 'RM', 'RU', 'RV', 'RW', 'RZ', 'FB', 'FC', 'FM', 'FV', 'FW', 'FZ', 'R1', 'R3', 'RT', 'FT', 'Tabela 4', 'Tabela 5', 'Tabela 6', 'Tabela 7', '0,1', 'sistema crítico'],
    snippet: 'Cards individuais para RA–RZ e FB–FZ + Tabelas 4 (RT), 5 (síntese), 6 (matriz R) e 7 (matriz F).',
    normRef: 'NBR 5419-2:2026, Seções 5–7 e Tabelas 4–7',
  },

  // Módulo 3 — Termos e todas as Tabelas das Partes 3 e 4
  {
    id: 's-isolado-natural-tab1',
    moduleId: 'modulo-3',
    sectionId: 'spda-isolado-natural',
    title: 'SPDA isolado vs. não isolado, componentes naturais (protendido) e Tabela 1 (Parte 3)',
    keywords: ['isolado', 'não isolado', 'componente natural', 'concreto protendido', 'plano de referência', 'Tabela 1', '20 phi'],
    snippet: 'Critérios para SPDA isolado/não isolado, uso de concreto armado, proibição de protendido e Tabela 1.',
    normRef: 'NBR 5419-3:2026, Seções 4–5.1 e Tabela 1',
  },
  {
    id: 's-captacao-tab-2-3-4',
    moduleId: 'modulo-3',
    sectionId: 'captacao-metodos',
    title: 'Métodos de Captação (Esfera, Ângulo, Malha), descargas laterais e Tabelas 2, 3 e 4',
    keywords: ['esfera rolante', 'ângulo de proteção', 'malhas', 'captor', 'Tabela 2', 'Tabela 3', 'Tabela 4', 't50', 'descarga lateral', '60 m', 'telha metálica'],
    snippet: 'Termos individuais de captação + Tabelas 2 (R, malha, α), 3 (espessuras t/t\') e 4 (ΔT e t50).',
    normRef: 'NBR 5419-3:2026, Seção 5.3 e Tabelas 2–4',
  },
  {
    id: 's-descidas-tab-5',
    moduleId: 'modulo-3',
    sectionId: 'descidas-aneis',
    title: 'Descidas, anéis intermediários, conexão de ensaio, fixação e Tabela 5 (Parte 3)',
    keywords: ['descidas', 'anéis', 'conexão de ensaio', 'fixação', 'Tabela 5', '10 m', '15 m', '20 m', '1,5 m'],
    snippet: 'Regras individuais de descidas, anéis, conexão de ensaio e Tabela 5 (10/10/15/20 m).',
    normRef: 'NBR 5419-3:2026, Seções 5.4, 5.6 e Tabela 5',
  },
  {
    id: 's-aterramento-l1',
    moduleId: 'modulo-3',
    sectionId: 'aterramento-spda',
    title: 'Aterramento 2026 (sem Tipo A/B), ρ, l1, re, lr e lv + Calculadora',
    keywords: ['aterramento', 'Tipo A', 'Tipo B', 'l1', 're', 'lr', 'lv', 'rho', 'resistividade', 'anel', 'fundação', 'Figura 3'],
    snippet: 'Ordem preferencial 2026 (fundações → anel), explicação separada de ρ, l1, re, lr, lv e calculadora.',
    normRef: 'NBR 5419-3:2026, Seção 5.5, Fig. 3 e Eq. 1–3',
  },
  {
    id: 's-materiais-tab-6-7-8',
    moduleId: 'modulo-3',
    sectionId: 'materiais-secoes',
    title: 'Materiais, corrosão galvânica e seções mínimas — Tabelas 6, 7 e 8 completas',
    keywords: ['Tabela 6', 'Tabela 7', 'Tabela 8', 'cobre', '35 mm2', '50 mm2', 'alumínio', 'aço zincado', 'aço inox', 'aço cobreado', 'corrosão', 'NBR 13571'],
    snippet: 'Tabelas 6 (corrosão/utilização), 7 (todas as 25 linhas de captação/descidas) e 8 (12 linhas de eletrodos) separadas.',
    normRef: 'NBR 5419-3:2026, Tabelas 6, 7 e 8',
  },
  {
    id: 's-bep-bel-tab-9-10-b1',
    moduleId: 'modulo-3',
    sectionId: 'equipotencializacao',
    title: 'Equipotencialização (BEP, BEL, LE, SC,mín, Lc) e Tabelas 9, 10 e B.1',
    keywords: ['BEP', 'BEL', 'equipotencialização', 'centelhador', 'Tabela 9', 'Tabela 10', 'Tabela B.1', 'Lc', '16 mm2', '6 mm2'],
    snippet: 'BEP, BEL, LE direta/indireta, Anexo B (SC,mín) e Tabelas 9, 10 e B.1 separadas.',
    normRef: 'NBR 5419-3:2026, Seção 6.2, Tabelas 9, 10 e B.1',
  },
  {
    id: 's-distancia-s-tab-11-13',
    moduleId: 'modulo-3',
    sectionId: 'distancia-seguranca',
    title: 'Distância de Segurança (s), ki, km, kc, l — Tabelas 11, 12 e 13 separadas',
    keywords: ['distância de segurança', 'centelhamento', 'elemento-vítima', 's', 'ki', 'km', 'kc', 'Tabela 11', 'Tabela 12', 'Tabela 13', 'Anexo C'],
    snippet: 'Explicação individual de s, ki, km, kc e l + Tabelas 11, 12 e 13 separadas + calculadora.',
    normRef: 'NBR 5419-3:2026, Seção 6.3, Tabelas 11–13 e Anexo C',
  },
  {
    id: 's-toque-passo-inspecoes',
    moduleId: 'modulo-3',
    sectionId: 'toque-passo',
    title: 'Tensões de Toque e Passo (Seção 8) e Inspeções / Continuidade (Anexo F)',
    keywords: ['toque', 'passo', 'XLPE', '100 kV', 'asfalto', 'PVC', 'inspeção', '1 ano', '3 anos', 'continuidade', '0,2 ohm', '1 ohm', '4 fios', 'Anexo F'],
    snippet: 'Medidas de toque/passo (Seção 8), periodicidade 1/3 anos e ensaio de continuidade a 4 fios (1 A a 5 A).',
    normRef: 'NBR 5419-3:2026, Seções 7, 8 e Anexo F',
  },
  {
    id: 's-mps-blindagem-tab-p4',
    moduleId: 'modulo-3',
    sectionId: 'blindagem-roteamento',
    title: 'MPS: ZPR, SS/MM, Fator de Blindagem SF, ds e Tabelas 1, A.3, A.4, A.5 e A.6 (Parte 4)',
    keywords: ['ZPR', 'SS', 'MM', 'SF', 'fator de blindagem', 'ds', 'H1', 'Tabela 1 Parte 4', 'Tabela A.3', 'Tabela A.4', 'Tabela A.5', 'Tabela A.6', 'wm'],
    snippet: 'Topologias SS/MM, blindagem SF, afastamento ds + Tabelas 1 (13 linhas com DPS 16/6/2,5 mm²) e A.3–A.6.',
    normRef: 'NBR 5419-4:2026, Seções 4–6, Tabela 1 e Anexo A',
  },
  {
    id: 's-dps-tab-a1-a2-d1',
    moduleId: 'modulo-3',
    sectionId: 'coordenacao-dps',
    title: 'Coordenação de DPS (Classes I–III), UW, UC, UP, ΔU, UP/F e Tabelas A.1, A.2, D.1, B.1–B.4',
    keywords: ['DPS', 'Classe I', 'Classe II', 'Classe III', 'Iimp', 'In', 'UC', 'UP', 'UP/F', 'UW', 'delta U', '0,8 UW', '0,5 UW', 'Anexo C', 'Tabela A.1', 'Tabela A.2', 'Tabela D.1', 'Tabela B.1', 'IEC 61000-4-5'],
    snippet: 'Cada parâmetro de DPS explicado separadamente + Tabelas A.1 (UW), A.2 (LEMP/IEC 61000-4-5), D.1 (Iimp) e B.1–B.4.',
    normRef: 'NBR 5419-4:2026, Seção 7 e Anexos A, B, C e D',
  },

  // Módulo 4
  {
    id: 's-memorial',
    moduleId: 'modulo-4',
    sectionId: 'estrutura-memorial',
    title: 'Estrutura do Memorial de Cálculo, Template Copiável e Checklist',
    keywords: ['memorial', 'memorial de cálculo', 'documentação', 'ART', '7.5', '9.4', 'template', 'modelo', 'checklist'],
    snippet: 'Estrutura executiva completa conforme NBR 5419-3 (7.5.3) e 5419-4 (9.4), template e checklist interativo.',
    normRef: 'NBR 5419-3:2026 (7.5) e NBR 5419-4:2026 (9.4)',
  },
  {
    id: 's-exemplo',
    moduleId: 'modulo-4',
    sectionId: 'exemplo-guiado',
    title: 'Exemplo Numérico Guiado Completo (Galpão em Campinas/SP)',
    keywords: ['exemplo', 'numérico', 'galpão', 'Campinas', '40 m', '25 m', '10 m', 'NP III', 'R1', 'F', 'memória de cálculo'],
    snippet: 'Cálculo auditado passo a passo: risco inicial, NP III + DPS, malha, descidas, anel, distância s e DPS.',
    normRef: 'NBR 5419:2026 (Partes 1 a 4)',
  },

  // Módulo 5 — Guia Completo de Captores
  {
    id: 's-captores-guia',
    moduleId: 'modulo-5',
    sectionId: 'cap-tipos',
    title: 'Guia Completo de Captores: mastros, cabos suspensos, malhas, CNEN e sem ESE',
    keywords: ['captores', 'mastro', 'minicaptor', 'Franklin', 'cabo suspenso', 'malha', 'ESE', 'PDC', 'radioativo', 'CNEN', 'dimensões físicas reais', 'NBR 6123'],
    snippet: 'Tipos de captores (5.3.1), proibição de radioativos (CNEN 04/1989) e invalidade de raios fictícios (ESE/PDC).',
    normRef: 'NBR 5419-3:2026, Seção 5.3.1 e Anexo A',
  },
  {
    id: 's-captores-calc-fig1',
    moduleId: 'modulo-5',
    sectionId: 'calc-captores',
    title: 'Calculadora de Captores: Ângulo α (Figura 1) e Flecha da Esfera Rolante (p)',
    keywords: ['Figura 1', 'ângulo de proteção', 'alfa', 'flecha', 'penetração', 'esfera rolante', 'cone', 'calculadora captores', 'cobertura combustível', '0,10 m', '0,15 m'],
    snippet: 'Tabela da Figura 1 (2 m a 60 m), cálculo de raio do cone r = h1·tan(α), flecha p da esfera e afastamentos em coberturas combustíveis.',
    normRef: 'NBR 5419-3:2026, Seção 5.3.2, Fig. 1 e Anexo A',
  },

  // Módulo 6 — Guia Completo de DPS
  {
    id: 's-dps-guia',
    moduleId: 'modulo-6',
    sectionId: 'dps-fundamentos',
    title: 'Guia Completo de DPS: MOV, Centelhador, Classes I/II/III, Divisão 50%/50% e TOV',
    keywords: ['DPS', 'varistor', 'MOV', 'centelhador', 'combinado', 'duas portas', 'multifunção', 'Classe I', 'Classe II', 'Classe III', 'TOV', '25 kA', '8,3 kA', 'CT1', 'TN', 'TT'],
    snippet: 'Tecnologias internas (D.6), comparativo de Classes I–III, parâmetros nominais e dimensionamento de corrente (Anexo D).',
    normRef: 'NBR 5419-1 (D.6, Anexo E) e NBR 5419-4:2026 (Seção 7, Anexos C–D)',
  },
  {
    id: 's-dps-instalacao-fv',
    moduleId: 'modulo-6',
    sectionId: 'dps-instalacao-coordenacao',
    title: 'Instalação de DPS (Fig. C.1, ΔU, fusível), C.2.2 (duas portas), Sinal e Fotovoltaico CC',
    keywords: ['Figura C.1', 'DP1', 'DP2', 'fusível', 'disjuntor', 'OCPD', 'reflexão', '10 m', 'C.2.1.9', 'C.2.2', 'fotovoltaico', 'FV', '61643-31', '61643-32', '61643-21', '5410'],
    snippet: 'Diagrama completo em cascata ZPR 0A→3, circuito de queda ΔU, proteção de retaguarda, sinal ETI e DPS fotovoltaico CC.',
    normRef: 'NBR 5419-4:2026, Seção 7.2 e Anexo C (Normativo)',
  },
]
