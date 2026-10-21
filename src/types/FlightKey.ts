// a flight is identified by flight number, scheduled departure date and departure airport
export type FlightKey = {
    flightNumber: string
    scheduledDepartureDate: string
    departureAirport: string
}


export function flightPath({flightNumber, scheduledDepartureDate, departureAirport}: FlightKey) {
    return `${flightNumber}/${scheduledDepartureDate}/${departureAirport}`
}
