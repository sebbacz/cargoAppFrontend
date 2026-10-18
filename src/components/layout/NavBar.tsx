import {AppBar, Button, Toolbar, Typography} from '@mui/material'
import {Link, useMatch} from 'react-router'


export function NavBar() {
    const onFlights = !!useMatch('/flights/*')
    return (
        <AppBar position="sticky">
            <Toolbar>
                <Typography variant="h6" component={Link} to="/"
                            sx={{color: 'common.black', textDecoration: 'none', mr: 3}}>
                    Air Freight Operations
                </Typography>
                <Button component={Link} to="/flights" color={onFlights ? 'primary' : 'inherit'}
                        aria-current={onFlights ? 'page' : undefined}>
                    Flights
                </Button>
            </Toolbar>
        </AppBar>
    )
}
