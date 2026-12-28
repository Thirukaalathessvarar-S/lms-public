import {createSlice} from '@reduxjs/toolkit'
import {fetchSampleDatabases , runCode} from '../../asyncThunk/codeThunk.ts'
import type {CodeState} from '../../../interfaces/types.ts'

const initialState: CodeState = {
    samples:[],
    runs:{},
    runningKey:'',
    error:''
}

const codeSlice = createSlice({
    name:'code',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchSampleDatabases.fulfilled , (state , action)=>{
                state.samples = action.payload;
            })
            .addCase(fetchSampleDatabases.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;
                }
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(runCode.pending , (state , action)=>{
                state.runningKey = action.meta.arg.key;
                state.error = '';
            })
            .addCase(runCode.fulfilled , (state , action)=>{
                state.runningKey = '';
                state.runs[action.meta.arg.key] = action.payload;
            })
            .addCase(runCode.rejected , (state , action)=>{
                state.runningKey = '';
                state.error = action.payload ?? 'something went wrong';
            })
    },
})

export default codeSlice.reducer
