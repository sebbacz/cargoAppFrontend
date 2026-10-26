import {useContext, useState} from 'react'
import {Alert, Button, Stack} from '@mui/material'
import SecurityContext from '@/context/SecurityContext'
import {FLIGHT_PLANNER} from '@/types/User'
import type {Flight} from '@/types/Flight'
import {useRecordArrival, useRecordDeparture} from '@/hooks/useFlightMutations'
import {ActualTimeDialog} from './ActualTimeDialog'

interface ActualTimesSectionProps {
    flight: Flight
}

//  record flight  its departure, then its arrival
export function ActualTimesSection({flight}: ActualTimesSectionProps) {
    const {
        recordDeparture,
        isPending: isDeparturePending,
        error: departureError,
        reset: resetDeparture
    } = useRecordDeparture(flight)
    const {
        recordArrival,
        isPending: isArrivalPending,
        error: arrivalError,
        reset: resetArrival
    } = useRecordArrival(flight)
    const [openDialog, setOpenDialog] = useState<'departure' | 'arrival' | null>(null)
    const {loggedInUser} = useContext(SecurityContext)

    // opens the form to record the actual departure
    function openDeparture() {
        resetDeparture() // forget the error of an earlier attempt
        setOpenDialog('departure')
    }

    // opens the form to record the actual arrival
    function openArrival() {
        resetArrival()
        setOpenDialog('arrival')
    }

    // closes the actual time form
    function closeDialog() {
        setOpenDialog(null)
    }

    // nothing to record once landed, and only flight planners may record actual times
    if (flight.state === 'LANDED' || !loggedInUser?.roles.includes(FLIGHT_PLANNER)) return null

    return (
        <Stack spacing={1}>
            {/* The button stays available: the backend refuses with a reason until the load is final. */}
            {flight.state === 'SCHEDULED' && !flight.loadFinalised && (
                <Alert severity="info">The load is not final yet; a departure can only be recorded once it is.</Alert>
            )}
            <Stack direction="row">
                {flight.state === 'SCHEDULED'
                    ? <Button variant="contained" onClick={openDeparture}>Record departure</Button>
                    : <Button variant="contained" onClick={openArrival}>Record arrival</Button>}
            </Stack>

            {openDialog === 'departure' && (
                <ActualTimeDialog
                    title={`Record actual departure from ${flight.departureAirport}`}
                    isPending={isDeparturePending}
                    error={departureError}
                    onSave={time => recordDeparture(time, {onSuccess: closeDialog})}
                    onClose={closeDialog}
                />
            )}
            {openDialog === 'arrival' && (
                <ActualTimeDialog
                    title={`Record actual arrival at ${flight.arrivalAirport}`}
                    isPending={isArrivalPending}
                    error={arrivalError}
                    onSave={time => recordArrival(time, {onSuccess: closeDialog})}
                    onClose={closeDialog}
                />
            )}
        </Stack>
    )
}
