import {useEffect , useState} from 'react'
import toast from 'react-hot-toast'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchSampleDatabases , runCode} from '../../store/asyncThunk/codeThunk.ts'
import {CodeEditor} from '../common/CodeEditor.tsx'
import {Button} from '../common/Button.tsx'
import {CodeResult} from './CodeResult.tsx'
import type {AnswerFieldProps} from '../../interfaces/types.ts'

export function CodeAnswer({question , answer , onAnswer} : AnswerFieldProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {runs , runningKey , samples} = useSelector((state:RootState)=>state.code);
    const {settings} = question;
    const [code , setCode] = useState<string>(answer?.code ?? settings.starterCode ?? '');
    const [ranCode , setRanCode] = useState<string | null>(null);
    const run = runs[question.id];
    const isRunning = runningKey===question.id;
    const sample = samples.find((item)=>item.name===settings.sampleDatabase);
    const needsSample = settings.language==='sql' && !!settings.sampleDatabase && samples.length===0;

    useEffect(()=>{
        if(needsSample){
            dispatch(fetchSampleDatabases(token));
        }
    },[needsSample , token])

    // a change makes the last test run old , so it no longer counts
    function handleCode(value:string){
        setCode(value);
        onAnswer({code:value , passedTests:ranCode===value && run ? run.passedTests : []});
    }

    async function handleRun(){
        try{
            const result = await dispatch(runCode({key:question.id , language:settings.language ?? 'python' , code , testCases:settings.testCases , sampleDatabase:settings.sampleDatabase , csvUrl:settings.csvUrl , expectedRows:settings.expectedRows , isOrderImportant:settings.isOrderImportant})).unwrap();
            setRanCode(code);
            onAnswer({code , passedTests:result.passedTests});
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'could not run the code');
        }
    }

    function helpText(){
        if(settings.language==='sql'){
            return settings.csvUrl ? 'Write one query. The table is called data.' : `Write one query on the table ${settings.sampleDatabase}${sample ? ` (${sample.columns.join(', ')})` : ''}.`;
        }
        return settings.language==='python' ? 'Python. Read the input with input() and print the answer.' : 'JavaScript. The input is in the variable input. Print the answer with console.log.';
    }

    return(
        <div className="flex flex-col gap-[12px]">
            <p className="small-text">{helpText()}</p>
            <CodeEditor label="Your code" name={question.id} value={code} onChange={handleCode}></CodeEditor>
            <div className="flex flex-wrap justify-between items-center gap-[12px]">
                <p className="small-text">{isRunning && settings.language==='python' ? 'Getting Python ready, the first run takes a moment' : ranCode!==code && answer?.passedTests?.length===0 ? 'Run the tests, only the last run counts' : ''}</p>
                <Button label="Run the tests" icon="fa-solid fa-play" variant="btn-secondary btn-small" isLoading={isRunning} onClick={handleRun}></Button>
            </div>
            {run && ranCode===code && <CodeResult run={run} isSql={settings.language==='sql'}></CodeResult>}
        </div>
    )
}
