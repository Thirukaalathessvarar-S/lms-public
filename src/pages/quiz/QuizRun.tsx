import {useRef} from 'react'
import toast from 'react-hot-toast'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {submitQuiz} from '../../store/asyncThunk/quizThunk.ts'
import {keepAnswer} from '../../store/slice/quiz/quizSlice.ts'
import {FocusHead} from '../../components/navigation/FocusHead.tsx'
import {QuestionStage} from '../../components/form/QuestionStage.tsx'
import {EmptyState} from '../../components/common/EmptyState.tsx'
import type {QuizRunProps} from '../../interfaces/types.ts'

const noAnswers = {};

export function QuizRun({attempt , courseId} : QuizRunProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {detail , saving} = useSelector((state:RootState)=>state.quiz);
    const answers = useSelector((state:RootState)=>state.quiz.drafts[attempt.id]) ?? noAnswers;
    const sentRef = useRef<boolean>(false);
    const questions = attempt.questions ?? [];
    const limit = detail?.timeLimitSeconds;
    const endsAt = limit ? new Date(new Date(attempt.startedAt).getTime() + limit * 1000).toISOString() : undefined;

    async function handleSubmit(){
        if(sentRef.current){
            return;
        }
        sentRef.current = true;
        try{
            await dispatch(submitQuiz({attemptId:attempt.id , courseId , answers:questions.map((question)=>({questionId:question.id , answer:answers[question.id] ?? null})) , token})).unwrap();
            window.scrollTo(0 , 0);
        }
        catch(err){
            sentRef.current = false;
            toast.error(typeof err==='string' ? err : 'could not hand in the quiz');
        }
    }

    function handleEnd(){
        toast('time is over, your answers are handed in');
        handleSubmit();
    }

    return(
        <>
            <FocusHead title={detail?.title ?? 'Quiz'} exitTo={courseId ? `/learn/${courseId}?lesson=${detail?.lessonId}` : '/my-courses'} exitLabel="Leave and go on later" endsAt={endsAt} onEnd={handleEnd}></FocusHead>
            <main className="container page">
                {questions.length===0 ? <EmptyState icon="fa-solid fa-list-check" title="No Question Yet" text="Your teacher has not added a question to this quiz."></EmptyState> : <QuestionStage questions={questions} answers={answers} note="Your answers are kept on this device until you hand in." isSubmitting={saving} onAnswer={(questionId , answer)=>dispatch(keepAnswer({attemptId:attempt.id , questionId , answer}))} onSubmit={handleSubmit}></QuestionStage>}
            </main>
        </>
    )
}
