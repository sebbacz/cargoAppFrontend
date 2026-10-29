import {Alert, Stack} from '@mui/material'
import type {CheckResult} from '@/types/Load'

interface CheckResultsViewProps {
    results: CheckResult[]
}

// one line per load check: green when passed, red for a failed hard check, orange for a failed soft check
export function CheckResultsView({results}: CheckResultsViewProps) {
    return (
        <Stack spacing={1}>
            {results.map(result => {
                if (result.passed) {
                    return <Alert key={result.name} severity="success">{result.name}: passed</Alert>
                }
                return (
                    <Alert key={result.name} severity={result.kind === 'HARD' ? 'error' : 'warning'}>
                        {result.name} ({result.kind === 'HARD' ? 'hard' : 'soft'} check) failed: {result.reason}
                    </Alert>
                )
            })}
        </Stack>
    )
}
