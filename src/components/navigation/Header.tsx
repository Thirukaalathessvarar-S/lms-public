import {appLink} from '../../utils/links.ts'
import {useEffect , useState} from 'react'
import {NavLink , useLocation} from 'react-router'
import {useDispatch} from 'react-redux'
import type {AppDispatch} from '../../store/store.ts'
import {fetchCategories} from '../../store/asyncThunk/publicThunk.ts'
import {Logo} from './Logo.tsx'
import {CategoryMenu} from './CategoryMenu.tsx'
import {MobileMenu} from './MobileMenu.tsx'
import {SearchBox} from '../common/SearchBox.tsx'
import {Button} from '../common/Button.tsx'
import {LinkButton} from '../common/LinkButton.tsx'

const MENU_WIDTH = 1024;     // the same width as max-lg in the classes

export function Header(){
    const dispatch = useDispatch<AppDispatch>();
    const {pathname} = useLocation();
    const [isOpen , setOpen] = useState<boolean>(false);

    // the menu , the footer and the filters all read this list
    useEffect(()=>{
        const request = dispatch(fetchCategories());
        return ()=>{
            request.abort();
        };
    },[])

    useEffect(()=>{
        if(!isOpen){
            return;
        }
        function handleKey(event:KeyboardEvent){
            if(event.key==='Escape'){
                setOpen(false);
            }
        }
        function handleResize(){
            if(window.innerWidth >= MENU_WIDTH){
                setOpen(false);
            }
        }
        window.addEventListener('keydown' , handleKey);
        window.addEventListener('resize' , handleResize);
        return ()=>{
            window.removeEventListener('keydown' , handleKey);
            window.removeEventListener('resize' , handleResize);
        };
    },[isOpen])

    return(
        <header data-aos="fade-down" data-aos-once={true} className="site-header">
            <div className="container flex justify-between items-center gap-[24px] py-[14px]">
                <Logo></Logo>
                <nav className="flex items-center gap-[24px] max-lg:hidden">
                    <CategoryMenu></CategoryMenu>
                    <a href={appLink('/courses')} className="nav-link">Courses</a>
                    <NavLink to="/verify" className={({isActive})=>isActive ? 'nav-link nav-link-active' : 'nav-link'}>Verify certificate</NavLink>
                </nav>
                {pathname!=='/' && <div className="w-[28%] max-lg:hidden"><SearchBox name="headerSearch" placeholder="Search courses" onSearch={(text)=>window.location.assign(appLink(`/courses?search=${encodeURIComponent(text)}`))}></SearchBox></div>}
                <div className="flex items-center gap-[12px] max-sm:gap-[4px]">
                    <div className="hidden max-lg:block"><a href={appLink('/courses')} title="Search courses" className="btn-icon"><i className="fa-solid fa-magnifying-glass"></i></a></div>
                    <div className="flex items-center gap-[12px] max-lg:hidden"><LinkButton to={appLink('/login')} label="Log in" variant="btn-quiet" isOutside={true}></LinkButton><LinkButton to={appLink('/register')} label="Sign up" isOutside={true}></LinkButton></div>
                    <div className="hidden max-lg:block"><LinkButton to={appLink('/register')} label="Sign up" variant="btn btn-small" isOutside={true}></LinkButton></div>
                    <div className="hidden max-lg:block"><Button label="" icon={isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} title={isOpen ? 'Close menu' : 'Open menu'} variant="btn-icon" onClick={()=>setOpen(!isOpen)}></Button></div>
                </div>
            </div>
            {isOpen && <MobileMenu onClose={()=>setOpen(false)}></MobileMenu>}
        </header>
    )
}
