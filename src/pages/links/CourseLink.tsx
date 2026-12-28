import {useEffect} from 'react'
import {Navigate , useLocation} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchCourse} from '../../store/asyncThunk/courseThunk.ts'
import {loginPath} from '../../utils/links.ts'
import {Loader} from '../../components/common/Loader.tsx'
import {ErrorState} from '../../components/common/ErrorState.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import type {CoursePanelProps} from '../../interfaces/types.ts'

// a link with the id of a course : students of the course go to learn , all others to its page
export function CourseLink({courseId} : CoursePanelProps){
    const dispatch = useDispatch<AppDispatch>();
    const {pathname} = useLocation();
    const token = useSelector((state:RootState)=>state.auth.accessToken);
    const {detail , error} = useSelector((state:RootState)=>state.course);
    const {items , loading} = useSelector((state:RootState)=>state.enrollment);

    useEffect(()=>{
        if(!token){
            return;
        }
        const request = dispatch(fetchCourse({id:courseId , token}));
        return ()=>{
            request.abort();
        };
    },[courseId , token])

    if(!token){
        return <Navigate to={loginPath(pathname)} replace={true}></Navigate>
    }
    if(items.some((item)=>item.courseId===courseId && item.status!=='cancelled' && item.status!=='expired')){
        return <Navigate to={`/learn/${courseId}`} replace={true}></Navigate>
    }
    if(detail?.id===courseId && !loading){
        return <Navigate to={`/courses/${detail.slug}`} replace={true}></Navigate>
    }
    if(error!==''){
        return <div className="container page"><ErrorState message={error==='Course not found' ? 'This course is not available' : error}><LinkButton to="/courses" label="Browse courses"></LinkButton></ErrorState></div>
    }
    return <div className="container page"><Loader kind="page"></Loader></div>
}
