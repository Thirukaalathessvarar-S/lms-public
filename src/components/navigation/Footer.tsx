import {Link} from 'react-router'
import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {BRAND , ADMIN_URL} from '../../constants/brand.ts'
import {socialLinks} from '../../constants/menuProps.ts'

const YEAR = new Date().getFullYear();

export function Footer(){
    const categories = useSelector((state:RootState)=>state.public.categories);
    const token = useSelector((state:RootState)=>state.auth.accessToken);

    return(
        <footer className="bg-(color:--bg) text-[color:var(--headline)]">
            <div className="container flex flex-wrap justify-between gap-y-[32px] py-[56px] max-md:py-[40px]">
                <div className="w-[28%] max-lg:w-[48%] max-md:w-[100%] flex flex-col gap-[12px]">
                    <p className="logo-text"><i className="fa-solid fa-seedling teak-icon"></i> {BRAND}</p>
                    <p className="max-w-[340px]">Courses with short lessons, practice and a certificate anyone can check.</p>
                </div>
                <div className="w-[15%] max-lg:w-[31%] max-lg:order-1 max-md:w-[48%] flex flex-col gap-[10px]">
                    <p className="card-title footer-title">Learn</p>
                    <Link to="/courses" className="footer-link">All courses</Link>
                    {categories.slice(0 , 5).map((category)=>(
                        <Link key={category} to={`/courses?category=${encodeURIComponent(category)}`} className="footer-link">{category}</Link>
                    ))}
                </div>
                <div className="w-[15%] max-lg:w-[31%] max-lg:order-1 max-md:w-[48%] flex flex-col gap-[10px]">
                    <p className="card-title footer-title">Account</p>
                    {token ?
                        <><Link to="/dashboard" className="footer-link">Student home</Link><Link to="/my-courses" className="footer-link">My courses</Link><Link to="/certificates" className="footer-link">My certificates</Link><Link to="/profile" className="footer-link">My profile</Link></>
                        : <><Link to="/login" className="footer-link">Log in</Link><Link to="/register" className="footer-link">Sign up</Link></>
                    }
                </div>
                <div className="w-[15%] max-lg:w-[31%] max-lg:order-1 max-md:w-[48%] flex flex-col gap-[10px]">
                    <p className="card-title footer-title">Help</p>
                    <Link to="/verify" className="footer-link">Verify certificate</Link>
                    <Link to="/forgot-password" className="footer-link">Reset password</Link>
                    <a href={ADMIN_URL} className="footer-link">Staff site</a>
                </div>
                <div className="w-[15%] max-lg:w-[48%] max-md:order-2 flex flex-col gap-[10px]">
                    <p className="card-title footer-title">Follow us</p>
                    <div className="flex flex-col gap-[10px] max-lg:flex-row max-lg:flex-wrap max-md:flex-col">
                        {socialLinks.map((social)=>(
                            <a key={social.label} href={social.url} target="_blank" rel="noreferrer" className="footer-link max-lg:w-[48%] max-md:w-[100%]"><i className={`${social.icon} fa-fw teak-icon`}></i> {social.label}</a>
                        ))}
                    </div>
                </div>
            </div>
            <div className="container pb-[28px] small-text">© {YEAR} {BRAND}</div>
        </footer>
    )
}
