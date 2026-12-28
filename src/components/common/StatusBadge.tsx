import {statusLook} from '../../constants/statusProps.ts'
import {Badge} from './Badge.tsx'
import type {StatusBadgeProps} from '../../interfaces/types.ts'

export function StatusBadge({status} : StatusBadgeProps){
    const look = statusLook(status);

    return <Badge label={look.label} icon={look.icon} variant={look.variant}></Badge>
}
