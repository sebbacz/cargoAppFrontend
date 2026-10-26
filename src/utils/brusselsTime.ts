// system run on UTC time
const ZONE = 'Europe/Brussels'


// en-CA gives yyyy-mm-dd
function brusselsDate(iso: string): string {
    return new Date(iso).toLocaleDateString('en-CA', {timeZone: ZONE})
}

// ISO instant -> "hh:mm" in Brussels time, with "+1" / "-1" when it falls on another day
export function formatBrusselsTime(iso: string | null, reference?: string): string {
    if (!iso) return '—'
    const time = new Date(iso).toLocaleTimeString('en-GB', {timeZone: ZONE, hour: '2-digit', minute: '2-digit'})
    if (!reference) return time

    const days = (Date.parse(brusselsDate(iso)) - Date.parse(brusselsDate(reference))) / (24 * 60 * 60 * 1000)
    if (days > 0) return `${time} +${days}`
    if (days < 0) return `${time} ${days}`
    return time
}


// converts a form date/time (Brussels local) to a UTC timestamp for storage
export function brusselsToUtc(local: string): string {
    return new Date(local).toISOString()
}

// formats a stored date as local (Brussels) time to pre-fill a date/time field
export function toDateTimeInput(date: Date): string {
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
    return local.toISOString().slice(0, 16)
}