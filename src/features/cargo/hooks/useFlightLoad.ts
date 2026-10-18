import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query'
import type {FlightKey} from '@/types/FlightKey'
import {getFlightLoad, getLoadCheck, postLoadFinal, putPosition} from '../api/load'

// very change to it refreshes the same data
function loadQueryKey(key: FlightKey) {
    return ['load', key.flightNumber, key.scheduledDepartureDate, key.departureAirport]
}

// load of one flight, kept up to date while the cargo feed books new ulds
export function useFlightLoad(key: FlightKey) {
    const {isLoading, isError, data: load} = useQuery({
        queryKey: loadQueryKey(key),
        queryFn: () => getFlightLoad(key),
        refetchInterval: 10_000, // the cargo feed keeps booking  ulds
    })
    return {isLoading, isError, load}
}

// load planner actions: place a ULD, check the load, declare it final.
export function useLoadMutations(key: FlightKey) {
    const queryClient = useQueryClient()
    const refreshLoad = () => queryClient.invalidateQueries({queryKey: loadQueryKey(key)})

    const placeUld = useMutation({
        mutationFn: ({uldCode, position}: { uldCode: string, position: string }) => putPosition(key, uldCode, position),
        onSuccess: refreshLoad,
    })
    // runs when the planner clicks, so it is a mutation and not a query.
    const checkLoad = useMutation({
        mutationFn: () => getLoadCheck(key),
    })
    const declareFinal = useMutation({
        mutationFn: (softWarningsConfirmed: boolean) => postLoadFinal(key, softWarningsConfirmed),
        onSuccess: refreshLoad,
    })

    return {placeUld, checkLoad, declareFinal}
}
