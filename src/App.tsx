import {Container, CssBaseline, ThemeProvider} from '@mui/material'
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import {ReactQueryDevtools} from '@tanstack/react-query-devtools'
import {BrowserRouter, Route, Routes} from 'react-router'
import {NavBar} from '@/components/layout/NavBar'
import {RouteGuard} from '@/components/layout/RouteGuard'
import SecurityContextProvider from '@/context/SecurityContextProvider'
import {theme} from '@/lib/theme'
import {FlightDetailPage} from '@/pages/FlightDetailPage'
import {FlightsPage} from '@/pages/FlightsPage'
import {HomePage} from '@/pages/HomePage'
import {LoadPlannerPage} from '@/pages/LoadPlannerPage'
import {NotFoundPage} from '@/pages/NotFoundPage'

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
                                <Routes>
                                    <Route path="/" element={<HomePage/>}/>
                                    <Route path="/flights" element={<FlightsPage/>}/>
                                    <Route path="/flights/:flightNumber/:date/:airport" element={<FlightDetailPage/>}/>
                                    <Route path="/cargo/:flightNumber/:date/:airport" element={<LoadPlannerPage/>}/>
                                    <Route path="*" element={<NotFoundPage/>}/>
                                </Routes>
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
