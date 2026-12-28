import {useEffect , useState} from 'react'
import toast from 'react-hot-toast'
import {useSearchParams} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../store/store.ts'
import {cancelEnrollment , fetchEnrolledCourses , fetchMyEnrollments} from '../store/asyncThunk/enrollmentThunk.ts'
import usePageTitle from '../hooks/UsePageTitle.ts'
import {EnrolledCard} from '../components/card/EnrolledCard.tsx'
import {ConfirmModal} from '../components/modal/ConfirmModal.tsx'
import {Tabs} from '../components/common/Tabs.tsx'
import {Pagination} from '../components/common/Pagination.tsx'
import {Loader} from '../components/common/Loader.tsx'
import {ErrorState} from '../components/common/ErrorState.tsx'
import {EmptyState} from '../components/common/EmptyState.tsx'
import {LinkButton} from '../components/common/LinkButton.tsx'
import type {Enrollment} from '../interfaces/types.ts'

const PAGE_SIZE = 12;

export function MyCourses(){
    usePageTitle('My courses');
    const dispatch = useDispatch<AppDispatch>();
    const [searchParams , setSearchParams] = useSearchParams();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {items , total , courses , loading , error} = useSelector((state:RootState)=>state.enrollment);
    const [tab , setTab] = useState<string>('all');
    const [leaving , setLeaving] = useState<Enrollment | null>(null);
    const page = Math.max(1 , Number(searchParams.get('page')) || 1);
    const query = {skip:(page - 1) * PAGE_SIZE , limit:PAGE_SIZE , token};
    const idList = items.map((item)=>item.courseId).join(',');

    // the api has no status filter , the tabs sort what is on this page
    const groups: {[id:string]:Enrollment[]} = {
        all:items,
        active:items.filter((item)=>item.status==='active'),
        completed:items.filter((item)=>item.status==='completed'),
        ended:items.filter((item)=>item.status==='cancelled' || item.status==='expired')
    };
    const shown = groups[tab];

    useEffect(()=>{
        const request = dispatch(fetchMyEnrollments(query));
        return ()=>{
            request.abort();
        };
    },[page , token])

    useEffect(()=>{
        if(loading || idList===''){
            return;
        }
        const request = dispatch(fetchEnrolledCourses({ids:idList.split(',') , token}));
        return ()=>{
            request.abort();
        };
    },[idList , loading , token])

    async function handleLeave(enrollment:Enrollment){
        try{
            await dispatch(cancelEnrollment({id:enrollment.id , token})).unwrap();
            toast.success('you have left the course');
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'could not leave the course');
        }
    }

    return(
        <section id="my-courses" className="flex flex-col gap-[24px]">
            <div className="flex flex-wrap justify-between items-center gap-[12px]"><h1>My Courses</h1><LinkButton to="/courses" label="Find a course" icon="fa-solid fa-compass" variant="btn-quiet"></LinkButton></div>
            {loading && <Loader kind="cards" count={6}></Loader>}
            {!loading && error!=='' && <ErrorState message={error} onRetry={()=>dispatch(fetchMyEnrollments(query))}></ErrorState>}
            {!loading && error==='' && total===0 && <EmptyState icon="fa-solid fa-book-open" title="No Course Yet" text="The courses you join show up here with your progress."><LinkButton to="/courses" label="Explore courses"></LinkButton></EmptyState>}
            {!loading && error==='' && total > 0 &&
                <>
                    <Tabs items={[{id:'all' , label:'All' , count:groups.all.length} , {id:'active' , label:'Active' , count:groups.active.length} , {id:'completed' , label:'Completed' , count:groups.completed.length} , {id:'ended' , label:'Ended' , count:groups.ended.length}]} activeId={tab} onPick={setTab}></Tabs>
                    {total > PAGE_SIZE && <p className="small-text">The tabs count the courses on this page.</p>}
                    {shown.length===0 && <EmptyState icon="fa-solid fa-book-open" title={`No ${levelTitle(tab)} Course Here`} text="Look in another tab or find something new."><LinkButton to="/courses" label="Explore courses" variant="btn-quiet"></LinkButton></EmptyState>}
                    <div className="card-row">{shown.map((enrollment)=><EnrolledCard key={enrollment.id} enrollment={enrollment} course={courses[enrollment.courseId]} onLeave={()=>setLeaving(enrollment)}></EnrolledCard>)}</div>
                    <Pagination currentPage={page} pageSize={PAGE_SIZE} total={total} onPage={(next)=>setSearchParams({page:String(next)})}></Pagination>
                </>
            }
            {leaving && <ConfirmModal icon="fa-right-from-bracket" title="Leave This Course?" text="Your lessons close at once. You can join a free course again later." label="Leave course" variant="btn-danger" action={()=>handleLeave(leaving)} onClose={()=>setLeaving(null)}></ConfirmModal>}
        </section>
    )
}

function levelTitle(tab:string){
    return tab.charAt(0).toUpperCase() + tab.slice(1);
}
