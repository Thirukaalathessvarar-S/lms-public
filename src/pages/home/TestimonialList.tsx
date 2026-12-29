import {useEffect} from 'react'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchTestimonials} from '../../store/asyncThunk/publicThunk.ts'
import {Avatar} from '../../components/common/Avatar.tsx'

export function TestimonialList(){
    const dispatch = useDispatch<AppDispatch>();
    const testimonials = useSelector((state:RootState)=>state.public.testimonials);

    // read on every visit , a taken back consent has to take effect
    useEffect(()=>{
        const request = dispatch(fetchTestimonials());
        return ()=>{
            request.abort();
        };
    },[])

    if(testimonials.length===0){
        return null;
    }
    return(
        <section id="testimonials" className="section section-tight">
            <div className="container">
                <h2 className="mb-[28px]">Why Students Choose Our School</h2>
                <div className="flex flex-wrap gap-x-[2%] gap-y-[24px]">
                    {testimonials.map((testimonial , index)=>(
                        <div key={`${testimonial.studentName}-${testimonial.createdAt}`} data-aos={['fade-right' , 'zoom-in' , 'fade-left'][index]} data-aos-offset={200} data-aos-duration={1000} data-aos-once={true} className="w-[32%] max-lg:w-[100%] review-card">
                            <p className="line-clamp-6 wrap-anywhere">{testimonial.body}</p>
                            <div className="flex items-center gap-[12px] mt-auto">
                                <Avatar name={testimonial.studentName}></Avatar>
                                <p className="label truncate">{testimonial.studentName}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
