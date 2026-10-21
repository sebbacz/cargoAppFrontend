import {axiosInstance} from '@/lib/axios'
import {type FlightKey, flightPath} from '@/types/FlightKey'
import type {CheckReport, FlightLoad} from '../types'
import {flightLoadSchema} from '../schemas'

const url = (key: FlightKey) => `/api/flights/${flightPath(key)}/load`

// fetches the booked ULDs of a flight, where they are placed and the deck layout
export async function getFlightLoad(key: FlightKey): Promise<FlightLoad> {
    const {data} = await axiosInstance.get(url(key))
    return flightLoadSchema.parse(data)
}

// places a booked ULD on a deck position (only while the loading window is open)
export async function putPosition(key: FlightKey, uldCode: string, position: string): Promise<void> {
    await axiosInstance.put(`${url(key)}/positions`, {uldCode, position})
}

// runs the load checks (balance, all cargo loaded, offloading order) without changing anything
export async function getLoadCheck(key: FlightKey): Promise<CheckReport> {
    const {data: report} = await axiosInstance.get<CheckReport>(`${url(key)}/check`)
    return report
}

// locks the load for departure; soft warnings must be confirmed by the planner
export async function postLoadFinal(key: FlightKey, softWarningsConfirmed: boolean): Promise<CheckReport> {
    const {data: report} = await axiosInstance.post<CheckReport>(`${url(key)}/final`, {softWarningsConfirmed})
    return report
}
