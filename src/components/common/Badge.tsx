import type {BadgeProps} from '../../interfaces/types.ts'

export function Badge({label , icon , variant = 'badge-sage'} : BadgeProps){
    return <span className={`badge ${variant}`}>{icon && <i className={icon}></i>}{label}</span>
}
