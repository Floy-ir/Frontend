import { Suspense } from "react"
import type { RouteParams } from "@/app/types"
import { mockCityResponse } from "@/mocks/cities"
import FlightResultsClient from "./FlightResults"

export function generateStaticParams() {
  const cityCodes = Array.from(
    new Set(
      mockCityResponse.results.flatMap(({ value, destinations }) => [
        value,
        ...destinations.map((destination) => destination.value),
      ])
    )
  )

  return cityCodes.flatMap((origin) =>
    cityCodes
      .filter((destination) => destination !== origin)
      .map((destination) => ({
        route: `${origin}-${destination}`,
      }))
  )
}

export default function FlightResultsPage(props: Pick<RouteParams, "params">) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <FlightResultsClient params={props.params} />
    </Suspense>
  )
}
