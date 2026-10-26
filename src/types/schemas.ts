import {z} from 'zod'
import {toDateTimeInput} from '@/utils/brusselsTime'
import {DELAY_TYPES, FLIGHT_STATES} from '@/types/Flight'

export const MAX_DELAY_MINUTES = 720

// form validation rules
export const delayFormSchema = z.object({
    type: z.enum(DELAY_TYPES),
    minutes: z.number('Enter a number of minutes')
        .int('Whole minutes only')
        .min(1, 'At least 1 minute')
        .max(MAX_DELAY_MINUTES, `At most ${MAX_DELAY_MINUTES} minutes (12 hours)`),
    code: z.string().trim().min(1, 'Required'),
    description: z.string().trim().min(1, 'Required'),
})

export type DelayFormData = z.infer<typeof delayFormSchema>

//  read as brussels time
export const actualTimeFormSchema = z.object({
    time: z.string()
        .min(1, 'Required')
        .refine(time => time <= toDateTimeInput(new Date()), 'Cannot lie in the future'),
})

export type ActualTimeFormData = z.infer<typeof actualTimeFormSchema>

// check backend answer
const delaySchema = z.object({
    id: z.string(),
    type: z.enum(DELAY_TYPES),
    code: z.string(),
    minutes: z.number(),
    description: z.string(),
})

export const flightSchema = z.object({
    flightNumber: z.string(),
    scheduledDepartureDate: z.iso.date(),
    departureAirport: z.string(),
    arrivalAirport: z.string(),
    aircraftRegistration: z.string(),
    state: z.enum(FLIGHT_STATES),
    std: z.iso.datetime({offset: true}),
    sta: z.iso.datetime({offset: true}),
    etd: z.iso.datetime({offset: true}),
    eta: z.iso.datetime({offset: true}),
    atd: z.iso.datetime({offset: true}).nullable(),
    ata: z.iso.datetime({offset: true}).nullable(),
    loadFinalised: z.boolean(),
    delays: z.array(delaySchema),
})

// checks the backend,  load that does not match fails here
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
