import {backend} from '@/lib/axios'
import type {FlightKey} from '@/types/FlightKey'
import {flightPath} from '@/utils/flightPath'
import type {DelayInput, Flight} from '@/types/Flight'
import {flightSchema} from '@/types/schemas'

const url = (key: FlightKey) => `/api/flights/${flightPath(key)}`

// fetches every flight the planners can see
export async function getFlights(): Promise<Flight[]> {
    const {data: flights} = await backend.get<Flight[]>('/api/flights')
    return flights
}

// fetches one flight with its times, state and delays
export async function getFlight(key: FlightKey): Promise<Flight> {
    const {data} = await backend.get(url(key))
    return flightSchema.parse(data)
}

// registers a departure or arrival delay; the backend moves ETD/ETA and notifies partners
export async function addDelay(key: FlightKey, delay: DelayInput): Promise<void> {
    await backend.post(`${url(key)}/delays`, delay)
}

// minutes or description of a delay that was registered earlier
export async function updateDelay(key: FlightKey, delayId: string, delay: Omit<DelayInput, 'type'>): Promise<void> {
    await backend.patch(`${url(key)}/delays/${delayId}`, delay)
}

// removes a delay that was registered by mistake
export async function deleteDelay(key: FlightKey, delayId: string): Promise<void> {
    await backend.delete(`${url(key)}/delays/${delayId}`)
}

// records when the flight really left; refused until the load is final
export async function addActualDeparture(key: FlightKey, time: string): Promise<void> {
    await backend.post(`${url(key)}/actual-departure`, {time})
}

// records when the flight really landed
export async function addActualArrival(key: FlightKey, time: string): Promise<void> {
    await backend.post(`${url(key)}/actual-arrival`, {time})
}
