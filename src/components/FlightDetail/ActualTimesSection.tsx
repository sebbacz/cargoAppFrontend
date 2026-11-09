import {useState} from 'react'
import {Alert, Button, Stack} from '@mui/material'
import FlightLandIcon from '@mui/icons-material/FlightLand'
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff'
import type {Flight} from '@/types/Flight'
import {useRecordArrival, useRecordDeparture} from '@/hooks/useFlightMutations'
import {useRoles} from '@/hooks/useRoles'
import {ActualTimeDialog} from './ActualTimeDialog'

interface ActualTimesSectionProps {
    flight: Flight
}

// records the flight's actual departure, then its actual arrival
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
    const {isFlightPlanner} = useRoles()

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
    if (flight.state === 'LANDED' || !isFlightPlanner) return null

    return (
        <Stack spacing={1}>
            {/* button stays available even if   backend refuses with a reason */}
            {flight.state === 'SCHEDULED' && !flight.loadFinalised && (
                <Alert severity="info">The load is not final yet; a departure can only be recorded once it is.</Alert>
            )}
            <Stack direction="row">
                {flight.state === 'SCHEDULED'
                    ? <Button variant="contained" startIcon={<FlightTakeoffIcon/>} onClick={openDeparture}>Record departure</Button>
                    : <Button variant="contained" startIcon={<FlightLandIcon/>} onClick={openArrival}>Record arrival</Button>}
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
