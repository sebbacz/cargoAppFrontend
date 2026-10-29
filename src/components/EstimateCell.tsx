import {TableCell} from '@mui/material'
import {formatBrusselsTime} from '@/utils/brusselsTime'

interface EstimateCellProps {
    estimated: string
    scheduled: string
    reference: string // STD
}

// shows the estimate only when it differs from the schedule, red when late
export function EstimateCell({estimated, scheduled, reference}: EstimateCellProps) {
    const minutes = Math.round((Date.parse(estimated) - Date.parse(scheduled)) / 60_000)
    if (minutes === 0) return <TableCell>—</TableCell>
    return (
        <TableCell sx={{color: minutes > 0 ? 'error.main' : undefined}}>
            {formatBrusselsTime(estimated, reference)} ({minutes > 0 ? '+' : ''}{minutes} min)
        </TableCell>
    )
}
