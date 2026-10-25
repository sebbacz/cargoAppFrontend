import {useContext, useState} from 'react'
import {Alert, Button, Chip, Paper, Stack, Typography} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import {Link} from 'react-router'
import {isAxiosError} from 'axios'
import {FormDialog} from '@/components/ui/FormDialog'
import SecurityContext from '@/context/SecurityContext'
import {LOAD_PLANNER} from '@/types/User'
import {errorMessage} from '@/utils/errorMessage'
import type {CheckReport} from '@/types/Load'
import type {FlightKey} from '@/types/FlightKey'
import {flightPath} from '@/utils/flightPath'
import {useCheckLoad, useDeclareFinal, useFlightLoad, usePlaceUld} from '@/hooks/useFlightLoad'
import {CheckResultsView} from './CheckResultsView'
import {FloorPlan} from './FloorPlan'
import {UldList} from './UldList'

interface LoadPlannerProps {
    flightKey: FlightKey
}

// Planning the load: pick a ULD, place it on the deck, check the load and declare it final.
export function LoadPlanner({flightKey}: LoadPlannerProps) {
    const {load} = useFlightLoad(flightKey)
    const {placeUld, error: placeError, reset: resetPlace} = usePlaceUld(load)
    const {checkLoad, isPending: isCheckPending, error: checkError, reset: resetCheck} = useCheckLoad(load)
    const {declareFinal, isPending: isFinalPending, error: finalError, reset: resetFinal} = useDeclareFinal(load)
    const [selectedUldCode, setSelectedUldCode] = useState<string | null>(null)
    const [report, setReport] = useState<CheckReport | null>(null)
    const [confirming, setConfirming] = useState(false)
    const {loggedInUser} = useContext(SecurityContext)
    // only a load planner changes an open load; everyone else sees it read-only
    const readOnly = load.finalised || !loggedInUser?.roles.includes(LOAD_PLANNER)
    const error = placeError ?? checkError ?? finalError

    // Called before every action, so an old error does not stay on screen after a later success.
    function clearErrors() {
        resetPlace()
        resetCheck()
        resetFinal()
    }

    // Selects a ULD to place, or deselects it when clicked again.
    function handleUldSelect(uldCode: string) {
        setSelectedUldCode(selectedUldCode === uldCode ? null : uldCode)
    }

    // Places the selected ULD here, or selects the ULD already standing on this position.
    function handlePositionClick(position: string) {
        if (selectedUldCode) {
            clearErrors()
            placeUld({uldCode: selectedUldCode, position}, {onSuccess: () => setSelectedUldCode(null)})
        } else {
            const uld = load.bookings.find(booking => booking.position === position)
            if (uld) setSelectedUldCode(uld.uldCode)
        }
    }

    // Shows the planner whether the current load would pass the checks.
    function handleCheck() {
        clearErrors()
        checkLoad(undefined, {onSuccess: setReport})
    }

    // Check first: hard failures stop here, soft warnings need the planner's confirmation.
    function handleDeclareFinal() {
        clearErrors()
        checkLoad(undefined, {
            onSuccess: checkedReport => {
                setReport(checkedReport)
                if (!checkedReport.allHardChecksPassed) return
                if (checkedReport.hasSoftWarnings) setConfirming(true)
                else finalise(false)
            },
        })
    }

    // Declares the load final, so the flight can depart.
    function finalise(softWarningsConfirmed: boolean) {
        declareFinal(softWarningsConfirmed, {
            onSuccess: finalReport => {
                setReport(finalReport)
                setConfirming(false)
            },
            // a ULD booked since the check can still fail a hard check: the backend's 409 then carries the new report
            onError: error => {
                if (isAxiosError(error) && error.response?.data?.report) {
                    setReport(error.response.data.report)
                    setConfirming(false)
                }
            },
        })
    }

    const softWarnings = report ? report.results.filter(result => !result.passed) : []

    return (
        <Stack spacing={3}>
            <Stack direction="row" spacing={2} useFlexGap sx={{alignItems: 'center', flexWrap: 'wrap'}}>
                <Button component={Link} to={`/flights/${flightPath(load)}`} startIcon={<ArrowBackIcon/>}>Flight</Button>
                <Typography variant="h4" component="h1">Load plan {load.flightNumber}</Typography>
                {load.finalised && <Chip size="small" color="success" label="Load final"/>}
            </Stack>
            <Typography color="text.secondary">
                {load.departureAirport} → {load.destination} · {load.scheduledDepartureDate}
            </Typography>
            <Stack direction={{xs: 'column', md: 'row'}} spacing={2} sx={{alignItems: 'flex-start'}}>
                <Paper sx={{width: {xs: '100%', md: 280}, flexShrink: 0}}>
                    <UldList
                        bookings={load.bookings}
                        selectedUldCode={selectedUldCode}
                        disabled={readOnly}
                        onSelect={handleUldSelect}
                    />
                </Paper>

                <Stack spacing={2} sx={{flex: 1, minWidth: 0, width: '100%'}}>
                    <FloorPlan
                        layout={load.floorPlan}
                        bookings={load.bookings}
                        selectedUldCode={selectedUldCode}
                        disabled={readOnly}
                        onPositionClick={handlePositionClick}
                    />
                    {!readOnly && (
                        <Typography variant="body2" color="text.secondary">
                            {selectedUldCode
                                ? `Click a position to place ${selectedUldCode}.`
                                : 'Select a ULD in the list or on the deck, then click a position.'}
                        </Typography>
                    )}
                    {error && <Alert severity="error">{errorMessage(error)}</Alert>}
                    {report && <CheckResultsView results={report.results} />}
                    {!readOnly && (
                        <Stack direction="row" spacing={1}>
                            <Button variant="outlined" loading={isCheckPending} onClick={handleCheck}>
                                Check load
                            </Button>
                            <Button variant="contained" loading={isFinalPending} onClick={handleDeclareFinal}>
                                Declare final
                            </Button>
                        </Stack>
                    )}
                </Stack>

                {confirming && (
                    <FormDialog
                        title="Confirm soft warnings"
                        submitLabel="Declare final"
                        isPending={isFinalPending}
                        error={finalError}
                        onSubmit={event => {
                            event.preventDefault()
                            finalise(true)
                        }}
                        onClose={() => setConfirming(false)}
                    >
                        <CheckResultsView results={softWarnings} />
                        <Typography>All hard checks pass. Declare the load final despite these warnings?</Typography>
                    </FormDialog>
                )}
            </Stack>
        </Stack>
    )
}
