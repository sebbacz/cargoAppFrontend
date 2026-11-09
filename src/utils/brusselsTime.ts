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


// sv-SE gives "yyyy-mm-dd hh:mm:ss", on the Brussels clock whatever zone the browser is in
function brusselsClock(date: Date): string {
    return date.toLocaleString('sv-SE', {timeZone: ZONE})
}

// how far the Brussels clock is ahead of UTC at this moment, in milliseconds
function brusselsOffset(time: number): number {
    return Date.parse(`${brusselsClock(new Date(time)).replace(' ', 'T')}Z`) - time
}

// converts a form date/time to a UTC timestamp
// shortcut: 02:00-02:59 on the autumn clock change happens twice and reads as the second one, add a choice if planners need the first
export function brusselsToUtc(local: string): string {
    const asUtc = Date.parse(`${local}Z`)
    // read the offset twice: the first guess can land on the other side of a clock change
    const guess = asUtc - brusselsOffset(asUtc)
    return new Date(asUtc - brusselsOffset(guess)).toISOString()
}

// formats a stored date as local (Brussels) time to pre-fill a date/time field
export function toDateTimeInput(date: Date): string {
    return brusselsClock(date).slice(0, 16).replace(' ', 'T')
}
