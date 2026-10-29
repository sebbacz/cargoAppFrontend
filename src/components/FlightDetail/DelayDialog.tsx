import {TextField} from '@mui/material'
import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import {FormDialog} from '@/components/ui/FormDialog'
import {DELAY_TYPE_LABEL, type DelayType} from '@/types/Flight'
import {type DelayFormData, delayFormSchema, MAX_DELAY_MINUTES} from '@/types/schemas'

interface DelayDialogProps {
    title: string
    initial: DelayFormData
    types: DelayType[]
    isPending: boolean
    error: Error | null
    onSave: (delay: DelayFormData) => void
    onClose: () => void
}

// register or correct a delay: departure or arrival, minutes, IATA code and reason.
export function DelayDialog({title, initial, types, isPending, error, onSave, onClose}: DelayDialogProps) {
    const {register, handleSubmit, formState: {errors}} = useForm<DelayFormData>({
        resolver: zodResolver(delayFormSchema),
        mode: 'onTouched',
        defaultValues: initial,
    })

    return (
        <FormDialog title={title} submitLabel="Save" isPending={isPending} error={error}
                    onSubmit={handleSubmit(onSave)} onClose={onClose}>
            <TextField select label="Delay on" slotProps={{select: {native: true}}} {...register('type')}>
                {types.map(t => <option key={t} value={t}>{DELAY_TYPE_LABEL[t]}</option>)}
            </TextField>
            <TextField
                type="number"
                label="Minutes"
                error={!!errors.minutes}
                helperText={errors.minutes?.message ?? `1 to ${MAX_DELAY_MINUTES} (12 hours)`}
                {...register('minutes', {valueAsNumber: true})}
            />
            <TextField
                label="IATA delay code"
                error={!!errors.code}
                helperText={errors.code?.message ?? 'Two digits or two letters, e.g. 93'}
                {...register('code')}
            />
            <TextField
                label="Description"
                multiline
                minRows={2}
                error={!!errors.description}
                helperText={errors.description?.message}
                {...register('description')}
            />
        </FormDialog>
    )
}
