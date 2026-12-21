import type { AxiosRequestConfig } from "axios"
import { createMockSocialAuthResponse, mockLoginResponse, mockOtpResponse, mockRequestResponse } from "./auth"
import { mockCityResponse } from "./cities"
import { createMockCheapestFlights, createMockFavoriteFlights, createMockFlightSearchResponse } from "./flights"

const getRequestParams = (endpoint: string, params: AxiosRequestConfig["params"]) => {
  const url = new URL(endpoint, "http://mock.local")

  if (params instanceof URLSearchParams) {
    params.forEach((value, key) => url.searchParams.set(key, value))
  } else if (params && typeof params === "object") {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) url.searchParams.set(key, String(value))
    })
  }

  return url
}

export async function mockApiFetch<T>(endpoint: string, options: AxiosRequestConfig = {}): Promise<T | undefined> {
  const url = getRequestParams(endpoint, options.params)
  const method = (options.method ?? "GET").toUpperCase()
  const path = url.pathname.replace(/\/+$/, "") || "/"
  let response: unknown

  if (method === "GET" && path === "/flight-city") {
    response = mockCityResponse
  } else if (method === "GET" && path === "/flights") {
    response = createMockFlightSearchResponse(url.searchParams, options.params ?? {})
  } else if (method === "GET" && path === "/flights/cheapest") {
    response = createMockCheapestFlights(url.searchParams)
  } else if (method === "GET" && path === "/flights/favorite_cities") {
    response = createMockFavoriteFlights(url.searchParams)
  } else if (method === "POST" && path === "/accounts/login") {
    response = mockLoginResponse
  } else if (
    method === "POST" &&
    ["/accounts/send-otp", "/accounts/forgot-password", "/accounts/verify-otp"].includes(path)
  ) {
    response = mockOtpResponse
  } else if (
    method === "POST" &&
    ["/accounts/eita", "/accounts/eitaa", "/accounts/bale", "/accounts/telegram"].includes(path)
  ) {
    response = path === "/accounts/eita" ? mockRequestResponse : createMockSocialAuthResponse()
  } else if (method === "POST" && ["/accounts/signup", "/accounts/reset-password", "/statistics"].includes(path)) {
    response = undefined
  } else {
    throw new Error(`No mock response configured for ${method} ${path}`)
  }

  return response as T | undefined
}
