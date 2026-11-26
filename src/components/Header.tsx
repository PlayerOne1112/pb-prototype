import { Check, Eye, Lock, Send } from 'lucide-react'
import type { ProjectType, LaunchStage } from '../launchData'
import { getProjectCapabilities } from '../launchData'
import { Button } from './ui'

export function Header({
  projectType,
  stage,
  percent,
  onRequestBuild,
  onPreview,
  onPublish,
}: {
  projectType: ProjectType
  stage: LaunchStage
  percent: number
  onRequestBuild: () => void
  onPreview: () => void
  onPublish: () => void
}) {
  const ready = percent === 100
  const isSetup = stage === 'setup'
  const caps = getProjectCapabilities(projectType)

  const title = caps.hasNativeBuild
    ? stage === 'published'
      ? caps.hasMiniappPreview
        ? 'Приложение и мини-апп опубликованы'
        : 'Приложение опубликовано'
      : stage === 'testing'
        ? caps.hasMiniappPreview
          ? 'Тестирование приложения и мини-аппа'
          : 'Тестирование сборки'
        : stage === 'build'
          ? 'Сборка приложения'
          : stage === 'moderation' || stage === 'moderation_error'
            ? 'Публикация'
            : 'Подготовка к сборке'
    : stage === 'published'
      ? 'Мини-приложение готово к публикации'
      : stage === 'preview'
        ? 'Предпросмотр мини-приложения'
        : 'Подготовка к публикации'

  const subtitle = caps.hasNativeBuild
    ? stage === 'published'
      ? caps.hasMiniappPreview
        ? 'Сторы и постоянная ссылка мини-аппа готовы. Контент обновляется без пересборки.'
        : 'Приложение в сторах. Контент и дизайн обновляются без пересборки.'
      : stage === 'testing'
        ? caps.hasMiniappPreview
          ? 'Проверьте TestFlight, APK и мини-апп. Замечания по каналам указывайте отдельно.'
          : 'Проверьте сборку в TestFlight и APK, затем опубликуйте или запросите исправления.'
        : stage === 'build'
          ? 'Собираем iOS и Android. Пришлём уведомление, когда сборка будет готова.'
          : stage === 'moderation'
            ? 'Приложение на проверке. Можно продолжать настройку и каталог.'
            : stage === 'moderation_error'
              ? 'Модерация отклонила сборку. Исправьте замечания и отправьте снова.'
              : 'Пройдите шаги ниже. Когда они будут готовы, запросите сборку.'
    : stage === 'published'
      ? 'Постоянная ссылка готова. Разместите её в Telegram или Max.'
      : stage === 'preview'
        ? 'Проверьте мини-приложение по ссылке и сообщите об ошибках или неточностях.'
        : 'Заполните шаги ниже. Затем откройте предпросмотр или сразу опубликуйте.'

  return (
    <header className="flex flex-col gap-5">
      <div className="flex min-h-10 items-center">
        <p className="text-sm text-gray-500">
          <span>Север</span>
          <span className="px-1.5 text-gray-300">/</span>
          <span className="font-medium text-gray-700">Запуск проекта</span>
        </p>
      </div>

      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900">{title}</h1>
          <p className="mt-2 max-w-xl text-base leading-6 text-gray-500">{subtitle}</p>
        </div>

        <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          {caps.hasNativeBuild && isSetup && (
            <LockedAction
              ready={ready}
              label="Запросить сборку"
              icon="send"
              tooltip="Сначала завершите настройку"
              onClick={onRequestBuild}
            />
          )}

          {caps.hasNativeBuild && stage === 'build' && (
            <Button variant="success" disabled>
              <Check className="size-3.5" />
              Сборка в работе
            </Button>
          )}

          {caps.hasNativeBuild && stage === 'testing' && (
            <Button variant="dark" onClick={onPublish}>
              <Send className="size-3.5" />
              Опубликовать
            </Button>
          )}

          {caps.hasNativeBuild && stage === 'moderation' && (
            <Button variant="success" disabled>
              <Check className="size-3.5" />
              На модерации
            </Button>
          )}

          {caps.hasNativeBuild && stage === 'moderation_error' && (
            <Button variant="dark" onClick={onPublish}>
              <Send className="size-3.5" />
              Отправить повторно
            </Button>
          )}

          {caps.hasNativeBuild && stage === 'published' && (
            <Button variant="success" disabled>
              <Check className="size-3.5" />
              Опубликовано
            </Button>
          )}

          {!caps.hasNativeBuild && isSetup && (
            <>
              <LockedAction
                ready={ready}
                label="Предпросмотр"
                icon="eye"
                readyVariant="secondary"
                tooltip="Сначала завершите настройку"
                onClick={onPreview}
              />
              <LockedAction
                ready={ready}
                label="Опубликовать"
                icon="send"
                tooltip="Сначала завершите настройку"
                onClick={onPublish}
              />
            </>
          )}

          {!caps.hasNativeBuild && stage === 'preview' && (
            <Button variant="dark" onClick={onPublish}>
              <Send className="size-3.5" />
              Опубликовать
            </Button>
          )}

          {!caps.hasNativeBuild && stage === 'published' && (
            <Button variant="success" disabled>
              <Check className="size-3.5" />
              Готово к публикации
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}

function LockedAction({
  ready,
  label,
  icon,
  readyVariant = 'dark',
  tooltip = 'Сначала завершите настройку',
  onClick,
}: {
  ready: boolean
  label: string
  icon: 'send' | 'eye'
  readyVariant?: 'dark' | 'secondary'
  tooltip?: string
  onClick: () => void
}) {
  return (
    <span className="group relative inline-flex">
      <Button
        variant={ready ? readyVariant : 'primary'}
        disabled={!ready}
        className={!ready ? 'pointer-events-none' : undefined}
        onClick={onClick}
      >
        {!ready && <Lock className="size-3.5" />}
        {ready && icon === 'send' && <Send className="size-3.5" />}
        {ready && icon === 'eye' && <Eye className="size-3.5" />}
        {label}
      </Button>
      {!ready && (
        <span
          role="tooltip"
          className="pointer-events-none absolute top-full right-0 z-20 mt-2 hidden rounded-md bg-gray-900 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-white shadow-lg group-hover:block"
        >
          {tooltip}
        </span>
      )}
    </span>
  )
}
