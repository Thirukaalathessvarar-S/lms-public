import {createAsyncThunk} from '@reduxjs/toolkit'
import {getNotifications , getUnreadCount , updateNotificationRead , updateReadAll} from '../../helpers/backend_helper.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import type {EnrollmentQuery , Notification , IdQuery} from '../../interfaces/types.ts'

export const fetchNotifications = createAsyncThunk<{items:Notification[]; total:number} , EnrollmentQuery , {rejectValue:string}>('notification/fetchNotifications' , async (query , {rejectWithValue})=>{
    try{
        const data = await getNotifications(query.skip , query.limit , query.token);
        return {items:data.data , total:data.total ?? 0};
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the notifications'));
    }
})

export const fetchUnreadCount = createAsyncThunk<number , string , {rejectValue:string}>('notification/fetchUnreadCount' , async (token , {rejectWithValue})=>{
    try{
        const data = await getUnreadCount(token);
        return data.data.unreadCount;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the unread count'));
    }
})

export const readNotification = createAsyncThunk<string , IdQuery , {rejectValue:string}>('notification/readNotification' , async (query , {rejectWithValue})=>{
    try{
        await updateNotificationRead(query.id , query.token);
        return query.id;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not mark it read'));
    }
})

export const readAllNotifications = createAsyncThunk<boolean , string , {rejectValue:string}>('notification/readAllNotifications' , async (token , {rejectWithValue})=>{
    try{
        await updateReadAll(token);
        return true;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not mark them read'));
    }
})
