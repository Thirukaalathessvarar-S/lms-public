import {createAsyncThunk} from '@reduxjs/toolkit'
import {getMe , updateMe , postChangePassword} from '../../helpers/backend_helper.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import type {User , ProfileBody , PasswordBody} from '../../interfaces/types.ts'

export const fetchMe = createAsyncThunk<User , string , {rejectValue:string}>('user/fetchMe' , async (token , {rejectWithValue})=>{
    try{
        const data = await getMe(token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load your profile'));
    }
})

export const saveProfile = createAsyncThunk<User , {body:ProfileBody; token:string} , {rejectValue:string}>('user/saveProfile' , async (query , {rejectWithValue})=>{
    try{
        const data = await updateMe(query.body , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not save the profile'));
    }
})

export const changePassword = createAsyncThunk<string , {body:PasswordBody; token:string} , {rejectValue:string}>('user/changePassword' , async (query , {rejectWithValue})=>{
    try{
        const data = await postChangePassword(query.body , query.token);
        return data.message ?? 'password changed';
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not change the password'));
    }
})

