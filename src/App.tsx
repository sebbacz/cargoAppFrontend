import {Container, CssBaseline, ThemeProvider} from '@mui/material'
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import {ReactQueryDevtools} from '@tanstack/react-query-devtools'
import {BrowserRouter} from 'react-router'
import {NavBar} from '@/components/layout/NavBar'
import {RouteGuard} from '@/components/layout/RouteGuard'
import SecurityContextProvider from '@/context/SecurityContextProvider'
import {theme} from '@/lib/theme'
import {AppRoutes} from '@/routes/AppRoutes'

const queryClient = new QueryClient()


function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider theme={theme}>
                <CssBaseline/>
                <SecurityContextProvider>
                    <BrowserRouter>
                        <NavBar/>
                        <Container sx={{py: 3}}>
                            <RouteGuard>
                                <AppRoutes/>
                            </RouteGuard>
                        </Container>
                    </BrowserRouter>
                </SecurityContextProvider>
            </ThemeProvider>
            <ReactQueryDevtools/>
        </QueryClientProvider>
    )
}

export default App