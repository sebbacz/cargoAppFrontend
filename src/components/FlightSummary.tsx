import {CircularProgress, Paper, Stack, Typography} from '@mui/material'
import {useFlights} from '@/hooks/useFlights'
import {toDateTimeInput} from '@/utils/brusselsTime'
import {FLIGHT_STATES} from '@/types/Flight'
import {FlightStateBadge} from '@/components/FlightStateBadge'
import {LoadFailed} from '@/components/ui/LoadFailed'

// today board
export function FlightSummary() {
    const {isLoading, isError, isFetching, refetch, flights} = useFlights()
    if (isLoading) return <CircularProgress/>
    if (!flights) return (
        <LoadFailed message="Flights could not be loaded." isRetrying={isFetching} onRetry={() => refetch()}/>
    )

    const today = toDateTimeInput(new Date()).slice(0, 10) // "yyyy-mm-dd"
    const todaysFlights = flights.filter(flight => flight.scheduledDepartureDate === today)
    const awaitingLoad = todaysFlights.filter(flight => flight.state === 'SCHEDULED' && !flight.loadFinalised).length

    return (
        <Stack spacing={3}>
            {/* a failed poll keeps the last list on screen */}
            {isError && <LoadFailed message="Flights could not be refreshed. Showing the last known flights." isRetrying={isFetching} onRetry={() => refetch()}/>}
            <div>
                <Typography variant="h1" component="p">
                    {awaitingLoad}
                </Typography>
                <Typography variant="h5" component="h2" sx={{mt: 1, fontWeight: 600}}>
                    {awaitingLoad === 1 ? 'flight departing today still needs' : 'flights departing today still need'} a
                    final load.
                </Typography>
            </div>

            <Stack direction={{xs: 'column', sm: 'row'}} spacing={2}>
                {FLIGHT_STATES.map(state => (
                    <Paper key={state} sx={{p: 2, flex: 1}}>
                        <FlightStateBadge state={state}/>
                        <Typography variant="h4" component="p" sx={{mt: 1}}>
                            {todaysFlights.filter(flight => flight.state === state).length}
                        </Typography>
                    </Paper>
                ))}
            </Stack>
        </Stack>
    )
}
