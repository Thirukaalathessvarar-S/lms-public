import {appLink} from '../../utils/links.ts'
import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {Avatar} from '../../components/common/Avatar.tsx'
import {Rating} from '../../components/common/Rating.tsx'

export function ReviewList(){
    const reviews = useSelector((state:RootState)=>state.public.homeReviews);

    if(reviews.length===0){
        return null;
    }
    return(
        <section id="reviews" className="section section-tight">
            <div className="container">
                <h2 className="mb-[28px]">What Students Say</h2>
                <div className="flex flex-wrap gap-x-[2%] gap-y-[24px]">
                    {reviews.slice(0 , 3).map((review , index)=>(
                        <div key={`${review.courseSlug}-${review.createdAt}`} data-aos={['fade-right' , 'zoom-in' , 'fade-left'][index]} data-aos-offset={200} data-aos-duration={1000} data-aos-once={true} className="w-[32%] max-lg:w-[100%] review-card">
                            <Rating average={review.rating}></Rating>
                            <p className="line-clamp-6 wrap-anywhere">{review.body}</p>
                            <div className="flex items-center gap-[12px] mt-auto">
                                <Avatar name={review.reviewerName}></Avatar>
                                <div className="overflow-hidden"><p className="label truncate">{review.reviewerName}</p><a href={appLink(`/courses/${review.courseSlug}`)} className="small-text underline underline-offset-4 line-clamp-1">{review.courseTitle}</a></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
