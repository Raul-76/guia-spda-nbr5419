export type ModuleId = 'inicio' | 'modulo-1' | 'modulo-2' | 'modulo-3' | 'modulo-4'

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
      'Física da descarga atmosférica, diferença entre SPDA e MPS, fontes de dano (S1–S4), tipos de dano (D1–D3), perdas (L1, L3, Frequência F e L4), Níveis de Proteção (NP I a IV) e divisão de correntes.',
    sections: [
      { id: 'fenomeno-descarga', title: 'Fenômeno da descarga atmosférica e formas de onda', level: 2 },
      { id: 'spda-vs-mps', title: 'Diferença entre PDA, SPDA e MPS', level: 2 },
      { id: 'fontes-danos-perdas', title: 'Fontes (S1–S4), danos (D1–D3) e perdas (L1, L3, F, L4)', level: 2 },
      { id: 'niveis-protecao', title: 'Níveis de Proteção (NP I, II, III e IV)', level: 2 },
      { id: 'efeitos-divisao-corrente', title: 'Efeitos térmicos/mecânicos e divisão de corrente (Anexos D e E)', level: 2 },
      { id: 'conceito-zpr-p1', title: 'Introdução às Zonas de Proteção contra Raios (ZPR)', level: 2 },
    ],
  },
  {
    id: 'modulo-2',
    code: '02',
    title: 'Módulo 2 — Análise de Risco Detalhada',
    shortTitle: 'Análise de Risco (Parte 2)',
    normRef: 'ABNT NBR 5419-2:2026',
    description:
      'Metodologia completa de análise de risco e frequência de danos: zonas de estudo (ZS), seções de linha (SL), densidade NG (Anexo F), áreas AD/AM/AL/AI, fatores de probabilidade (PA–PZ) e perda (LA–LZ), riscos R1/R3/R4 e frequência F.',
    sections: [
      { id: 'estrutura-zonas', title: 'Definição da estrutura, linhas e zonas de estudo (ZS)', level: 2 },
      { id: 'densidade-ng', title: 'Densidade de descargas NG (Anexo F normativo)', level: 2 },
      { id: 'areas-eventos', title: 'Áreas de exposição (AD, AM, AL, AI) e eventos anuais (ND, NM, NL, NI)', level: 2 },
      { id: 'calc-areas', title: 'Calculadora interativa: Áreas e eventos perigosos', level: 3 },
      { id: 'fatores-probabilidade', title: 'Fatores de probabilidade de dano (PA, PB, PC, PM, PU, PV, PW, PZ)', level: 2 },
      { id: 'calc-pms', title: 'Calculadora interativa: Blindagem e roteamento (PMS e PM)', level: 3 },
      { id: 'fatores-perda', title: 'Fatores de perda (LA, LB, LC, LM, LU, LV, LW, LZ) e novo rS', level: 2 },
      { id: 'composicao-riscos', title: 'Composição de R1, R3, Frequência F e R4 (informativo)', level: 2 },
      { id: 'processo-iterativo', title: 'Critérios RT e FT e seleção iterativa de medidas', level: 2 },
    ],
  },
  {
    id: 'modulo-3',
    code: '03',
    title: 'Módulo 3 — SPDA Externo, Interno e MPS',
    shortTitle: 'SPDA e MPS (Partes 3 e 4)',
    normRef: 'ABNT NBR 5419-3:2026 e 5419-4:2026',
    description:
      'Dimensionamento completo do SPDA externo (captação, descidas, anéis, aterramento e materiais), SPDA interno (equipotencialização BEP/BEL, distância de segurança s, toque e passo) e MPS (ZPRs, blindagem, roteamento e coordenação de DPS).',
    sections: [
      { id: 'spda-isolado-natural', title: 'SPDA isolado vs. não isolado e componentes naturais', level: 2 },
      { id: 'captacao-metodos', title: 'Subsistema de captação: Ângulo, Malhas e Esfera Rolante', level: 2 },
      { id: 'descidas-aneis', title: 'Subsistema de descidas, anéis intermediários e continuidade', level: 2 },
      { id: 'aterramento-spda', title: 'Subsistema de aterramento (atualização 2026) e cálculo de l1', level: 2 },
      { id: 'calc-aterramento', title: 'Calculadora interativa: Verificação de aterramento (l1, re, lr, lv)', level: 3 },
      { id: 'materiais-secoes', title: 'Materiais, corrosão e seções mínimas (Tabelas 6, 7 e 8)', level: 2 },
      { id: 'equipotencializacao', title: 'SPDA interno: Equipotencialização (BEP / BEL)', level: 2 },
      { id: 'distancia-seguranca', title: 'Distância de segurança (s) e fator kc (Anexo C)', level: 2 },
      { id: 'calc-distancia-s', title: 'Calculadora interativa: Distância de segurança (s)', level: 3 },
      { id: 'toque-passo', title: 'Proteção contra tensões de toque e passo (Seção 8)', level: 2 },
      { id: 'inspecoes-manutencao', title: 'Inspeções, periodicidade e continuidade (Seção 7 e Anexo F)', level: 2 },
      { id: 'mps-zpr', title: 'MPS: Zonas de Proteção contra Raios (ZPR 0A, 0B, 1, 2...)', level: 2 },
      { id: 'blindagem-roteamento', title: 'Aterramento em rede, blindagem magnética e roteamento', level: 2 },
      { id: 'coordenacao-dps', title: 'Coordenação de DPS (Classes I, II e III), UW e UP/F', level: 2 },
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
]

export const SEARCH_INDEX: SearchEntry[] = [
  {
    id: 's-pda-spda-mps',
    moduleId: 'modulo-1',
    sectionId: 'spda-vs-mps',
    title: 'PDA, SPDA vs. MPS',
    keywords: ['PDA', 'SPDA', 'MPS', 'LEMP', 'danos físicos', 'surtos', 'diferença'],
    snippet: 'PDA = SPDA (danos físicos e risco à vida, Parte 3) + MPS (proteção contra LEMP / surtos em sistemas internos, Parte 4).',
    normRef: 'NBR 5419-1:2026, Introdução e Seção 3',
  },
  {
    id: 's-mudancas-2026',
    moduleId: 'inicio',
    sectionId: 'mudancas-2026',
    title: 'Principais mudanças da ABNT NBR 5419:2026',
    keywords: ['2026', '2015', 'R2', 'Frequência F', 'rS', 'Tipo A', 'Tipo B', 'Anexo F', 'cobre 35 mm2', 'protendido'],
    snippet: 'Eliminação de R2 (substituído por F), novo fator rS, Anexo F obrigatório para NG, extinção de Tipo A/B no aterramento e cobre 35 mm².',
    normRef: 'NBR 5419:2026 (Partes 1 a 4)',
  },
  {
    id: 's-fontes-danos-perdas',
    moduleId: 'modulo-1',
    sectionId: 'fontes-danos-perdas',
    title: 'Fontes (S1–S4), Danos (D1–D3) e Perdas (L1, L3, F, L4)',
    keywords: ['S1', 'S2', 'S3', 'S4', 'D1', 'D2', 'D3', 'L1', 'L2', 'L3', 'L4', 'Tabela 2'],
    snippet: 'Mapeamento entre ponto de impacto da descarga, mecanismo físico de dano e perda resultante (L1 vida humana, L3 patrimônio cultural).',
    normRef: 'NBR 5419-1:2026, Seções 5.1–5.2 e Tabela 2',
  },
  {
    id: 's-np',
    moduleId: 'modulo-1',
    sectionId: 'niveis-protecao',
    title: 'Níveis de Proteção (NP I, II, III e IV)',
    keywords: ['NP', 'NP I', 'NP II', 'NP III', 'NP IV', '200 kA', '150 kA', '100 kA', '10/350', 'esfera rolante', 'Tabela 3', 'Tabela 4', 'Tabela 5'],
    snippet: 'Parâmetros máximos (200/150/100 kA), mínimos (3/5/10/16 kA), raios de esfera rolante (20/30/45/60 m) e probabilidades.',
    normRef: 'NBR 5419-1:2026, Seção 8 e Tabelas 3, 4 e 5',
  },
  {
    id: 's-divisao-corrente',
    moduleId: 'modulo-1',
    sectionId: 'efeitos-divisao-corrente',
    title: 'Divisão de corrente (Tabelas E.1 e E.2) e Efeitos térmicos',
    keywords: ['Anexo D', 'Anexo E', 'Tabela E.1', 'Tabela E.2', 'ke', 'IF', 'energia específica', 'W/R', 'força eletrodinâmica'],
    snippet: 'Correntes parciais de descarga esperadas em linhas de energia BT e sinais conforme S1, S2, S3 e S4.',
    normRef: 'NBR 5419-1:2026, Anexos D e E',
  },
  {
    id: 's-ng',
    moduleId: 'modulo-2',
    sectionId: 'densidade-ng',
    title: 'Densidade de descargas atmosféricas NG (Anexo F)',
    keywords: ['NG', 'Anexo F', 'Tabela F.1', 'INPE', 'raios/km2/ano', 'município', 'Campinas', 'São Paulo'],
    snippet: 'Uso obrigatório da Tabela F.1 (DISSM/INPE + UFMT) com 16 classes de 2 a 32 raios/km²/ano por município brasileiro.',
    normRef: 'NBR 5419-2:2026, A.1.3 e Anexo F (Tabela F.1)',
  },
  {
    id: 's-ad-am-al-ai',
    moduleId: 'modulo-2',
    sectionId: 'areas-eventos',
    title: 'Áreas de exposição (AD, AM, AL, AI) e Eventos (ND, NM, NL, NI)',
    keywords: ['AD', 'AM', 'AL', 'AI', 'ND', 'NDJ', 'NM', 'NL', 'NI', 'CD', 'CI', 'CE', 'CT', 'LL', 'Anexo A'],
    snippet: 'Fórmulas AD = LW + 2(3H)(L+W) + π(3H)², AM com 500 m, AL = 40·LL, AI = 4000·LL e fatores de localização/instalação/ambiente.',
    normRef: 'NBR 5419-2:2026, Anexo A (Eq. A.1–A.10)',
  },
  {
    id: 's-probabilidades',
    moduleId: 'modulo-2',
    sectionId: 'fatores-probabilidade',
    title: 'Fatores de Probabilidade (PA, PB, PC, PM, PU, PV, PW, PZ)',
    keywords: ['PA', 'PB', 'PC', 'PM', 'PU', 'PV', 'PW', 'PZ', 'PTA', 'PTU', 'PSPD', 'PEB', 'CLD', 'CLI', 'PLD', 'PLI', 'Anexo B'],
    snippet: 'Equações B.1 a B.11 e Tabelas B.1 a B.9 para probabilidade de dano conforme classe de SPDA, DPS, blindagem e isolação.',
    normRef: 'NBR 5419-2:2026, Anexo B',
  },
  {
    id: 's-ks1-pms',
    moduleId: 'modulo-2',
    sectionId: 'calc-pms',
    title: 'Fatores KS1, KS2, KS3, KS4 e PMS = (KS1·KS2·KS3·KS4)²',
    keywords: ['KS1', 'KS2', 'KS3', 'KS4', 'Ks1', 'Ks2', 'Ks3', 'Ks4', 'PMS', 'wm1', 'wm2', 'roteamento', 'laço', 'UW', 'Eq. B.4'],
    snippet: 'Nova fórmula direta de 2026 para probabilidade de falha de sistemas internos por indução eletromagnética (PM = PSPD × PMS).',
    normRef: 'NBR 5419-2:2026, Anexo B (Eq. B.3–B.7 e Tab. B.5)',
  },
  {
    id: 's-perdas-rs',
    moduleId: 'modulo-2',
    sectionId: 'fatores-perda',
    title: 'Fatores de Perda (LA–LZ), rt, rp, rf, hz e novo rS',
    keywords: ['LA', 'LB', 'LC', 'LM', 'LU', 'LV', 'LW', 'LZ', 'rt', 'rp', 'rf', 'hz', 'rS', 'LT', 'LF', 'LO', 'Anexo C'],
    snippet: 'Equações de perda C.1 a C.7 com novo fator estrutural rS (2 para madeira/alvenaria simples; 1 para metálica/concreto armado).',
    normRef: 'NBR 5419-2:2026, Anexo C (Tabelas C.1–C.9)',
  },
  {
    id: 's-riscos-frequencia',
    moduleId: 'modulo-2',
    sectionId: 'composicao-riscos',
    title: 'Riscos R1, R3, R4 e Frequência de Danos F (RT e FT)',
    keywords: ['R1', 'R3', 'R4', 'RT', 'Frequência F', 'FT', '10^-5', '10^-4', '0,1', 'sistema crítico', 'Anexo D', 'custo-benefício'],
    snippet: 'Composição de R1 (RT=10⁻⁵), R3 (RT=10⁻⁴), Frequência F (FT=0,1 crítico / 1 não crítico) e análise econômica R4 (Anexo D).',
    normRef: 'NBR 5419-2:2026, Seções 4.3, 5, 6, 7 e Anexo D',
  },
  {
    id: 's-captacao',
    moduleId: 'modulo-3',
    sectionId: 'captacao-metodos',
    title: 'Métodos de Captação: Ângulo de Proteção, Malhas e Esfera Rolante',
    keywords: ['esfera rolante', 'ângulo de proteção', 'malhas', 'captor', 'Franklin', 'Faraday', 'Tabela 2', 'Figura 1', 'descarga lateral', '60 m', 'Tabela 3'],
    snippet: 'Raios 20/30/45/60 m, malhas 5×5 a 20×20 m, limites do ângulo de proteção, telhas metálicas (Tabela 3) e fachadas > 60 m.',
    normRef: 'NBR 5419-3:2026, Seção 5.3, Tabelas 2–4 e Fig. 1',
  },
  {
    id: 's-descidas',
    moduleId: 'modulo-3',
    sectionId: 'descidas-aneis',
    title: 'Descidas, Anéis Intermediários e Concreto Armado (Protendido)',
    keywords: ['descidas', 'anéis', 'Tabela 5', '10 m', '15 m', '20 m', 'protendido', 'armadura natural', 'continuidade', '0,2 ohm', '1 ohm'],
    snippet: 'Espaçamento 10/10/15/20 m (NP I–IV), proibição de concreto protendido, fixações e ensaio de continuidade elétrica (Anexo F).',
    normRef: 'NBR 5419-3:2026, Seção 5.4, Tabela 5 e Anexo F',
  },
  {
    id: 's-aterramento',
    moduleId: 'modulo-3',
    sectionId: 'aterramento-spda',
    title: 'Aterramento (sem Tipo A/B em 2026), l1, re, lr e lv',
    keywords: ['aterramento', 'Tipo A', 'Tipo B', 'l1', 're', 'lr', 'lv', 'anel', 'fundação', 'Figura 3', 'resistividade', 'resistência ôhmica'],
    snippet: 'Ordem preferencial (fundações → anel), verificação re ≥ l1, fórmulas 0,03ρ-10 e 0,02ρ-11, e dispensa de medição ôhmica em inspeção.',
    normRef: 'NBR 5419-3:2026, Seção 5.5, Fig. 3 e Eq. 1–3',
  },
  {
    id: 's-materiais',
    moduleId: 'modulo-3',
    sectionId: 'materiais-secoes',
    title: 'Materiais e Seções Mínimas (Cobre 35 mm², Alumínio 70 mm², Aço 50 mm²)',
    keywords: ['materiais', 'seção mínima', 'Tabela 6', 'Tabela 7', 'Tabela 8', 'cobre', '35 mm2', '50 mm2', 'alumínio', 'aço zincado', 'corrosão galvânica'],
    snippet: 'Cobre unificado para 35 mm² na captação e descidas; 50 mm² enterrado; restrições de alumínio no concreto/solo e transição aço zincado.',
    normRef: 'NBR 5419-3:2026, Tabelas 6, 7 e 8',
  },
  {
    id: 's-bep-bel',
    moduleId: 'modulo-3',
    sectionId: 'equipotencializacao',
    title: 'Equipotencialização (BEP / BEL) e Seções Mínimas',
    keywords: ['BEP', 'BEL', 'equipotencialização', 'Tabela 9', 'Tabela 10', '16 mm2', '6 mm2', 'Anexo B', 'condutor de ligação'],
    snippet: 'Ligação equipotencial principal e local de massas metálicas e linhas entrantes (16 mm² Cu entre barras; 6 mm² Cu partes internas).',
    normRef: 'NBR 5419-3:2026, Seção 6.2, Tabelas 9–10 e Anexo B',
  },
  {
    id: 's-distancia-s',
    moduleId: 'modulo-3',
    sectionId: 'distancia-seguranca',
    title: 'Distância de Segurança s = (ki/km) · kc · l',
    keywords: ['distância de segurança', 'centelhamento', 's', 'ki', 'km', 'kc', 'Tabela 11', 'Tabela 12', 'Tabela 13', 'Anexo C'],
    snippet: 'Prevenção de centelhamento perigoso entre SPDA e instalações internas; cálculo simplificado e detalhado (n descidas e malha).',
    normRef: 'NBR 5419-3:2026, Seção 6.3, Tabelas 11–13 e Anexo C',
  },
  {
    id: 's-toque-passo',
    moduleId: 'modulo-3',
    sectionId: 'toque-passo',
    title: 'Proteção contra Tensões de Toque e Passo',
    keywords: ['toque', 'passo', 'XLPE', '3 mm', '100 kV', 'asfalto', '5 cm', 'PVC', '3 m', 'Seção 8'],
    snippet: 'Condições de tolerabilidade (acesso limitado, ≥10 descidas naturais, asfalto 5 cm) e isolação 100 kV (eletroduto PVC não isola).',
    normRef: 'NBR 5419-3:2026, Seção 8',
  },
  {
    id: 's-zpr',
    moduleId: 'modulo-3',
    sectionId: 'mps-zpr',
    title: 'Zonas de Proteção contra Raios (ZPR 0A, 0B, 1, 2...)',
    keywords: ['ZPR', 'ZPR 0A', 'ZPR 0B', 'ZPR 1', 'ZPR 2', 'fronteira', 'MPS', 'blindagem espacial', 'LEMP'],
    snippet: 'Conceito de blindagem em camadas, fronteiras de ZPR, redução sucessiva de campos eletromagnéticos e surtos conduzidos.',
    normRef: 'NBR 5419-4:2026, Seção 4.3',
  },
  {
    id: 's-blindagem',
    moduleId: 'modulo-3',
    sectionId: 'blindagem-roteamento',
    title: 'Aterramento em Rede (SS / MM), Blindagem (SF) e Roteamento',
    keywords: ['SS', 'MM', 'blindagem', 'SF', 'fator de blindagem', 'ds/1', 'ds/2', 'wm', 'roteamento', 'laço de indução', 'Tabela 1'],
    snippet: 'Topologias estrela/malha, eficiência de blindagem SF (wm < 5 m), distância de segurança ds e seções de ligação de DPS (16/6/2,5 mm²).',
    normRef: 'NBR 5419-4:2026, Seções 5, 6 e Anexo A',
  },
  {
    id: 's-dps',
    moduleId: 'modulo-3',
    sectionId: 'coordenacao-dps',
    title: 'Coordenação de DPS (Classes I, II e III), UW e UP/F',
    keywords: ['DPS', 'Classe I', 'Classe II', 'Classe III', 'Iimp', 'In', 'UP', 'UP/F', 'UW', '0,8 UW', '0,5 UW', 'delta U', '10 m', 'Anexo C', 'Tabela A.1'],
    snippet: 'Anexo C normativo em 2026: queda indutiva ΔU ≈ 0,1 kV/(kA·m), critérios UP/F ≤ UW / 0,8·UW / 0,5·UW e coordenação energética.',
    normRef: 'NBR 5419-4:2026, Seção 7, Anexo A (Tab. A.1) e Anexo C',
  },
  {
    id: 's-memorial',
    moduleId: 'modulo-4',
    sectionId: 'estrutura-memorial',
    title: 'Estrutura do Memorial de Cálculo de SPDA',
    keywords: ['memorial', 'memorial de cálculo', 'documentação', 'ART', '7.5', '9.4', 'template', 'modelo', 'checklist'],
    snippet: 'Estrutura executiva completa conforme NBR 5419-3 (7.5.3) e NBR 5419-4 (9.4), com modelo copiável e checklist de revisão.',
    normRef: 'NBR 5419-3:2026 (7.5) e NBR 5419-4:2026 (9.4)',
  },
  {
    id: 's-exemplo',
    moduleId: 'modulo-4',
    sectionId: 'exemplo-guiado',
    title: 'Exemplo Numérico Guiado Completo (Galpão em Campinas/SP)',
    keywords: ['exemplo', 'numérico', 'galpão', 'Campinas', '40 m', '25 m', '10 m', 'NP III', 'R1', 'F', 'memória de cálculo'],
    snippet: 'Cálculo auditado passo a passo de um galpão comercial/logístico (40×25×10 m): risco inicial, NP III + DPS, malha, descidas, anel, s e DPS.',
    normRef: 'NBR 5419:2026 (Partes 1 a 4)',
  },
]
