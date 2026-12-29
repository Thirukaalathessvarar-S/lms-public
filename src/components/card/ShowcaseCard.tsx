import {appLink} from '../../utils/links.ts'
import {formatPrice , levelWord} from '../../utils/format.ts'
import {Avatar} from '../common/Avatar.tsx'
import {Badge} from '../common/Badge.tsx'
import {CourseCover} from '../common/CourseCover.tsx'
import {PriceNote} from '../common/PriceNote.tsx'
import type {CourseCardProps} from '../../interfaces/types.ts'

export function ShowcaseCard({course , aos} : CourseCardProps){
    return(
        <div data-aos={aos} data-aos-offset={100} data-aos-duration={1000} data-aos-once={true} className="showcase-card">
            <a href={appLink(`/courses/${course.slug}`)} className="group showcase-box">
                <div className="showcase-photo">
                    <CourseCover title={course.title} category={course.category} url={course.thumbnailUrl} isPlain={true}></CourseCover>
                    {course.ratingCount===0 && <span className="absolute top-[14px] right-[14px]"><Badge label="New" variant="badge-mustard"></Badge></span>}
                </div>
                <div className="showcase-body">
                    <Avatar name={course.teacher.name} url={course.teacher.avatarUrl}></Avatar>
                    <p className="small-text w-[100%] truncate">By {course.teacher.name.split(' ')[0]}</p>
                    <h3 className="line-clamp-2 wrap-anywhere group-hover:underline underline-offset-4">{course.title}</h3>
                    <p className="w-[100%] truncate">{course.description}</p>
                    <p className="small-text flex flex-wrap justify-center items-center gap-x-[16px]">
                        {course.ratingCount > 0 && <span title={`${course.ratingAverage.toFixed(1)} out of 5`}><i className="fa-solid fa-star star-icon"></i> {course.ratingAverage.toFixed(1)} ({course.ratingCount})</span>}
                        <span><i className="fa-solid fa-signal green-icon"></i> {levelWord(course.level)}</span>
                        <span className="capitalize"><i className="fa-solid fa-tag green-icon"></i> {course.category}</span>
                    </p>
                    <div className="flex justify-center items-center gap-[14px] mt-auto pt-[4px]">
                        <span className="showcase-price">{formatPrice(course.price)}</span>
                        <span className="showcase-button">View course</span>
                    </div>
                    <PriceNote price={course.price}></PriceNote>
                </div>
            </a>
        </div>
    )
}
