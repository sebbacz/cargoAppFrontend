import {Container} from '@mui/material'
import {NavBar} from '@/components/layout/NavBar'
import {AppRoutes} from '@/routes/AppRoutes'


export default function App() {
    return (
        <>
            <NavBar/>
            <Container sx={{py: 3}}>
                <AppRoutes/>
            </Container>
        </>
    )
}
