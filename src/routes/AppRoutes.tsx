import {Route, Routes} from 'react-router'
import {FlightDetailPage} from '@/pages/FlightDetailPage'
import {FlightsPage} from '@/pages/FlightsPage'
import {HomePage} from '@/pages/HomePage'
import {LoadPlannerPage} from '@/pages/LoadPlannerPage'

// which screen each URL shows
export function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<HomePage/>}/>
            <Route path="/flights" element={<FlightsPage/>}/>
            <Route path="/flights/:flightNumber/:date/:airport" element={<FlightDetailPage/>}/>
            <Route path="/cargo/:flightNumber/:date/:airport" element={<LoadPlannerPage/>}/>
        </Routes>
    )
}
