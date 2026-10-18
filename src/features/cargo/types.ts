export type UldBooking = {
    uldCode: string
    weight: number
    unit: string
    destination: string
    position: string | null
}

// sent by the backend, which validates positions ->>>> rightSide and leftSide pair up per row, nose to tail.
export type FloorPlanLayout = {
    aircraftType: string
    nose: string[]
    rightSide: string[]
    leftSide: string[]
    tail: string[]
    cargoDoor: string
}

export type FlightLoad = {
    flightNumber: string
    scheduledDepartureDate: string
    departureAirport: string
    destination: string
    finalised: boolean
    bookings: UldBooking[]
    floorPlan: FloorPlanLayout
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
