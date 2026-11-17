import type { EventItem } from '../../shared/types/content'
import { sampleEvents } from '../data/sample'
import { mapEvent, type CmsEvent } from '../utils/cms-map'
import { cached, cmsConfig, cmsList, sampleOrFail } from '../utils/microcms'

// 一覧では、詳細(body)と関連リンクは取らない。詳細ページが events/[id] で別に取得する。
// 並び順は、画面側(useEvents)で開催日から決める。開催日が空の(日程が未定の)イベントを、
// API の並べ替えで取りこぼすことがないよう、ここでは並べ替えない
export default defineEventHandler(async (event): Promise<EventItem[]> => {
  if (!cmsConfig(event).configured) return sampleOrFail(sampleEvents)
  const raw = await cached('events', () =>
    cmsList<CmsEvent>(event, 'events', { fields: 'id,name,dateStatus,date,dateText,place,summary' }),
  )
  return raw.map(mapEvent)
})
