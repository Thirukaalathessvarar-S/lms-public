import {Link} from 'react-router'
import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {BRAND , ADMIN_URL} from '../../constants/brand.ts'

const YEAR = new Date().getFullYear();

export function Footer(){
    const categories = useSelector((state:RootState)=>state.public.categories);
    const token = useSelector((state:RootState)=>state.auth.accessToken);

    return(
        <footer className="bg-(color:--headline) text-[color:var(--on-dark)] on-dark">
            <div className="container flex flex-wrap justify-between gap-y-[32px] py-[56px] max-md:py-[40px]">
                <div className="w-[34%] max-md:w-[100%] flex flex-col gap-[12px]">
                    <p className="logo-text on-dark-title"><i className="fa-solid fa-seedling"></i> {BRAND}</p>
                    <p className="max-w-[340px]">Trading courses with short lessons, practice and a certificate anyone can check.</p>
                </div>
                <div className="w-[20%] max-md:w-[48%] flex flex-col gap-[10px]">
                    <p className="card-title on-dark-title">Learn</p>
                    <Link to="/courses" className="footer-link">All courses</Link>
                    {categories.slice(0 , 5).map((category)=>(
                        <Link key={category} to={`/courses?category=${encodeURIComponent(category)}`} className="footer-link">{category}</Link>
                    ))}
                </div>
                <div className="w-[20%] max-md:w-[48%] flex flex-col gap-[10px]">
                    <p className="card-title on-dark-title">Account</p>
                    {token ?
                        <><Link to="/dashboard" className="footer-link">Student home</Link><Link to="/my-courses" className="footer-link">My courses</Link></>
                        : <><Link to="/login" className="footer-link">Log in</Link><Link to="/register" className="footer-link">Sign up</Link></>
                    }
                    <Link to="/verify" className="footer-link">Verify certificate</Link>
                    <a href={ADMIN_URL} className="footer-link">Staff site</a>
                </div>
            </div>
            <div className="container pb-[28px] small-text on-dark-title">© {YEAR} {BRAND}</div>
        </footer>
    )
}
