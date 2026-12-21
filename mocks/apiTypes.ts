export interface MockCity {
  name: string
  value: string
  destinations: { name: string; value: string }[]
}

export interface MockCityResponse {
  count: number
  results: MockCity[]
}

export interface CheapestFlight {
  price: number
  date: string
  origin: string
  destination: string
}

export interface CheapestFlightResponse {
  results: CheapestFlight[]
}

export type FavoriteFlight = CheapestFlight

export interface FavoriteFlightResponse {
  count: number
  results: FavoriteFlight[]
}

export interface MockAuthUser {
  mobile: string
  full_name?: string
  request_id?: string
}

export interface MockSocialAuthResponse {
  token: string
  user: MockAuthUser
  request_id: string
}

export interface LoginResponse {
  token?: string
  detail?: string
}

export interface OtpResponse {
  otp_uuid?: string
}

export interface RequestIdResponse {
  request_id?: string
}
