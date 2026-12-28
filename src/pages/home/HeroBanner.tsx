import {useNavigate} from 'react-router'
import {SearchBox} from '../../components/common/SearchBox.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import heroGroup from '../../assets/images/landing-hero-1.jpg'

export function HeroBanner(){
    const navigate = useNavigate();

    return(
        <section id="hero" className="pt-[40px] pb-[72px] max-md:pt-[24px] max-md:pb-[48px]">
            <div className="container flex max-lg:flex-col justify-between items-center gap-y-[40px]">
                <div data-aos="fade-right" data-aos-once={true} data-aos-duration={1600} className="w-[47%] max-lg:w-[100%] flex flex-col gap-[24px]">
                    <h1 className="hero-title">Learn trading step by step</h1>
                    <p className="text-[length:var(--h3-size)] leading-[calc(var(--h3-size)+10px)] max-w-[520px]">Short lessons, real practice and a teacher who answers. Finish with a certificate anyone can check.</p>
                    <div className="max-w-[520px]"><SearchBox name="heroSearch" placeholder="What do you want to learn?" onSearch={(text)=>navigate(`/courses?search=${encodeURIComponent(text)}`)}></SearchBox></div>
                    <div><LinkButton to="/courses" label="Browse courses" icon="fa-solid fa-compass"></LinkButton></div>
                </div>
                <div data-aos="fade-left" data-aos-once={true} data-aos-duration={1600} className="w-[49%] max-lg:w-[100%]">
                    <img src={heroGroup} alt="Three students laughing around a table with laptops" className="photo aspect-4/3"></img>
                </div>
            </div>
        </section>
    )
}
