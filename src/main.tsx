import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter} from 'react-router'
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import {ReactQueryDevtools} from '@tanstack/react-query-devtools'
import {CssBaseline, ThemeProvider} from '@mui/material'
import App from './App'
import {theme} from '@/lib/theme'

const queryClient = new QueryClient()


createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <QueryClientProvider client={queryClient}>
                <ThemeProvider theme={theme}>
                    <CssBaseline />
                    <App />
                </ThemeProvider>
                <ReactQueryDevtools />
            </QueryClientProvider>
        </BrowserRouter>
    </StrictMode>,
)
