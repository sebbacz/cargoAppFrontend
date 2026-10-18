import {useState} from 'react'
import {
    Button,
    Link,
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
import {formatBrusselsTime} from '@/utils/brusselsTime'
import {type Flight, FLIGHT_STATE_LABEL, FLIGHT_STATES, type FlightState} from '../types'
import {EstimateCell} from './EstimateCell'
import {FlightStateChip} from './FlightStateChip'

interface FlightTableProps {
    flights: Flight[]
    onSelect: (flight: Flight) => void
}

// plain controlled inputs with useState
export function FlightTable({flights, onSelect}: FlightTableProps) {
    const [search, setSearch] = useState('')
    const [state, setState] = useState<FlightState | ''>('')

    // flight is shown when its number or one of its airports matches the search and its state matches.
    function matchesFilters(flight: Flight) {
        const text = search.trim().toUpperCase()
        const matchesText = text === ''
            || flight.flightNumber.includes(text)
            || flight.departureAirport.includes(text)
            || flight.arrivalAirport.includes(text)
        const matchesState = state === '' || flight.state === state
        return matchesText && matchesState
    }

    // shows all flights again
    function clearFilters() {
        setSearch('')
        setState('')
    }

    const shownFlights = flights.filter(matchesFilters)

    return (
        <Stack spacing={2}>
            <Stack direction={{xs: 'column', sm: 'row'}} spacing={2}>
                <TextField
                    label="Flight number or airport"
                    size="small"
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                />
                <TextField
                    select
                    label="State"
                    size="small"
                    // al lstates has an empty value, so MUI would leave the label on top of it.
                    slotProps={{select: {native: true}, inputLabel: {shrink: true}}}
                    sx={{minWidth: 160}}
                    value={state}
                    onChange={event => setState(event.target.value as FlightState | '')}
                >
                    <option value="">All states</option>
                    {FLIGHT_STATES.map(s => <option key={s} value={s}>{FLIGHT_STATE_LABEL[s]}</option>)}
                </TextField>
            </Stack>

            <TableContainer component={Paper}>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>Flight</TableCell>
                            <TableCell>Date</TableCell>
                            <TableCell>Route</TableCell>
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
                                <TableCell colSpan={10} align="center">
                                    {flights.length === 0 ? 'No flights.' : (
                                        <>
                                            No flights match the filters.{' '}
                                            <Button size="small" onClick={clearFilters}>Clear filters</Button>
                                        </>
                                    )}
                                </TableCell>
                            </TableRow>
                        )}
                        {shownFlights.map(flight => (
                            <TableRow
                                key={`${flight.flightNumber}/${flight.scheduledDepartureDate}/${flight.departureAirport}`}
                                hover
                                onClick={() => onSelect(flight)}
                                sx={{cursor: 'pointer'}}
                            >
                                <TableCell>
                                    {/* focusable for keyboard users */}
                                    <Link component="button">{flight.flightNumber}</Link>
                                </TableCell>
                                <TableCell>{flight.scheduledDepartureDate}</TableCell>
                                <TableCell>{flight.departureAirport} → {flight.arrivalAirport}</TableCell>
                                <TableCell>{formatBrusselsTime(flight.std)}</TableCell>
                                <EstimateCell estimated={flight.etd} scheduled={flight.std} reference={flight.std}/>
                                <TableCell>{formatBrusselsTime(flight.atd, flight.std)}</TableCell>
                                <TableCell>{formatBrusselsTime(flight.sta, flight.std)}</TableCell>
                                <EstimateCell estimated={flight.eta} scheduled={flight.sta} reference={flight.std}/>
                                <TableCell>{formatBrusselsTime(flight.ata, flight.std)}</TableCell>
                                <TableCell><FlightStateChip state={flight.state}/></TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Stack>
    )
}
