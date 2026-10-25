import {Suspense} from 'react'
import {ErrorBoundary} from 'react-error-boundary'
import {Alert, CircularProgress} from '@mui/material'
import {useParams} from 'react-router'
import {FlightDetail} from '@/components/FlightDetail/FlightDetail'

// one flight
export function FlightDetailPage() {
    const {flightNumber = '', date = '', airport = ''} = useParams()

    return (
        <ErrorBoundary fallback={<Alert severity="error">Flight {flightNumber} could not be loaded.</Alert>}>
            <Suspense fallback={<CircularProgress/>}>
                <FlightDetail flightKey={{flightNumber, scheduledDepartureDate: date, departureAirport: airport}}/>
            </Suspense>
        </ErrorBoundary>
    )
}
