import {Link} from 'react-router'
import type {LinkButtonProps} from '../../interfaces/types.ts'

export function LinkButton({to , label , icon , variant = 'btn' , isOutside} : LinkButtonProps){
    if(isOutside){
        return <a href={to} className={variant}>{icon && <i className={icon}></i>}{label}</a>
    }
    return <Link to={to} className={variant}>{icon && <i className={icon}></i>}{label}</Link>
}
