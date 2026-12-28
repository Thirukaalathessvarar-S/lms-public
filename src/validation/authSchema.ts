import * as yup from 'yup'
import {textRule , emailRule , passwordRule} from './rules.ts'

export const loginSchema = yup.object({
    email:emailRule('Email'),
    password:yup.string().required('Password is required')
})

export const registerSchema = yup.object({
    firstName:textRule('First name' , 1 , 50),
    lastName:textRule('Last name' , 1 , 50),
    email:emailRule('Email'),
    password:passwordRule('Password')
})

export const resetSchema = yup.object({
    newPassword:passwordRule('New password'),
    confirmPassword:yup.string().required('Confirm password is required').oneOf([yup.ref('newPassword')] , 'Confirm password must match the new password')
})

export const forgotSchema = emailRule('Email');
