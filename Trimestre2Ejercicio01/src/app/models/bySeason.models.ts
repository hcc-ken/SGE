export interface apiResponseBySeason {
  data: dataSeason[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface dataSeason {
  _id: string
  id: string
  title: string
  description: string
  image: string
  episode: string
  season_title: string
  season_id: string
  next_episode_id: string
  next_episode_title: string
  url: string
}
