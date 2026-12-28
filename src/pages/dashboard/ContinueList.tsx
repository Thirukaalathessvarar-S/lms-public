import {Link} from 'react-router'
import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {activeEnrollments} from '../../utils/activeCourses.ts'
import {findNextLesson} from '../../utils/outlook.ts'
import {CourseCover} from '../../components/common/CourseCover.tsx'
import {ProgressBar} from '../../components/common/ProgressBar.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'

export function ContinueList(){
    const {items , courses , outlooks} = useSelector((state:RootState)=>state.enrollment);
    const active = activeEnrollments(items);

    if(active.length===0){
        return null;
    }
    return(
        <section id="continue">
            <div className="flex flex-wrap justify-between items-center gap-[12px] mb-[16px]"><h2>Keep Going</h2><LinkButton to="/my-courses" label="All my courses" variant="btn-text"></LinkButton></div>
            <div className="flex flex-wrap justify-between gap-y-[24px]">
                {active.map((enrollment)=>{
                    const course = courses[enrollment.courseId];
                    const next = findNextLesson(outlooks.find((outlook)=>outlook.courseId===enrollment.courseId)?.lessons ?? []);
                    return(
                        <Link key={enrollment.id} to={`/learn/${enrollment.courseId}`} className={active.length===1 ? 'w-[100%] group flex max-sm:flex-col items-center max-sm:items-stretch gap-[24px] max-sm:gap-[16px]' : 'w-[48%] max-xl:w-[100%] group flex max-sm:flex-col gap-[16px]'}>
                            <div className={active.length===1 ? 'w-[30%] max-md:w-[38%] max-sm:w-[100%]' : 'w-[38%] max-sm:w-[100%]'}><CourseCover title={course?.title ?? 'Course'} category={course?.category ?? ''} url={course?.thumbnailUrl} isPlain={true}></CourseCover></div>
                            <div className="flex-1 flex flex-col justify-center gap-[6px] overflow-hidden">
                                <p className="card-title line-clamp-2 group-hover:underline underline-offset-4">{course===null ? 'Course not available' : course?.title ?? 'Loading'}</p>
                                {next && <p className="small-text truncate">Next: {next.title}</p>}
                                <ProgressBar percent={enrollment.progressPercent}></ProgressBar>
                            </div>
                        </Link>
                    )
                })}
            </div>
        </section>
    )
}
