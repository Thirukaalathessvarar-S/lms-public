import {Link} from 'react-router'
import {countWord , formatLength , formatPrice , levelWord} from '../../utils/format.ts'
import {Avatar} from '../common/Avatar.tsx'
import {CourseCover} from '../common/CourseCover.tsx'
import {Rating} from '../common/Rating.tsx'
import type {CourseCardProps} from '../../interfaces/types.ts'

export function ShowcaseCard({course , aos} : CourseCardProps){
    return(
        <div data-aos={aos} data-aos-offset={100} data-aos-duration={1000} data-aos-once={true} className="showcase-card">
            <Link to={`/courses/${course.slug}`} className="group flex flex-col gap-[10px] w-[100%]">
                <CourseCover title={course.title} category={course.category} url={course.thumbnailUrl} isPlain={true}></CourseCover>
                <Rating average={course.ratingAverage} count={course.ratingCount}></Rating>
                <p className="card-title line-clamp-2 group-hover:underline underline-offset-4">{course.title}</p>
                <p className="small-text">{levelWord(course.level)}, {countWord(course.lessonCount , 'lesson')}{course.totalDurationSeconds > 0 && `, ${formatLength(course.totalDurationSeconds)}`}</p>
                <p className="line-clamp-2 wrap-anywhere">{course.description}</p>
                <div className="flex items-center gap-[10px]">
                    <Avatar name={course.teacher.name} url={course.teacher.avatarUrl}></Avatar>
                    <p className="small-text truncate">by <span className="label">{course.teacher.name}</span> in <span className="label capitalize">{course.category}</span></p>
                </div>
                <div className="showcase-price">
                    <span className="card-title">{formatPrice(course.price)}</span>
                    <span className="label underline underline-offset-4">Learn more</span>
                </div>
            </Link>
        </div>
    )
}
