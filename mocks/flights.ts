import type { Airline, FlightResult, FlightSearchResponseData, Website, WebsiteDetail } from "@/app/types/flight"
import type { CheapestFlightResponse, FavoriteFlightResponse } from "./apiTypes"

const iranAir: Airline = { uid: "iran-air", name: "ایران ایر", image: "/images/airline.jpg" }
const mahanAir: Airline = { uid: "mahan", name: "ماهان ایر", image: "/images/airline.jpg" }
const kishAir: Airline = { uid: "kish-air", name: "کیش ایر", image: "/images/airline.jpg" }
const asemanAir: Airline = { uid: "aseman", name: "آسمان ابر", image: "/images/airline.jpg" }
const zagrosAir: Airline = { uid: "zagros", name: "زاگروس ایر", image: "/images/airline.jpg" }
const airlines = [iranAir, mahanAir, kishAir, asemanAir, zagrosAir]

const alibaba: Website = { uid: "alibaba", name: "Alibaba", name_fa: "علی‌بابا", image: "/images/alibaba-icon.png" }
const snapptrip: Website = {
  uid: "snapptrip",
  name: "SnappTrip",
  name_fa: "اسنپ تریپ",
  image: "/images/alibaba-icon.png",
}
const flytoday: Website = {
  uid: "flytoday",
  name: "FlyToday",
  name_fa: "فلای تودی",
  image: "/images/alibaba-icon.png",
}
const agencies = [alibaba, snapptrip, flytoday]

const makeWebsiteOffer = (agency: Website, price: number, seats: number): WebsiteDetail => ({
  detail: agency,
  adult_price: price,
  child_price: Math.round(price * 0.75),
  infant_price: Math.round(price * 0.1),
  base_redirect_url: `https://${agency.name.toLowerCase()}.example/flight`,
  one_adult_redirect_url: `https://${agency.name.toLowerCase()}.example/flight/1`,
  two_adult_redirect_url: `https://${agency.name.toLowerCase()}.example/flight/2`,
  remaining_seat: seats,
})

type ProviderOffer = {
  website: Website
  price: number
  seats: number
}

function createFlightTemplate(
  airline: Airline,
  allowedWeight: number,
  seatClass: string,
  cheapestProvider: ProviderOffer,
  additionalProviders: ProviderOffer[] = []
): Omit<FlightResult, "origin" | "destination" | "departure_timestamp" | "arrival_timestamp"> {
  const providers = [cheapestProvider, ...additionalProviders]
  const cheapest = providers.reduce((lowest, provider) => (provider.price < lowest.price ? provider : lowest))

  return {
    airline,
    allowed_weight: allowedWeight,
    seat_class: seatClass,
    cheapest_price: cheapest.price,
    cheapest_base_redirect_url: `https://${cheapest.website.name.toLowerCase()}.example/flight`,
    cheapest_one_adult_redirect_url: `https://${cheapest.website.name.toLowerCase()}.example/flight/1`,
    cheapest_two_adult_redirect_url: `https://${cheapest.website.name.toLowerCase()}.example/flight/2`,
    cheapest_website: cheapest.website,
    websites: providers.map(({ website, price, seats }) => makeWebsiteOffer(website, price, seats)),
  }
}

const flightTemplates: Omit<FlightResult, "origin" | "destination" | "departure_timestamp" | "arrival_timestamp">[] = [
  createFlightTemplate(iranAir, 20, "Economy", { website: alibaba, price: 2_800_000, seats: 8 }, [
    { website: snapptrip, price: 2_950_000, seats: 5 },
  ]),
  createFlightTemplate(mahanAir, 30, "Business", { website: snapptrip, price: 4_200_000, seats: 3 }, [
    { website: alibaba, price: 4_350_000, seats: 2 },
  ]),
  createFlightTemplate(kishAir, 20, "Economy", { website: flytoday, price: 2_650_000, seats: 12 }),
  createFlightTemplate(iranAir, 20, "Economy", { website: flytoday, price: 2_750_000, seats: 7 }, [
    { website: alibaba, price: 2_900_000, seats: 4 },
  ]),
  createFlightTemplate(mahanAir, 20, "Economy", { website: alibaba, price: 3_100_000, seats: 6 }, [
    { website: flytoday, price: 3_250_000, seats: 3 },
  ]),
  createFlightTemplate(kishAir, 30, "Business", { website: snapptrip, price: 4_700_000, seats: 4 }, [
    { website: alibaba, price: 4_850_000, seats: 2 },
  ]),
  createFlightTemplate(asemanAir, 20, "Economy", { website: alibaba, price: 3_150_000, seats: 9 }, [
    { website: snapptrip, price: 3_300_000, seats: 5 },
  ]),
  createFlightTemplate(zagrosAir, 20, "Economy", { website: flytoday, price: 3_250_000, seats: 10 }, [
    { website: snapptrip, price: 3_400_000, seats: 6 },
  ]),
  createFlightTemplate(asemanAir, 30, "Business", { website: flytoday, price: 4_450_000, seats: 3 }, [
    { website: alibaba, price: 4_600_000, seats: 2 },
  ]),
  createFlightTemplate(zagrosAir, 20, "Economy", { website: alibaba, price: 2_950_000, seats: 1 }),
]

const asNumber = (value: string | null, fallback: number) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

const getIsoDate = (date: Date) => date.toISOString().slice(0, 10)

export function createMockFlightSearchResponse(
  params: URLSearchParams,
  requestParams: Record<string, unknown> = {}
): FlightSearchResponseData {
  const origin = params.get("origin") ?? String(requestParams.origin ?? "THR")
  const destination = params.get("destination") ?? String(requestParams.destination ?? "MHD")
  const requestedStart = asNumber(params.get("departure_timestamp__gte"), Date.now() / 1000)
  const start = Math.max(requestedStart, Math.floor(Date.now() / 1000) + 60)

  const results: FlightResult[] = flightTemplates.map((flight, index) => {
    const departureTimestamp = Math.floor(start + index * 2 * 60 * 60)
    return {
      ...flight,
      origin,
      destination,
      departure_timestamp: departureTimestamp,
      arrival_timestamp: departureTimestamp + 75 * 60,
    }
  })

  const prices = results.map((flight) => flight.cheapest_price)
  return {
    count: results.length,
    filters: {
      min_price: Math.min(...prices),
      max_price: Math.max(...prices),
      allowed_weights: [20, 30],
      seat_classes: ["Economy", "Business"],
      airlines,
      websites: agencies,
    },
    results,
  }
}

export function createMockCheapestFlights(params: URLSearchParams): CheapestFlightResponse {
  const referenceDate = params.get("reference_date") ?? getIsoDate(new Date())
  const start = new Date(`${referenceDate}T00:00:00.000Z`)
  const backward = Math.max(0, Math.min(10, asNumber(params.get("backward_day"), 0)))
  const forward = Math.max(0, Math.min(30, asNumber(params.get("forward_day"), 14)))
  const origin = params.get("origin") ?? "THR"
  const destination = params.get("destination") ?? "MHD"

  return {
    results: Array.from({ length: backward + forward + 1 }, (_, index) => {
      const offset = index - backward
      const date = new Date(start)
      date.setUTCDate(date.getUTCDate() + offset)
      return {
        price: 2_400_000 + ((index * 230_000) % 1_300_000),
        date: getIsoDate(date),
        origin,
        destination,
      }
    }),
  }
}

export function createMockFavoriteFlights(params: URLSearchParams): FavoriteFlightResponse {
  const origins = (params.get("favorite_cities") ?? "THR,MHD,KIH").split(",").filter(Boolean)
  const destinations = ["MHD", "KIH", "SYZ", "IFN", "TBZ", "AWZ"]
  const today = new Date()
  today.setUTCHours(0, 0, 0, 0)
  const results = destinations.slice(0, 5).map((destination, index) => {
    const date = new Date(today)
    date.setUTCDate(date.getUTCDate() + index + 1)
    return {
      origin: origins[index % origins.length] ?? "THR",
      destination,
      price: 2_500_000 + index * 275_000,
      date: getIsoDate(date),
    }
  })

  return { count: results.length, results }
}
