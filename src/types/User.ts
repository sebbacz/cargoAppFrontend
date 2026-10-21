// realm roles from Keycloak
export const FLIGHT_PLANNER = 'flight_planner'
export const LOAD_PLANNER = 'load_planner'

export type User = {
    name: string
    roles: string[]
}
