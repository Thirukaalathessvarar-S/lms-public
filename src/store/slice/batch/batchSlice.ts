import {createSlice} from '@reduxjs/toolkit'
import {fetchMyBatch} from '../../asyncThunk/batchThunk.ts'
import type {BatchState} from '../../../interfaces/types.ts'

const initialState: BatchState = {
    mine:null,
    loading:false,
    error:'',
    saving:false,
    savingId:null
}

const batchSlice = createSlice({
    name:'batch',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchMyBatch.pending , (state)=>{
                state.mine = null;
            })
            .addCase(fetchMyBatch.fulfilled , (state , action)=>{
                state.mine = action.payload;
            })
    },
})

export default batchSlice.reducer
