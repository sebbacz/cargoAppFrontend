import {Alert, Button, Stack, Typography} from '@mui/material'
import {Link} from 'react-router'
import {DelayedSpinner} from '@/components/ui/DelayedSpinner'
import {FlightSummary} from '@/features/flights/components/FlightSummary'
import {useFlights} from '@/features/flights/hooks/useFlights'


export function HomePage() {
    const {isLoading, isError, flights} = useFlights()

    return (
        <Stack spacing={4} sx={{maxWidth: 720}}>
            <div>
                <Typography variant="h4" component="h1">Today</Typography>
                <Typography color="text.secondary">Brussels local date · updates every 10 seconds.</Typography>
            </div>
            {isLoading && <DelayedSpinner label="Loading flights" />}
            {isError && <Alert severity="error">Flights could not be loaded. Retrying every 10 seconds.</Alert>}
            {flights && <FlightSummary flights={flights} />}
            <Stack direction="row">
                <Button variant="outlined" component={Link} to="/flights">Open flights</Button>
            </Stack>
        </Stack>
    )
}
