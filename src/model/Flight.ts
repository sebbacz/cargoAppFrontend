export type FlightState = 'SCHEDULED' | 'DEPARTED' | 'LANDED'
export type DelayType = 'DEPARTURE' | 'ARRIVAL'

export type Delay = {
    id: string
    type: DelayType
    code: string
    minutes: number
    description: string
}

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
