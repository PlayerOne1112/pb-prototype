import { Check, Rocket } from 'lucide-react'
import { launchSteps } from '../../data'
import { cx, DotBadge, FeaturedIcon } from '../ui'

export function LegacyPipeline({ percent, submitted }: { percent: number; submitted: boolean }) {
  const activeIndex = submitted ? 1 : 0

  return (
    <>
      <section id="launch-pipeline" className="scroll-mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-xs">
        <ol className="grid grid-cols-4 gap-2">
          {launchSteps.map((step, index) => {
            const state = index < activeIndex ? 'complete' : index === activeIndex ? 'current' : 'upcoming'
            return (
              <li
                key={step.title}
                className="group relative flex flex-col items-center px-2 text-center"
                aria-current={state === 'current' ? 'step' : undefined}
              >
                {index < launchSteps.length - 1 && (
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
                  {state === 'current' && <DotBadge tone="brand">В работе</DotBadge>}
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
      {percent === 100 && !submitted && (
        <section className="rounded-xl border border-green-200 bg-green-50 px-5 py-4">
          <h2 className="text-sm font-semibold text-gray-900">
            Готовность к сборке: <span className="text-green-700">100%</span>
          </h2>
          <p className="mt-1 text-sm leading-6 text-green-900/80">
            Все обязательные шаги заполнены. Приложение можно отправлять на сборку.
          </p>
        </section>
      )}
    </>
  )
}

export function LegacyStatusBanner() {
  return (
    <section className="flex gap-4 rounded-xl border border-green-200 bg-green-50 p-4 shadow-xs sm:p-5">
      <FeaturedIcon tone="success">
        <Rocket className="size-5" />
      </FeaturedIcon>
      <div className="min-w-0">
        <h2 className="text-sm font-semibold text-gray-900">Сборка запущена</h2>
        <p className="mt-1 text-sm leading-6 text-green-900/80">
          В течение 1-2 рабочих дней здесь появятся ссылки на TestFlight и APK.
        </p>
      </div>
    </section>
  )
}
