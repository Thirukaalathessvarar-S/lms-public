import * as yup from 'yup'
import {textRule , passwordRule} from './rules.ts'

export const profileSchema = yup.object({
    firstName:textRule('First name' , 1 , 50),
    lastName:textRule('Last name' , 1 , 50),
    avatarUrl:yup.string().trim().url('Photo link must be a full link, starting with https://').max(2048 , 'Photo link must be at most 2048 characters')
})

export const passwordSchema = yup.object({
    currentPassword:yup.string().required('Current password is required'),
    newPassword:passwordRule('New password')
})
