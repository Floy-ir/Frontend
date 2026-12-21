import { mockApiFetch } from "./api"

describe("mockApiFetch", () => {
  it("returns city data in the backend response shape", async () => {
    const response = await mockApiFetch<{ count: number; results: { name: string; value: string }[] }>("/flight-city/")

    expect(response?.count).toBeGreaterThan(0)
    expect(response?.results[0]).toEqual(
      expect.objectContaining({ name: expect.any(String), value: expect.any(String) })
    )
  })

  it("uses request parameters in the flight search response", async () => {
    const response = await mockApiFetch<{ results: { origin: string; destination: string }[] }>("/flights/", {
      params: { origin: "MHD", destination: "KIH" },
    })

    expect(response?.results.length).toBeGreaterThan(0)
    expect(response?.results[0]).toEqual(expect.objectContaining({ origin: "MHD", destination: "KIH" }))
  })

  it("returns ten flights with multiple providers on 80 percent of them", async () => {
    const response = await mockApiFetch<{ results: { websites: { detail: { uid: string } }[] }[] }>("/flights/")
    const multipleProviderFlights = response?.results.filter(
      (flight) => new Set(flight.websites.map(({ detail }) => detail.uid)).size > 1
    )

    expect(response?.results).toHaveLength(10)
    expect(multipleProviderFlights).toHaveLength(8)
  })

  it("returns mock responses for timeline, popular-city, and auth endpoints", async () => {
    const [cheapest, favorites, login, otp, socialAuth, request] = await Promise.all([
      mockApiFetch<{ results: { price: number }[] }>("/flights/cheapest?origin=THR&destination=MHD"),
      mockApiFetch<{ count: number; results: { date: string }[] }>("/flights/favorite_cities/?favorite_cities=THR,MHD"),
      mockApiFetch<{ token: string }>("/accounts/login/", { method: "POST" }),
      mockApiFetch<{ otp_uuid: string }>("/accounts/send-otp/", { method: "POST" }),
      mockApiFetch<{ token: string; user: { mobile: string } }>("/accounts/telegram/", { method: "POST" }),
      mockApiFetch<{ request_id: string }>("/accounts/eita/", { method: "POST" }),
    ])

    expect(cheapest?.results.length).toBeGreaterThan(0)
    expect(favorites?.count).toBe(favorites?.results.length)
    expect(login?.token).toBeTruthy()
    expect(otp?.otp_uuid).toBeTruthy()
    expect(socialAuth?.user.mobile).toBeTruthy()
    expect(request?.request_id).toBeTruthy()
  })

  it("mocks every remaining auth and statistics endpoint", async () => {
    const responses = await Promise.all([
      mockApiFetch<{ otp_uuid: string }>("/accounts/forgot-password/", { method: "POST" }),
      mockApiFetch<{ otp_uuid: string }>("/accounts/verify-otp/", { method: "POST" }),
      mockApiFetch("/accounts/signup/", { method: "POST" }),
      mockApiFetch("/accounts/reset-password/", { method: "POST" }),
      mockApiFetch("/statistics/", { method: "POST" }),
      mockApiFetch<{ request_id: string }>("/accounts/eitaa/", { method: "POST" }),
      mockApiFetch<{ token: string }>("/accounts/bale/", { method: "POST" }),
    ])

    expect(responses[0]).toEqual({ otp_uuid: expect.any(String) })
    expect(responses[1]).toEqual({ otp_uuid: expect.any(String) })
    expect(responses.slice(2, 5)).toEqual([undefined, undefined, undefined])
    expect(responses[5]).toEqual(expect.objectContaining({ request_id: expect.any(String) }))
    expect(responses[6]).toEqual(expect.objectContaining({ token: expect.any(String) }))
  })

  it("fails explicitly for endpoints without a mock", async () => {
    await expect(mockApiFetch("/unregistered/")).rejects.toThrow("No mock response configured for GET /unregistered")
  })
})
