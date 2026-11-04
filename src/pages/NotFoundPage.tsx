import {Button, Stack, Typography} from '@mui/material'
import FlightIcon from '@mui/icons-material/Flight'
import {Link} from 'react-router'

// any URL that matches no route
export function NotFoundPage() {
    return (
        <Stack spacing={2} sx={{alignItems: 'flex-start'}}>
            <Typography variant="h4" component="h1">Page not found</Typography>
            <Typography color="text.secondary">This address does not exist.</Typography>
            <Button variant="outlined" component={Link} to="/flights" startIcon={<FlightIcon/>}>Open flights</Button>
        </Stack>
    )
}
