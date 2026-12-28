import {createAsyncThunk} from '@reduxjs/toolkit'
import {getSampleDatabases , getStorageText} from '../../helpers/backend_helper.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import {runProgram , runSql , csvToTable} from '../../utils/codeRunner.ts'
import type {RootState} from '../store.ts'
import type {DatasetTable , CodeRun , CodeRunQuery} from '../../interfaces/types.ts'

export const fetchSampleDatabases = createAsyncThunk<DatasetTable[] , string , {rejectValue:string}>('code/fetchSampleDatabases' , async (token , {rejectWithValue})=>{
    try{
        const data = await getSampleDatabases(token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the sample databases'));
    }
})

// runs the tests in this browser , a csv table is downloaded from its signed link first
export const runCode = createAsyncThunk<CodeRun , CodeRunQuery , {rejectValue:string; state:RootState}>('code/runCode' , async (query , {rejectWithValue , getState})=>{
    try{
        if(query.language!=='sql'){
            const tests = await runProgram(query.language , query.code , query.testCases ?? []);
            return {passedTests:tests.map((test)=>test.isPassed) , tests , rows:[] , columns:[] , error:''};
        }
        const table = query.csvUrl ? csvToTable(await getStorageText(query.csvUrl)) : getState().code.samples.find((sample)=>sample.name===query.sampleDatabase);
        if(!table){
            return rejectWithValue('the sample database is not loaded yet');
        }
        const result = await runSql(query.code , table , query.expectedRows ?? [] , query.isOrderImportant ?? false);
        return {passedTests:[result.isPassed] , tests:[] , rows:result.rows , columns:result.columns , error:result.error};
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not run the code'));
    }
})

