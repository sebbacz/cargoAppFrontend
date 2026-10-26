import {Chip, type ChipProps} from '@mui/material'
import {FLIGHT_STATE_LABEL, type FlightState} from '@/types/Flight'

interface FlightStateBadgeProps {
    state: FlightState
}

// colour per state
const STATE_COLOR: Record<FlightState, ChipProps['color']> = {
    SCHEDULED: 'default',
    DEPARTED: 'info',
    LANDED: 'success',
}

// show whether a flight is scheduled, departed or landed.
export function FlightStateBadge({state}: FlightStateBadgeProps) {
    // fixed width
    return (
        <Chip sx={{borderRadius: 0, width: 86}} size="medium" color={STATE_COLOR[state]}
              label={FLIGHT_STATE_LABEL[state]}/>
    )
}
