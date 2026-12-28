import * as yup from 'yup'
import {textRule , wholeNumber} from './rules.ts'

export const reviewSchema = yup.object({
    rating:wholeNumber('Rating' , 1 , 5),
    body:textRule('Review' , 1 , 2000)
})

export const commentSchema = textRule('Question' , 1 , 2000);

// a certificate code , 40 letters from a to f and digits
export const codeSchema = yup.string().trim().lowercase().required('Certificate code is required').matches(/^[0-9a-f]{40}$/ , 'Certificate code has 40 letters and digits, check for a missing one');
