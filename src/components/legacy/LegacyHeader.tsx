import { Check, Lock, Send } from 'lucide-react'
import { Button } from '../ui'

export function LegacyHeader({
  submitState,
  onSubmit,
}: {
  submitState: 'locked' | 'ready' | 'sent'
  onSubmit: () => void
}) {
  return (
    <header className="flex flex-col gap-5">
      <div className="flex min-h-10 items-center">
        <p className="text-sm text-gray-500">
          <span>Север</span>
          <span className="px-1.5 text-gray-300">/</span>
          <span className="font-medium text-gray-700">Быстрый старт</span>
        </p>
      </div>

      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Подготовка к сборке</h1>
          <p className="mt-2 max-w-xl text-base leading-6 text-gray-500">
            Пройдите шаги ниже. Когда они будут готовы, соберём сборку приложений для App Store и Google Play.
          </p>
        </div>

        <div className="ml-auto">
          {submitState === 'sent' ? (
            <Button variant="success" disabled>
              <Check className="size-3.5" />
              Передано на сборку
            </Button>
          ) : (
            <span className="group relative inline-flex">
              <Button
                variant="primary"
                disabled={submitState === 'locked'}
                className={submitState === 'locked' ? 'pointer-events-none' : undefined}
                onClick={onSubmit}
              >
                {submitState === 'locked' ? <Lock className="size-3.5" /> : <Send className="size-3.5" />}
                Отправить на сборку
              </Button>
              {submitState === 'locked' && (
                <span
                  role="tooltip"
                  className="pointer-events-none absolute top-full right-0 z-20 mt-2 hidden rounded-md bg-gray-900 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-white shadow-lg group-hover:block"
                >
                  Пока недоступно
                </span>
              )}
            </span>
          )}
        </div>
      </div>
    </header>
  )
}
