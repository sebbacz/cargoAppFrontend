import {useContext} from 'react'
import SecurityContext from '@/context/SecurityContext'
import {FLIGHT_PLANNER, LOAD_PLANNER} from '@/types/User'

// ealm roles of the loggedin user
export function useRoles() {
    const {loggedInUser} = useContext(SecurityContext)
    const roles = loggedInUser?.roles ?? []
    return {
        isFlightPlanner: roles.includes(FLIGHT_PLANNER),
        isLoadPlanner: roles.includes(LOAD_PLANNER),
    }
}
