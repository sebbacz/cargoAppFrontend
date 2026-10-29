import {Alert, Button} from '@mui/material'

interface LoadFailedProps {
    message: string
    isRetrying: boolean
    onRetry: () => void
}

export function LoadFailed({message, isRetrying, onRetry}: LoadFailedProps) {
    return (
        <Alert severity="error" action={<Button color="inherit" loading={isRetrying} onClick={onRetry}>Retry</Button>}>
            {message}
        </Alert>
    )
}
