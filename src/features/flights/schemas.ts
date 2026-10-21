import {z} from 'zod'
import {nowInBrussels} from '@/utils/brusselsTime'


// form validation: the schema holds the rules, the form type is inferred from it.
export const delayFormSchema = z.object({
    type: z.enum(['DEPARTURE', 'ARRIVAL']),
    minutes: z.number('Enter a number of minutes')
        .int('Whole minutes only')
        .min(1, 'At least 1 minute')
        .max(720, 'At most 720 minutes (12 hours)'),
    code: z.string().trim().min(1, 'Required'),
    description: z.string().trim().min(1, 'Required'),
})

export type DelayFormData = z.infer<typeof delayFormSchema>

//  read as brussels time
export const actualTimeFormSchema = z.object({
    time: z.string()
        .min(1, 'Required')
        .refine(time => time <= nowInBrussels(), 'Cannot lie in the future'),
})

export type ActualTimeFormData = z.infer<typeof actualTimeFormSchema>

// check backend answer
const delaySchema = z.object({
    id: z.string(),
    type: z.enum(['DEPARTURE', 'ARRIVAL']),
    code: z.string(),
    minutes: z.number(),
    description: z.string(),
})

export const flightSchema = z.object({
    flightNumber: z.string(),
    scheduledDepartureDate: z.string(),
    departureAirport: z.string(),
    arrivalAirport: z.string(),
    aircraftRegistration: z.string(),
    state: z.enum(['SCHEDULED', 'DEPARTED', 'LANDED']),
    std: z.string(),
    sta: z.string(),
    etd: z.string(),
    eta: z.string(),
    atd: z.string().nullable(),
    ata: z.string().nullable(),
    loadFinalised: z.boolean(),
    delays: z.array(delaySchema),
})
