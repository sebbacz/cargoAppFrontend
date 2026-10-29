import {useMutation, useQueryClient, useSuspenseQuery} from '@tanstack/react-query'
import type {FlightKey} from '@/types/FlightKey'
import {finaliseLoad, getFlightLoad, getLoadCheck, updatePosition} from '@/api/load'
import {queryKeys} from '@/lib/queryKeys'

// Load of one flight, kept up to date while the cargo feed books new ULDs.
// Suspends while it loads and throws when it fails: the page puts a Suspense and an error boundary around it.
export function useFlightLoad(key: FlightKey) {
    const {data: load} = useSuspenseQuery({
        queryKey: queryKeys.load(key),
        queryFn: () => getFlightLoad(key),
        refetchInterval: 10_000, // the cargo feed keeps booking ULDs
    })
    return {load}
}

// load planner actions, one hook each (as useAddDonation in the piggybank demo)

export function usePlaceUld(key: FlightKey) {
    const queryClient = useQueryClient()
    const {mutate, isPending, isError, error, reset} = useMutation({
        mutationFn: ({uldCode, position}: { uldCode: string, position: string }) => updatePosition(key, uldCode, position),
        onSettled: () => queryClient.invalidateQueries({queryKey: queryKeys.load(key)}),
    })
    return {isPending, isError, error, reset, placeUld: mutate}
}

// a mutation, not a query: the check runs when the planner clicks
export function useCheckLoad(key: FlightKey) {
    const {mutate, isPending, isError, error, reset} = useMutation({
        mutationFn: () => getLoadCheck(key),
    })
    return {isPending, isError, error, reset, checkLoad: mutate}
}

export function useDeclareFinal(key: FlightKey) {
    const queryClient = useQueryClient()
    const {mutate, isPending, isError, error, reset} = useMutation({
        mutationFn: (softWarningsConfirmed: boolean) => finaliseLoad(key, softWarningsConfirmed),
        // the flight shows loadFinalised too, and only a final load lets it depart
        onSettled: () => Promise.all([
            queryClient.invalidateQueries({queryKey: queryKeys.load(key)}),
            queryClient.invalidateQueries({queryKey: queryKeys.flights.all}),
        ]),
    })
    return {isPending, isError, error, reset, declareFinal: mutate}
}
