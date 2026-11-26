import type { ProjectType } from './launchData'
import { getProjectCapabilities } from './launchData'

export function getDashboardData(projectType: ProjectType) {
  const caps = getProjectCapabilities(projectType)
  const isMiniOnly = !caps.hasNativeBuild && caps.hasMiniappPreview
  const isBoth = caps.hasNativeBuild && caps.hasMiniappPreview

  return {
    app: {
      title: isBoth ? 'Приложение и мини-апп' : isMiniOnly ? 'Мини-приложение' : 'Мобильное приложение',
      versionLabel: isBoth ? 'Версии' : isMiniOnly ? 'Версия веб-сборки' : 'Версии',
      versionValue: isMiniOnly ? '1.0.0 (14)' : 'iOS 1.0.0 · Android 1.0.0',
      channels: isBoth
        ? [
            { name: 'App Store', status: 'Опубликовано' as const },
            { name: 'Google Play', status: 'Опубликовано' as const },
            { name: 'Telegram', status: 'Опубликовано' as const },
            { name: 'Max', status: 'Опубликовано' as const },
          ]
        : isMiniOnly
          ? [
              { name: 'Telegram', status: 'Опубликовано' as const },
              { name: 'Max', status: 'Опубликовано' as const },
            ]
          : [
              { name: 'App Store', status: 'Опубликовано' as const },
              { name: 'Google Play', status: 'Опубликовано' as const },
            ],
      publishedAt: '18 ноября 2026',
      link: caps.hasMiniappPreview ? 'https://t.me/sever_bot/app' : undefined,
    },
    audience: [
      { label: 'Всего пользователей', value: '12 480' },
      { label: 'Активны за 7 дней', value: '3 214' },
      { label: 'Новые за месяц', value: '846' },
    ],
    pushes: [
      { label: 'Отправлено', value: '28 450' },
      { label: 'Доставлено', value: '26 910' },
      { label: 'Открытия', value: '9 340' },
    ],
    reviews: {
      rating: '4.7',
      count: 186,
      items: [
        { place: 'Тверская', text: 'Отличный раф, карта бонусов удобная.', time: 'Сегодня' },
        { place: 'Невский', text: 'Быстро начисляются баллы после оплаты.', time: 'Вчера' },
        { place: 'Петроградская', text: 'Хотелось бы больше акций в приложении.', time: '2 дня назад' },
      ],
    },
    loyalty: [
      { label: 'Начислено бонусов', value: '1.2 млн' },
      { label: 'Списано бонусов', value: '640 тыс.' },
      { label: 'Заказов за месяц', value: isMiniOnly ? '1 120' : '2 340' },
    ],
  }
}
