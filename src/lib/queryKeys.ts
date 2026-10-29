import type {FlightKey} from '@/types/FlightKey'

// every query key is written once here: a typo is a compile error, not a refresh that silently never happens
export const queryKeys = {
    flights: {
        // also the start of every detail key: invalidating it refreshes the list and every single flight
        all: ['flights'] as const,
        detail: (key: FlightKey) =>
            ['flights', key.flightNumber, key.scheduledDepartureDate, key.departureAirport] as const,
    },
    load: (key: FlightKey) =>
        ['load', key.flightNumber, key.scheduledDepartureDate, key.departureAirport] as const,
}
