# Guia Técnico de SPDA — ABNT NBR 5419:2026

Documentação técnica interativa e educacional sobre **SPDA (Sistema de Proteção contra Descargas Atmosféricas)**, **Análise de Risco**, **MPS (Medidas de Proteção contra Surtos)** e **elaboração de Memorial de Cálculo**, fundamentada integralmente na **ABNT NBR 5419:2026 (2ª edição — Partes 1, 2, 3 e 4)**.

🔗 **Site online (GitHub Pages):** https://raul-76.github.io/guia-spda-nbr5419/

---

## Conteúdo dos Módulos

1. **Início e Mapa da Norma** — Visão sistêmica da PDA (SPDA + MPS), diagrama interativo das 4 partes, fluxo executivo em 7 etapas e comparativo das 10 principais mudanças da edição 2026 frente a 2015.
2. **Módulo 1 — Fundamentos do SPDA (NBR 5419-1:2026)** — Física da descarga atmosférica, função de Heidler, fontes ($S_1$–$S_4$), danos ($D_1$–$D_3$), perdas ($L_1, L_3$, Frequência $F$, $L_4$), Níveis de Proteção (NP I–IV) e divisão de correntes (Anexos D e E).
3. **Módulo 2 — Análise de Risco Detalhada (NBR 5419-2:2026)** — Zonas de estudo ($Z_S$), busca rápida de $N_G$ (amostra da Tabela F.1), áreas ($A_D, A_M, A_L, A_I$) e eventos anuais, todos os fatores de probabilidade ($P_A$–$P_Z$) e perda ($L_A$–$L_Z$, incluindo $r_S$), $R_1, R_3, F, R_4$, fluxogramas decisórios e calculadoras interativas.
4. **Módulo 3 — SPDA Externo, Interno e MPS (NBR 5419-3 e 5419-4:2026)** — Captação (Ângulo, Malhas e Esfera Rolante), descidas e anéis, aterramento (atualização 2026 sem Tipo A/B e cálculo de $l_1 / r_e$), materiais e seções mínimas, BEP/BEL, distância de segurança $s$, toque/passo, inspeções/continuidade (Anexo F), ZPRs, blindagem magnética e coordenação normativa de DPS ($U_{P/F}$ vs. $U_W$).
5. **Módulo 4 — Memorial de Cálculo (Guia Prático)** — Estrutura profissional completa, exemplo numérico guiado e auditado (Galpão Logístico em Campinas/SP), modelo copiável e checklist interativo pré-emissão.

---

## Recursos Interativos

- Renderização matemática real com **KaTeX** (fontes empacotadas localmente)
- **5 calculadoras interativas** com memória preenchida passo a passo ($A_D/N_D$, $P_{MS}/P_M$, aterramento $l_1/r_e$, distância de segurança $s$ e coordenação de DPS $U_{P/F}$)
- **5 diagramas técnicos em SVG** responsivos com suporte a modo claro e escuro
- Busca instantânea (`Ctrl+K`) por símbolos, fórmulas e tabelas normativas
- Sumário dinâmico com *scroll spy*, template copiável e checklist com salvamento no navegador

---

## Stack Tecnológica

- **React 19** + **TypeScript**
- **Vite 6** + **Tailwind CSS 4**
- **KaTeX** + **Lucide React**
- Deploy automatizado via **GitHub Actions → GitHub Pages**

---

## Executar Localmente

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

---

> **Aviso:** Este projeto é um material educacional e de consulta técnica baseado nos critérios da ABNT NBR 5419:2026. Nenhum documento PDF proprietário da ABNT é distribuído neste repositório. Para projetos reais, consulte sempre as normas oficiais adquiridas junto à ABNT e emita ART/RRT por profissional habilitado.
