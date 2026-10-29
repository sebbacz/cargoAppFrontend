import {useSearchParams} from 'react-router'
import {FLIGHT_STATES, type FlightState} from '@/types/Flight'

// the URL is input from outside
export function toStateFilter(value: string | null): FlightState | 'ALL' {
    return FLIGHT_STATES.find(state => state === value) ?? 'ALL'
}

// the flight search lives in the URL, so a reload or a shared link shows the same flights
export function useFlightSearchParams() {
    const [params, setParams] = useSearchParams()

    // an empty value or  ALL leaves the parameter out, so the plain /flights shows everything
    function update(name: 'search' | 'state', value: string) {
        setParams(previous => {
            const next = new URLSearchParams(previous)
            if (value && value !== 'ALL') next.set(name, value)
            else next.delete(name)
            return next
        }, {replace: true}) // each typed letter replaces the history entry instead of adding one
    }

    return {
        search: params.get('search') ?? '',
        state: toStateFilter(params.get('state')),
        setSearch: (search: string) => update('search', search),
        setState: (state: string) => update('state', state),
    }
}
