import {useEffect} from 'react'
import toast from 'react-hot-toast'
import {useParams , useSearchParams} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../store/store.ts'
import {fetchExam , fetchExamAttempt , fetchMyExamAttempts , findExamCourse} from '../store/asyncThunk/examThunk.ts'
import {closeExam , closeExamAttempt} from '../store/slice/exam/examSlice.ts'
import usePageTitle from '../hooks/UsePageTitle.ts'
import {FocusHead} from '../components/navigation/FocusHead.tsx'
import {Loader} from '../components/common/Loader.tsx'
import {ErrorState} from '../components/common/ErrorState.tsx'
import {LinkButton} from '../components/common/LinkButton.tsx'
import {ExamIntro} from './exam/ExamIntro.tsx'
import {ExamRun} from './exam/ExamRun.tsx'
import {ExamResult} from './exam/ExamResult.tsx'

export function Exam(){
    const {examId = ''} = useParams();
    const [searchParams , setSearchParams] = useSearchParams();
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {detail , attempt , error , courseId:foundId} = useSelector((state:RootState)=>state.exam);
    const attemptId = searchParams.get('attempt') ?? '';
    const givenId = searchParams.get('courseId') ?? '';
    const courseId = givenId || foundId;
    const isReady = detail?.id===examId;
    const exitTo = courseId ? `/learn/${courseId}?panel=work` : '/my-courses';
    const exitLabel = courseId ? 'Back to the course' : 'My courses';
    usePageTitle(isReady ? detail.title : 'Exam');

    useEffect(()=>{
        dispatch(closeExam());
        const requests = [dispatch(fetchExam({id:examId , token})) , dispatch(fetchMyExamAttempts({id:examId , token}))];
        return ()=>{
            requests.forEach((request)=>request.abort());
        };
    },[examId , token])

    // the exam does not say its course , a link from an email has no course either
    useEffect(()=>{
        if(givenId!==''){
            return;
        }
        const request = dispatch(findExamCourse({id:examId , token}));
        return ()=>{
            request.abort();
        };
    },[examId , givenId , token])

    useEffect(()=>{
        if(attemptId===''){
            return;
        }
        const request = dispatch(fetchExamAttempt({id:attemptId , token}));
        return ()=>{
            request.abort();
        };
    },[attemptId , examId , token])

    async function handleOpen(id:string){
        try{
            await dispatch(fetchExamAttempt({id , token})).unwrap();
            window.scrollTo(0 , 0);
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'could not open the try');
        }
    }

    // the exam loads again , a new try or a new state may be there now
    function handleClose(){
        setSearchParams(courseId ? {courseId} : {} , {replace:true});
        dispatch(closeExamAttempt());
        dispatch(fetchExam({id:examId , token}));
        dispatch(fetchMyExamAttempts({id:examId , token}));
    }

    if(!isReady){
        return(
            <>
                <FocusHead title="Exam" exitTo={exitTo} exitLabel={exitLabel}></FocusHead>
                <div className="container page">{error!=='' ? <ErrorState message={error}><LinkButton to="/my-courses" label="My courses"></LinkButton></ErrorState> : <Loader kind="page"></Loader>}</div>
            </>
        )
    }
    if(attempt?.status==='in_progress' && attempt.questions){
        return <ExamRun key={attempt.id} attempt={attempt} exitTo={exitTo}></ExamRun>
    }
    return(
        <>
            <FocusHead title={detail.title} exitTo={exitTo} exitLabel={exitLabel}></FocusHead>
            <main className="container page">
                {attempt ? <ExamResult exitTo={exitTo} exitLabel={exitLabel} onClose={handleClose}></ExamResult> : <ExamIntro exam={detail} courseId={courseId} exitTo={exitTo} onOpen={handleOpen}></ExamIntro>}
            </main>
        </>
    )
}
