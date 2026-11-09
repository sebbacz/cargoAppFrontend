import {Button, Chip, Stack, Typography} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import Inventory2Icon from '@mui/icons-material/Inventory2'
import {Link} from 'react-router'
import {FlightStateBadge} from '@/components/FlightStateBadge'
import {useFlight} from '@/hooks/useFlights'
import type {FlightKey} from '@/types/FlightKey'
import {flightPath} from '@/utils/flightPath'
import {ActualTimesSection} from './ActualTimesSection'
import {DelaySection} from './DelaySection'
import {FlightTimesView} from './FlightTimesView'

interface FlightDetailProps {
    flightKey: FlightKey
}

// its times, actual departure/arrival recording and its delays
export function FlightDetail({flightKey}: FlightDetailProps) {
    const {flight} = useFlight(flightKey)

    return (
        <Stack spacing={3}>
            <Stack direction="row" spacing={2} useFlexGap sx={{alignItems: 'center', flexWrap: 'wrap'}}>
                <Button component={Link} to="/flights" startIcon={<ArrowBackIcon/>}>Flights</Button>
                <Typography variant="h4" component="h1">{flight.flightNumber}</Typography>
                <FlightStateBadge state={flight.state}/>
                {flight.loadFinalised && <Chip size="small" color="warning" label="Load final"/>}
                <Button variant="outlined" component={Link} to={`/cargo/${flightPath(flight)}`} sx={{ml: 'auto'}}
                        startIcon={<Inventory2Icon/>}>
                    Load plan
                </Button>
            </Stack>
            <Typography color="text.secondary">
                {flight.departureAirport} → {flight.arrivalAirport} · {flight.scheduledDepartureDate} · {flight.aircraftRegistration} ·
                times in Brussels local time
            </Typography>
            <FlightTimesView flight={flight}/>
            <ActualTimesSection flight={flight}/>
            <DelaySection flight={flight}/>
        </Stack>
    )
}
