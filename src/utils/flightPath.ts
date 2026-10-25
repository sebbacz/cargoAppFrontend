import type {FlightKey} from '@/types/FlightKey'


// "HJ221/2026-10-24/BRU" --- example for forming URL
export function flightPath({flightNumber, scheduledDepartureDate, departureAirport}: FlightKey) {
    return `${flightNumber}/${scheduledDepartureDate}/${departureAirport}`
}
