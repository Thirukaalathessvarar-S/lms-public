import type {ErrorTextProps} from '../../interfaces/types.ts'

export function ErrorText({message} : ErrorTextProps){
    if(!message){
        return null;
    }
    return <p className="error-text mt-[8px]"><i className="fa-solid fa-triangle-exclamation mt-[4px]"></i><span className="wrap-anywhere">{message}</span></p>
}
