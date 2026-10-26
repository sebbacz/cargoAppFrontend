import {Alert, CircularProgress, Paper, Stack, Typography} from '@mui/material'
import {useFlights} from '@/hooks/useFlights'
import {toDateTimeInput} from '@/utils/brusselsTime'
import {FLIGHT_STATES} from '@/types/Flight'
import {FlightStateBadge} from './FlightStateBadge'

// today board
export function FlightSummary() {
    const {isLoading, isError, flights} = useFlights()
    if (isLoading) return <CircularProgress/>
    if (isError || !flights) return <Alert severity="error">Flights could not be loaded. Retrying every 10 seconds.</Alert>

    const today = toDateTimeInput(new Date()).slice(0, 10) // "yyyy-mm-dd"
    const todaysFlights = flights.filter(flight => flight.scheduledDepartureDate === today)
    const awaitingLoad = todaysFlights.filter(flight => flight.state === 'SCHEDULED' && !flight.loadFinalised).length

    return (
        <Stack spacing={3}>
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
