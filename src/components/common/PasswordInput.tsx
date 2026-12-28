import {useState} from 'react'
import {Input} from './Input.tsx'
import {Button} from './Button.tsx'
import type {PasswordInputProps} from '../../interfaces/types.ts'

export function PasswordInput({label , name , placeholder , autoComplete , isRequired , help , error , onChange} : PasswordInputProps){
    const [isShown , setShown] = useState<boolean>(false);

    return(
        <Input label={label} name={name} type={isShown ? 'text' : 'password'} placeholder={placeholder} autoComplete={autoComplete} isRequired={isRequired} help={help} error={error} onChange={onChange}>
            <Button label={isShown ? 'Hide' : 'Show'} title={isShown ? 'Hide password' : 'Show password'} variant="input-action-button" onClick={()=>setShown(!isShown)}></Button>
        </Input>
    )
}
