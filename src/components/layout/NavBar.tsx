import {useContext} from 'react'
import {AppBar, Box, Button, Toolbar, Typography} from '@mui/material'
import FlightIcon from '@mui/icons-material/Flight'
import LoginIcon from '@mui/icons-material/Login'
import LogoutIcon from '@mui/icons-material/Logout'
import {Link, useMatch} from 'react-router'
import SecurityContext from '@/context/SecurityContext'


export function NavBar() {
    const onFlights = !!useMatch('/flights/*')
    const {isInitialised, isAuthenticated, loggedInUser, login, logout} = useContext(SecurityContext)

    return (
        <AppBar position="sticky">
            <Toolbar>
                <Typography variant="h6" component={Link} to="/"
                            sx={{color: 'common.black', textDecoration: 'none', mr: 3}}>
                    Air Freight Operations
                </Typography>
                <Button component={Link} to="/flights" color={onFlights ? 'primary' : 'inherit'}
                        startIcon={<FlightIcon/>}
                        aria-current={onFlights ? 'page' : undefined}>
                    Flights
                </Button>
                <Box sx={{ml: 'auto', display: 'flex', alignItems: 'center', gap: 1}}>
                    {!isInitialised ? <Typography variant="body2">Checking login…</Typography>
                        : isAuthenticated
                            ? <>
                                <Typography variant="body2">{loggedInUser?.name}</Typography>
                                <Button color="inherit" startIcon={<LogoutIcon/>} onClick={logout}>Log out</Button>
                            </>
                            : <Button color="inherit" startIcon={<LoginIcon/>} onClick={login}>Log in</Button>}
                </Box>
            </Toolbar>
        </AppBar>
    )
}
