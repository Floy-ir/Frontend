import type { LoginResponse, MockSocialAuthResponse, OtpResponse, RequestIdResponse } from "./apiTypes"

const mockRequestId = "mock-request-id"

export const mockLoginResponse: LoginResponse = { token: "mock-auth-token" }
export const mockOtpResponse: OtpResponse = { otp_uuid: "mock-otp-uuid" }
export const mockRequestResponse: RequestIdResponse = { request_id: mockRequestId }

export const createMockSocialAuthResponse = (): MockSocialAuthResponse => ({
  token: "mock-auth-token",
  user: {
    mobile: "09120000000",
    full_name: "کاربر آزمایشی",
    request_id: mockRequestId,
  },
  request_id: mockRequestId,
})
