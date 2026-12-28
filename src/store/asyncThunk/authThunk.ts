import {createAsyncThunk} from '@reduxjs/toolkit'
import {postLogin , postRegister , postForgotPassword , postResetPassword , postVerifyEmail , postResendVerification} from '../../helpers/backend_helper.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import {STAFF_ACCOUNT} from '../../constants/brand.ts'
import type {LoginResult , LoginValues , RegisterValues , User} from '../../interfaces/types.ts'

// a staff account never gets a session here , the login page then shows the way to the staff site
export const loginUser = createAsyncThunk<LoginResult , LoginValues , {rejectValue:string}>('auth/loginUser' , async (values , {rejectWithValue})=>{
    try{
        const data = await postLogin(values);
        if(data.data.user.role!=='student'){
            return rejectWithValue(STAFF_ACCOUNT);
        }
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not log in'));
    }
})

export const registerUser = createAsyncThunk<User , RegisterValues , {rejectValue:string}>('auth/registerUser' , async (values , {rejectWithValue})=>{
    try{
        const data = await postRegister(values);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not create the account'));
    }
})

export const forgotPassword = createAsyncThunk<string , string , {rejectValue:string}>('auth/forgotPassword' , async (email , {rejectWithValue})=>{
    try{
        const data = await postForgotPassword(email);
        return data.message ?? 'reset link sent if the account exists';
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not send the reset link'));
    }
})

export const resetPassword = createAsyncThunk<string , {token:string; newPassword:string} , {rejectValue:string}>('auth/resetPassword' , async (query , {rejectWithValue})=>{
    try{
        const data = await postResetPassword(query.token , query.newPassword);
        return data.message ?? 'password changed';
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not change the password'));
    }
})

export const verifyEmail = createAsyncThunk<string , string , {rejectValue:string}>('auth/verifyEmail' , async (token , {rejectWithValue})=>{
    try{
        const data = await postVerifyEmail(token);
        return data.message ?? 'email verified';
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not verify the email'));
    }
})

export const resendVerification = createAsyncThunk<string , string , {rejectValue:string}>('auth/resendVerification' , async (email , {rejectWithValue})=>{
    try{
        const data = await postResendVerification(email);
        return data.message ?? 'verification link sent';
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not send the link'));
    }
})
