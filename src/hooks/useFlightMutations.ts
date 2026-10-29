import {useMutation, useQueryClient} from '@tanstack/react-query'
import type {FlightKey} from '@/types/FlightKey'
import type {Delay, DelayInput} from '@/types/Flight'
import {addActualArrival, addActualDeparture, addDelay, deleteDelay, updateDelay} from '@/api/flights'
import {queryKeys} from '@/lib/queryKeys'

// One hook per change, as useAddDonation in the piggybank demo. `error` and `reset` are returned too:
// the dialogs show the backend's reason and forget it when they open again.
// Every change can move ETD, ETA or the state, so all flight queries are refreshed:
// ['flights'] matches the list and every single flight. onSettled, not onSuccess (course part 2): a refused
// change refreshes too, because the refusal often means another planner changed the flight first.

export function useAddDelay(key: FlightKey) {
    const queryClient = useQueryClient()
    const {mutate, isPending, isError, error, reset} = useMutation({
        mutationFn: (delay: DelayInput) => addDelay(key, delay),
        onSettled: () => queryClient.invalidateQueries({queryKey: queryKeys.flights.all}),
    })
    return {isPending, isError, error, reset, addNewDelay: mutate}
}

export function useChangeDelay(key: FlightKey) {
    const queryClient = useQueryClient()
    const {mutate, isPending, isError, error, reset} = useMutation({
        mutationFn: (delay: Delay) => updateDelay(key, delay.id, {code: delay.code, minutes: delay.minutes, description: delay.description}),
        onSettled: () => queryClient.invalidateQueries({queryKey: queryKeys.flights.all}),
    })
    return {isPending, isError, error, reset, changeDelay: mutate}
}

export function useRemoveDelay(key: FlightKey) {
    const queryClient = useQueryClient()
    const {mutate, isPending, isError, error, reset} = useMutation({
        mutationFn: (delayId: string) => deleteDelay(key, delayId),
        onSettled: () => queryClient.invalidateQueries({queryKey: queryKeys.flights.all}),
    })
    return {isPending, isError, error, reset, removeDelay: mutate}
}

export function useRecordDeparture(key: FlightKey) {
    const queryClient = useQueryClient()
    const {mutate, isPending, isError, error, reset} = useMutation({
        mutationFn: (time: string) => addActualDeparture(key, time),
        onSettled: () => queryClient.invalidateQueries({queryKey: queryKeys.flights.all}),
    })
    return {isPending, isError, error, reset, recordDeparture: mutate}
}

export function useRecordArrival(key: FlightKey) {
    const queryClient = useQueryClient()
    const {mutate, isPending, isError, error, reset} = useMutation({
        mutationFn: (time: string) => addActualArrival(key, time),
        onSettled: () => queryClient.invalidateQueries({queryKey: queryKeys.flights.all}),
    })
    return {isPending, isError, error, reset, recordArrival: mutate}
}
