export const FLIGHT_STATES = ['SCHEDULED', 'DEPARTED', 'LANDED'] as const

export type FlightState = (typeof FLIGHT_STATES)[number]

export const FLIGHT_STATE_LABEL: Record<FlightState, string> = {
    SCHEDULED: 'Scheduled',
    DEPARTED: 'Departed',
    LANDED: 'Landed',
}

export const DELAY_TYPES = ['DEPARTURE', 'ARRIVAL'] as const

export type DelayType = (typeof DELAY_TYPES)[number]

export const DELAY_TYPE_LABEL: Record<DelayType, string> = {
    DEPARTURE: 'Departure',
    ARRIVAL: 'Arrival',
}

export type Delay = {
    id: string
    type: DelayType
    code: string
    minutes: number
    description: string
}

export type DelayInput = Omit<Delay, 'id'>

// all times are ISO UTC
export type Flight = {
    flightNumber: string
    scheduledDepartureDate: string
    departureAirport: string
    arrivalAirport: string
    aircraftRegistration: string
    state: FlightState
    std: string
    sta: string
    etd: string
    eta: string
    atd: string | null
    ata: string | null
    loadFinalised: boolean
    delays: Delay[]
}
