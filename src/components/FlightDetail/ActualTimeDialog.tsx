import {TextField} from '@mui/material'
import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import {FormDialog} from '@/components/ui/FormDialog'
import {brusselsToUtc, toDateTimeInput} from '@/utils/brusselsTime'
import {type ActualTimeFormData, actualTimeFormSchema} from '@/types/schemas'

interface ActualTimeDialogProps {
    title: string
    isPending: boolean
    error: Error | null
    onSave: (time: string) => void
    onClose: () => void
}

// form to enter when the flight really departed or arrived
export function ActualTimeDialog({title, isPending, error, onSave, onClose}: ActualTimeDialogProps) {
    const {register, handleSubmit, formState: {errors}} = useForm<ActualTimeFormData>({
        resolver: zodResolver(actualTimeFormSchema),
        mode: 'onTouched',
        defaultValues: {time: toDateTimeInput(new Date())},
    })

    // the planner types beligum time,  bakcend utc
    function onSubmit(data: ActualTimeFormData) {
        onSave(brusselsToUtc(data.time))
    }

    return (
        <FormDialog title={title} submitLabel="Record" isPending={isPending} error={error}
                    onSubmit={handleSubmit(onSubmit)} onClose={onClose}>
            <TextField
                type="datetime-local"
                label="Time belgium"
                error={!!errors.time}
                helperText={errors.time?.message}
                slotProps={{inputLabel: {shrink: true}}}
                {...register('time')}
            />
        </FormDialog>
    )
}
