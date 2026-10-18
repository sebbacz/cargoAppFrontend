import {axiosInstance} from '@/lib/axios'
import {type FlightKey, flightPath} from '@/types/FlightKey'
import type {DelayInput, Flight} from '../types'

const url = (key: FlightKey) => `/api/flights/${flightPath(key)}`

// fetches every flight the planners can see
export async function getFlights(): Promise<Flight[]> {
    const {data: flights} = await axiosInstance.get<Flight[]>('/api/flights')
    return flights
}

// fetches one flight with its times, state and delays.
export async function getFlight(key: FlightKey): Promise<Flight> {
    const {data: flight} = await axiosInstance.get<Flight>(url(key))
    return flight
}

// registers a departure or arrival delay
// ackend moves ETD/ETA and notifies partners
export async function postDelay(key: FlightKey, delay: DelayInput): Promise<void> {
    await axiosInstance.post(`${url(key)}/delays`, delay)
}

// corrects the code, minutes or description of a delay that was registered earlier
export async function patchDelay(key: FlightKey, delayId: string, delay: Omit<DelayInput, 'type'>): Promise<void> {
    await axiosInstance.patch(`${url(key)}/delays/${delayId}`, delay)
}

// removes a delay that was registered by mistake
export async function deleteDelay(key: FlightKey, delayId: string): Promise<void> {
    await axiosInstance.delete(`${url(key)}/delays/${delayId}`)
}

// records when the flight really left and refused until the load is final.
export async function postActualDeparture(key: FlightKey, time: string): Promise<void> {
    await axiosInstance.post(`${url(key)}/actual-departure`, {time})
}

// records when the flight really landed
export async function postActualArrival(key: FlightKey, time: string): Promise<void> {
    await axiosInstance.post(`${url(key)}/actual-arrival`, {time})
}
