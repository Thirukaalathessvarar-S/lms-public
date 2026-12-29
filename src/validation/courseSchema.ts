import * as yup from 'yup'
import {textRule , wholeNumber} from './rules.ts'

export const reviewSchema = yup.object({
    rating:wholeNumber('Rating' , 1 , 5),
    body:textRule('Review' , 1 , 2000)
})

export const commentSchema = textRule('Question' , 1 , 2000);

// a certificate code , like 3f9a-1c07-b2de (older ones are 40 letters and digits)
export const codeSchema = yup.string().trim().lowercase().required('Certificate code is required').matches(/^([0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}|[0-9a-f]{40})$/ , 'Certificate code looks like 3f9a-1c07-b2de , check for a missing part');
