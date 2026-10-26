import {type PropsWithChildren, useEffect, useState} from 'react'
import Keycloak from 'keycloak-js'
import SecurityContext from './SecurityContext'
import {addAccessTokenToAuthHeader, removeAccessTokenFromAuthHeader} from '@/lib/axios'
import type {User} from '@/types/User'

const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
}

const keycloak: Keycloak = new Keycloak(keycloakConfig)

let isInitCalled = false

const login = () => keycloak.login()
const logout = () => keycloak.logout()

// logs the planner in through Keycloak and shares who they are and which roles they have
export default function SecurityContextProvider({children}: PropsWithChildren) {
    const [loggedInUser, setLoggedInUser] = useState<User>()
    const [isInitialised, setIsInitialised] = useState(false)

    useEffect(() => {
        function updateUserFromToken() {
            addAccessTokenToAuthHeader(keycloak.token)
            setLoggedInUser({
                name: keycloak.idTokenParsed?.given_name ?? keycloak.tokenParsed?.preferred_username ?? '',
                roles: keycloak.tokenParsed?.realm_access?.roles ?? [],
            })
        }

        function clearUser() {
            removeAccessTokenFromAuthHeader()
            setLoggedInUser(undefined)
        }

        keycloak.onAuthSuccess = updateUserFromToken
        keycloak.onAuthRefreshSuccess = updateUserFromToken
        keycloak.onAuthLogout = clearUser
        keycloak.onAuthError = clearUser

        keycloak.onTokenExpired = () => {
            keycloak.updateToken().catch(clearUser)
        }

        if (isInitCalled) return
        isInitCalled = true
        keycloak.init({onLoad: 'check-sso', pkceMethod: 'S256'})
            .catch(clearUser)

            .finally(() => setIsInitialised(true))
    }, [])

    return (
        <SecurityContext.Provider
            value={{
                isInitialised,
                isAuthenticated: loggedInUser !== undefined,
                loggedInUser,
                login,
                logout,
            }}
        >
            {children}
        </SecurityContext.Provider>
    )
}
