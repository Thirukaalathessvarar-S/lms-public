import {ErrorText} from './ErrorText.tsx'
import type {InputProps} from '../../interfaces/types.ts'

export function Input({label , name , type = 'text' , placeholder , defaultValue , inputMode , autoComplete , isRequired , isTextarea , isDisabled , help , error , onChange , onBlur , children} : InputProps){
    const look = `input ${error ? 'input-error' : ''} ${children ? 'input-action' : ''}`;

    return(
        <div>
            <label htmlFor={name} className="block label">{label}{isRequired && ' *'}</label>
            <div className="relative mt-[6px]">
                {isTextarea ?
                    <textarea id={name} name={name} placeholder={placeholder} defaultValue={defaultValue} disabled={isDisabled} onChange={(event)=>onChange?.(event.target.value)} onBlur={onBlur} className={`${look} min-h-[140px]`}></textarea>
                    : <input type={type} id={name} name={name} placeholder={placeholder} defaultValue={defaultValue} inputMode={inputMode} autoComplete={autoComplete} disabled={isDisabled} onChange={(event)=>onChange?.(event.target.value)} onBlur={onBlur} className={look}></input>
                }
                {children}
            </div>
            {help && <p className="small-text mt-[6px]">{help}</p>}
            <ErrorText message={error}></ErrorText>
        </div>
    )
}
