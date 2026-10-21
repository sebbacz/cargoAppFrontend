import {Alert, CircularProgress, Stack, Typography} from '@mui/material'
import {useNavigate} from 'react-router'
import {FlightTable} from '@/features/flights/components/FlightTable'
import {useFlights} from '@/features/flights/hooks/useFlights'
import {flightPath} from '@/types/FlightKey'
import {formatBrusselsTime} from '@/utils/brusselsTime'

// all flights with their times and state
export function FlightsPage() {
    const navigate = useNavigate()
    const {isLoading, isError, flights, dataUpdatedAt} = useFlights()

    return (
        <Stack spacing={2}>
            <Typography variant="h4" component="h1">Flights</Typography>
            <Typography color="text.secondary">
                Times in Brussels local
                time{dataUpdatedAt > 0 && ` · updated ${formatBrusselsTime(new Date(dataUpdatedAt).toISOString())}`}.
            </Typography>
            {isLoading && <CircularProgress/>}
            {isError && <Alert severity="error">Flights could not be loaded. Retrying every 10 seconds.</Alert>}
            {flights && <FlightTable flights={flights} onSelect={f => navigate(`/flights/${flightPath(f)}`)}/>}
        </Stack>
    )
}
