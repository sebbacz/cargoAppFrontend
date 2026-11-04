import type {FlightKey} from '@/types/FlightKey'

// query keys
export const queryKeys = {
    flights: {
    
        all: ['flights'] as const,
        detail: (key: FlightKey) =>
            ['flights', key.flightNumber, key.scheduledDepartureDate, key.departureAirport] as const,
    },
    load: (key: FlightKey) =>
        ['load', key.flightNumber, key.scheduledDepartureDate, key.departureAirport] as const,
}
