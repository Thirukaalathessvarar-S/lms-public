import {ErrorText} from './ErrorText.tsx'
import type {SelectProps} from '../../interfaces/types.ts'

export function Select({label , name , options , defaultValue , placeholder = 'Choose' , isAnyAllowed , isRequired , isDisabled , error , onChange} : SelectProps){
    return(
        <div>
            <label htmlFor={name} className="block label">{label}{isRequired && ' *'}</label>
            <select id={name} name={name} defaultValue={defaultValue ?? ''} disabled={isDisabled} onChange={(event)=>onChange?.(event.target.value)} className={`input select mt-[6px] ${error ? 'input-error' : ''}`}>
                <option value="" disabled={!isAnyAllowed}>{placeholder}</option>
                {options.map((option)=>(
                    <option key={option.value} value={option.value}>{option.label}</option>
                ))}
            </select>
            <ErrorText message={error}></ErrorText>
        </div>
    )
}
