import {useRef , useState} from 'react'
import toast from 'react-hot-toast'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchExamAttempt , submitExam} from '../../store/asyncThunk/examThunk.ts'
import useExamAnswers from '../../hooks/UseExamAnswers.ts'
import {FocusHead} from '../../components/navigation/FocusHead.tsx'
import {QuestionStage} from '../../components/form/QuestionStage.tsx'
import type {ExamRunProps} from '../../interfaces/types.ts'

const EARLY = 3000;     // the page hands in a moment before the server closes the try

export function ExamRun({attempt , exitTo} : ExamRunProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {detail , savingIds , failedIds} = useSelector((state:RootState)=>state.exam);
    const {answers , savedIds , setAnswer , addFiles , saveAll} = useExamAnswers(attempt);
    const [isSending , setSending] = useState<boolean>(false);
    const sentRef = useRef<boolean>(false);
    const endsAt = new Date(new Date(attempt.deadlineAt).getTime() - EARLY).toISOString();

    function stateOf(questionId:string){
        if(savingIds.includes(questionId)){
            return 'saving';
        }
        if(failedIds.includes(questionId)){
            return 'failed';
        }
        return savedIds.includes(questionId) ? 'saved' : '';
    }

    // with time left nothing is handed in while an answer is not on the server
    async function handleSubmit(isTimeOver:boolean){
        if(sentRef.current){
            return;
        }
        sentRef.current = true;
        setSending(true);
        const isSaved = await saveAll();
        if(!isSaved && !isTimeOver){
            sentRef.current = false;
            setSending(false);
            toast.error('some answers are not saved yet, check your connection and try again');
            return;
        }
        try{
            await dispatch(submitExam({id:attempt.id , token})).unwrap();
            window.scrollTo(0 , 0);
        }
        catch(err){
            if(isTimeOver){
                dispatch(fetchExamAttempt({id:attempt.id , token}));
                return;
            }
            sentRef.current = false;
            setSending(false);
            toast.error(typeof err==='string' ? err : 'could not hand in the exam');
        }
    }

    function handleEnd(){
        toast('time is over, your saved answers are handed in');
        handleSubmit(true);
    }

    return(
        <>
            <FocusHead title={detail?.title ?? 'Exam'} exitTo={exitTo} exitLabel="Leave, the clock goes on" endsAt={endsAt} onEnd={handleEnd}></FocusHead>
            <main className="container page">
                <QuestionStage questions={attempt.questions ?? []} answers={answers} note="Every answer is saved as you go." isSubmitting={isSending} onAnswer={setAnswer} onFiles={addFiles} onSubmit={()=>handleSubmit(false)} stateOf={stateOf} onRetry={saveAll}></QuestionStage>
            </main>
        </>
    )
}
