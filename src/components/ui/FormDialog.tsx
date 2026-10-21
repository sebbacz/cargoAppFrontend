import type {FormEventHandler, ReactNode} from 'react'
import {Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack} from '@mui/material'
import {errorMessage} from '@/utils/errorMessage'

interface FormDialogProps {
    title: string
    submitLabel: string
    isPending: boolean
    error: Error | null
    onSubmit: FormEventHandler
    onClose: () => void
    children: ReactNode
}

//dialog around a form, shows the servers refusal reason and keeps the submit button busy while saving
export function FormDialog({title, submitLabel, isPending, error, onSubmit, onClose, children}: FormDialogProps) {
    return (
        <Dialog open onClose={onClose} fullWidth maxWidth="xs">
            <form onSubmit={onSubmit} noValidate>
                <DialogTitle>{title}</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{pt: 1}}>
                        {children}
                        {error && <Alert severity="error">{errorMessage(error)}</Alert>}
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Cancel</Button>
                    <Button type="submit" variant="contained" loading={isPending}>{submitLabel}</Button>
                </DialogActions>
            </form>
        </Dialog>
    )
}
