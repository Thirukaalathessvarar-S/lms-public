import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import classPhoto from '../../assets/images/landing-cta-banner.jpg'

export function SignupBand(){
    const token = useSelector((state:RootState)=>state.auth.accessToken);

    return(
        <section id="join" className="dark-band on-dark">
            <div className="container flex max-lg:flex-col justify-between items-center gap-y-[28px] py-[56px] max-md:py-[40px]">
                <div data-aos="fade-right" data-aos-once={true} data-aos-offset={200} data-aos-duration={1300} className="w-[50%] max-lg:w-[100%] flex flex-col items-start gap-[16px]">
                    <h2 className="on-dark-title">Your First Lesson Can Be Today</h2>
                    <p>Create a free account, confirm your email and join any free course.</p>
                    <LinkButton to={token ? '/courses' : '/register'} label={token ? 'Find your next course' : 'Sign up for free'} variant="btn-cream"></LinkButton>
                </div>
                <div data-aos="fade-left" data-aos-once={true} data-aos-offset={200} data-aos-duration={1300} className="w-[42%] max-lg:w-[100%]"><img src={classPhoto} alt="A teacher speaking to a full classroom" className="photo aspect-video"></img></div>
            </div>
        </section>
    )
}
