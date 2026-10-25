import {backend} from '@/lib/axios'
import type {FlightKey} from '@/types/FlightKey'
import {flightPath} from '@/utils/flightPath'
import type {CheckReport, FlightLoad} from '@/types/Load'
import {flightLoadSchema} from '@/types/schemas'

const url = (key: FlightKey) => `/api/flights/${flightPath(key)}/load`

// fetches the booked ULDs of a flight
export async function getFlightLoad(key: FlightKey): Promise<FlightLoad> {
    const {data} = await backend.get(url(key))
    return flightLoadSchema.parse(data)
}

// places a booked ULD on a deck position (only while the loading window is open)
export async function updatePosition(key: FlightKey, uldCode: string, position: string): Promise<void> {
    await backend.put(`${url(key)}/positions`, {uldCode, position})
}

// runs the load checks (balance, all cargo loaded, offloading order) without changing anything
export async function getLoadCheck(key: FlightKey): Promise<CheckReport> {
    const {data: report} = await backend.get<CheckReport>(`${url(key)}/check`)
    return report
}

// locks the load for departure and  soft warnings must be confirmed by the planner
export async function finaliseLoad(key: FlightKey, softWarningsConfirmed: boolean): Promise<CheckReport> {
    const {data: report} = await backend.post<CheckReport>(`${url(key)}/final`, {softWarningsConfirmed})
    return report
}
