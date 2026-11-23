import { useEffect, useState } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { Catalog } from './components/Catalog'
import { CatalogIntroModal, HelpRequestModal } from './components/Modals'
import { Dashboard } from './components/Dashboard'
import { LaunchScreen } from './components/LaunchScreen'
import { LegacyLaunch } from './components/legacy/LegacyLaunch'
import { Builder } from './components/builder/Builder'
import { Sidebar } from './components/Sidebar'
import type { ProjectType } from './launchData'
import { PROFILE_EMAIL } from './launchData'

type Screen = 'launch' | 'builder' | 'catalog' | 'dashboard'

function useIsLegacyPath() {
  const [legacy, setLegacy] = useState(() => window.location.pathname === '/old')

  useEffect(() => {
    function sync() {
      setLegacy(window.location.pathname === '/old')
    }
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  return legacy
}

export default function App() {
  const isLegacy = useIsLegacyPath()
  const [screen, setScreen] = useState<Screen>('launch')
  const [builderAlive, setBuilderAlive] = useState(false)
  const [builderFocus, setBuilderFocus] = useState(0)
  const [modal, setModal] = useState<'catalog-intro' | 'help' | null>(null)
  const [launchModalOpen, setLaunchModalOpen] = useState(false)
  const [launchProgress, setLaunchProgress] = useState(65)
  const [projectType, setProjectType] = useState<ProjectType>('standalone')
  const [launchCompleted, setLaunchCompleted] = useState(false)
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 3600)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (screen === 'builder') document.title = 'Дизайн приложения · Север'
    else if (screen === 'catalog') document.title = 'Каталог · Север'
    else if (screen === 'dashboard') document.title = 'Дашборд · Север'
    else document.title = isLegacy ? 'Быстрый старт · Север (old)' : 'Запуск проекта · Север'
  }, [screen, isLegacy])

  useEffect(() => {
    if (!modal) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setModal(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modal])

  const cabinetScreen = screen === 'launch' || screen === 'catalog' || screen === 'dashboard'
  const sidebarActive =
    screen === 'catalog' ? 'Каталог' : screen === 'dashboard' ? 'Дашборд' : 'Запуск проекта'
  const sidebarProgress = `${launchProgress}%`
  const scrollLocked = Boolean(modal) || launchModalOpen

  function notify(text: string) {
    setToast({ id: Date.now(), text })
  }

  function openBuilder() {
    setModal(null)
    setBuilderAlive(true)
    setBuilderFocus((value) => value + 1)
    setScreen('builder')
  }

  function openCatalog() {
    setScreen('catalog')
    setModal('catalog-intro')
  }

  function completeLaunch() {
    setLaunchCompleted(true)
    setScreen('dashboard')
    notify('Запуск проекта завершён')
  }

  function resetLaunchCompletion() {
    setLaunchCompleted(false)
    if (screen === 'dashboard') setScreen('launch')
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {cabinetScreen && (
        <Sidebar
          progress={sidebarProgress}
          active={sidebarActive}
          projectType={projectType}
          launchCompleted={launchCompleted}
          onHelp={() => setModal('help')}
          onNavigate={(section) => {
            if (section === 'Дизайн приложения') {
              openBuilder()
              return
            }
            if (section === 'Каталог') {
              openCatalog()
              return
            }
            if (section === 'Запуск проекта' || section === 'Быстрый старт') {
              setScreen('launch')
              return
            }
            if (section === 'Дашборд') {
              setScreen('dashboard')
              return
            }
            notify(`Раздел «${section}» откроется в кабинете.`)
          }}
          onSupport={() => setModal('help')}
        />
      )}

      {cabinetScreen && (
        <main
          className={`ml-[280px] h-screen [overflow-anchor:none] [scrollbar-gutter:stable] ${
            scrollLocked ? 'overflow-hidden' : 'overflow-y-auto'
          }`}
        >
          {screen === 'launch' ? (
            isLegacy ? (
              <LegacyLaunch
                onOpenBuilder={openBuilder}
                onModalChange={setLaunchModalOpen}
                onProgressChange={setLaunchProgress}
              />
            ) : (
              <LaunchScreen
                onOpenBuilder={openBuilder}
                onOpenCatalog={openCatalog}
                onModalChange={setLaunchModalOpen}
                onProgressChange={setLaunchProgress}
                onProjectTypeChange={setProjectType}
                onLaunchComplete={completeLaunch}
                onDemoReset={resetLaunchCompletion}
              />
            )
          ) : screen === 'dashboard' ? (
            <Dashboard projectType={projectType} />
          ) : (
            <Catalog onNotify={notify} />
          )}
        </main>
      )}

      {builderAlive && (
        <Builder
          active={screen === 'builder'}
          focus={builderFocus}
          onBack={() => setScreen(launchCompleted ? 'dashboard' : 'launch')}
          onNotify={notify}
        />
      )}

      {modal === 'catalog-intro' && <CatalogIntroModal onClose={() => setModal(null)} />}
      {modal === 'help' && (
        <HelpRequestModal
          onClose={() => setModal(null)}
          defaultEmail={PROFILE_EMAIL}
          onSubmit={() => {
            setModal(null)
            notify('Обращение отправлено')
          }}
        />
      )}

      {toast && (
        <div
          role="status"
          className="fixed right-6 bottom-6 z-[70] flex max-w-sm items-start gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-lg"
        >
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green-600" />
          <p className="text-sm font-medium text-gray-900">{toast.text}</p>
          <button
            type="button"
            className="cursor-pointer rounded-md p-1 text-gray-400 hover:bg-gray-50 hover:text-gray-600"
            aria-label="Закрыть уведомление"
            onClick={() => setToast(null)}
          >
            <X className="size-4" />
          </button>
        </div>
      )}
    </div>
  )
}
