import {Suspense} from 'react'
import {ErrorBoundary} from 'react-error-boundary'
import {Alert, Button, Chip, CircularProgress, Stack, Typography} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import {Link, useParams} from 'react-router'
import {LoadPlanner} from '@/features/cargo/components/LoadPlanner'
import {useFlightLoad} from '@/features/cargo/hooks/useFlightLoad'
import {type FlightKey, flightPath} from '@/types/FlightKey'


// load plan of one flight: where each ULD goes on the main deck.
export function LoadPlannerPage() {
    const {flightNumber = '', date = '', airport = ''} = useParams()

    return (
        <ErrorBoundary fallback={<Alert severity="error">The load of {flightNumber} could not be loaded.</Alert>}>
            <Suspense fallback={<CircularProgress/>}>
                <LoadPlannerContent
                    flightKey={{flightNumber, scheduledDepartureDate: date, departureAirport: airport}}/>
            </Suspense>
        </ErrorBoundary>
    )
}

interface LoadPlannerContentProps {
    flightKey: FlightKey
}

//rendered once the load is there
function LoadPlannerContent({flightKey}: LoadPlannerContentProps) {
    const {load} = useFlightLoad(flightKey)

    return (
        <Stack spacing={3}>
            <Stack direction="row" spacing={2} useFlexGap sx={{alignItems: 'center', flexWrap: 'wrap'}}>
                <Button component={Link} to={`/flights/${flightPath(load)}`}
                        startIcon={<ArrowBackIcon/>}>Flight</Button>
                <Typography variant="h4" component="h1">Load plan {load.flightNumber}</Typography>
                {load.finalised && <Chip size="small" color="success" label="Load final"/>}
            </Stack>
            <Typography color="text.secondary">
                {load.departureAirport} → {load.destination} · {load.scheduledDepartureDate}
            </Typography>
            <LoadPlanner load={load}/>
        </Stack>
    )
}
