import {Stack, Typography} from '@mui/material'
import {FlightTable} from '@/components/FlightTable'

// all flights with their times and state
export function FlightsPage() {
    return (
        <Stack spacing={2}>
            <Typography variant="h4" component="h1">Flights</Typography>
            <Typography color="text.secondary">Times in Brussels local time · updates every 10 seconds.</Typography>
            <FlightTable/>
        </Stack>
    )
}
