import {useEffect} from 'react'
import {useParams} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../store/store.ts'
import {fetchPublicCourse} from '../store/asyncThunk/publicThunk.ts'
import {fetchMyEnrollments} from '../store/asyncThunk/enrollmentThunk.ts'
import {isId} from '../utils/links.ts'
import usePageTitle from '../hooks/UsePageTitle.ts'
import {Loader} from '../components/common/Loader.tsx'
import {ErrorState} from '../components/common/ErrorState.tsx'
import {LinkButton} from '../components/common/LinkButton.tsx'
import {CourseLink} from './links/CourseLink.tsx'
import {CourseHead} from './course/CourseHead.tsx'
import {CourseBody} from './course/CourseBody.tsx'

export function Course(){
    const {slug} = useParams();
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken);
    const {detail , error} = useSelector((state:RootState)=>state.public);
    const isShown = detail?.slug===slug;
    usePageTitle(isShown ? detail?.title ?? '' : 'Course');

    useEffect(()=>{
        if(!slug || isId(slug)){
            return;
        }
        const request = dispatch(fetchPublicCourse(slug));
        return ()=>{
            request.abort();
        };
    },[slug])

    // the enroll button needs to know if the student is already in
    useEffect(()=>{
        if(!token){
            return;
        }
        const request = dispatch(fetchMyEnrollments({skip:0 , limit:50 , token}));
        return ()=>{
            request.abort();
        };
    },[token])

    // emails and notifications link to a course by its id
    if(slug && isId(slug)){
        return <CourseLink courseId={slug}></CourseLink>
    }
    if(error!==''){
        return <div className="container page"><ErrorState message={error==='Course not found' ? 'This course is not available' : error} onRetry={error==='Course not found' ? undefined : ()=>dispatch(fetchPublicCourse(slug ?? ''))}><LinkButton to="/courses" label="Browse courses"></LinkButton></ErrorState></div>
    }
    if(!isShown){
        return <div className="container page"><Loader kind="page"></Loader></div>
    }
    return(
        <>
            <CourseHead></CourseHead>
            <CourseBody></CourseBody>
        </>
    )
}
