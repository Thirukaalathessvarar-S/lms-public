import {stepItems} from '../../constants/menuProps.ts'
import {FeatureCard} from '../../components/card/FeatureCard.tsx'
import studyPhoto from '../../assets/images/landing-hero-2.jpg'

export function HowItWorks(){
    return(
        <section id="how-it-works" className="section section-tight">
            <div className="container flex max-lg:flex-col justify-between items-center gap-y-[40px]">
                <div data-aos="fade-right" data-aos-once={true} data-aos-offset={200} data-aos-duration={1300} className="w-[42%] max-lg:w-[100%]"><img src={studyPhoto} alt="A student working closely on a computer" className="photo aspect-4/3"></img></div>
                <div className="w-[52%] max-lg:w-[100%]">
                    <h2 className="mb-[32px]">From First Lesson to Certificate</h2>
                    <div className="flex flex-wrap justify-between gap-y-[32px]">
                        {stepItems.map((item , index)=>(
                            <div key={item.title} className="w-[46%] max-sm:w-[100%]"><FeatureCard item={item} step={index + 1} aos="fade-left"></FeatureCard></div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
