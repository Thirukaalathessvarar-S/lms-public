import {appLink} from '../../utils/links.ts'
import {countWord , formatLength , formatPrice , levelWord} from '../../utils/format.ts'
import {Avatar} from '../common/Avatar.tsx'
import {CourseCover} from '../common/CourseCover.tsx'
import {Rating} from '../common/Rating.tsx'
import {PriceNote} from '../common/PriceNote.tsx'
import type {CourseCardProps} from '../../interfaces/types.ts'

export function ShowcaseCard({course , aos} : CourseCardProps){
    return(
        <div data-aos={aos} data-aos-offset={100} data-aos-duration={1000} data-aos-once={true} className="showcase-card">
            <a href={appLink(`/courses/${course.slug}`)} className="group flex flex-col gap-[10px] w-[100%]">
                <CourseCover title={course.title} category={course.category} url={course.thumbnailUrl} isPlain={true}></CourseCover>
                <Rating average={course.ratingAverage} count={course.ratingCount}></Rating>
                <h3 className="line-clamp-2 group-hover:underline underline-offset-4">{course.title}</h3>
                <p className="small-text flex flex-wrap items-center gap-x-[16px]">
                    <span><i className="fa-solid fa-signal"></i> {levelWord(course.level)}</span>
                    <span><i className="fa-solid fa-book-open"></i> {countWord(course.lessonCount , 'lesson')}</span>
                    {course.totalDurationSeconds > 0 && <span><i className="fa-solid fa-clock"></i> {formatLength(course.totalDurationSeconds)}</span>}
                </p>
                <p className="line-clamp-2 wrap-anywhere">{course.description}</p>
                <div className="flex items-center gap-[10px]">
                    <Avatar name={course.teacher.name} url={course.teacher.avatarUrl}></Avatar>
                    <p className="small-text truncate">by <span className="label">{course.teacher.name.split(' ')[0]}</span> in <span className="label capitalize">{course.category}</span></p>
                </div>
                <div className="showcase-price">
                    <div><p className="card-title">{formatPrice(course.price)}</p><PriceNote price={course.price}></PriceNote></div>
                    <span className="label underline underline-offset-4">Learn more</span>
                </div>
            </a>
        </div>
    )
}
