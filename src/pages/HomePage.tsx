import {Button, Stack, Typography} from '@mui/material'
import FlightIcon from '@mui/icons-material/Flight'
import {Link} from 'react-router'
import {FlightSummary} from '@/components/FlightSummary'

// landing page
export function HomePage() {
    return (
        <Stack spacing={4} sx={{maxWidth: 720}}>
            <div>
                <Typography variant="h4" component="h1">Today</Typography>
                <Typography color="text.secondary">Brussels local date </Typography>
            </div>
            <FlightSummary/>
            <Stack direction="row">
                <Button variant="outlined" component={Link} to="/flights" startIcon={<FlightIcon/>}>Open flights</Button>
            </Stack>
        </Stack>
    )
}
