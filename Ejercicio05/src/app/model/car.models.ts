export interface apiResponseCars {
  site: string
  lang: string
  total: number
  cars: Car[]
}

export interface Car {
  slug: string
  make: string
  model: string
  year: number
  km: number
  price_eur: number
  tier: string
  fuel: string
  gearbox: string
  body: string
  photo: string
}
