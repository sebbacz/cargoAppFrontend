import {CircularProgress, Fade} from '@mui/material'

interface DelayedSpinnerProps {
    label: string
}

// only shows when loading takes longer than 300 ms
export function DelayedSpinner({label}: DelayedSpinnerProps) {
    return (
        <Fade in style={{transitionDelay: '300ms'}}>
            <CircularProgress aria-label={label} />
        </Fade>
    )
}
