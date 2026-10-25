import {Chip, List, ListItemButton, ListItemText, ListSubheader} from '@mui/material'
import type {UldBooking} from '@/types/Load'

interface UldListProps {
    bookings: UldBooking[]
    selectedUldCode: string | null
    disabled: boolean
    onSelect: (uldCode: string) => void
}

// The booked ULDs, split into still to place and already placed
export function UldList({bookings, selectedUldCode, disabled, onSelect}: UldListProps) {
    const unplaced = bookings.filter(booking => !booking.position)
    const placed = bookings.filter(booking => booking.position)

    // One ULD row: code, weight, destination and its position if placed
    function item(uld: UldBooking) {
        return (
            <ListItemButton
                key={uld.uldCode}
                selected={uld.uldCode === selectedUldCode}
                disabled={disabled}
                onClick={() => onSelect(uld.uldCode)}
            >
                <ListItemText primary={uld.uldCode} secondary={`${uld.weight} ${uld.unit} → ${uld.destination}`}/>
                {uld.position && <Chip size="small" label={uld.position}/>}
            </ListItemButton>
        )
    }

    return (
        <List dense>
            <ListSubheader>Not placed ({unplaced.length})</ListSubheader>
            {unplaced.map(uld => item(uld))}
            <ListSubheader>Placed ({placed.length})</ListSubheader>
            {placed.map(uld => item(uld))}
        </List>
    )
}
