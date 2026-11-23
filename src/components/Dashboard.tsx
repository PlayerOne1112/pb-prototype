import type { ProjectType } from '../launchData'
import { getDashboardData } from '../dashboardData'
import { DotBadge } from './ui'

export function Dashboard({ projectType }: { projectType: ProjectType }) {
  const data = getDashboardData(projectType)

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-8">
      <header className="flex flex-col gap-5">
        <div className="flex min-h-10 items-center">
          <p className="text-sm text-gray-500">
            <span>Север</span>
            <span className="px-1.5 text-gray-300">/</span>
            <span className="font-medium text-gray-700">Дашборд</span>
          </p>
        </div>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Дашборд</h1>
          <p className="mt-2 max-w-xl text-base leading-6 text-gray-500">Краткая сводка по проекту</p>
        </div>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-gray-900">Приложение</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs lg:col-span-2">
            <p className="text-sm font-semibold text-gray-900">{data.app.title}</p>
            <p className="mt-1 text-sm text-gray-500">{data.app.versionLabel}</p>
            <p className="mt-2 text-lg font-semibold text-gray-900">{data.app.versionValue}</p>
            {data.app.link && (
              <p className="mt-3 truncate text-sm text-gray-600">{data.app.link}</p>
            )}
            <p className="mt-3 text-sm text-gray-500">Опубликовано {data.app.publishedAt}</p>
          </article>
          <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
            <p className="text-sm font-semibold text-gray-900">Каналы</p>
            <ul className="mt-3 space-y-3">
              {data.app.channels.map((channel) => (
                <li key={channel.name} className="flex items-center justify-between gap-3">
                  <span className="text-sm text-gray-700">{channel.name}</span>
                  <DotBadge tone="success">{channel.status}</DotBadge>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <MetricSection title="Аудитория" items={data.audience} />
      <MetricSection title="Коммуникации" items={data.pushes} />

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-gray-900">Отзывы</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
            <p className="text-sm text-gray-500">Средняя оценка</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-gray-900">{data.reviews.rating}</p>
            <p className="mt-1 text-sm text-gray-500">{data.reviews.count} отзывов</p>
          </article>
          <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs lg:col-span-2">
            <p className="text-sm font-semibold text-gray-900">Последние отзывы</p>
            <ul className="mt-3 space-y-3">
              {data.reviews.items.map((item) => (
                <li key={item.text} className="border-b border-gray-100 pb-3 last:border-b-0 last:pb-0">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-gray-900">{item.place}</p>
                    <span className="text-xs text-gray-500">{item.time}</span>
                  </div>
                  <p className="mt-1 text-sm leading-5 text-gray-600">{item.text}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <MetricSection title="Лояльность" items={data.loyalty} />
    </div>
  )
}

function MetricSection({ title, items }: { title: string; items: Array<{ label: string; value: string }> }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article key={item.label} className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-gray-900">{item.value}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
