export function DpsArchitectureDiagram() {
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900/50">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/90 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Arquitetura Coordenada de DPS por ZPR (Classes I, II e III) e Circuito de Queda ΔU
        </span>
        <span className="rounded-md bg-slate-200/75 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          NBR 5419-4:2026, Tab. 1, Fig. C.1 e Fig. D.1
        </span>
      </figcaption>

      <div className="overflow-x-auto p-4">
        <svg
          viewBox="0 0 880 310"
          className="mx-auto w-full min-w-[660px] max-w-[880px]"
          role="img"
          aria-label="Arquitetura coordenada de DPS Classes I, II e III nas fronteiras das ZPRs"
        >
          {/* ZPR Background Bands */}
          <rect x="14" y="16" width="145" height="235" rx="10" fill="#fef2f2" stroke="#fca5a5" strokeDasharray="5 4" />
          <rect x="168" y="16" width="230" height="235" rx="10" fill="#eff6ff" stroke="#93c5fd" strokeDasharray="5 4" />
          <rect x="408" y="16" width="225" height="235" rx="10" fill="#ecfdf5" stroke="#6ee7b7" strokeDasharray="5 4" />
          <rect x="643" y="16" width="223" height="235" rx="10" fill="#f5f3ff" stroke="#c4b5fd" strokeDasharray="5 4" />

          {/* ZPR Headers */}
          <text x="86" y="37" textAnchor="middle" fontSize="12" fontWeight="700" fill="#991b1b">ZPR 0A / 0B</text>
          <text x="86" y="52" textAnchor="middle" fontSize="9.5" fill="#b91c1c">Entrada / Externa</text>

          <text x="283" y="37" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e40af">ZPR 1 (QGBT / Origem)</text>
          <text x="283" y="52" textAnchor="middle" fontSize="9.5" fill="#1d4ed8">Corrente parcial desviada</text>

          <text x="520" y="37" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">ZPR 2 (QD / Distribuição)</text>
          <text x="520" y="52" textAnchor="middle" fontSize="9.5" fill="#047857">Surtos induzidos / residuais</text>

          <text x="754" y="37" textAnchor="middle" fontSize="12" fontWeight="700" fill="#5b21b6">ZPR 3 (Equipamento)</text>
          <text x="754" y="52" textAnchor="middle" fontSize="9.5" fill="#6d28d9">Proteção fina Cat. I</text>

          {/* Main Power Line (Phase / Neutral) */}
          <line x1="28" y1="95" x2="780" y2="95" stroke="#0f172a" strokeWidth="3" />
          <text x="34" y="85" fontSize="10" fontWeight="700" fill="#0f172a">L1, L2, L3, N</text>

          {/* DP1 upstream */}
          <rect x="108" y="83" width="38" height="24" rx="4" fill="#ffffff" stroke="#334155" strokeWidth="1.6" />
          <text x="127" y="99" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">DP₁</text>

          {/* Decoupling / Cable Impedance between Cl I and Cl II */}
          <rect x="336" y="83" width="52" height="24" rx="5" fill="#ffffff" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="362" y="98" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1d4ed8">Desacop.</text>
          <text x="362" y="76" textAnchor="middle" fontSize="8.5" fill="#475569">Indut. / cabo</text>

          {/* Decoupling / Cable between Cl II and Cl III */}
          <rect x="572" y="83" width="52" height="24" rx="5" fill="#ffffff" stroke="#059669" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="598" y="98" textAnchor="middle" fontSize="9" fontWeight="700" fill="#047857">Circuito</text>
          <text x="598" y="76" textAnchor="middle" fontSize="8.5" fill="#475569">&gt;10 m / Z</text>

          {/* Protected Equipment */}
          <rect x="772" y="73" width="80" height="46" rx="8" fill="#ffffff" stroke="#6d28d9" strokeWidth="2" />
          <text x="812" y="93" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4c1d95">ETI / Carga</text>
          <text x="812" y="108" textAnchor="middle" fontSize="9" fill="#6d28d9">UW (Cat. I/II)</text>

          {/* Equipotentialization Busbar (BEP / PE) */}
          <line x1="168" y1="226" x2="852" y2="226" stroke="#15803d" strokeWidth="3.5" />
          <text x="180" y="242" fontSize="10" fontWeight="700" fill="#166534">BEP / Barra de Equipotencialização (PE)</text>

          {/* Ground symbol */}
          <line x1="196" y1="226" x2="196" y2="262" stroke="#15803d" strokeWidth="2.5" />
          <line x1="180" y1="262" x2="212" y2="262" stroke="#15803d" strokeWidth="2.5" />
          <line x1="186" y1="268" x2="206" y2="268" stroke="#15803d" strokeWidth="2" />
          <line x1="192" y1="274" x2="200" y2="274" stroke="#15803d" strokeWidth="2" />
          <text x="218" y="270" fontSize="9.5" fontWeight="600" fill="#166534">Subsistema de Aterramento (50 mm² Cu)</text>

          {/* DPS CLASS I Branch (with DP2 + L1, L3, L2) */}
          <circle cx="242" cy="95" r="4" fill="#0f172a" />
          <line x1="242" y1="95" x2="242" y2="122" stroke="#1e40af" strokeWidth="2" />
          <text x="252" y="112" fontSize="8.5" fontWeight="700" fill="#1e40af">L₁</text>
          <rect x="225" y="122" width="34" height="20" rx="3" fill="#ffffff" stroke="#1e40af" strokeWidth="1.4" />
          <text x="242" y="135" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1e40af">DP₂*</text>
          <line x1="242" y1="142" x2="242" y2="154" stroke="#1e40af" strokeWidth="2" />
          <text x="252" y="151" fontSize="8.5" fontWeight="700" fill="#1e40af">L₃</text>
          <rect x="196" y="154" width="92" height="40" rx="7" fill="#1d4ed8" />
          <text x="242" y="171" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">DPS Classe I</text>
          <text x="242" y="185" textAnchor="middle" fontSize="8.8" fill="#dbeafe">Iimp · 10/350 µs</text>
          <line x1="242" y1="194" x2="242" y2="226" stroke="#1e40af" strokeWidth="2.4" />
          <text x="252" y="213" fontSize="8.5" fontWeight="700" fill="#1e40af">L₂ (≥16 mm² Cu)</text>

          {/* DPS CLASS II Branch */}
          <circle cx="484" cy="95" r="4" fill="#0f172a" />
          <line x1="484" y1="95" x2="484" y2="154" stroke="#047857" strokeWidth="2" />
          <rect x="438" y="154" width="92" height="40" rx="7" fill="#059669" />
          <text x="484" y="171" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">DPS Classe II</text>
          <text x="484" y="185" textAnchor="middle" fontSize="8.8" fill="#d1fae5">In · 8/20 µs</text>
          <line x1="484" y1="194" x2="484" y2="226" stroke="#047857" strokeWidth="2.2" />
          <text x="493" y="213" fontSize="8.5" fontWeight="700" fill="#047857">≥ 6 mm² Cu</text>

          {/* DPS CLASS III Branch */}
          <circle cx="705" cy="95" r="4" fill="#0f172a" />
          <line x1="705" y1="95" x2="705" y2="154" stroke="#6d28d9" strokeWidth="2" />
          <rect x="659" y="154" width="92" height="40" rx="7" fill="#7c3aed" />
          <text x="705" y="171" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">DPS Classe III</text>
          <text x="705" y="185" textAnchor="middle" fontSize="8.8" fill="#ede9fe">Onda comb. Uoc</text>
          <line x1="705" y1="194" x2="705" y2="226" stroke="#6d28d9" strokeWidth="2" />
          <text x="714" y="213" fontSize="8.5" fontWeight="700" fill="#6d28d9">≥ 2,5 mm² Cu</text>

          {/* Equipment PE connection */}
          <line x1="812" y1="119" x2="812" y2="226" stroke="#15803d" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="820" y="175" fontSize="8.5" fill="#166534">PE</text>

          {/* Bottom summary strip */}
          <rect x="14" y="284" width="852" height="22" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
          <text x="440" y="298" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#334155">
            *DP₂ (proteção de retaguarda do DPS): preferir FUSÍVEL para reduzir ΔU (C.2.1.3 Nota 3). Queda total: ΔU = ΔU(L₁) + ΔU(L₂) + ΔU(L₃) ≈ 0,1 kV/(kA·m).
          </text>
        </svg>
      </div>
    </figure>
  )
}
