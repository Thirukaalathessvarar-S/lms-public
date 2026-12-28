import {useEffect} from 'react'
import toast from 'react-hot-toast'
import {useSearchParams} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../store/store.ts'
import {fetchNotifications , readAllNotifications} from '../store/asyncThunk/notificationThunk.ts'
import usePageTitle from '../hooks/UsePageTitle.ts'
import {NewsRow} from '../components/card/NewsRow.tsx'
import {Pagination} from '../components/common/Pagination.tsx'
import {Loader} from '../components/common/Loader.tsx'
import {ErrorState} from '../components/common/ErrorState.tsx'
import {EmptyState} from '../components/common/EmptyState.tsx'
import {Button} from '../components/common/Button.tsx'

const PAGE_SIZE = 20;

export function Notifications(){
    usePageTitle('Notifications');
    const dispatch = useDispatch<AppDispatch>();
    const [searchParams , setSearchParams] = useSearchParams();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {items , total , unreadCount , loading , error} = useSelector((state:RootState)=>state.notification);
    const page = Math.max(1 , Number(searchParams.get('page')) || 1);
    const query = {skip:(page - 1) * PAGE_SIZE , limit:PAGE_SIZE , token};

    useEffect(()=>{
        const request = dispatch(fetchNotifications(query));
        return ()=>{
            request.abort();
        };
    },[page , token])

    async function handleReadAll(){
        try{
            await dispatch(readAllNotifications(token)).unwrap();
            toast.success('all marked as read');
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'could not mark them as read');
        }
    }

    return(
        <section id="notifications" className="flex flex-col gap-[24px]">
            <div className="flex flex-wrap justify-between items-center gap-[12px]"><h1>Notifications</h1>{unreadCount > 0 && <Button label="Mark all as read" icon="fa-solid fa-check-double" variant="btn-quiet" onClick={handleReadAll}></Button>}</div>
            {loading && <Loader kind="rows" count={5}></Loader>}
            {!loading && error!=='' && <ErrorState message={error} onRetry={()=>dispatch(fetchNotifications(query))}></ErrorState>}
            {!loading && error==='' && items.length===0 && <EmptyState icon="fa-solid fa-bell" title="Nothing New" text="Answers, marks and class times show up here."></EmptyState>}
            {!loading && error==='' && items.length > 0 && <div className="flex flex-col gap-[10px]">{items.map((item)=><NewsRow key={item.id} notification={item}></NewsRow>)}</div>}
            {!loading && error==='' && <Pagination currentPage={page} pageSize={PAGE_SIZE} total={total} onPage={(next)=>setSearchParams({page:String(next)})}></Pagination>}
        </section>
    )
}
