import {createSlice} from '@reduxjs/toolkit'
import {fetchNotifications , fetchUnreadCount , readNotification , readAllNotifications} from '../../asyncThunk/notificationThunk.ts'
import type {NotificationState} from '../../../interfaces/types.ts'

const initialState: NotificationState = {
    items:[],
    total:0,
    unreadCount:0,
    loading:true,
    error:''
}

const notificationSlice = createSlice({
    name:'notification',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchNotifications.pending , (state)=>{
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchNotifications.fulfilled , (state , action)=>{
                state.loading = false;
                state.items = action.payload.items;
                state.total = action.payload.total;
            })
            .addCase(fetchNotifications.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(fetchUnreadCount.fulfilled , (state , action)=>{
                state.unreadCount = action.payload;
            })
            // the sidebar count follows the list
            .addCase(readNotification.fulfilled , (state , action)=>{
                const item = state.items.find((notification)=>notification.id===action.payload);
                if(item && !item.readAt){
                    item.readAt = new Date().toISOString();
                    state.unreadCount = Math.max(0 , state.unreadCount - 1);
                }
            })
            .addCase(readAllNotifications.fulfilled , (state)=>{
                state.items = state.items.map((item)=>({...item , readAt:item.readAt ?? new Date().toISOString()}));
                state.unreadCount = 0;
            })
    },
})

export default notificationSlice.reducer
