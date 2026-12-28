import {Link} from 'react-router'
import {countWord , formatLength , formatPrice , levelWord} from '../../utils/format.ts'
import {CourseCover} from '../common/CourseCover.tsx'
import {Rating} from '../common/Rating.tsx'
import type {CourseCardProps} from '../../interfaces/types.ts'

export function CourseCard({course , aos} : CourseCardProps){
    return(
        <div data-aos={aos} data-aos-offset={100} data-aos-duration={1000} data-aos-once={true} className="card-cell">
            <Link to={`/courses/${course.slug}`} className="group flex flex-col gap-[14px]">
                <CourseCover title={course.title} category={course.category} url={course.thumbnailUrl} isPlain={true}></CourseCover>
                <div className="flex flex-col gap-[6px]">
                    <p className="card-title line-clamp-2 group-hover:underline underline-offset-4">{course.title}</p>
                    <p className="small-text truncate">{course.teacher.name}</p>
                    <Rating average={course.ratingAverage} count={course.ratingCount}></Rating>
                    <p className="small-text">{levelWord(course.level)}, {countWord(course.lessonCount , 'lesson')}{course.totalDurationSeconds > 0 && `, ${formatLength(course.totalDurationSeconds)}`}</p>
                    <p className="card-title">{formatPrice(course.price)}</p>
                </div>
            </Link>
        </div>
    )
}
