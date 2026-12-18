import { useCallback, useEffect, useMemo, useState } from 'react'
import { MODULES, type ModuleId } from './data/navigation'
import { Header } from './components/layout/Header'
import { PrevNextNav } from './components/layout/PrevNextNav'
import { SearchModal } from './components/layout/SearchModal'
import { Sidebar } from './components/layout/Sidebar'
import { TableOfContents } from './components/layout/TableOfContents'
import { HomeModule } from './modules/HomeModule'
import { Module1Fundamentals } from './modules/Module1Fundamentals'
import { Module2RiskAnalysis } from './modules/Module2RiskAnalysis'
import { Module3DesignMps } from './modules/Module3DesignMps'
import { Module4Memorial } from './modules/Module4Memorial'
import { Module5Captores } from './modules/Module5Captores'
import { Module6Dps } from './modules/Module6Dps'

export default function App() {
  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('spda-docs-theme')
      if (saved) return saved === 'dark'
    } catch {
      // ignore
    }
    return false
  })

  const [activeModule, setActiveModule] = useState<ModuleId>('inicio')
  const [activeSection, setActiveSection] = useState<string>(MODULES[0].sections[0].id)
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const currentModuleConfig = useMemo(
    () => MODULES.find((m) => m.id === activeModule) ?? MODULES[0],
    [activeModule],
  )

  // Apply dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    try {
      localStorage.setItem('spda-docs-theme', dark ? 'dark' : 'light')
    } catch {
      // ignore
    }
  }, [dark])

  // Global Ctrl+K / Cmd+K shortcut for instant search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Scroll spy for right-side TOC and sidebar subsections
  useEffect(() => {
    const ids = currentModuleConfig.sections.map((s) => s.id)
    setActiveSection(ids[0] ?? '')

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-80px 0px -65% 0px', threshold: 0.01 },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [currentModuleConfig])

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveSection(sectionId)
    }
  }, [])

  const handleSelectModule = useCallback(
    (moduleId: ModuleId, sectionId?: string) => {
      const changingModule = moduleId !== activeModule
      setActiveModule(moduleId)

      if (sectionId) {
        if (changingModule) {
          setTimeout(() => scrollToSection(sectionId), 60)
        } else {
          scrollToSection(sectionId)
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    [activeModule, scrollToSection],
  )

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header
        dark={dark}
        onToggleDark={() => setDark((d) => !d)}
        onOpenSearch={() => setSearchOpen(true)}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((m) => !m)}
        onGoHome={() => handleSelectModule('inicio')}
      />

      <div className="mx-auto flex max-w-[1480px]">
        <Sidebar
          activeModule={activeModule}
          activeSection={activeSection}
          onSelectModule={handleSelectModule}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-4xl">
            {activeModule === 'inicio' && (
              <HomeModule onSelectModule={handleSelectModule} />
            )}
            {activeModule === 'modulo-1' && <Module1Fundamentals />}
            {activeModule === 'modulo-2' && <Module2RiskAnalysis />}
            {activeModule === 'modulo-3' && <Module3DesignMps />}
            {activeModule === 'modulo-4' && <Module4Memorial />}
            {activeModule === 'modulo-5' && <Module5Captores />}
            {activeModule === 'modulo-6' && <Module6Dps />}

            <PrevNextNav
              activeModule={activeModule}
              onSelectModule={(id) => handleSelectModule(id)}
            />

            <footer className="mt-10 border-t border-slate-200/80 pt-6 pb-8 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
              Guia Técnico de Engenharia de SPDA, Análise de Risco e Memorial de Cálculo —
              Fundamentado exclusivamente na <strong>ABNT NBR 5419:2026 (Partes 1, 2, 3 e 4 — 2ª Edição)</strong>.
            </footer>
          </div>
        </main>

        <TableOfContents
          moduleConfig={currentModuleConfig}
          activeSection={activeSection}
          onNavigateSection={scrollToSection}
        />
      </div>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResult={handleSelectModule}
      />
    </div>
  )
}
