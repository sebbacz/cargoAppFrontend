import {createTheme} from '@mui/material'

// MUI  blue, a light grey background and a white top bar
export const theme = createTheme({
    palette: {
        primary: {main: '#1f4fd1'},
        background: {default: '#f5f7fa'},
    },
    typography: {
        button: {textTransform: 'none'},
    },
    components: {
        MuiAppBar: {defaultProps: {color: 'inherit'}},
    },
})
