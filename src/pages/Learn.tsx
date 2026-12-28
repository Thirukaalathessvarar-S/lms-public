import {useEffect} from 'react'
import {useParams , useSearchParams} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../store/store.ts'
import {fetchCourse} from '../store/asyncThunk/courseThunk.ts'
import {fetchLessons} from '../store/asyncThunk/lessonThunk.ts'
import {fetchMyEnrollments} from '../store/asyncThunk/enrollmentThunk.ts'
import {fetchMyCertificates} from '../store/asyncThunk/certificateThunk.ts'
import {findNextLesson} from '../utils/outlook.ts'
import usePageTitle from '../hooks/UsePageTitle.ts'
import {Loader} from '../components/common/Loader.tsx'
import {ErrorState} from '../components/common/ErrorState.tsx'
import {EmptyState} from '../components/common/EmptyState.tsx'
import {LinkButton} from '../components/common/LinkButton.tsx'
import {LearnSide} from './learn/LearnSide.tsx'
import {LessonStage} from './learn/LessonStage.tsx'
import {CourseWork} from './learn/CourseWork.tsx'
import {MyBatch} from './learn/MyBatch.tsx'
import {MyReview} from './learn/MyReview.tsx'

export function Learn(){
    const {courseId = ''} = useParams();
    const [searchParams , setSearchParams] = useSearchParams();
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {detail:course , error:courseError} = useSelector((state:RootState)=>state.course);
    const {items:lessons , loading , error} = useSelector((state:RootState)=>state.lesson);
    const enrollmentState = useSelector((state:RootState)=>state.enrollment);
    const enrollment = enrollmentState.items.find((item)=>item.courseId===courseId);
    const isOut = !enrollmentState.loading && enrollmentState.error==='' && enrollment?.status!=='active' && enrollment?.status!=='completed';
    const isReady = course?.id===courseId && lessons.every((lesson)=>lesson.courseId===undefined || lesson.courseId===courseId);
    const panel = searchParams.get('panel') ?? '';
    const lessonId = searchParams.get('lesson') ?? findNextLesson(lessons)?.id ?? lessons[0]?.id ?? '';
    usePageTitle(isReady ? course?.title ?? '' : 'Learn');

    useEffect(()=>{
        const requests = [dispatch(fetchCourse({id:courseId , token})) , dispatch(fetchLessons({id:courseId , token})) , dispatch(fetchMyEnrollments({skip:0 , limit:50 , token})) , dispatch(fetchMyCertificates({skip:0 , limit:50 , token}))];
        return ()=>{
            requests.forEach((request)=>request.abort());
        };
    },[courseId , token])

    // the first open lesson goes into the address , finishing it then does not jump to the next one
    useEffect(()=>{
        if(isReady && !loading && panel==='' && lessonId!=='' && !searchParams.get('lesson')){
            setSearchParams({lesson:lessonId} , {replace:true});
        }
    },[isReady , loading , panel , lessonId])

    function handlePick(id:string){
        setSearchParams({lesson:id});
        window.scrollTo(0 , 0);
    }

    if(courseError!=='' || (error!=='' && lessons.length===0)){
        return <div className="container page"><ErrorState message={courseError || error}><LinkButton to="/my-courses" label="My courses"></LinkButton></ErrorState></div>
    }
    if(!isReady || (enrollmentState.loading && !enrollment) || (loading && lessons.length===0)){
        return <div className="container page"><Loader kind="page"></Loader></div>
    }
    if(isOut){
        return <div className="container page"><EmptyState icon="fa-solid fa-lock" title={enrollment?.status==='expired' ? 'Your Time in This Course Is Over' : 'You Are Not in This Course'} text="Join it from the course page to open the lessons."><LinkButton to={`/courses/${course?.slug}`} label="Course page"></LinkButton></EmptyState></div>
    }
    return(
        <div className="container page flex max-lg:flex-col justify-between items-start gap-y-[32px]">
            <section id="stage" className="w-[66%] max-lg:w-[100%]">
                {panel==='work' && <CourseWork courseId={courseId}></CourseWork>}
                {panel==='batch' && <MyBatch courseId={courseId}></MyBatch>}
                {panel==='review' && <MyReview courseId={courseId}></MyReview>}
                {panel==='' && lessons.length===0 && <EmptyState icon="fa-solid fa-hourglass-half" title="Lessons Are Being Prepared" text="Your teacher has not added a lesson yet. Look again soon."></EmptyState>}
                {panel==='' && lessonId!=='' && <LessonStage key={lessonId} lessonId={lessonId} onPick={handlePick}></LessonStage>}
            </section>
            <LearnSide lessonId={panel==='' ? lessonId : ''} onPick={handlePick}></LearnSide>
        </div>
    )
}
