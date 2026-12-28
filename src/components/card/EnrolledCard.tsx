import {formatDate} from '../../utils/format.ts'
import {CourseCover} from '../common/CourseCover.tsx'
import {ProgressBar} from '../common/ProgressBar.tsx'
import {StatusBadge} from '../common/StatusBadge.tsx'
import {RowMenu} from '../common/RowMenu.tsx'
import {LinkButton} from '../common/LinkButton.tsx'
import type {EnrolledCardProps} from '../../interfaces/types.ts'

export function EnrolledCard({enrollment , course , onLeave} : EnrolledCardProps){
    const isOpen = enrollment.status==='active' || enrollment.status==='completed';
    const title = course===null ? 'Course not available' : course?.title ?? 'Loading';
    const canLeave = enrollment.status==='active' && enrollment.type==='free';

    return(
        <div className="w-[32%] max-xl:w-[49%] max-sm:w-[100%] flex flex-col gap-[12px]">
            <CourseCover title={title} category={course?.category ?? ''} url={course?.thumbnailUrl} isPlain={true}></CourseCover>
            <div className="flex justify-between items-center gap-[8px]">
                <StatusBadge status={enrollment.status}></StatusBadge>
                <RowMenu title="More for this course" actions={canLeave ? [{label:'Leave course' , icon:'fa-solid fa-right-from-bracket' , onPick:onLeave}] : []}></RowMenu>
            </div>
            <p className="card-title line-clamp-2">{title}</p>
            <ProgressBar percent={enrollment.progressPercent}></ProgressBar>
            {enrollment.completedAt && <p className="small-text">Completed on {formatDate(enrollment.completedAt)}</p>}
            {!enrollment.completedAt && enrollment.expiresAt && <p className="small-text">Open until {formatDate(enrollment.expiresAt)}</p>}
            {course!==null && <div className="mt-auto">{isOpen ? <LinkButton to={`/learn/${enrollment.courseId}`} label={enrollment.status==='completed' ? 'Open the course' : 'Continue'} variant="btn btn-small"></LinkButton> : course && <LinkButton to={`/courses/${course.slug}`} label="Course page" variant="btn-quiet btn-small"></LinkButton>}</div>}
        </div>
    )
}
