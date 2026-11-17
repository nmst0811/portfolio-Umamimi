/** 'YYYY-MM-DD' を '2026.09.20' の表記にする */
export const formatDate = (iso: string) => iso.replaceAll('-', '.')

/** イベントの日付の表記。開催日の表記があればそれを、なければ開催日('2026.11.03')を使う */
export const eventDateLabel = (event: { date?: string; dateText?: string }) =>
  event.dateText || (event.date ? formatDate(event.date) : '')

/** 'YYYY-MM-DD' から月と日を取り出す(タイムゾーンの影響を避けるため Date は使わない) */
export const monthDay = (iso: string) => {
  const [, m = '', d = ''] = iso.split('-')
  return { month: String(Number(m)), day: d }
}
