import {Button} from './Button.tsx'
import type {ErrorStateProps} from '../../interfaces/types.ts'

export function ErrorState({message , onRetry , children} : ErrorStateProps){
    return(
        <div className="flex flex-col items-center gap-[12px] py-[40px] px-[16px] text-center">
            <i className="fa-solid fa-triangle-exclamation cover-icon text-[color:var(--headline)]"></i>
            <h3 className="max-w-[520px]">{message.charAt(0).toUpperCase() + message.slice(1)}</h3>
            <div className="flex flex-wrap justify-center gap-[12px] mt-[8px]">
                {onRetry && <Button label="Try again" icon="fa-solid fa-rotate-right" variant="btn-secondary" onClick={onRetry}></Button>}
                {children}
            </div>
        </div>
    )
}
