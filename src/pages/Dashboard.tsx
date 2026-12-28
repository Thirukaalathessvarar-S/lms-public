import {useEffect} from 'react'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../store/store.ts'
import {fetchCourseOutlook , fetchEnrolledCourses , fetchMyEnrollments} from '../store/asyncThunk/enrollmentThunk.ts'
import {fetchMyCertificates} from '../store/asyncThunk/certificateThunk.ts'
import {fetchNotifications} from '../store/asyncThunk/notificationThunk.ts'
import {activeCourseIds} from '../utils/activeCourses.ts'
import usePageTitle from '../hooks/UsePageTitle.ts'
import {Loader} from '../components/common/Loader.tsx'
import {ErrorState} from '../components/common/ErrorState.tsx'
import {EmptyState} from '../components/common/EmptyState.tsx'
import {LinkButton} from '../components/common/LinkButton.tsx'
import {WelcomeBanner} from './dashboard/WelcomeBanner.tsx'
import {CourseStats} from './dashboard/CourseStats.tsx'
import {ContinueList} from './dashboard/ContinueList.tsx'
import {ComingUp} from './dashboard/ComingUp.tsx'
import {RecentNews} from './dashboard/RecentNews.tsx'

export function Dashboard(){
    usePageTitle('Home');
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {items , loading , error} = useSelector((state:RootState)=>state.enrollment);
    const idList = activeCourseIds(items).join(',');

    useEffect(()=>{
        const requests = [dispatch(fetchMyEnrollments({skip:0 , limit:50 , token})) , dispatch(fetchMyCertificates({skip:0 , limit:20 , token})) , dispatch(fetchNotifications({skip:0 , limit:5 , token}))];
        return ()=>{
            requests.forEach((request)=>request.abort());
        };
    },[token])

    // titles and the next steps of the courses opened last
    useEffect(()=>{
        if(idList===''){
            return;
        }
        const ids = idList.split(',');
        const requests = [dispatch(fetchEnrolledCourses({ids , token})) , dispatch(fetchCourseOutlook({ids , token}))];
        return ()=>{
            requests.forEach((request)=>request.abort());
        };
    },[idList , token])

    if(loading && items.length===0){
        return <div className="flex flex-col gap-[24px]"><Loader kind="panel"></Loader><Loader kind="rows" count={3}></Loader></div>
    }
    if(error!==''){
        return <ErrorState message={error} onRetry={()=>dispatch(fetchMyEnrollments({skip:0 , limit:50 , token}))}></ErrorState>
    }
    return(
        <div className="flex flex-col gap-[40px]">
            <WelcomeBanner></WelcomeBanner>
            {items.length===0 ?
                <EmptyState icon="fa-solid fa-compass" title="You Have Not Joined a Course Yet" text="Pick one that fits you. Free courses open at once."><LinkButton to="/courses" label="Explore courses"></LinkButton></EmptyState>
                : <>
                    <CourseStats></CourseStats>
                    <ContinueList></ContinueList>
                    <ComingUp></ComingUp>
                </>
            }
            <RecentNews></RecentNews>
        </div>
    )
}
