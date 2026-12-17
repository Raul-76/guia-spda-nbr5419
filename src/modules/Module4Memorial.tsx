import { useEffect, useState } from 'react'
import { CheckCircle2, CheckSquare, ClipboardCheck, RotateCcw, Square } from 'lucide-react'
import { Callout } from '../components/ui/Callout'
import { CopyButton } from '../components/ui/CopyButton'
import { DataTable } from '../components/ui/DataTable'
import { Math as Katex } from '../components/ui/Math'
import { NormBadge } from '../components/ui/NormBadge'
import { SectionHeading } from '../components/ui/SectionHeading'

const MEMORIAL_TEMPLATE = `# MEMORIAL DE CÁLCULO DE SPDA E MPS
(Fundamentado na ABNT NBR 5419:2026 — Partes 1, 2, 3 e 4, 2ª Edição)

## 1. IDENTIFICAÇÃO E CAPA
- Empreendimento / Cliente: [Nome do Empreendimento / Razão Social]
- Endereço / Município / UF: [Logradouro, nº — Município/UF]
- Responsável Técnico: [Nome completo — Eng. Eletricista — CREA XX-000000/D]
- ART / RRT de Projeto: [Número da ART]
- Código do Documento / Revisão / Data: [MC-SPDA-001 | Rev. 00 | DD/MM/AAAA]

## 2. OBJETIVO E ESCOPO
Elaborar a Análise de Risco (R1, R3 e Frequência de Danos F) e o dimensionamento executivo da Proteção contra Descargas Atmosféricas (PDA = SPDA Externo + SPDA Interno + MPS) para a edificação identificada na Seção 1, visando garantir R1 ≤ 10⁻⁵ ano⁻¹, R3 ≤ 10⁻⁴ ano⁻¹ (quando aplicável) e F ≤ FT.

## 3. NORMAS APLICÁVEIS
- ABNT NBR 5419-1:2026 — Proteção contra descargas atmosféricas — Parte 1: Princípios gerais.
- ABNT NBR 5419-2:2026 — Proteção contra descargas atmosféricas — Parte 2: Análise de risco.
- ABNT NBR 5419-3:2026 — Proteção contra descargas atmosféricas — Parte 3: Danos físicos a estruturas e perigos à vida.
- ABNT NBR 5419-4:2026 — Proteção contra descargas atmosféricas — Parte 4: Sistemas elétricos e eletrônicos internos à estrutura.
- ABNT NBR 5410 — Instalações elétricas de baixa tensão (equipotencialização e DPS).
- [Se houver sistema FV: ABNT NBR IEC 61643-31 e 61643-32].

## 4. PREMISSAS E DADOS DE ENTRADA
- Densidade NG (NBR 5419-2:2026, Anexo F, Tabela F.1): [XX] raios/(km²·ano) — Município: [Cidade/UF].
- Geometria da estrutura: L = [XX] m | W = [XX] m | H = [XX] m | Saliências HP = [XX] m | Perímetro = [XX] m | Área A = [XX] m².
- Sistema construtivo: [Concreto armado contínuo / Pré-moldado / Estrutura metálica / Alvenaria simples] → Fator estrutural rS = [1 ou 2] (Tab. C.7). Nota: Armaduras protendidas NÃO utilizadas (NBR 5419-3:2026, 5.3.2.16.6 / 5.4.5.2).
- Localização e entorno: CD = [0,25 / 0,5 / 1 / 2] (Tab. A.1) | Ambiente CE = [1 / 0,5 / 0,1 / 0,01] (Tab. A.4).
- Ocupação e zonas de estudo (ZS): [Descrever zonas ZS, nº de pessoas nz/nt, horas/ano tz, piso rt, risco de incêndio/explosão rf, combate rp, pânico hz].
- Linhas entrantes (SL):
  1. Energia ([BT/AT, aérea/enterrada, blindada/não blindada]): LL = [XX] m, CI = [XX], CT = [XX], UW = [XX] kV.
  2. Telecomunicações / Dados ([cobre/fibra]): LL = [XX] m, CI = [XX], CT = [XX], UW = [XX] kV.
  3. Tubulações metálicas: [Água / Gás / Incêndio — equipotencializadas ao BEP].
- Resistividade aparente do solo (ensaio de Wenner ou projeto): ρ = [XX] Ω·m.

## 5. MEMÓRIA DA ANÁLISE DE RISCO (ABNT NBR 5419-2:2026)
5.1 Áreas de Exposição e Eventos Anuais (Anexo A):
- AD = L·W + 2(3H)(L+W) + π(3H)² = [XX] m² → ND = NG · AD · CD · 10⁻⁶ = [XX] eventos/ano.
- AM = 2·500(L+W) + π·500² = [XX] m² → NM = NG · AM · 10⁻⁶ = [XX] eventos/ano.
- AL = 40·LL = [XX] m² → NL = [XX] eventos/ano | AI = 4000·LL = [XX] m² → NI = [XX] eventos/ano.

5.2 Cenário Inicial (Sem Proteção):
- R1 inicial = RA + RB + (RC + RM) + RU + RV + (RW + RZ) = [XX] ano⁻¹  [vs. RT = 1,0×10⁻⁵ → APROVADO / REPROVADO].
- R3 inicial = RB3 + RV3 = [XX ou N/A]  [vs. RT = 1,0×10⁻⁴].
- Frequência F inicial = FB + FC + FM + FV + FW + FZ = [XX] ano⁻¹  [vs. FT = 0,1 (crítico) ou 1,0 (não crítico)].

5.3 Medidas de Proteção Selecionadas e Cenário Final:
- SPDA Classe [I / II / III / IV] (PB = [XX], Tab. B.2).
- Proteção toque/passo: [Descrição] (PTA = [XX], Tab. B.1).
- Sistema coordenado de DPS Classe [I/II/III] na entrada e quadros (PEB = [XX], PSPD = [XX], Tab. B.3/B.7).
- Blindagem e roteamento: KS1 = [XX], KS2 = [XX], KS3 = [XX], KS4 = [XX] → PMS = (KS1·KS2·KS3·KS4)² = [XX].
- R1 final = [XX] ≤ 1,0×10⁻⁵ ano⁻¹ (ATENDIDO).
- F final = [XX] ≤ FT (ATENDIDO).

## 6. DIMENSIONAMENTO DO SPDA EXTERNO (ABNT NBR 5419-3:2026)
- Tipo: [SPDA Não Isolado / Isolado] — Nível de Proteção [NP I / II / III / IV].
- Subsistema de Captação (Seção 5.3, Tab. 2 e 7): Método [Malhas w×w m / Esfera Rolante R = XX m / Ângulo α]. Material e seção: [Ex.: Cobre nu 35 mm² — Tab. 7].
- Subsistema de Descidas e Anéis (Seção 5.4, Tab. 5 e 7): Perímetro [XX] m ÷ [10/15/20] m → [n] descidas em [Cobre nu 35 mm² / Natural contínua], conexões de ensaio a 1,5 m, fixações ≤ 1,0 m (horiz.) / 1,5 m (vert.), sem emendas nas descidas.
- Subsistema de Aterramento (Seção 5.5, Fig. 3 e Tab. 8): Arranjo preferencial [Fundações interligadas / Anel fechado em cobre nu 50 mm² a 0,5 m de prof. e ~1 m das paredes].
  Verificação Eq. 1: re = √(A/π) = [XX] m vs. l1 = [XX] m → [Atende sem complementação / Complementar com lr = XX m ou lv = XX m].

## 7. SPDA INTERNO, DISTÂNCIA s E TOQUE/PASSO (ABNT NBR 5419-3:2026)
- Equipotencialização (Seção 6.2, Tab. 9–10): BEP em cobre ≥ 50 mm² ligado ao aterramento em cobre 50 mm² (5419-4, Tab. 1); ligações entre barras em cobre 16 mm²; massas metálicas internas em cobre 6 mm².
- Distância de Segurança s (Seção 6.3, Eq. 5, Tab. 11–13 / Anexo C):
  s = (ki / km) · kc · l = ([XX] / [XX]) · [XX] · [XX] = [XX] m.
  Afastamento adotado em projeto d = [XX] m ≥ s (ou equipotencialização direta especificada em planta).
- Tensão de Toque e Passo (Seção 8): [Isolação ≥ 3 mm XLPE (100 kV) / ≥ 5 cm asfalto / ≥ 10 descidas naturais / barreiras].

## 8. PROJETO DAS MPS E COORDENAÇÃO DE DPS (ABNT NBR 5419-4:2026)
- Zoneamento ZPR: ZPR 0A (externo) → ZPR 0B (volume protegido) → ZPR 1 (interior após BEP/DPS Cl. I) → ZPR 2 (salas técnicas/racks).
- DPS Entrada Energia (Fronteira 0/1): Classe I+II, I_imp ≥ [XX] kA (10/350 µs, NBR 5419-1 Tab. E.1), UP = [XX] kV, cabos de ligação Cu 16 mm² com L1+L2 ≤ 0,5 m, proteção de retaguarda por fusível.
  Verificação Anexo C (C.2.1.3–C.2.1.9): ΔU ≈ 0,1·I·(L1+L2) = [XX] kV → UP/F = [XX] kV ≤ [0,8 ou 0,5]·UW = [XX] kV.
- DPS Estágios Internos (Quadros > 10 m / Salas críticas): DPS Classe II (cabos Cu 6 mm²) e Classe III (Cu 2,5 mm²).
- DPS Linhas de Sinal / Dados: I_imp ≥ [XX] kA (Tab. E.2), UP ≤ [XX] kV (ou especificação de fibra óptica dielétrica).

## 9. PLANO DE INSPEÇÕES, MANUTENÇÃO E ANEXOS (5419-3 Seção 7.5.3 e 5419-4 Seção 9.4)
- Periodicidade máxima de inspeção visual e documental: [1 ano ou 3 anos] (5419-3, 7.3.2-f).
- Ensaios em inspeção: Continuidade elétrica com instrumento 4 fios (1 A a 5 A, CC ou ≠ 60 Hz; proibido multímetro ou alicate terrômetro — Anexo F). Não é necessária medição de resistência ôhmica nas inspeções (5419-3, 5.5.1.2 e 7.1.4).
- Anexos obrigatórios: Plantas baixas e cortes (captação, descidas, aterramento, ZPR, BEP/BEL), detalhes de fixação/conexões, lista quantitativa de materiais, laudo de estratificação do solo (quando aplicável), manuais/datasheets dos DPS e ART assinada.`

interface ChecklistItem {
  id: string
  category: string
  text: string
  normRef: string
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'chk-1',
    category: 'Análise de Risco (Parte 2)',
    text: 'Valor de NG obtido exclusivamente na Tabela F.1 do Anexo F normativo da ABNT NBR 5419-2:2026 (não usar mapas de 2015).',
    normRef: '5419-2, A.1.3 e Anexo F',
  },
  {
    id: 'chk-2',
    category: 'Análise de Risco (Parte 2)',
    text: 'Avaliados R1 (≤ 10⁻⁵), R3 (≤ 10⁻⁴, se houver patrimônio cultural) e Frequência de Danos F (≤ 0,1 crítico / ≤ 1 não crítico) em substituição ao antigo R2.',
    normRef: '5419-2, Tab. 4 e Seção 7',
  },
  {
    id: 'chk-3',
    category: 'Análise de Risco (Parte 2)',
    text: 'Aplicado o novo fator estrutural rS (2 para madeira/alvenaria simples; 1 para metálica/concreto armado) e a fórmula direta PMS = (KS1·KS2·KS3·KS4)².',
    normRef: '5419-2, Eq. B.4 e Tab. C.7',
  },
  {
    id: 'chk-4',
    category: 'Análise de Risco (Parte 2)',
    text: 'Todas as linhas entrantes (energia, telecom, CFTV externo, portões, tubulações metálicas) incluídas com fatores CI, CE, CT, CLD, CLI, PLD e PLI corretos.',
    normRef: '5419-2, Anexos A e B',
  },
  {
    id: 'chk-5',
    category: 'SPDA Externo (Parte 3)',
    text: 'Nenhuma armadura de concreto protendido foi utilizada como componente natural de captação ou descida.',
    normRef: '5419-3, 5.3.2.16.6 e 5.4.5.2',
  },
  {
    id: 'chk-6',
    category: 'SPDA Externo (Parte 3)',
    text: 'Seções mínimas conformes com 2026: cobre 35 mm² na captação e descidas (Tab. 7) e 50 mm² enterrado (Tab. 8); alumínio vedado no solo/concreto.',
    normRef: '5419-3, Tabelas 6, 7 e 8',
  },
  {
    id: 'chk-7',
    category: 'SPDA Externo (Parte 3)',
    text: 'Se H > 60 m, verificadas descargas laterais nos 20% superiores com esfera rolante de 60 m; em telhados > 10%, condutores previstos nas cumeeiras.',
    normRef: '5419-3, 5.3.2.6 e 5.3.2.14.2',
  },
  {
    id: 'chk-8',
    category: 'SPDA Externo (Parte 3)',
    text: 'Aterramento projetado segundo ordem preferencial 2026 (fundações → anel; sem nomenclatura Tipo A/B) e verificado critério re ≥ l1 (ou complementação lr/lv).',
    normRef: '5419-3, 5.5.2.1–5.5.2.4',
  },
  {
    id: 'chk-9',
    category: 'SPDA Interno (Parte 3)',
    text: 'Distância de segurança s calculada nos pontos de aproximação (cobertura/fachada) e medidas de toque/passo especificadas (lembrando que PVC mecânico não isola 100 kV).',
    normRef: '5419-3, Seções 6.3 e 8',
  },
  {
    id: 'chk-10',
    category: 'MPS e DPS (Parte 4)',
    text: 'Coordenação de DPS validada segundo Anexo C normativo: I_imp (10/350 µs) na fronteira 0/1, cabos ≤ 0,5 m (16/6/2,5 mm² Cu) e UP/F ≤ UW / 0,8·UW / 0,5·UW.',
    normRef: '5419-4, Tab. 1 e Anexo C',
  },
  {
    id: 'chk-11',
    category: 'Documentação e Inspeção',
    text: 'Documentação mínima completa (plantas, memorial, especificações, periodicidade 1 ou 3 anos, critério de continuidade Anexo F e ART) pronta para emissão.',
    normRef: '5419-3 (7.5.3) e 5419-4 (9.4)',
  },
]

const STORAGE_KEY = 'spda-nbr5419-2026-memorial-checklist'

export function Module4Memorial() {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked))
    } catch {
      // ignore storage errors
    }
  }, [checked])

  const completedCount = CHECKLIST_ITEMS.filter((i) => checked[i.id]).length
  const pct = Math.round((completedCount / CHECKLIST_ITEMS.length) * 100)

  const toggleItem = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <article className="doc-prose">
      <header className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-amber-300 dark:bg-slate-100 dark:text-slate-950">
            MÓDULO 04
          </span>
          <NormBadge>NBR 5419-3:2026 (7.5) e NBR 5419-4:2026 (9.4)</NormBadge>
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Como Fazer um Memorial de Cálculo de SPDA (Guia Prático)
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Da folha de rosto à ART: estrutura profissional completa de um Memorial de Cálculo de
          SPDA/MPS, exemplo numérico auditado de ponta a ponta (Galpão Logístico em Campinas/SP),
          modelo copiável pronto para editar e checklist interativo de revisão pré-emissão.
        </p>
      </header>

      {/* 4.1 Estrutura padrão */}
      <SectionHeading
        id="estrutura-memorial"
        title="Estrutura padrão de um Memorial de Cálculo profissional"
        normRef="NBR 5419-3:2026, Seção 7.5.3 (a–h) e NBR 5419-4:2026, Seção 9.4"
      />
      <p>
        Um Memorial de Cálculo não é apenas "a impressão de uma planilha de risco": ele é o
        documento de engenharia com força legal (vinculado à ART/RRT) que justifica cada decisão
        construtiva, permite auditoria por terceiros e serve de linha de base para todas as
        inspeções periódicas futuras. As seções obrigatórias conforme{' '}
        <strong>NBR 5419-3:2026 (Seção 7.5.3)</strong> e{' '}
        <strong>NBR 5419-4:2026 (Seção 9.4)</strong> são:
      </p>

      <DataTable
        title="Roteiro de capítulos de um Memorial de Cálculo completo de SPDA e MPS"
        normRef="NBR 5419-3:2026 (7.5.3) e NBR 5419-4:2026 (9.4)"
        compact
        headers={['Capítulo', 'Conteúdo técnico indispensável', 'Justificativa normativa']}
        rows={[
          ['1. Capa e Controle', 'Identificação da obra, endereço, cliente, RT (CREA), nº da ART, revisão e data.', 'Rastreabilidade e responsabilidade técnica.'],
          ['2. Objetivo e Normas', 'Escopo exato (nova obra, reforma, adequação) e citação das 4 partes da NBR 5419:2026 + NBR 5410.', 'Delimita a base legal vigente.'],
          ['3. Premissas e Entradas', 'Geometria (L, W, H), uso, pessoas, piso, incêndio, estrutura (rS), linhas entrantes, ρ do solo e NG (Anexo F).', 'Garante reprodutibilidade da análise de risco.'],
          ['4. Análise de Risco', 'Cenário inicial sem proteção (R1, R3, F), diagnóstico da parcela dominante, seleção de medidas e recálculo final.', 'NBR 5419-2:2026, Seções 5 e 7.'],
          ['5. SPDA Externo', 'Captação (método e malha/esfera), nº e espaçamento de descidas/anéis, aterramento (re vs. l1) e materiais (Tab. 6–8).', 'NBR 5419-3:2026, Seção 5 e 7.5.3.'],
          ['6. SPDA Interno / Toque', 'BEP/BEL e seções (Tab. 9–10), cálculo da distância de segurança s em pontos críticos e medidas de toque/passo.', 'NBR 5419-3:2026, Seções 6 e 8.'],
          ['7. MPS e DPS', 'Mapa de ZPR, blindagem/roteamento, I_imp / I_n (5419-1 Tab. E.1–E.2) e verificação UP/F vs. UW (Anexo C).', 'NBR 5419-4:2026, Seções 4–7, 9.4 e Anexo C.'],
          ['8. Conclusão e Anexos', 'Síntese executiva, plano de inspeções (1 ou 3 anos, continuidade Anexo F), desenhos, datasheets e ART.', 'NBR 5419-3:2026, Seção 7.3 e 7.5.3.'],
        ]}
      />

      {/* 4.2 Exemplo Numérico Guiado */}
      <SectionHeading
        id="exemplo-guiado"
        title="Exemplo numérico guiado do início ao fim"
        normRef="Aplicação integral das Partes 1, 2, 3 e 4 (2026)"
      />
      <p>
        A seguir, resolvemos <strong>do zero até a especificação final</strong> o Memorial de
        Cálculo de um <strong>Galpão Logístico e Escritório Comercial</strong> localizado em{' '}
        <strong>Campinas/SP</strong>, demonstrando exatamente como cada dado entra nas equações e
        como redigir a justificativa técnica no documento.
      </p>

      {/* Etapa 1 */}
      <SectionHeading
        id="exemplo-dados"
        level={3}
        title="Etapa 1 — Premissas, geometria, linhas e NG oficial (Campinas/SP)"
        normRef="NBR 5419-2:2026, Anexos A, C e F"
      />
      <DataTable
        title="Dados de entrada auditados — Galpão Logístico em Campinas/SP"
        normRef="NBR 5419-2:2026, Tabelas A.1–A.4, C.2–C.7 e F.1"
        compact
        headers={['Parâmetro', 'Valor adotado', 'Base normativa / Justificativa para o memorial']}
        rows={[
          ['Município e NG', <strong>Campinas/SP → NG = 18 raios/(km²·ano)</strong>, 'NBR 5419-2:2026, Anexo F, Tabela F.1.'],
          ['Geometria', <strong>L = 40 m, W = 25 m, H = 10 m</strong>, 'Cobertura plana (<10%), sem saliências. A = 1 000 m²; Perímetro = 130 m.'],
          ['Localização e ambiente', <strong>CD = 1,0 | CE = 0,5</strong>, 'Estrutura isolada em distrito industrial suburbano (Tab. A.1 e A.4).'],
          ['Sistema construtivo', <strong>Pré-moldado robusto → rS = 1</strong>, 'Concreto armado/pré-moldado sem continuidade validada → SPDA dedicado; rS = 1 (Tab. C.7).'],
          ['Ocupação (Zona única ZS)', <strong>60 pessoas · 2 pav. mezanino · tz = 2 920 h/ano</strong>, 'nz/nt = 1; tz/8760 = 1/3; baixo pânico hz = 2 (Tab. C.6); comercial/industrial LF = 2×10⁻², LT = 10⁻² (Tab. C.2).'],
          ['Piso e incêndio', <strong>rt = 10⁻² · rf = 10⁻² · rp = 0,5</strong>, 'Piso concreto (Tab. C.3); carga normal 400–800 MJ/m² (Tab. C.5); extintores + hidrantes + alarme manual (Tab. C.4).'],
          ['Explosão / Cultural', <strong>Não aplicável (LO = 0; R3 = 0)</strong>, 'Sem atmosferas explosivas, sem UTI/hospital, sem patrimônio cultural.'],
          ['Linha 1 — Energia BT', <strong>Aérea não blindada · LL = 250 m · UW = 2,5 kV</strong>, '220/380 V (Cat. II). CI = 1, CT = 1, CLD = CLI = 1, PLD = 1, PLI = 0,3 (Tab. B.9). Não crítico (FT = 1).'],
          ['Linha 2 — Dados/Telecom', <strong>Aérea não blindada · LL = 250 m · UW = 1,5 kV</strong>, 'Cabo metálico externo ETI. CI = 1, CT = 1, CLD = CLI = 1, PLD = 1, PLI = 0,5 (Tab. B.9). Não crítico (FT = 1).'],
          ['Solo (sondagem Wenner)', <strong>ρ = 350 Ω·m</strong>, 'Valor característico utilizado na verificação do aterramento (Parte 3, 5.5).'],
        ]}
      />

      {/* Etapa 2 */}
      <SectionHeading
        id="exemplo-risco-inicial"
        level={3}
        title="Etapa 2 — Áreas, eventos e análise de risco inicial (sem proteção)"
        normRef="NBR 5419-2:2026, Anexos A, B, C e Seção 7"
      />
      <p>
        Calculam-se primeiro as áreas de exposição equivalente e o número médio anual de eventos
        perigosos (Eqs. A.1 a A.10):
      </p>
      <Katex
        block
        tex="\begin{aligned}
A_D &= 40 \cdot 25 + 2(30)(40 + 25) + \pi(30)^2 = 1\,000 + 3\,900 + 2\,827{,}43 = 7\,727{,}43\ \text{m}^2 \\
N_D &= 18 \cdot 7\,727{,}43 \cdot 1 \cdot 10^{-6} = \mathbf{0{,}1391\ \text{eventos/ano}} \\[4pt]
A_M &= 2 \cdot 500(40 + 25) + \pi \cdot 500^2 = 850\,398{,}16\ \text{m}^2 \implies N_M = 18 \cdot 850\,398{,}16 \cdot 10^{-6} = \mathbf{15{,}307\ \text{eventos/ano}} \\[4pt]
A_L &= 40 \cdot 250 = 10\,000\ \text{m}^2 \implies N_L = 18 \cdot 10\,000 \cdot 1 \cdot 0{,}5 \cdot 1 \cdot 10^{-6} = \mathbf{0{,}0900\ \text{eventos/ano}} \ \text{(por linha)} \\
A_I &= 4\,000 \cdot 250 = 10^6\ \text{m}^2 \implies N_I = 18 \cdot 10^6 \cdot 1 \cdot 0{,}5 \cdot 1 \cdot 10^{-6} = \mathbf{9{,}000\ \text{eventos/ano}} \ \text{(por linha)}
\end{aligned}"
        label="Cálculo de áreas e eventos anuais — Exemplo Campinas/SP"
      />

      <p>
        Em seguida, calculam-se os fatores de perda <Katex tex="L_1" /> (Eqs. C.1 a C.3, com{' '}
        <Katex tex="r_S = 1" />):
      </p>
      <Katex
        block
        tex="\begin{aligned}
L_A = L_U &= r_t \cdot L_T \cdot \frac{n_z}{n_t} \cdot \frac{t_z}{8\,760} \cdot r_s = 10^{-2} \cdot 10^{-2} \cdot 1 \cdot \frac{2\,920}{8\,760} \cdot 1 = \mathbf{3{,}333 \times 10^{-5}} \\[4pt]
L_B = L_V &= r_p \cdot r_f \cdot h_z \cdot L_F \cdot \frac{n_z}{n_t} \cdot \frac{t_z}{8\,760} \cdot r_s = 0{,}5 \cdot 10^{-2} \cdot 2 \cdot (2 \times 10^{-2}) \cdot 1 \cdot \frac{1}{3} \cdot 1 = \mathbf{6{,}667 \times 10^{-5}}
\end{aligned}"
        label="Fatores de perda L1 — NBR 5419-2:2026, Eqs. C.1–C.3"
      />

      <p>
        <strong>Sem nenhuma medida de proteção</strong> (<Katex tex="P_A = P_B = P_U = P_V = P_C = P_{EB} = P_W = 1" />;{' '}
        <Katex tex="K_{S1} = K_{S2} = K_{S3} = 1" />):
      </p>
      <Katex
        block
        tex="\begin{aligned}
R_{A1} &= 0{,}1391 \cdot 1 \cdot 3{,}333 \times 10^{-5} = 4{,}64 \times 10^{-6} \\
R_{B1} &= 0{,}1391 \cdot 1 \cdot 6{,}667 \times 10^{-5} = 9{,}27 \times 10^{-6} \\
R_{U1} &= 2 \cdot (0{,}0900 \cdot 1 \cdot 3{,}333 \times 10^{-5}) = 6{,}00 \times 10^{-6} \quad (\text{soma energia + dados}) \\
R_{V1} &= 2 \cdot (0{,}0900 \cdot 1 \cdot 6{,}667 \times 10^{-5}) = 1{,}20 \times 10^{-5} \quad (\text{soma energia + dados}) \\[4pt]
\mathbf{R_{1,\text{inicial}}} &= \mathbf{3{,}19 \times 10^{-5}\ \text{ano}^{-1}} > R_T = 1{,}00 \times 10^{-5}\ \text{ano}^{-1} \quad \mathbf{(\text{REPROVADO — 3,19}\times\text{ acima!})}
\end{aligned}"
        label="Risco R1 inicial — Sem proteção"
      />

      <p>
        Avaliando também a <strong>Frequência de Danos <Katex tex="F" /></strong> (equipamentos
        internos fora de ZPR <Katex tex="0_A \implies F_B = 0" />):
      </p>
      <Katex
        block
        tex="\begin{aligned}
P_{MS,\text{en}} &= (1 \cdot 1 \cdot 1 \cdot \tfrac{1}{2{,}5})^2 = 0{,}1600 \implies F_{\text{en},0} = 0{,}1391 + 15{,}307(0{,}16) + 0{,}09 + 0{,}09 + 9(0{,}3) = \mathbf{5{,}47\ \text{ano}^{-1}} \\
P_{MS,\text{dad}} &= (1 \cdot 1 \cdot 1 \cdot \tfrac{1}{1{,}5})^2 = 0{,}4444 \implies F_{\text{dad},0} = 0{,}1391 + 15{,}307(0{,}4444) + 0{,}09 + 0{,}09 + 9(0{,}5) = \mathbf{11{,}62\ \text{ano}^{-1}} \\
\mathbf{F_{\text{zona},0}} &= \mathbf{15{,}86\ \text{falhas/ano}} \gg F_T = 1{,}0\ \text{ano}^{-1} \quad \mathbf{(\text{REPROVADO!})}
\end{aligned}"
        label="Frequência de Danos F inicial — Sem MPS"
      />

      {/* Etapa 3 */}
      <SectionHeading
        id="exemplo-medidas"
        level={3}
        title="Etapa 3 — Seleção de medidas e recálculo (R1 ≤ RT e F ≤ FT)"
        normRef="NBR 5419-2:2026, Seções 5.4 e 7.3"
      />
      <p>
        <strong>Diagnóstico técnico para redigir no memorial:</strong> em <Katex tex="R_1" />, as
        parcelas dominantes são <Katex tex="R_V" /> (37,6%, surto conduzido nas linhas aéreas) e{' '}
        <Katex tex="R_B" /> (29,1%, descarga direta na edificação). Em <Katex tex="F" />, dominam{' '}
        <Katex tex="F_M" /> (indução eletromagnética por laços abertos) e <Katex tex="F_Z" />{' '}
        (surtos induzidos nas linhas aéreas). Portanto, propõe-se o conjunto otimizado:
      </p>
      <ul className="my-3">
        <li>
          <strong>SPDA Externo Classe III (NP III):</strong> reduz <Katex tex="P_B" /> de{' '}
          <Katex tex="1" /> para <strong><Katex tex="0{,}1" /></strong> (Tab. B.2);
        </li>
        <li>
          <strong>Isolação elétrica nas descidas (≥ 3 mm XLPE, 100 kV):</strong> reduz{' '}
          <Katex tex="P_{TA}" /> para <strong><Katex tex="10^{-2}" /></strong> (Tab. B.1), logo{' '}
          <Katex tex="P_A = 10^{-2} \cdot 0{,}1 = 10^{-3}" />;
        </li>
        <li>
          <strong>Sistema coordenado de DPS NP III</strong> na entrada de energia e dados: reduz{' '}
          <Katex tex="P_{EB}" /> e <Katex tex="P_{SPD}" /> de <Katex tex="1" /> para{' '}
          <strong><Katex tex="0{,}05" /></strong> (Tab. B.3 e B.7);
        </li>
        <li>
          <strong>Roteamento interno evitando laços médios</strong> (espaçamento ≤ 0,10 m entre
          condutores): reduz <Katex tex="K_{S3}" /> de <Katex tex="1" /> para{' '}
          <strong><Katex tex="0{,}2" /></strong> (Tab. B.5).
        </li>
      </ul>

      <Katex
        block
        tex="\begin{aligned}
R_{A1} &= 0{,}1391 \cdot 10^{-3} \cdot 3{,}333 \times 10^{-5} = 4{,}64 \times 10^{-9} \\
R_{B1} &= 0{,}1391 \cdot 0{,}1 \cdot 6{,}667 \times 10^{-5} = 9{,}27 \times 10^{-7} \\
R_{U1} &= 2 \cdot (0{,}0900 \cdot 0{,}05 \cdot 3{,}333 \times 10^{-5}) = 3{,}00 \times 10^{-7} \\
R_{V1} &= 2 \cdot (0{,}0900 \cdot 0{,}05 \cdot 6{,}667 \times 10^{-5}) = 6{,}00 \times 10^{-7} \\[4pt]
\mathbf{R_{1,\text{final}}} &= \mathbf{1{,}83 \times 10^{-6}\ \text{ano}^{-1}} \le R_T = 1{,}00 \times 10^{-5}\ \text{ano}^{-1} \quad \mathbf{(\text{APROVADO — redução de 94,3\%!})}
\end{aligned}"
        label="Recálculo de R1 após medidas — Atendido com ampla margem"
      />

      <Katex
        block
        tex="\begin{aligned}
P_{MS,\text{en}} &= (1 \cdot 1 \cdot 0{,}2 \cdot 0{,}4)^2 = 0{,}0064 \implies P_{M,\text{en}} = 0{,}05 \cdot 0{,}0064 = 3{,}20 \times 10^{-4} \implies F_{\text{en},1} = \mathbf{0{,}156\ \text{ano}^{-1}} \\
P_{MS,\text{dad}} &= (1 \cdot 1 \cdot 0{,}2 / 1{,}5)^2 = 0{,}01778 \implies P_{M,\text{dad}} = 0{,}05 \cdot 0{,}01778 = 8{,}89 \times 10^{-4} \implies F_{\text{dad},1} = \mathbf{0{,}255\ \text{ano}^{-1}} \\
\text{Combinado (Eqs. 12–13): } & P_C = 1-(1-0{,}05)^2 = 0{,}0975, \quad P_M = 1{,}21 \times 10^{-3} \implies \mathbf{F_{\text{zona},1} = 0{,}410\ \text{ano}^{-1} \le F_T = 1{,}0\ \text{ano}^{-1}}
\end{aligned}"
        label="Recálculo da Frequência de Danos F — APROVADO"
      />

      {/* Etapa 4 */}
      <SectionHeading
        id="exemplo-dimensionamento"
        level={3}
        title="Etapa 4 — Dimensionamento físico, distância s e coordenação de DPS"
        normRef="NBR 5419-3:2026 e NBR 5419-4:2026"
      />

      <DataTable
        title="Resumo executivo do dimensionamento (NP III + MPS) — Exemplo Campinas/SP"
        normRef="NBR 5419-3:2026 e 5419-4:2026"
        compact
        headers={['Subsistema', 'Cálculo normativo', 'Especificação final para o Memorial']}
        rows={[
          [
            <strong>Captação</strong>,
            'NP III → Malha máx. 15×15 m (Tab. 2). 40÷3 = 13,33 m e 25÷2 = 12,50 m (≤ 15 m).',
            'Malha de cobre nu 35 mm² (Tab. 7 — unificado em 2026), fixações a cada 1,0 m. Saliências sob esfera R = 45 m.',
          ],
          [
            <strong>Descidas e Anéis</strong>,
            'Perímetro 130 m ÷ 15 m (Tab. 5) = 8,67 → n = 9 descidas (c = 14,44 m). H = 10 m < 15 m (sem anel intermediário).',
            '9 descidas em cobre nu 35 mm² (Tab. 7), sem emendas, conexão de ensaio a 1,5 m e tubo XLPE ≥ 3 mm (100 kV) até 3 m de altura.',
          ],
          [
            <strong>Aterramento</strong>,
            'r_e = √(1000/π) = 17,84 m ≥ l1 = 5,0 m (NP III, Fig. 3 / Eq. 1). Dispensa complementação obrigatória.',
            'Anel fechado externo em cobre nu 50 mm² (Tab. 8), enterrado a 0,5 m de profundidade e ~1 m das paredes (Seção 5.5.2.1-c e 5.5.3).',
          ],
          [
            <strong>Equipotencialização</strong>,
            'BEP junto ao QGBT interligado ao anel + massas metálicas + DPS Cl. I.',
            'BEP cobre ≥ 50 mm²; BEP→anel cobre 50 mm² (5419-4 Tab. 1); interligação BEL cobre 16 mm²; massas internas cobre 6 mm² (5419-3 Tab. 9–10).',
          ],
          [
            <strong>Distância s</strong>,
            'Condensadora na cobertura (l = 10 m, ar km=1, ki=0,04): s_simp = 0,04·0,44·10 = 0,176 m; s_det (n=9, kc=0,382) = 0,153 m.',
            'Manter afastamento real mínimo d ≥ 0,30 m > 0,176 m entre o captor/descida e as condensadoras (ou equipotencializar se d < s).',
          ],
          [
            <strong>DPS Energia (BT)</strong>,
            'I_imp ≥ 12,5 kA (10/350 µs — 5419-1 Tab. E.1 S1 NP III). DPS Cl. I+II UP = 1,2 kV, cabos L1+L2 = 0,5 m: ΔU ≈ 0,1·12,5·0,5 = 0,625 kV → UP/F = 1,825 kV ≤ 0,8·2,5 = 2,00 kV (C.2.1.9-b).',
            'DPS Cl. I+II 12,5 kA (10/350 µs), UP ≤ 1,2 kV, ligação em cobre 16 mm² (≤ 0,5 m) com fusível no QGBT + estágio Cl. II (6 mm²) nos quadros a > 10 m.',
          ],
          [
            <strong>DPS Dados/Telecom</strong>,
            'I_imp ≥ 1,25 kA (10/350 µs — 5419-1 Tab. E.2), UW = 1,5 kV → 0,8·UW = 1,20 kV.',
            'DPS específico para dados (I_imp ≥ 1,5 kA, UP ≤ 0,6 kV) junto ao BEP, ou recomendação de migração do ramal externo para fibra óptica dielétrica.',
          ],
        ]}
      />

      {/* 4.3 Template Copiável */}
      <SectionHeading
        id="template-memorial"
        title="Modelo / template copiável de Memorial de Cálculo"
        normRef="Pronto para edição (Markdown / Word / Google Docs)"
      />
      <p>
        Utilize o modelo profissional abaixo como esqueleto direto para seus memoriais técnicos em
        conformidade com a <strong>ABNT NBR 5419:2026</strong>. Clique em{' '}
        <strong>Copiar modelo</strong> para transferir o texto integral para sua área de
        transferência:
      </p>

      <div className="my-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-sm dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="ml-2 font-mono text-xs text-slate-300">
              modelo-memorial-calculo-spda-nbr5419-2026.md
            </span>
          </div>
          <CopyButton
            text={MEMORIAL_TEMPLATE}
            label="Copiar modelo"
            copiedLabel="Modelo copiado!"
          />
        </div>
        <pre className="max-h-[420px] overflow-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
          {MEMORIAL_TEMPLATE}
        </pre>
      </div>

      {/* 4.4 Checklist Interativo */}
      <SectionHeading
        id="checklist-revisao"
        title="Checklist interativo de revisão antes da emissão"
        normRef="Auditoria final de conformidade (NBR 5419:2026)"
      />
      <p>
        Antes de emitir a ART e liberar as pranchas executivas para obra, valide cada item abaixo.
        Seu progresso fica salvo automaticamente neste navegador:
      </p>

      <div className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900/50">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/90 px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <ClipboardCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Verificação Pré-Emissão do Memorial de SPDA
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {completedCount} de {CHECKLIST_ITEMS.length} itens verificados ({pct}%)
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setChecked({})}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Limpar marcações
          </button>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <ul className="divide-y divide-slate-200/80 p-2 dark:divide-slate-800/80">
          {CHECKLIST_ITEMS.map((item) => {
            const isDone = Boolean(checked[item.id])
            return (
              <li key={item.id} className="list-none">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
                >
                  {isDone ? (
                    <CheckSquare className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Square className="mt-0.5 h-4.5 w-4.5 shrink-0 text-slate-400" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold tracking-wide text-blue-700 uppercase dark:text-blue-400">
                        {item.category}
                      </span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                        {item.normRef}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isDone
                          ? 'text-slate-400 line-through dark:text-slate-500'
                          : 'text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {item.text}
                    </p>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>

        {pct === 100 && (
          <div className="flex items-center gap-2 border-t border-emerald-200 bg-emerald-50/80 px-5 py-3 text-xs font-semibold text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            Todos os 11 critérios críticos da ABNT NBR 5419:2026 foram auditados — Memorial pronto
            para emissão e registro de ART!
          </div>
        )}
      </div>

      <Callout variant="nota" title="Lembrete sobre as inspeções futuras" normRef="NBR 5419-3:2026, Seção 7.5.2">
        <p>
          O Memorial de Cálculo, acompanhado das plantas <em>as-built</em> e dos registros de
          ensaio de continuidade inicial (Anexo F), deve permanecer arquivado pelo responsável pela
          edificação e ser entregue à equipe técnica em todas as inspeções periódicas subsequentes
          (anuais ou trienais).
        </p>
      </Callout>
    </article>
  )
}
