import {ErrorText} from './ErrorText.tsx'
import type {FileInputProps} from '../../interfaces/types.ts'

// the picked files go to the page , which uploads them in its save thunk
export function FileInput({label , accept , isMultiple , isDisabled , error , onChange} : FileInputProps){
    return(
        <label className="block">
            <span className="block label mb-[6px]">{label}</span>
            <input type="file" accept={accept} multiple={isMultiple} disabled={isDisabled} onChange={(event)=>{onChange(Array.from(event.target.files ?? []));event.target.value=''}} className="input cursor-pointer"></input>
            <ErrorText message={error}></ErrorText>
        </label>
    )
}
