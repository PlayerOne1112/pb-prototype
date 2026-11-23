import { useEffect, useState } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import type { ActionId, FilterId } from '../../data'
import { checklist, presentCard } from '../../data'
import { InstructionModal, SubmitModal } from '../Modals'
import { FloatingDemoToggle } from '../ui'
import { LegacyChecklist } from './LegacyChecklist'
import { LegacyHeader } from './LegacyHeader'
import { LegacyPipeline, LegacyStatusBanner } from './LegacyPipeline'

export function LegacyLaunch({
  onOpenBuilder,
  onProgressChange,
  onModalChange,
}: {
  onOpenBuilder: () => void
  onProgressChange?: (percent: number) => void
  onModalChange?: (open: boolean) => void
}) {
  const [demo, setDemo] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [filter, setFilter] = useState<FilterId>('all')
  const [modal, setModal] = useState<'submit' | 'instruction' | null>(null)
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)

  const cards = checklist.map((card) => presentCard(card, demo))
  const percent = demo ? 100 : 65
  const submitState = submitted ? 'sent' : demo ? 'ready' : 'locked'

  useEffect(() => {
    onProgressChange?.(percent)
  }, [percent, onProgressChange])

  useEffect(() => {
    onModalChange?.(modal !== null)
  }, [modal, onModalChange])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 3600)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (!modal) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setModal(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modal])

  function notify(text: string) {
    setToast({ id: Date.now(), text })
  }

  function toggleDemo() {
    setDemo((value) => !value)
    setSubmitted(false)
    setModal((current) => (current === 'submit' ? null : current))
  }

  function confirmBuild() {
    setSubmitted(true)
    setModal(null)
    notify('Приложение передано на сборку')
    window.setTimeout(() => {
      document.getElementById('launch-pipeline')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 40)
  }

  function onAction(id: ActionId) {
    switch (id) {
      case 'instruction':
        setModal('instruction')
        break
      case 'preview':
      case 'constructor':
      case 'choose-font':
        onOpenBuilder()
        break
      case 'connect-apple':
        notify(demo ? 'Аккаунт Apple Developer уже подключён' : 'Здесь откроется подключение аккаунта Apple Developer')
        break
      case 'store-materials':
        notify('Откроется заполнение названия, описания и снимков экрана для магазинов')
        break
      case 'manage-points':
        notify('Откроется список точек: адреса, график и видимость на карте')
        break
      case 'buy-limit':
        notify('Запрос на расширение лимита точек передан')
        break
      case 'promos':
        notify('Откроется текст приветствия для гостя')
        break
      case 'upload-logo':
        notify('Откроется загрузка логотипа')
        break
      case 'logo-guide':
        notify('Логотип: PNG или SVG, без скруглений, от 1024 px')
        break
      case 'materials-guide':
        notify('Для сторов нужны иконка 1024 px, описание и снимки экрана')
        break
      case 'order-content':
        notify('Заявка на наполнение контента отправлена специалистам')
        break
      case 'auth-settings':
        notify('Откроются способы входа, анкета гостя и кассовые интеграции')
        break
    }
  }

  return (
    <>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-8">
        <LegacyHeader submitState={submitState} onSubmit={() => setModal('submit')} />
        <LegacyPipeline percent={percent} submitted={submitted} />
        {submitted && <LegacyStatusBanner />}
        <LegacyChecklist cards={cards} filter={filter} onFilter={setFilter} onAction={onAction} />
      </div>

      <FloatingDemoToggle checked={demo} onChange={toggleDemo} />

      {modal === 'submit' && <SubmitModal onClose={() => setModal(null)} onConfirm={confirmBuild} />}
      {modal === 'instruction' && <InstructionModal onClose={() => setModal(null)} />}

      {toast && (
        <div
          role="status"
          className="fixed right-6 bottom-24 z-[70] flex max-w-sm items-start gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-lg"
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
    </>
  )
}
