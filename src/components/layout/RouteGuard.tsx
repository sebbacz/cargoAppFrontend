import {CircularProgress} from '@mui/material'
import {type PropsWithChildren, useContext, useEffect} from 'react'
import SecurityContext from '@/context/SecurityContext'

export function RouteGuard({children}: PropsWithChildren) {
    const {isInitialised, isAuthenticated, login} = useContext(SecurityContext)

    useEffect(() => {
        if (isInitialised && !isAuthenticated) {
            login()
        }
    }, [isInitialised, isAuthenticated, login])

    if (!isAuthenticated) {
        return <CircularProgress/>
    }

    return children
}
