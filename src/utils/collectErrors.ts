import * as yup from 'yup'
import type {FieldErrors} from '../interfaces/types.ts'

// the first message per field , fits any <Form>Errors type without a cast
export function collectErrors(err:yup.ValidationError){
    const errors: FieldErrors = {};
    err.inner.forEach((error)=>{
        if(error.path && !errors[error.path]){
            errors[error.path] = error.message;
        }
    });
    return errors;
}
