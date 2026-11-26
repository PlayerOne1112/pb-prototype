import { useEffect, useState } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import type { ActionId, FilterId } from '../data'
import type {
  FillLevel,
  HelpTopic,
  IssueChannel,
  IssueReport,
  LaunchStage,
  ProjectType,
  TestingPhase,
} from '../launchData'
import {
  MODERATION_ERROR,
  PROFILE_EMAIL,
  createSeedReports,
  formatBuildVersion,
  getProjectCapabilities,
  isStageValid,
  issueChannelLabel,
  launchPercent,
  presentLaunchCards,
} from '../launchData'
import { Checklist } from './Checklist'
import { DemoPanel } from './DemoPanel'
import { Header } from './Header'
import {
  BugReportModal,
  HelpRequestModal,
  InstructionModal,
  PlaceMiniappModal,
  RequestFixesModal,
  StepsInstructionModal,
  SubmitModal,
} from './Modals'
import { Pipeline } from './Pipeline'

type ModalName =
  | 'submit'
  | 'instruction'
  | 'bug'
  | 'fix-guide'
  | 'place'
  | 'help'
  | 'request-fixes'
  | null

type HelpPrefill = { topic?: HelpTopic | string; message?: string }

export function LaunchScreen({
  onOpenBuilder,
  onOpenCatalog,
  onModalChange,
  onProgressChange,
  onProjectTypeChange,
  onLaunchComplete,
  onDemoReset,
}: {
  onOpenBuilder: () => void
  onOpenCatalog: () => void
  onModalChange?: (open: boolean) => void
  onProgressChange?: (percent: number) => void
  onProjectTypeChange?: (type: ProjectType) => void
  onLaunchComplete?: () => void
  onDemoReset?: () => void
}) {
  const [projectType, setProjectType] = useState<ProjectType>('standalone')
  const [fill, setFill] = useState<FillLevel>('progress')
  const [stage, setStage] = useState<LaunchStage>('setup')
  const [testingPhase, setTestingPhase] = useState<TestingPhase>('collecting')
  const [buildNumber, setBuildNumber] = useState(12)
  const [reports, setReports] = useState<IssueReport[]>(() =>
    createSeedReports(formatBuildVersion(12), getProjectCapabilities('standalone').issueChannels),
  )
  const [bugChannel, setBugChannel] = useState<IssueChannel>('app')
  const [filter, setFilter] = useState<FilterId>('all')
  const [modal, setModal] = useState<ModalName>(null)
  const [helpPrefill, setHelpPrefill] = useState<HelpPrefill>({})
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)

  const cards = presentLaunchCards(projectType, fill)
  const percent = launchPercent(projectType, stage, fill)
  const buildVersion = formatBuildVersion(buildNumber)

  useEffect(() => {
    onModalChange?.(modal !== null)
  }, [modal, onModalChange])

  useEffect(() => {
    onProgressChange?.(percent)
  }, [percent, onProgressChange])

  useEffect(() => {
    onProjectTypeChange?.(projectType)
  }, [projectType, onProjectTypeChange])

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

  function resetCompletion() {
    onDemoReset?.()
  }

  function changeProjectType(value: ProjectType) {
    const caps = getProjectCapabilities(value)
    setProjectType(value)
    setStage((current) => (isStageValid(value, current) ? current : 'setup'))
    setFilter('all')
    setTestingPhase('collecting')
    setBugChannel(caps.defaultIssueChannel)
    setReports(createSeedReports(formatBuildVersion(buildNumber), caps.issueChannels))
    resetCompletion()
  }

  function changeFill(value: FillLevel) {
    setFill(value)
  }

  function changeStage(value: LaunchStage) {
    setStage(value)
    if (value === 'testing' || value === 'preview') {
      setTestingPhase('collecting')
    }
    resetCompletion()
  }

  function changeTestingPhase(value: TestingPhase) {
    if (value === 'ready_to_retest') {
      setReports((current) =>
        current.map((report) =>
          report.status === 'sent'
            ? {
                ...report,
                status: 'fixed' as const,
                reply: report.reply ?? 'Исправлено в новой сборке. Проверьте ещё раз.',
              }
            : report,
        ),
      )
      setBuildNumber((n) => n + 1)
      setTestingPhase('ready_to_retest')
      notify('Новая сборка готова к проверке')
      return
    }
    setTestingPhase(value)
  }

  function requestBuild() {
    setModal(null)
    setStage('build')
    notify('Сборка iOS и Android запущена')
    scrollToPipeline()
  }

  function publish() {
    setModal(null)
    const caps = getProjectCapabilities(projectType)
    if (caps.hasStoreModeration) {
      setStage('moderation')
      notify(
        caps.hasMiniappPreview
          ? 'Приложение отправлено на модерацию. Мини-апп будет доступен после публикации.'
          : 'Приложение отправлено на модерацию',
      )
    } else {
      setStage('published')
      notify('Мини-приложение опубликовано')
    }
    scrollToPipeline()
  }

  function openBugReport(channel: IssueChannel) {
    setBugChannel(channel)
    setModal('bug')
  }

  function openPreview() {
    setStage('preview')
    setTestingPhase('collecting')
    notify('Открыт предпросмотр мини-приложения')
    scrollToPipeline()
  }

  function resubmit() {
    setStage('moderation')
    notify('Отправлено на повторную проверку')
    scrollToPipeline()
  }

  function confirmRequestFixes() {
    const version = formatBuildVersion(buildNumber)
    setReports((current) =>
      current.map((report) =>
        report.status === 'draft' && report.buildVersion === version
          ? { ...report, status: 'sent' as const }
          : report,
      ),
    )
    setModal(null)
    setTestingPhase('waiting_fix')
    notify('Запрос на исправления передан в Премиум Бонус')
  }

  function openHelp(prefill: HelpPrefill = {}) {
    setHelpPrefill(prefill)
    setModal('help')
  }

  function scrollToPipeline() {
    window.setTimeout(() => {
      document.getElementById('launch-pipeline')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 40)
  }

  async function copyLink(link: string) {
    try {
      await navigator.clipboard.writeText(link)
      notify('Ссылка скопирована')
    } catch {
      notify('Не удалось скопировать ссылку')
    }
  }

  function onAction(id: ActionId, cardId: number) {
    switch (id) {
      case 'instruction':
        setModal('instruction')
        break
      case 'connect':
        notify('Откроется подключение аккаунта разработчика')
        break
      case 'fill':
        notify(cardId === 4 ? 'Откроется заполнение стартового контента' : 'Откроется заполнение материалов для сторов')
        break
      case 'configure':
        if (cardId === 3) {
          onOpenBuilder()
          break
        }
        if (cardId === 6) {
          notify('Откроются способы входа, анкета и бренды')
          break
        }
        if (cardId === 7) {
          notify('Откроется настройка рангов лояльности')
          break
        }
        if (cardId === 8) {
          notify('Откроется настройка ключей внешних систем')
          break
        }
        notify('Откроется настройка')
        break
      case 'add-point':
        openHelp({
          topic: 'Подключить модуль или новую функцию',
          message: 'Прошу добавить новую точку продаж в приложении.',
        })
        break
      case 'set-hours':
        notify('Откроется указание графика работы точек')
        break
      case 'open-catalog':
        onOpenCatalog()
        break
      case 'order-help':
        openHelp({
          topic: 'Помощь с настройкой',
          message: 'Нужна помощь с наполнением стартового контента.',
        })
        break
      case 'expand-limit':
        notify('Запрос на расширение лимита точек передан')
        break
      case 'request-connect':
        openHelp({
          topic: 'Подключить модуль или новую функцию',
          message: 'Хотим подключить модуль доставки для онлайн-заказов.',
        })
        break
      case 'preview':
        openPreview()
        break
      default:
        break
    }
  }

  return (
    <>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-8">
        <Header
          projectType={projectType}
          stage={stage}
          percent={percent}
          onRequestBuild={() => setModal('submit')}
          onPreview={openPreview}
          onPublish={publish}
        />

        <Pipeline
          projectType={projectType}
          stage={stage}
          percent={percent}
          buildVersion={buildVersion}
          testingPhase={testingPhase}
          reports={reports}
          onReportBug={openBugReport}
          onRequestFixes={() => setModal('request-fixes')}
          onResubmit={resubmit}
          onFixGuide={() => setModal('fix-guide')}
          onPlaceGuide={() => setModal('place')}
          onCopyLink={copyLink}
          onComplete={() => onLaunchComplete?.()}
          onDownloadApk={() => notify('Скачивание APK началось')}
        />

        {stage === 'setup' && (
          <Checklist cards={cards} filter={filter} onFilter={setFilter} onAction={onAction} />
        )}
      </div>

      <DemoPanel
        projectType={projectType}
        fill={fill}
        stage={stage}
        testingPhase={testingPhase}
        onProjectType={changeProjectType}
        onFill={changeFill}
        onStage={changeStage}
        onTestingPhase={changeTestingPhase}
      />

      {modal === 'submit' && (
        <SubmitModal
          onClose={() => setModal(null)}
          onConfirm={requestBuild}
          title="Запросить сборку?"
          confirmLabel="Запросить сборку"
          body={
            getProjectCapabilities(projectType).hasMiniappPreview
              ? 'Начнём сборку iOS и Android. За 1–2 рабочих дня здесь появятся TestFlight, APK и временная ссылка на мини-апп. Пришлём уведомление на телефон или письмо.'
              : 'Начнём сборку iOS и Android. За 1–2 рабочих дня здесь появятся ссылки на TestFlight и APK. Пришлём уведомление на телефон или письмо.'
          }
          readinessLabel="Готовность"
        />
      )}
      {modal === 'instruction' && <InstructionModal onClose={() => setModal(null)} />}
      {modal === 'fix-guide' && (
        <StepsInstructionModal
          title="Как устранить замечание"
          subtitle={MODERATION_ERROR.reason}
          steps={MODERATION_ERROR.fixSteps}
          onClose={() => setModal(null)}
        />
      )}
      {modal === 'place' && <PlaceMiniappModal onClose={() => setModal(null)} />}
      {modal === 'help' && (
        <HelpRequestModal
          onClose={() => setModal(null)}
          defaultEmail={PROFILE_EMAIL}
          initialTopic={helpPrefill.topic}
          initialMessage={helpPrefill.message}
          onSubmit={() => {
            setModal(null)
            notify('Обращение отправлено')
          }}
        />
      )}
      {modal === 'request-fixes' && (
        <RequestFixesModal onClose={() => setModal(null)} onConfirm={confirmRequestFixes} />
      )}
      {modal === 'bug' && (
        <BugReportModal
          channelLabel={
            getProjectCapabilities(projectType).issueChannels.length > 1
              ? issueChannelLabel[bugChannel]
              : undefined
          }
          onClose={() => setModal(null)}
          onSubmit={({ text, screenshotName }) => {
            setReports((current) => [
              {
                id: `r-${Date.now()}`,
                text,
                screenshotName,
                status: 'draft',
                buildVersion,
                channel: bugChannel,
              },
              ...current,
            ])
            setModal(null)
            notify('Замечание добавлено')
          }}
        />
      )}

      {toast && (
        <div
          role="status"
          className="fixed right-6 bottom-[7.5rem] z-[70] flex max-w-sm items-start gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-lg"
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
