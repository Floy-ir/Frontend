import type { AxiosRequestConfig } from "axios"
import { mockApiFetch } from "@/mocks/api"

type RequestOptions = AxiosRequestConfig

export async function apiFetch<T>(endpoint: string, options: RequestOptions = {}): Promise<T | undefined> {
  return mockApiFetch<T>(endpoint, options)
}
