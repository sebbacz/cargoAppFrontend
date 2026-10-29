import {useQuery, useSuspenseQuery} from '@tanstack/react-query'
import type {FlightKey} from '@/types/FlightKey'
import {getFlight, getFlights} from '@/api/flights'
import {queryKeys} from '@/lib/queryKeys'

// other planners change flights while this screen is open
const POLL_MS = 10_000

// flight list, kept up to date while other planners change flights
export function useFlights() {
    const {isLoading, isError, isFetching, refetch, data: flights} = useQuery({
        queryKey: queryKeys.flights.all,
        queryFn: getFlights,
        refetchInterval: POLL_MS,
    })
    return {isLoading, isError, isFetching, refetch, flights}
}

// one flight, kept up to date while other planners change it
//while it loads and throws when it fails
export function useFlight(key: FlightKey) {
    const {data: flight} = useSuspenseQuery({
        queryKey: queryKeys.flights.detail(key),
        queryFn: () => getFlight(key),
        refetchInterval: POLL_MS,
    })
    return {flight}
}
