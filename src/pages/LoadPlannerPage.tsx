import {Suspense} from 'react'
import {ErrorBoundary} from 'react-error-boundary'
import {Alert, CircularProgress} from '@mui/material'
import {useParams} from 'react-router'
import {LoadPlanner} from '@/components/LoadPlanner/LoadPlanner'

// the load plan of one flight; the URL says which
export function LoadPlannerPage() {
    const {flightNumber = '', date = '', airport = ''} = useParams()

    return (
        <ErrorBoundary fallback={<Alert severity="error">The load of {flightNumber} could not be loaded.</Alert>}>
            <Suspense fallback={<CircularProgress/>}>
                <LoadPlanner flightKey={{flightNumber, scheduledDepartureDate: date, departureAirport: airport}}/>
            </Suspense>
        </ErrorBoundary>
    )
}
