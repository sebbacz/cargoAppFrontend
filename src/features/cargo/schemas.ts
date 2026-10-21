import {z} from 'zod'

// checks the backend,  load that does not match fails here, not deep in the floor plan.
export const flightLoadSchema = z.object({
    flightNumber: z.string(),
    scheduledDepartureDate: z.string(),
    departureAirport: z.string(),
    destination: z.string(),
    finalised: z.boolean(),
    bookings: z.array(z.object({
        uldCode: z.string(),
        weight: z.number(),
        unit: z.string(),
        destination: z.string(),
        position: z.string().nullable(),
    })),
    floorPlan: z.object({
        aircraftType: z.string(),
        nose: z.array(z.string()),
        rightSide: z.array(z.string()),
        leftSide: z.array(z.string()),
        tail: z.array(z.string()),
        cargoDoor: z.string(),
    }),
})
