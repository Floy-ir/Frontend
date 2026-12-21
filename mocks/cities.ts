import type { MockCityResponse } from "./apiTypes"

export const mockCityResponse: MockCityResponse = {
  count: 6,
  results: [
    {
      name: "تهران",
      value: "THR",
      destinations: [
        { name: "مشهد", value: "MHD" },
        { name: "کیش", value: "KIH" },
        { name: "شیراز", value: "SYZ" },
        { name: "اصفهان", value: "IFN" },
        { name: "تبریز", value: "TBZ" },
        { name: "اهواز", value: "AWZ" },
      ],
    },
    {
      name: "مشهد",
      value: "MHD",
      destinations: [
        { name: "تهران", value: "THR" },
        { name: "کیش", value: "KIH" },
        { name: "شیراز", value: "SYZ" },
      ],
    },
    {
      name: "کیش",
      value: "KIH",
      destinations: [
        { name: "تهران", value: "THR" },
        { name: "مشهد", value: "MHD" },
      ],
    },
    {
      name: "شیراز",
      value: "SYZ",
      destinations: [
        { name: "تهران", value: "THR" },
        { name: "مشهد", value: "MHD" },
      ],
    },
    {
      name: "اصفهان",
      value: "IFN",
      destinations: [
        { name: "تهران", value: "THR" },
        { name: "کیش", value: "KIH" },
      ],
    },
    {
      name: "تبریز",
      value: "TBZ",
      destinations: [{ name: "تهران", value: "THR" }],
    },
  ],
}
