import {Link} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchCourseOutlook} from '../../store/asyncThunk/enrollmentThunk.ts'
import {activeCourseIds} from '../../utils/activeCourses.ts'
import {findComing} from '../../utils/outlook.ts'
import {formatDateTime} from '../../utils/format.ts'
import {ErrorState} from '../../components/common/ErrorState.tsx'

const SHOWN = 6;

export function ComingUp(){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {items , courses , outlooks , outlookError} = useSelector((state:RootState)=>state.enrollment);
    const coming = findComing(outlooks , courses).slice(0 , SHOWN);

    if(coming.length===0 && outlookError===''){
        return null;
    }
    return(
        <section id="coming-up">
            <h2 className="mb-[16px]">Coming Up</h2>
            {outlookError!=='' && <ErrorState message={outlookError} onRetry={()=>dispatch(fetchCourseOutlook({ids:activeCourseIds(items) , token}))}></ErrorState>}
            <div className="flex flex-wrap justify-between gap-y-[12px]">
                {coming.map((item)=>(
                    <Link key={item.id} to={item.to} className={coming.length===1 ? 'w-[100%] row-card row-card-nowrap' : 'w-[49%] max-lg:w-[100%] row-card row-card-nowrap'}>
                        <span className="icon-box"><i className={item.icon}></i></span>
                        <span className="flex-1 overflow-hidden"><span className="block card-title truncate">{item.title}</span><span className="block small-text truncate">{item.courseTitle}</span></span>
                        <span className="label text-right">{item.word}<span className="block small-text">{formatDateTime(item.at)}</span></span>
                    </Link>
                ))}
            </div>
        </section>
    )
}
