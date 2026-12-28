import {createAsyncThunk} from '@reduxjs/toolkit'
import {getMyBatch} from '../../helpers/backend_helper.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import type {Batch , IdQuery , ApiError} from '../../interfaces/types.ts'

export const fetchMyBatch = createAsyncThunk<Batch | null , IdQuery , {rejectValue:string}>('batch/fetchMyBatch' , async (query , {rejectWithValue})=>{
    try{
        const data = await getMyBatch(query.id , query.token);
        return data.data ?? null;
    }
    catch(err){
        if((err as ApiError).response?.status===404){
            return null;      // not in a batch yet , that is not an error
        }
        return rejectWithValue(errorMessage(err , 'could not load your batch'));
    }
})

