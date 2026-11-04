import {Alert, Button} from '@mui/material'
import RefreshIcon from '@mui/icons-material/Refresh'

interface LoadFailedProps {
    message: string
    isRetrying: boolean
    onRetry: () => void
}

export function LoadFailed({message, isRetrying, onRetry}: LoadFailedProps) {
    return (
        <Alert severity="error" action={
            <Button color="inherit" startIcon={<RefreshIcon/>} loading={isRetrying} onClick={onRetry}>Retry</Button>
        }>
            {message}
        </Alert>
    )
}
