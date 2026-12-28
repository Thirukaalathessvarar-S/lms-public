import {useEffect} from 'react'
import toast from 'react-hot-toast'
import {useParams , useSearchParams} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../store/store.ts'
import {fetchMyQuizAttempts , fetchQuiz , fetchQuizAttempt} from '../store/asyncThunk/quizThunk.ts'
import {fetchLesson} from '../store/asyncThunk/lessonThunk.ts'
import {closeAttempt , closeQuiz} from '../store/slice/quiz/quizSlice.ts'
import usePageTitle from '../hooks/UsePageTitle.ts'
import {FocusHead} from '../components/navigation/FocusHead.tsx'
import {Loader} from '../components/common/Loader.tsx'
import {ErrorState} from '../components/common/ErrorState.tsx'
import {LinkButton} from '../components/common/LinkButton.tsx'
import {QuizIntro} from './quiz/QuizIntro.tsx'
import {QuizRun} from './quiz/QuizRun.tsx'
import {QuizResult} from './quiz/QuizResult.tsx'

export function Quiz(){
    const {quizId = ''} = useParams();
    const [searchParams , setSearchParams] = useSearchParams();
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {detail , attempt , error} = useSelector((state:RootState)=>state.quiz);
    const lesson = useSelector((state:RootState)=>state.lesson.detail);
    const attemptId = searchParams.get('attempt') ?? '';
    const isReady = detail?.id===quizId;
    const courseId = lesson && lesson.id===detail?.lessonId ? lesson.courseId : '';
    const exitTo = courseId ? `/learn/${courseId}?lesson=${detail?.lessonId}` : '/my-courses';
    const exitLabel = courseId ? 'Back to the lesson' : 'My courses';
    usePageTitle(isReady ? detail.title : 'Quiz');

    useEffect(()=>{
        dispatch(closeQuiz());
        const requests = [dispatch(fetchQuiz({id:quizId , token})) , dispatch(fetchMyQuizAttempts({id:quizId , token}))];
        return ()=>{
            requests.forEach((request)=>request.abort());
        };
    },[quizId , token])

    useEffect(()=>{
        if(!isReady){
            return;
        }
        const request = dispatch(fetchLesson({id:detail.lessonId , token}));
        return ()=>{
            request.abort();
        };
    },[isReady , token])

    // an email can point at one try
    useEffect(()=>{
        if(attemptId===''){
            return;
        }
        const request = dispatch(fetchQuizAttempt({id:attemptId , token}));
        return ()=>{
            request.abort();
        };
    },[attemptId , quizId , token])

    async function handleOpen(id:string){
        try{
            await dispatch(fetchQuizAttempt({id , token})).unwrap();
            window.scrollTo(0 , 0);
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'could not open the try');
        }
    }

    function handleClose(){
        setSearchParams({} , {replace:true});
        dispatch(closeAttempt());
    }

    if(!isReady){
        return(
            <>
                <FocusHead title="Quiz" exitTo={exitTo} exitLabel={exitLabel}></FocusHead>
                <div className="container page">{error!=='' ? <ErrorState message={error}><LinkButton to="/my-courses" label="My courses"></LinkButton></ErrorState> : <Loader kind="page"></Loader>}</div>
            </>
        )
    }
    if(attempt?.status==='in_progress' && attempt.questions){
        return <QuizRun key={attempt.id} attempt={attempt} courseId={courseId}></QuizRun>
    }
    return(
        <>
            <FocusHead title={detail.title} exitTo={exitTo} exitLabel={exitLabel}></FocusHead>
            <main className="container page">
                {attempt ? <QuizResult exitTo={exitTo} exitLabel={exitLabel} onClose={handleClose}></QuizResult> : <QuizIntro quiz={detail} onOpen={handleOpen}></QuizIntro>}
            </main>
        </>
    )
}
