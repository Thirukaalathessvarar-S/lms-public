import {appLink} from '../../utils/links.ts'
import {SearchBox} from '../../components/common/SearchBox.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import heroGroup from '../../assets/images/landing-hero-1.jpg'

export function HeroBanner(){
    return(
        <section id="hero" className="pt-[40px] pb-[72px] max-md:pt-[24px] max-md:pb-[48px]">
            <div className="container flex max-lg:flex-col justify-between items-center gap-y-[40px]">
                <div data-aos="fade-right" data-aos-once={true} data-aos-duration={1600} className="w-[47%] max-lg:w-[100%] flex flex-col gap-[24px]">
                    <h1 className="hero-title">Learn new skills step by step</h1>
                    <p className="text-[length:var(--h3-size)] leading-[calc(var(--h3-size)+10px)] max-w-[520px] body-text">Short lessons, real practice and a teacher who answers. Finish with a certificate anyone can check.</p>
                    <div className="w-[100%] max-w-[320px]"><SearchBox name="heroSearch" placeholder="Search courses" onSearch={(text)=>window.location.assign(appLink(`/courses?search=${encodeURIComponent(text)}`))}></SearchBox></div>
                    <div><LinkButton to={appLink('/courses')} label="Browse courses" icon="fa-solid fa-compass" isOutside={true}></LinkButton></div>
                </div>
                <div data-aos="fade-left" data-aos-once={true} data-aos-duration={1600} className="w-[49%] max-lg:w-[100%]">
                    <img src={heroGroup} alt="Three students laughing around a table with laptops" className="photo aspect-4/3"></img>
                </div>
            </div>
        </section>
    )
}
