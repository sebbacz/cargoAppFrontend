import {useContext, useState} from 'react'
import {Button, IconButton, List, ListItem, ListItemText, Paper, Stack, Typography} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import {FormDialog} from '@/components/ui/FormDialog'
import SecurityContext from '@/context/SecurityContext'
import {FLIGHT_PLANNER} from '@/types/User'
import {DELAY_TYPE_LABEL, type Delay, type DelayType, type Flight, type FlightState} from '@/types/Flight'
import {useAddDelay, useChangeDelay, useRemoveDelay} from '@/hooks/useFlightMutations'
import {DelayDialog} from './DelayDialog'

interface DelaySectionProps {
    flight: Flight
}

// departure delays only while scheduled, arrival delays until landed
const ALLOWED_DELAYS: Record<FlightState, DelayType[]> = {
    SCHEDULED: ['DEPARTURE', 'ARRIVAL'],
    DEPARTED: ['ARRIVAL'],
    LANDED: [],
}

// short name of a delay for labels
function delayName(delay: Delay) {
    return `${DELAY_TYPE_LABEL[delay.type].toLowerCase()} delay ${delay.code}`
}

// delays of a flight, with register, change and remove while the flight state allows it
export function DelaySection({flight}: DelaySectionProps) {
    const {addNewDelay, isPending: isAddPending, error: addError, reset: resetAdd} = useAddDelay(flight)
    const {changeDelay, isPending: isChangePending, error: changeError, reset: resetChange} = useChangeDelay(flight)
    const {removeDelay, isPending: isRemovePending, error: removeError, reset: resetRemove} = useRemoveDelay(flight)
    const [adding, setAdding] = useState(false)
    const [editing, setEditing] = useState<Delay | null>(null)
    const [removing, setRemoving] = useState<Delay | null>(null)
    const {loggedInUser} = useContext(SecurityContext)
    // only a flight planner changes delays so everyone else just reads them
    const allowed = loggedInUser?.roles.includes(FLIGHT_PLANNER) ? ALLOWED_DELAYS[flight.state] : []

    // opens the form to register a new delay
    function openAdd() {
        resetAdd() // forget the error of an earlier attempt
        setAdding(true)
    }

    // opens the form to correct an existing delay
    function openEdit(delay: Delay) {
        resetChange()
        setEditing(delay)
    }

    // asks for confirmation before a delay is removed
    function openRemove(delay: Delay) {
        resetRemove()
        setRemoving(delay)
    }

    // closes whichever delay dialog is open.
    function closeDialogs() {
        setAdding(false)
        setEditing(null)
        setRemoving(null)
    }

    return (
        <Paper>
            <Stack direction="row" sx={{alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1.5}}>
                <Typography variant="h6" component="h2">Delays</Typography>
                {allowed.length > 0 && <Button size="small" onClick={openAdd}>Register delay</Button>}
            </Stack>

            {flight.delays.length === 0 && (
                <Typography color="text.secondary" sx={{px: 2, pb: 2}}>No delays registered.</Typography>
            )}
            <List dense disablePadding>
                {flight.delays.map(delay => (
                    <ListItem
                        key={delay.id}
                        divider
                        secondaryAction={allowed.includes(delay.type) && (
                            <>
                                <IconButton aria-label={`Change ${delayName(delay)}`} onClick={() => openEdit(delay)}>
                                    <EditIcon />
                                </IconButton>
                                <IconButton aria-label={`Remove ${delayName(delay)}`} onClick={() => openRemove(delay)}>
                                    <DeleteIcon />
                                </IconButton>
                            </>
                        )}
                    >
                        <ListItemText
                            primary={`${DELAY_TYPE_LABEL[delay.type]} · ${delay.minutes} min · code ${delay.code}`}
                            secondary={delay.description}
                        />
                    </ListItem>
                ))}
            </List>

            {adding && (
                <DelayDialog
                    title="Register delay"
                    initial={{type: allowed[0], minutes: 15, code: '', description: ''}}
                    types={allowed}
                    isPending={isAddPending}
                    error={addError}
                    onSave={delay => addNewDelay(delay, {onSuccess: closeDialogs})}
                    onClose={closeDialogs}
                />
            )}
            {editing && (
                <DelayDialog
                    title="Change delay"
                    initial={editing}
                    types={[editing.type]}
                    isPending={isChangePending}
                    error={changeError}
                    onSave={delay => changeDelay({...delay, id: editing.id}, {onSuccess: closeDialogs})}
                    onClose={closeDialogs}
                />
            )}
            {removing && (
                <FormDialog
                    title="Remove delay"
                    submitLabel="Remove"
                    isPending={isRemovePending}
                    error={removeError}
                    onSubmit={event => {
                        event.preventDefault()
                        removeDelay(removing.id, {onSuccess: closeDialogs})
                    }}
                    onClose={closeDialogs}
                >
                    <Typography>Remove the {delayName(removing)} ({removing.minutes} min)?</Typography>
                </FormDialog>
            )}
        </Paper>
    )
}
