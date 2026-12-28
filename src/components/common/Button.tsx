import type {ButtonProps} from '../../interfaces/types.ts'

// a loading button is disabled , so a double click never sends twice
export function Button({label , icon , variant = 'btn' , type = 'button' , title , isDisabled , isLoading , onClick , children} : ButtonProps){
    return(
        <button type={type} title={title} disabled={isDisabled || isLoading} onClick={onClick} className={variant}>
            {isLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : icon && <i className={icon}></i>}
            {label}{children}
        </button>
    )
}
