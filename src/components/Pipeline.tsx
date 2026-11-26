import type { ReactNode } from 'react'
import {
  AlertCircle,
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  Flag,
  MessageSquareText,
  Rocket,
  Smartphone,
} from 'lucide-react'
import type { IssueChannel, IssueReport, LaunchStage, ProjectType, TestingPhase } from '../launchData'
import {
  MODERATION_ERROR,
  PREVIEW_LINK,
  PUBLISHED_MINIAPP_LINK,
  getProjectCapabilities,
  groupReportsByVersion,
  issueChannelLabel,
  stageToStepIndex,
} from '../launchData'
import { Button, cx, DotBadge, FeaturedIcon } from './ui'

const reportStatusLabel: Partial<Record<IssueReport['status'], string>> = {
  sent: 'Отправлено',
  fixed: 'Исправлено',
  not_bug: 'Не ошибка',
}

export function Pipeline({
  projectType,
  stage,
  percent,
  buildVersion,
  testingPhase,
  reports,
  onReportBug,
  onRequestFixes,
  onResubmit,
  onFixGuide,
  onPlaceGuide,
  onCopyLink,
  onComplete,
  onDownloadApk,
}: {
  projectType: ProjectType
  stage: LaunchStage
  percent: number
  buildVersion: string
  testingPhase: TestingPhase
  reports: IssueReport[]
  onReportBug: (channel: IssueChannel) => void
  onRequestFixes: () => void
  onResubmit: () => void
  onFixGuide: () => void
  onPlaceGuide: () => void
  onCopyLink: (link: string) => void
  onComplete: () => void
  onDownloadApk: () => void
}) {
  const caps = getProjectCapabilities(projectType)
  const steps = caps.steps
  const activeIndex = stageToStepIndex(projectType, stage)
  const cols = steps.length === 3 ? 'grid-cols-3' : 'grid-cols-4'
  const canReport = testingPhase === 'collecting' || testingPhase === 'ready_to_retest'
  const showNativeAccess = caps.hasNativeBuild && stage === 'testing'
  const showPreviewAccess =
    caps.hasMiniappPreview && (stage === 'preview' || (caps.hasNativeBuild && stage === 'testing'))
  const showTestingPanel = showNativeAccess || showPreviewAccess
  const showStoreModeration = caps.hasStoreModeration && stage === 'moderation'
  const showStoreModerationError = caps.hasStoreModeration && stage === 'moderation_error'
  const showStorePublished = caps.hasStoreModeration && stage === 'published'
  const showMiniappPublished = caps.hasMiniappPreview && stage === 'published' && !caps.hasNativeBuild
  const showBothPublished = caps.hasNativeBuild && caps.hasMiniappPreview && stage === 'published'

  return (
    <>
      <section id="launch-pipeline" className="scroll-mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-xs">
        <ol className={cx('grid gap-2', cols)}>
          {steps.map((step, index) => {
            const state = index < activeIndex ? 'complete' : index === activeIndex ? 'current' : 'upcoming'
            return (
              <li
                key={step.title}
                className="group relative flex flex-col items-center px-2 text-center"
                aria-current={state === 'current' ? 'step' : undefined}
              >
                {index < steps.length - 1 && (
                  <div className="absolute top-4 left-1/2 h-0.5 w-full -translate-y-1/2 bg-gray-200">
                    <div
                      className={cx(
                        'h-full bg-green-600 transition-all duration-700 ease-out',
                        index < activeIndex ? 'w-full' : 'w-0',
                      )}
                    />
                  </div>
                )}
                <span
                  className={cx(
                    'relative z-10 flex size-8 items-center justify-center rounded-full text-sm font-semibold transition-colors',
                    state === 'upcoming' && 'border-2 border-gray-200 bg-white text-gray-400',
                    state === 'current' && 'bg-gray-900 text-white ring-4 ring-gray-100',
                    state === 'complete' && 'bg-green-600 text-white',
                  )}
                >
                  {state === 'complete' ? <Check className="size-4" strokeWidth={2.5} /> : index + 1}
                </span>
                <p
                  className={cx(
                    'mt-3 text-sm leading-5 font-semibold',
                    state === 'upcoming' ? 'text-gray-500' : 'text-gray-900',
                  )}
                >
                  {step.title}
                </p>
                <div className="mt-2">
                  {state === 'complete' && <DotBadge tone="success">Готово</DotBadge>}
                  {state === 'current' && (
                    <DotBadge tone={stage === 'moderation_error' ? 'error' : 'brand'}>
                      {stage === 'moderation_error' ? 'Ошибка' : 'В работе'}
                    </DotBadge>
                  )}
                  {state === 'upcoming' && <DotBadge tone="gray">Ожидает</DotBadge>}
                </div>
                <span
                  role="tooltip"
                  className="pointer-events-none absolute top-full left-1/2 z-20 mt-2 hidden w-44 -translate-x-1/2 rounded-md bg-gray-900 px-2.5 py-1.5 text-xs leading-4 font-medium text-white shadow-lg group-hover:block"
                >
                  {step.caption}
                </span>
              </li>
            )
          })}
        </ol>
      </section>

      {stage === 'setup' && percent === 100 && (
        <section className="rounded-xl border border-green-200 bg-green-50 px-5 py-4">
          <h2 className="text-sm font-semibold text-gray-900">
            Готовность: <span className="text-green-700">100%</span>
          </h2>
          <p className="mt-1 text-sm leading-6 text-green-900/80">
            {caps.hasNativeBuild
              ? 'Все обязательные шаги заполнены. Можно запросить сборку.'
              : 'Все обязательные шаги заполнены. Можно открыть предпросмотр или опубликовать.'}
          </p>
        </section>
      )}

      {caps.hasNativeBuild && stage === 'build' && (
        <InfoBanner
          tone="success"
          icon={<Rocket className="size-5" />}
          title="Сборка iOS и Android в работе"
          text={
            caps.hasMiniappPreview
              ? 'Обычно занимает 1–2 рабочих дня. Пришлём уведомление, когда сборка будет готова. Здесь появятся TestFlight, APK и временная ссылка на мини-апп.'
              : 'Обычно занимает 1–2 рабочих дня. Пришлём уведомление на телефон или письмо, когда сборка будет готова. Здесь появятся ссылки на TestFlight и APK.'
          }
        />
      )}

      {showTestingPanel && (
        <>
          <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
            <div className="flex gap-4">
              <FeaturedIcon tone="brand">
                {showNativeAccess ? <Smartphone className="size-5" /> : <ExternalLink className="size-5" />}
              </FeaturedIcon>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-semibold text-gray-900">
                    {showNativeAccess && showPreviewAccess
                      ? 'Тестовые сборки и предпросмотр готовы'
                      : showNativeAccess
                        ? 'Тестовые сборки готовы'
                        : 'Временная ссылка на тест'}
                  </h2>
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700 ring-1 ring-gray-200 ring-inset">
                    {buildVersion}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-6 text-gray-500">
                  {showNativeAccess && showPreviewAccess
                    ? 'Проверьте приложение и мини-апп. Замечания по каждому каналу указывайте отдельно.'
                    : showNativeAccess
                      ? 'Проверьте приложение. Если заметите ошибки или неточности — сообщите нам.'
                      : 'Проверьте мини-приложение по ссылке. Если заметите ошибки или неточности — сообщите нам.'}
                </p>

                {showNativeAccess && (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <a
                      href="https://testflight.apple.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-medium text-gray-900 hover:bg-white"
                    >
                      TestFlight
                      <ExternalLink className="size-4 text-gray-400" />
                    </a>
                    <button
                      type="button"
                      onClick={onDownloadApk}
                      className="flex cursor-pointer items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-left text-sm font-medium text-gray-900 hover:bg-white"
                    >
                      APK для Android
                      <Download className="size-4 text-gray-400" />
                    </button>
                  </div>
                )}

                {showPreviewAccess && (
                  <div
                    className={cx(
                      'flex flex-wrap items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3',
                      showNativeAccess ? 'mt-3' : 'mt-4',
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      {showNativeAccess && (
                        <p className="mb-1 text-xs font-semibold tracking-wide text-gray-500 uppercase">
                          Мини-апп
                        </p>
                      )}
                      <code className="block truncate text-sm text-gray-800">{PREVIEW_LINK}</code>
                    </div>
                    <button
                      type="button"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-gray-600 hover:bg-white hover:text-gray-900"
                      onClick={() => onCopyLink(PREVIEW_LINK)}
                    >
                      <Copy className="size-3.5" />
                      Копировать
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>

          {caps.issueChannels.map((channel, index) => (
            <IssueReportsSection
              key={channel}
              channel={channel}
              showChannelLabel={caps.issueChannels.length > 1}
              showPhaseBanner={index === 0}
              buildVersion={buildVersion}
              testingPhase={testingPhase}
              canReport={canReport}
              reports={reports.filter((report) => report.channel === channel)}
              onReportBug={() => onReportBug(channel)}
              onRequestFixes={onRequestFixes}
            />
          ))}
        </>
      )}

      {showStoreModeration && (
        <section className="rounded-xl border border-orange-200 bg-orange-50 p-5 shadow-xs">
          <div className="flex gap-4">
            <FeaturedIcon tone="warning">
              <Rocket className="size-5" />
            </FeaturedIcon>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold text-gray-900">На проверке в сторах</h2>
              <p className="mt-1 text-sm leading-6 text-orange-950/80">
                Пока идёт проверка, можно продолжать настройку приложения, добавлять товары и контент.
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center justify-between rounded-lg border border-orange-200 bg-white px-4 py-3">
                  <span className="text-sm font-medium text-gray-900">App Store</span>
                  <DotBadge tone="warning">На проверке</DotBadge>
                </li>
                <li className="flex items-center justify-between rounded-lg border border-orange-200 bg-white px-4 py-3">
                  <span className="text-sm font-medium text-gray-900">Google Play</span>
                  <DotBadge tone="success">Принято</DotBadge>
                </li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {showStoreModerationError && (
        <section className="rounded-xl border border-red-200 bg-red-50 p-5 shadow-xs">
          <div className="flex gap-4">
            <FeaturedIcon tone="error">
              <AlertCircle className="size-5" />
            </FeaturedIcon>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold text-gray-900">Замечания модерации</h2>
              <p className="mt-1 text-sm leading-6 text-red-900/70">
                Пока устраняете замечание, можно продолжать работу с настройками, каталогом и контентом.
              </p>
              <ul className="mt-4 space-y-2">
                <li className="rounded-lg border border-red-200 bg-white px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-gray-900">App Store</span>
                    <DotBadge tone="warning">На проверке</DotBadge>
                  </div>
                </li>
                <li className="rounded-lg border border-red-200 bg-white px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-gray-900">Google Play</span>
                    <DotBadge tone="error">Отклонено</DotBadge>
                  </div>
                  <p className="mt-2 text-sm leading-5 text-red-800">{MODERATION_ERROR.reason}</p>
                  <div className="mt-3">
                    <Button variant="secondary" onClick={onFixGuide}>
                      <BookOpen className="size-3.5" />
                      Как устранить?
                    </Button>
                  </div>
                </li>
              </ul>
              <div className="mt-4">
                <Button variant="dark" onClick={onResubmit}>
                  Отправить повторно
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {showStorePublished && !showBothPublished && (
        <PublishedStoresBlock onComplete={onComplete} />
      )}

      {showMiniappPublished && (
        <PublishedMiniappBlock onCopyLink={onCopyLink} onPlaceGuide={onPlaceGuide} onComplete={onComplete} />
      )}

      {showBothPublished && (
        <section className="rounded-xl border border-green-200 bg-green-50 p-5 shadow-xs">
          <div className="flex gap-4">
            <FeaturedIcon tone="success">
              <Check className="size-5" />
            </FeaturedIcon>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold text-gray-900">Приложение и мини-апп опубликованы</h2>
              <p className="mt-1 text-sm leading-6 text-green-900/80">
                Вы выложили приложение в сторы и подготовили мини-приложение. «Запуск проекта» выполнен на 100%.
                Контент и дизайн обновляются без пересборки.
              </p>

              <div className="mt-4 space-y-3">
                <div className="rounded-lg border border-green-200 bg-white px-4 py-3">
                  <p className="text-xs font-semibold tracking-wide text-gray-500 uppercase">Сторы</p>
                  <p className="mt-1 text-sm text-gray-800">App Store и Google Play</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 rounded-lg border border-green-200 bg-white px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold tracking-wide text-gray-500 uppercase">Мини-апп</p>
                    <code className="mt-1 block truncate text-sm text-gray-800">{PUBLISHED_MINIAPP_LINK}</code>
                  </div>
                  <button
                    type="button"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    onClick={() => onCopyLink(PUBLISHED_MINIAPP_LINK)}
                  >
                    <Copy className="size-3.5" />
                    Копировать
                  </button>
                </div>
              </div>

              <p className="mt-3 text-sm leading-6 text-green-900/80">
                Дальнейшие изменения делайте через соответствующие разделы.
              </p>
              <p className="mt-1 text-sm leading-6 text-green-900/80">Если понадобится помощь — напишите нам.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="secondary" onClick={onPlaceGuide}>
                  <BookOpen className="size-3.5" />
                  Как разместить
                </Button>
                <Button variant="dark" onClick={onComplete}>
                  Завершить запуск проекта
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  )
}

function IssueReportsSection({
  channel,
  showChannelLabel,
  showPhaseBanner,
  buildVersion,
  testingPhase,
  canReport,
  reports,
  onReportBug,
  onRequestFixes,
}: {
  channel: IssueChannel
  showChannelLabel: boolean
  showPhaseBanner: boolean
  buildVersion: string
  testingPhase: TestingPhase
  canReport: boolean
  reports: IssueReport[]
  onReportBug: () => void
  onRequestFixes: () => void
}) {
  const hasDraft = reports.some(
    (report) => report.status === 'draft' && report.buildVersion === buildVersion,
  )
  const reportGroups = (() => {
    const groups = groupReportsByVersion(reports)
    if (!groups.some((group) => group.version === buildVersion)) {
      return [{ version: buildVersion, items: [] as IssueReport[] }, ...groups]
    }
    return groups
  })()

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
      <div className="flex gap-4">
        <FeaturedIcon tone="brand">
          <MessageSquareText className="size-5" />
        </FeaturedIcon>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold text-gray-900">
            {showChannelLabel
              ? `Замечания · ${issueChannelLabel[channel]}`
              : 'Замечания к сборке'}
          </h2>
          <p className="mt-1 text-sm leading-6 text-gray-500">
            {showChannelLabel
              ? `Опишите ошибки или неточности для канала «${issueChannelLabel[channel]}». Мы ответим здесь после разбора.`
              : 'Опишите ошибки или неточности. Мы ответим здесь после разбора.'}
          </p>

          {showPhaseBanner && testingPhase === 'waiting_fix' && (
            <div className="mt-4 rounded-lg border border-orange-200 bg-orange-50 px-4 py-3">
              <p className="text-sm font-semibold text-gray-900">Исправляем замечания</p>
              <p className="mt-1 text-sm leading-5 text-orange-950/80">
                Новые ошибки к текущей версии добавить нельзя. Новую сборку пришлёт Премиум Бонус.
              </p>
            </div>
          )}

          {showPhaseBanner && testingPhase === 'ready_to_retest' && (
            <div className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3">
              <p className="text-sm font-semibold text-gray-900">Новая сборка готова</p>
              <p className="mt-1 text-sm leading-5 text-green-900/80">
                Версия {buildVersion}. Проверьте исправления и опубликуйте или добавьте новые замечания ниже.
              </p>
            </div>
          )}

          <div className="mt-4 space-y-5">
            {reportGroups.map((group) => {
              const isCurrent = group.version === buildVersion
              return (
                <div
                  key={group.version}
                  className={cx(
                    'rounded-lg border px-4 py-3',
                    isCurrent ? 'border-gray-300 bg-white' : 'border-gray-200 bg-gray-50',
                  )}
                >
                  <div className="mb-3 flex items-center gap-2">
                    <p className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
                      Сборка {group.version}
                    </p>
                    {isCurrent && (
                      <span className="rounded-full bg-gray-900 px-2 py-0.5 text-[11px] font-medium text-white">
                        Текущая
                      </span>
                    )}
                  </div>

                  {group.items.length > 0 ? (
                    <ul className="space-y-3">
                      {group.items.map((report) => (
                        <li
                          key={report.id}
                          className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <p className="text-sm font-medium text-gray-900">{report.text}</p>
                            {report.status !== 'draft' && reportStatusLabel[report.status] && (
                              <span
                                className={cx(
                                  'shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
                                  report.status === 'sent' && 'bg-gray-100 text-gray-700 ring-gray-200',
                                  report.status === 'fixed' && 'bg-green-50 text-green-800 ring-green-200',
                                  report.status === 'not_bug' &&
                                    'bg-orange-50 text-orange-800 ring-orange-200',
                                )}
                              >
                                {reportStatusLabel[report.status]}
                              </span>
                            )}
                          </div>
                          {report.screenshotName && (
                            <p className="mt-1 text-xs text-gray-500">Скриншот: {report.screenshotName}</p>
                          )}
                          {report.reply && (
                            <div className="mt-3 flex gap-2.5 rounded-lg border border-orange-200 bg-orange-50 px-3 py-2.5">
                              <MessageSquareText
                                className="mt-0.5 size-4 shrink-0 text-orange-600"
                                aria-hidden
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-gray-900">Премиум Бонус</p>
                                <p className="mt-0.5 text-sm leading-5 text-orange-950/80">{report.reply}</p>
                              </div>
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    isCurrent && (
                      <p className="text-sm text-gray-500">К этой сборке пока нет замечаний.</p>
                    )
                  )}

                  {isCurrent && canReport && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Button variant="secondary" onClick={onReportBug}>
                        <Flag className="size-3.5" />
                        Добавить замечание
                      </Button>
                      {hasDraft && (
                        <Button variant="dark" onClick={onRequestFixes}>
                          Запросить исправления
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function PublishedStoresBlock({ onComplete }: { onComplete: () => void }) {
  return (
    <section className="rounded-xl border border-green-200 bg-green-50 p-5 shadow-xs">
      <div className="flex gap-4">
        <FeaturedIcon tone="success">
          <Check className="size-5" />
        </FeaturedIcon>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold text-gray-900">Приложение в сторах</h2>
          <p className="mt-1 text-sm leading-6 text-green-900/80">
            Вы выложили своё приложение. «Запуск проекта» выполнен на 100%. Контент и дизайн обновляются без
            пересборки.
          </p>
          <p className="mt-2 text-sm leading-6 text-green-900/80">
            Дальнейшие изменения делайте через соответствующие разделы.
          </p>
          <p className="mt-1 text-sm leading-6 text-green-900/80">Если понадобится помощь — напишите нам.</p>
          <div className="mt-4">
            <Button variant="dark" onClick={onComplete}>
              Завершить запуск проекта
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function PublishedMiniappBlock({
  onCopyLink,
  onPlaceGuide,
  onComplete,
}: {
  onCopyLink: (link: string) => void
  onPlaceGuide: () => void
  onComplete: () => void
}) {
  return (
    <section className="rounded-xl border border-green-200 bg-green-50 p-5 shadow-xs">
      <div className="flex gap-4">
        <FeaturedIcon tone="success">
          <Check className="size-5" />
        </FeaturedIcon>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold text-gray-900">Мини-приложение готово к публикации</h2>
          <p className="mt-1 text-sm leading-6 text-green-900/80">
            Вы подготовили мини-приложение. «Запуск проекта» выполнен на 100%. Разместите постоянную ссылку в
            Telegram или Max.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-green-200 bg-white px-4 py-3">
            <code className="min-w-0 flex-1 truncate text-sm text-gray-800">{PUBLISHED_MINIAPP_LINK}</code>
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              onClick={() => onCopyLink(PUBLISHED_MINIAPP_LINK)}
            >
              <Copy className="size-3.5" />
              Копировать
            </button>
          </div>
          <p className="mt-3 text-sm leading-6 text-green-900/80">
            Дальнейшие изменения делайте через соответствующие разделы.
          </p>
          <p className="mt-1 text-sm leading-6 text-green-900/80">Если понадобится помощь — напишите нам.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="secondary" onClick={onPlaceGuide}>
              <BookOpen className="size-3.5" />
              Как разместить
            </Button>
            <Button variant="dark" onClick={onComplete}>
              Завершить запуск проекта
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function InfoBanner({
  tone,
  icon,
  title,
  text,
}: {
  tone: 'success' | 'warning'
  icon: ReactNode
  title: string
  text: string
}) {
  return (
    <section
      className={cx(
        'flex gap-4 rounded-xl p-4 shadow-xs sm:p-5',
        tone === 'success' ? 'border border-green-200 bg-green-50' : 'border border-orange-200 bg-orange-50',
      )}
    >
      <FeaturedIcon tone={tone === 'success' ? 'success' : 'warning'}>{icon}</FeaturedIcon>
      <div className="min-w-0">
        <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
        <p className={cx('mt-1 text-sm leading-6', tone === 'success' ? 'text-green-900/80' : 'text-orange-950/80')}>
          {text}
        </p>
      </div>
    </section>
  )
}
