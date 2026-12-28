import toast from 'react-hot-toast'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {openExamFile} from '../../store/asyncThunk/examThunk.ts'
import {ResultSummary} from '../../components/card/ResultSummary.tsx'
import {ResultCard} from '../../components/card/ResultCard.tsx'
import {EmptyState} from '../../components/common/EmptyState.tsx'
import {Button} from '../../components/common/Button.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import type {AttemptResultProps , StoredFile} from '../../interfaces/types.ts'

export function ExamResult({exitTo , exitLabel , onClose} : AttemptResultProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const attempt = useSelector((state:RootState)=>state.exam.attempt);

    async function handleFile(id:string , file:StoredFile){
        try{
            await dispatch(openExamFile({id , file , token})).unwrap();
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'could not open the file');
        }
    }

    if(!attempt){
        return null;
    }
    if(attempt.status!=='published'){
        return <EmptyState icon="fa-solid fa-paper-plane" title="Your Exam Is Handed In" text="Your teacher checks it now. You get a notification when the result is out."><LinkButton to={exitTo} label={exitLabel}></LinkButton><Button label="All tries" variant="btn-quiet" onClick={onClose}></Button></EmptyState>
    }
    return(
        <div className="w-[78%] max-lg:w-[100%] mx-auto flex flex-col gap-[28px]">
            <h1>Your Result</h1>
            <ResultSummary percent={attempt.scorePercent} passPercent={attempt.passPercent} isPassed={attempt.isPassed} text={attempt.isPassed ? 'Well done, you passed the exam.' : 'It was not enough this time. Read the answers below before you try again.'}>
                <LinkButton to={exitTo} label={exitLabel}></LinkButton>
                <Button label="All tries" variant="btn-quiet" onClick={onClose}></Button>
            </ResultSummary>
            {(attempt.results ?? []).map((result , index)=><ResultCard key={result.answerId} result={result} number={index + 1} onFile={handleFile}></ResultCard>)}
        </div>
    )
}
