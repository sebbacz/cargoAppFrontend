export type UldBooking = {
    uldCode: string
    weight: number
    unit: string
    destination: string
    position: string | null
}

export type FlightLoad = {
    flightNumber: string
    scheduledDepartureDate: string
    departureAirport: string
    destination: string
    finalised: boolean
    bookings: UldBooking[]
}

export type CheckKind = 'HARD' | 'SOFT'

export type CheckResult = {
    name: string
    kind: CheckKind
    passed: boolean
    reason: string
}

export type CheckReport = {
    allHardChecksPassed: boolean
    hasSoftWarnings: boolean
    results: CheckResult[]
}
