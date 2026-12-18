/**
 * Lower Mainland cities served by the daily mainland run.
 * Confirmed by the client (Gurkirat Jawanda, email, Dec 2026). The client asked
 * not to publish a ferry cut-off time: run timings are arranged per booking.
 */
export const mainlandCities = [
  'Richmond', 'Tsawwassen', 'White Rock', 'Maple Ridge', 'Pitt Meadows', 'Vancouver', 'Burnaby',
  'New Westminster', 'Port Coquitlam', 'Coquitlam', 'Surrey', 'Langley', 'Abbotsford',
]

/** "A, B and C" */
export const mainlandCityList = `${mainlandCities.slice(0, -1).join(', ')} and ${mainlandCities.at(-1)}`
