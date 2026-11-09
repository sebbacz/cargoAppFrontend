import {
    CircularProgress,
    MenuItem,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
} from '@mui/material'
import {useNavigate} from 'react-router'
import {useFlights} from '@/hooks/useFlights'
import {useFlightSearchParams} from '@/hooks/useFlightSearchParams'
import {flightPath} from '@/utils/flightPath'
import {formatBrusselsTime} from '@/utils/brusselsTime'
import {FLIGHT_STATE_LABEL, FLIGHT_STATES} from '@/types/Flight'
import {EstimateCell} from '@/components/EstimateCell'
import {FlightStateBadge} from '@/components/FlightStateBadge'
import {LoadFailed} from '@/components/ui/LoadFailed'

// every flight the planners follow, filtered by flight number, airport or state
export function FlightTable() {
    const {isLoading, isError, isFetching, refetch, flights} = useFlights()
    const navigate = useNavigate()
    const {search, state, setSearch, setState} = useFlightSearchParams()

    if (isLoading) return <CircularProgress/>
    if (!flights) return (
        <LoadFailed message="Flights could not be loaded." isRetrying={isFetching} onRetry={() => refetch()}/>
    )

    // flight numbers and IATA airport codes are upper case
    const text = search.toUpperCase()

    const shownFlights = flights.filter(flight => {
        const matchesText = flight.flightNumber.includes(text)
            || flight.departureAirport.includes(text)
            || flight.arrivalAirport.includes(text)
        const matchesState = state === 'ALL' || flight.state === state
        return matchesText && matchesState
    })

    return (
        <Stack spacing={2}>
            {/* a failed poll keeps the last list on screen */}
            {isError && <LoadFailed message="Flights could not be refreshed. Showing the last known flights." isRetrying={isFetching} onRetry={() => refetch()}/>}
            <Stack direction="row" spacing={2}>
                <TextField
                    label="Flight number or airport"
                    size="small"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
                <TextField
                    select
                    label="State"
                    size="small"
                    sx={{minWidth: 160}}
                    value={state}
                    onChange={e => setState(e.target.value)}
                >
                    <MenuItem value="ALL">All states</MenuItem>
                    {FLIGHT_STATES.map(s => (
                        <MenuItem key={s} value={s}>{FLIGHT_STATE_LABEL[s]}</MenuItem>
                    ))}
                </TextField>
            </Stack>

            <TableContainer component={Paper}>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>Flight</TableCell>
                            <TableCell>Date</TableCell>
                            <TableCell>Route</TableCell>
                            {/* scheduled, estimated and actual time of departure, then of arrival */}
                            <TableCell>STD</TableCell>
                            <TableCell>ETD</TableCell>
                            <TableCell>ATD</TableCell>
                            <TableCell>STA</TableCell>
                            <TableCell>ETA</TableCell>
                            <TableCell>ATA</TableCell>
                            <TableCell>State</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {shownFlights.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={10} align="center">No flights found.</TableCell>
                            </TableRow>
                        )}
                        {shownFlights.map(flight => (
                            <TableRow
                                key={flightPath(flight)}
                                hover
                                onClick={() => navigate(`/flights/${flightPath(flight)}`)}
                                sx={{cursor: 'pointer'}}
                            >
                                <TableCell>{flight.flightNumber}</TableCell>
                                <TableCell>{flight.scheduledDepartureDate}</TableCell>
                                <TableCell>{flight.departureAirport} → {flight.arrivalAirport}</TableCell>
                                {/* "+1" marks a time on the day after the scheduled departure */}
                                <TableCell>{formatBrusselsTime(flight.std)}</TableCell>
                                <EstimateCell estimated={flight.etd} scheduled={flight.std} reference={flight.std}/>
                                <TableCell>{formatBrusselsTime(flight.atd, flight.std)}</TableCell>
                                <TableCell>{formatBrusselsTime(flight.sta, flight.std)}</TableCell>
                                <EstimateCell estimated={flight.eta} scheduled={flight.sta} reference={flight.std}/>
                                <TableCell>{formatBrusselsTime(flight.ata, flight.std)}</TableCell>
                                <TableCell><FlightStateBadge state={flight.state}/></TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Stack>
    )
}