import { useRef, useState, type ReactNode } from 'react'
import {
  AlertCircle,
  Check,
  Coffee,
  Ellipsis,
  Gift,
  Globe,
  Home,
  LayoutGrid,
  QrCode,
  Rocket,
  X,
} from 'lucide-react'
import { Button, FeaturedIcon, Select } from './ui'

function ModalFrame({
  title,
  subtitle,
  onClose,
  children,
  footer,
  icon,
  width = 'max-w-lg',
}: {
  title: string
  subtitle?: string
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
  icon?: ReactNode
  width?: string
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-gray-900/70" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className={`relative z-10 max-h-[min(760px,calc(100vh-48px))] w-full overflow-y-auto rounded-xl bg-white p-6 shadow-xl ${width}`}
      >
        <button
          type="button"
          className="absolute top-4 right-4 cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600"
          aria-label="Закрыть окно"
          onClick={onClose}
        >
          <X className="size-5" />
        </button>
        <div className="flex gap-4 pr-8">
          {icon}
          <div>
            <h2 id="modal-title" className="text-lg font-semibold text-gray-900">
              {title}
            </h2>
            {subtitle && <p className="mt-1 text-sm leading-6 text-gray-600">{subtitle}</p>}
          </div>
        </div>
        <div className="mt-4">{children}</div>
        {footer && <div className="mt-6 flex flex-wrap justify-end gap-3">{footer}</div>}
      </div>
    </div>
  )
}

export function SubmitModal({
  onClose,
  onConfirm,
  title = 'Все обязательные данные заполнены',
  confirmLabel = 'Подтвердить отправку',
  body = 'Мы начинаем сборку мобильного приложения для iOS и Android. В течение 1-2 рабочих дней здесь появятся ссылки на тестовую сборку (TestFlight и APK).',
  readinessLabel = 'Готовность к сборке',
}: {
  onClose: () => void
  onConfirm: () => void
  title?: string
  confirmLabel?: string
  body?: string
  readinessLabel?: string
}) {
  return (
    <ModalFrame
      title={title}
      onClose={onClose}
      icon={
        <FeaturedIcon tone="success" size="lg">
          <Rocket className="size-6" />
        </FeaturedIcon>
      }
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Отмена
          </Button>
          <Button variant="primary" onClick={onConfirm} autoFocus>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <p className="text-sm leading-6 text-gray-600">{body}</p>
      <div className="mt-4 flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
        <span className="text-sm text-gray-600">{readinessLabel}</span>
        <span className="text-sm font-semibold text-green-700">100%</span>
      </div>
    </ModalFrame>
  )
}

const instructionSteps = [
  'Получите номер D-U-N-S для вашего юридического лица.',
  'Подайте заявку в Apple Developer Program от имени компании.',
  'Оплатите пошлину Apple. Если зарубежный платёж недоступен, передайте эту памятку в бухгалтерию.',
  'Дождитесь проверки. Она может занять до 30 дней, поэтому заявку лучше отправить сегодня.',
  'Когда аккаунт одобрят, вернитесь к карточке и нажмите «Подключить Apple Developer».',
]

export function BugReportModal({
  channelLabel,
  onClose,
  onSubmit,
}: {
  channelLabel?: string
  onClose: () => void
  onSubmit: (payload: { text: string; screenshotName?: string }) => void
}) {
  const [text, setText] = useState('')
  const [screenshotName, setScreenshotName] = useState<string>()
  const fileRef = useRef<HTMLInputElement>(null)

  return (
    <ModalFrame
      title="Сообщить об ошибке"
      subtitle={
        channelLabel
          ? `Опишите ошибку или неточность для канала «${channelLabel}». Можно прикрепить скриншот.`
          : 'Опишите ошибку или неточность. Можно прикрепить скриншот.'
      }
      onClose={onClose}
      icon={
        <FeaturedIcon tone="warning" size="lg">
          <AlertCircle className="size-6" />
        </FeaturedIcon>
      }
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Отмена
          </Button>
          <Button
            variant={text.trim() ? 'dark' : 'primary'}
            disabled={!text.trim()}
            onClick={() => onSubmit({ text: text.trim(), screenshotName })}
            autoFocus
          >
            Добавить
          </Button>
        </>
      }
    >
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={4}
        placeholder="Что заметили?"
        className="w-full resize-y rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-xs outline-none focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
      />
      <div className="mt-3">
        <span className="mb-1.5 block text-xs font-medium text-gray-500">Скриншот</span>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(event) => setScreenshotName(event.target.files?.[0]?.name)}
        />
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" onClick={() => fileRef.current?.click()}>
            Прикрепить файл
          </Button>
          {screenshotName ? (
            <span className="text-sm text-gray-600">{screenshotName}</span>
          ) : (
            <span className="text-sm text-gray-400">Файл не выбран</span>
          )}
        </div>
      </div>
    </ModalFrame>
  )
}

export function StepsInstructionModal({
  title,
  subtitle,
  steps,
  onClose,
}: {
  title: string
  subtitle?: string
  steps: string[]
  onClose: () => void
}) {
  return (
    <ModalFrame
      title={title}
      subtitle={subtitle}
      onClose={onClose}
      width="max-w-xl"
      icon={
        <FeaturedIcon tone="warning" size="lg">
          <AlertCircle className="size-6" />
        </FeaturedIcon>
      }
      footer={
        <Button variant="primary" onClick={onClose}>
          Понятно
        </Button>
      }
    >
      <ol className="space-y-4">
        {steps.map((step, index) => (
          <li key={step} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-gray-900">
              {index + 1}
            </span>
            <p className="text-sm leading-6 text-gray-700">{step}</p>
          </li>
        ))}
      </ol>
    </ModalFrame>
  )
}

export function PlaceMiniappModal({ onClose }: { onClose: () => void }) {
  const [channel, setChannel] = useState<'telegram' | 'max'>('telegram')
  const steps =
    channel === 'telegram'
      ? [
          'Откройте @BotFather в Telegram и выберите вашего бота.',
          'Перейдите в Bot Settings → Menu Button или Configure Mini App.',
          'Вставьте постоянную ссылку на мини-приложение и сохраните.',
          'Проверьте, что кнопка меню открывает ваше приложение.',
        ]
      : [
          'Откройте настройки бота в Max.',
          'Найдите раздел Mini App или веб-приложение.',
          'Вставьте постоянную ссылку и сохраните изменения.',
          'Откройте бота и убедитесь, что мини-приложение запускается.',
        ]

  return (
    <ModalFrame
      title="Как разместить мини-приложение"
      subtitle="Короткая инструкция для Telegram и Max."
      onClose={onClose}
      width="max-w-xl"
      icon={
        <FeaturedIcon tone="brand" size="lg">
          <Globe className="size-6" />
        </FeaturedIcon>
      }
      footer={
        <Button variant="dark" onClick={onClose}>
          Понятно
        </Button>
      }
    >
      <div className="mb-4 flex gap-2 rounded-lg border border-gray-200 bg-gray-50 p-1">
        {(
          [
            ['telegram', 'Telegram'],
            ['max', 'Max'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`flex-1 cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition ${
              channel === id ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
            }`}
            onClick={() => setChannel(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <ol className="space-y-4">
        {steps.map((step, index) => (
          <li key={step} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-gray-900">
              {index + 1}
            </span>
            <p className="text-sm leading-6 text-gray-700">{step}</p>
          </li>
        ))}
      </ol>
    </ModalFrame>
  )
}

export function RequestFixesModal({
  onClose,
  onConfirm,
}: {
  onClose: () => void
  onConfirm: () => void
}) {
  return (
    <ModalFrame
      title="Запросить исправления?"
      subtitle="После отправки мы разберём замечания и ответим здесь."
      onClose={onClose}
      icon={
        <FeaturedIcon tone="brand" size="lg">
          <Rocket className="size-6" />
        </FeaturedIcon>
      }
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Отмена
          </Button>
          <Button variant="dark" onClick={onConfirm} autoFocus>
            Отправить
          </Button>
        </>
      }
    >
      <p className="text-sm leading-6 text-gray-600">
        Новые ошибки можно будет добавить уже после нашего ответа. Пока разбираем текущие замечания.
      </p>
    </ModalFrame>
  )
}

export function HelpRequestModal({
  onClose,
  onSubmit,
  initialTopic,
  initialMessage,
  defaultEmail,
}: {
  onClose: () => void
  onSubmit: (payload: { topic: string; message: string; email: string }) => void
  initialTopic?: string
  initialMessage?: string
  defaultEmail: string
}) {
  const topics = [
    'Помощь с настройкой',
    'Ошибка в приложении',
    'Подключить модуль или новую функцию',
    'Доступы и роли сотрудников',
    'Другой вопрос',
  ]
  const [topic, setTopic] = useState(initialTopic ?? topics[0])
  const [message, setMessage] = useState(initialMessage ?? '')
  const [email, setEmail] = useState(defaultEmail)

  return (
    <ModalFrame
      title="Написать нам"
      subtitle="Выберите тему и кратко опишите вопрос."
      onClose={onClose}
      width="max-w-lg"
      icon={
        <FeaturedIcon tone="brand" size="lg">
          <AlertCircle className="size-6" />
        </FeaturedIcon>
      }
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Отмена
          </Button>
          <Button
            variant="dark"
            disabled={!message.trim() || !email.trim()}
            onClick={() => onSubmit({ topic, message: message.trim(), email: email.trim() })}
          >
            Отправить
          </Button>
        </>
      }
    >
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium text-gray-500">Тема</span>
        <Select value={topic} onChange={(event) => setTopic(event.target.value)}>
          {topics.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Select>
      </label>
      <label className="mt-3 block">
        <span className="mb-1.5 block text-xs font-medium text-gray-500">Обращение</span>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={4}
          placeholder="Расскажите, чем помочь"
          className="w-full resize-y rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-xs outline-none focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
        />
      </label>
      <label className="mt-3 block">
        <span className="mb-1.5 block text-xs font-medium text-gray-500">Куда ответить</span>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-xs outline-none focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
        />
      </label>
    </ModalFrame>
  )
}

export function InstructionModal({ onClose }: { onClose: () => void }) {
  return (
    <ModalFrame
      title="Регистрация аккаунта Apple Developer"
      subtitle="Google Play Console для этого ресторана уже подтверждён. Дальше только шаги для Apple."
      onClose={onClose}
      width="max-w-xl"
      icon={
        <FeaturedIcon tone="warning" size="lg">
          <AlertCircle className="size-6" />
        </FeaturedIcon>
      }
      footer={
        <Button variant="primary" onClick={onClose}>
          Понятно
        </Button>
      }
    >
      <ol className="space-y-4">
        {instructionSteps.map((step, index) => (
          <li key={step} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-gray-900">
              {index + 1}
            </span>
            <p className="text-sm leading-6 text-gray-700">{step}</p>
          </li>
        ))}
      </ol>
    </ModalFrame>
  )
}

export function CatalogIntroModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-gray-900/70" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="catalog-intro-title"
        className="relative z-10 w-full max-w-md overflow-hidden rounded-xl bg-white shadow-xl"
      >
        <button
          type="button"
          className="absolute top-4 right-4 z-10 cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600"
          aria-label="Закрыть окно"
          onClick={onClose}
        >
          <X className="size-5" />
        </button>

        <div className="flex aspect-[16/9] items-center justify-center bg-gray-100">
          <FeaturedIcon tone="brand" size="lg">
            <LayoutGrid className="size-6" />
          </FeaturedIcon>
        </div>

        <div className="p-6">
          <h2 id="catalog-intro-title" className="pr-8 text-lg font-semibold text-gray-900">
            Управление каталогом
          </h2>
          <p className="mt-1 text-sm leading-6 text-gray-600">
            Настраивайте категории и товары. Все активные позиции моментально появляются в приложении
          </p>
          <div className="mt-6 flex justify-end">
            <Button variant="primary" onClick={onClose} autoFocus>
              Понятно
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

const qrCells = [
  1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1,
]

function GuestHome({ compact }: { compact?: boolean }) {
  return (
    <div className={compact ? 'flex h-full flex-col bg-[#F6F1EA]' : 'overflow-hidden rounded-xl border border-gray-200 bg-[#F6F1EA]'}>
      <div className="bg-[#4A3428] px-4 py-4 text-white">
        <p className="text-xs text-white/70">Москва</p>
        <p className="text-lg font-semibold">Север</p>
      </div>
      <div className={compact ? 'flex-1 space-y-3 overflow-hidden px-3 py-3' : 'grid gap-3 p-4 lg:grid-cols-2'}>
        <div className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-xs">
          <div>
            <p className="text-xs text-gray-500">Бонусный баланс</p>
            <p className="mt-1 text-2xl font-semibold text-[#4A3428]">1 240</p>
            <p className="text-xs text-gray-500">баллов</p>
          </div>
          <div className="grid size-16 grid-cols-5 gap-0.5 rounded-md bg-white p-1 ring-1 ring-gray-200">
            {qrCells.map((cell, index) => (
              <span key={index} className={cell ? 'bg-[#4A3428]' : 'bg-transparent'} />
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-[#E7D3C3] p-4">
          <p className="text-xs font-medium text-[#6F4E37]">Акция</p>
          <p className="mt-1 text-base font-semibold text-[#3F2A1D]">Двойные баллы до воскресенья</p>
          <p className="mt-1 text-sm text-[#6F4E37]">На все напитки в зале</p>
        </div>
        <div className={compact ? '' : 'lg:col-span-2'}>
          <p className="mb-2 text-sm font-semibold text-[#3F2A1D]">Заведения</p>
          <div className="space-y-2">
            {[
              ['Тверская', 'до 22:00'],
              ['Невский', 'до 23:00'],
              ['Петроградская', 'до 22:00'],
            ].map(([place, hours]) => (
              <div key={place} className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 shadow-xs">
                <span className="text-sm font-medium text-gray-900">{place}</span>
                <span className="text-xs text-gray-500">{hours}</span>
              </div>
            ))}
          </div>
        </div>
        {!compact && (
          <div className="lg:col-span-2">
            <p className="mb-2 text-sm font-semibold text-[#3F2A1D]">Рекомендуем</p>
            <div className="grid grid-cols-3 gap-2">
              {['Капучино', 'Раф ванильный', 'Круассан'].map((item) => (
                <div key={item} className="rounded-xl bg-white p-3 shadow-xs">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-[#F6F1EA] text-[#6F4E37]">
                    <Coffee className="size-4" />
                  </span>
                  <p className="mt-2 text-sm font-medium text-gray-900">{item}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {compact && (
        <div className="grid grid-cols-5 items-end border-t border-[#E7D3C3] bg-white px-1 pt-2 pb-3 text-[10px] text-gray-500">
          <PhoneTab icon={<Home className="size-4" />} label="Главная" active />
          <PhoneTab icon={<Coffee className="size-4" />} label="Меню" />
          <div className="flex justify-center">
            <span className="-mt-5 flex size-11 items-center justify-center rounded-full bg-[#4A3428] text-white shadow-xs">
              <QrCode className="size-5" />
            </span>
          </div>
          <PhoneTab icon={<Gift className="size-4" />} label="Акции" />
          <PhoneTab icon={<Ellipsis className="size-4" />} label="Ещё" />
        </div>
      )}
    </div>
  )
}

function PhoneTab({ icon, label, active }: { icon: ReactNode; label: string; active?: boolean }) {
  return (
    <div className={`flex flex-col items-center gap-1 ${active ? 'text-[#4A3428]' : ''}`}>
      {icon}
      <span>{label}</span>
    </div>
  )
}

export function PreviewModal({ mode, onClose }: { mode: 'phone' | 'web'; onClose: () => void }) {
  return (
    <ModalFrame
      title={mode === 'phone' ? 'Предпросмотр черновика' : 'Веб-версия'}
      subtitle="Так главный экран выглядит для гостя. Черновик можно показать коллегам без входа в кабинет."
      onClose={onClose}
      width={mode === 'phone' ? 'max-w-3xl' : 'max-w-5xl'}
      footer={
        <Button variant="secondary" onClick={onClose}>
          Закрыть
        </Button>
      }
    >
      {mode === 'phone' ? (
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
          <ul className="flex-1 space-y-3 text-sm text-gray-700">
            {[
              'Карта гостя с бонусным балансом и QR-кодом',
              'Слайдер баннеров с действующей акцией',
              'Список заведений и часы работы',
              'Нижняя панель: пять кнопок и QR-код лояльности по центру',
            ].map((line) => (
              <li key={line} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-success-600" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <div className="w-[300px] shrink-0 overflow-hidden rounded-[36px] border-[10px] border-gray-900 bg-gray-900 shadow-xl">
            <div className="h-[580px]">
              <GuestHome compact />
            </div>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-200">
          <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-gray-300" />
            <span className="size-2.5 rounded-full bg-gray-300" />
            <span className="size-2.5 rounded-full bg-gray-300" />
            <span className="ml-2 inline-flex items-center gap-1.5 rounded-md bg-white px-2 py-1 text-xs text-gray-500 ring-1 ring-gray-200">
              <Globe className="size-3" />
              app.bodry-den.ru
            </span>
          </div>
          <GuestHome />
        </div>
      )}
    </ModalFrame>
  )
}
