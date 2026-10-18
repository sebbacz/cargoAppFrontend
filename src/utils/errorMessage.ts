import {isAxiosError} from 'axios'


export function errorMessage(error: Error): string {
    if (isAxiosError(error) && error.response?.data?.message) {
        return error.response.data.message
    }
    return error.message
}
