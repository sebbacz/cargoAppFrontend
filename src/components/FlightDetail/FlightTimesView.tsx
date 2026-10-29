import {Paper, Table, TableBody, TableCell, TableHead, TableRow} from '@mui/material'
import {formatBrusselsTime} from '@/utils/brusselsTime'
import type {Flight} from '@/types/Flight'
import {EstimateCell} from '@/components/EstimateCell'

interface FlightTimesViewProps {
    flight: Flight
}

// scheduled, estimated and actual times of a flight, departure next to arrival
export function FlightTimesView({flight}: FlightTimesViewProps) {
    return (
        <Paper>
            <Table size="small">
                <TableHead>
                    <TableRow>
                        <TableCell/>
                        <TableCell>Departure {flight.departureAirport}</TableCell>
                        <TableCell>Arrival {flight.arrivalAirport}</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    <TableRow>
                        <TableCell>Scheduled</TableCell>
                        <TableCell>{formatBrusselsTime(flight.std)}</TableCell>
                        <TableCell>{formatBrusselsTime(flight.sta, flight.std)}</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell>Estimated</TableCell>
                        <EstimateCell estimated={flight.etd} scheduled={flight.std} reference={flight.std}/>
                        <EstimateCell estimated={flight.eta} scheduled={flight.sta} reference={flight.std}/>
                    </TableRow>
                    <TableRow>
                        <TableCell>Actual</TableCell>
                        <TableCell>{formatBrusselsTime(flight.atd, flight.std)}</TableCell>
                        <TableCell>{formatBrusselsTime(flight.ata, flight.std)}</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </Paper>
    )
}
