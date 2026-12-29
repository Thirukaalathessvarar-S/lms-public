import {appLink} from '../../utils/links.ts'
import {Link} from 'react-router'
import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {BRAND} from '../../constants/brand.ts'
import {socialLinks} from '../../constants/menuProps.ts'

const YEAR = new Date().getFullYear();

export function Footer(){
    const categories = useSelector((state:RootState)=>state.public.categories);

    return(
        <footer className="bg-(color:--bg) text-[color:var(--headline)]">
            <div className="container flex flex-wrap justify-between gap-y-[32px] py-[56px] max-md:py-[40px]">
                <div className="w-[28%] max-lg:w-[100%] flex flex-col gap-[12px]">
                    <p className="logo-text"><i className="fa-solid fa-seedling teak-icon"></i> {BRAND}</p>
                    <p className="max-w-[340px]">Courses with short lessons, practice and a certificate anyone can check.</p>
                    <div className="flex flex-wrap gap-[20px] text-[28px]">
                        {socialLinks.map((social)=>(
                            <a key={social.label} href={social.url} target="_blank" rel="noreferrer" title={social.label} className="cursor-pointer"><i className={`${social.icon} text-[color:var(--teak)]`}></i></a>
                        ))}
                    </div>
                </div>
                <div className="w-[15%] max-lg:w-[23%] max-lg:order-1 max-md:w-[48%] flex flex-col gap-[10px]">
                    <p className="card-title footer-title">Learn</p>
                    <a href={appLink('/courses')} className="footer-link">All courses</a>
                    {categories.slice(0 , 5).map(({name:category})=>(
                        <a key={category} href={appLink(`/courses?category=${encodeURIComponent(category)}`)} className="footer-link">{category}</a>
                    ))}
                </div>
                <div className="w-[15%] max-lg:w-[23%] max-lg:order-1 max-md:w-[48%] flex flex-col gap-[10px]">
                    <p className="card-title footer-title">Account</p>
                    <a href={appLink('/login')} className="footer-link">Log in</a>
                    <a href={appLink('/register')} className="footer-link">Sign up</a>
                </div>
                <div className="w-[15%] max-lg:w-[23%] max-lg:order-1 max-md:w-[48%] flex flex-col gap-[10px]">
                    <p className="card-title footer-title">Help</p>
                    <Link to="/verify" className="footer-link">Verify certificate</Link>
                    <a href={appLink('/forgot-password')} className="footer-link">Reset password</a>
                </div>
                <div className="w-[20%] max-lg:w-[25%] max-lg:order-1 max-md:w-[100%] flex flex-col gap-[10px]">
                    <p className="card-title footer-title">Contact</p>
                    <a href="mailto:hello@example.com" className="footer-link wrap-anywhere"><i className="fa-solid fa-envelope fa-fw teak-icon"></i> hello@example.com</a>
                    <a href="tel:+910000000000" className="footer-link"><i className="fa-solid fa-phone fa-fw teak-icon"></i> +91 00000 00000</a>
                    <p><i className="fa-solid fa-location-dot fa-fw teak-icon"></i> 12 Sample Street, Chennai</p>
                </div>
            </div>
            <div className="container pb-[28px] small-text">© {YEAR} {BRAND}</div>
        </footer>
    )
}
