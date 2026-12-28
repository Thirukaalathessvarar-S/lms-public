import {useEffect , useState} from 'react'
import {Link , NavLink , useLocation , useNavigate} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchCategories} from '../../store/asyncThunk/publicThunk.ts'
import {headerLinks} from '../../constants/menuProps.ts'
import {Logo} from './Logo.tsx'
import {CategoryMenu} from './CategoryMenu.tsx'
import {AccountMenu} from './AccountMenu.tsx'
import {BellLink} from './BellLink.tsx'
import {MobileMenu} from './MobileMenu.tsx'
import {SearchBox} from '../common/SearchBox.tsx'
import {Button} from '../common/Button.tsx'
import {LinkButton} from '../common/LinkButton.tsx'

const MENU_WIDTH = 1024;     // the same width as max-lg in the classes

export function Header(){
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const {pathname} = useLocation();
    const token = useSelector((state:RootState)=>state.auth.accessToken);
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
                    {headerLinks.map((link)=>(
                        <NavLink key={link.to} to={link.to} className={({isActive})=>isActive ? 'nav-link nav-link-active' : 'nav-link'}>{link.label}</NavLink>
                    ))}
                </nav>
                {pathname!=='/' && pathname!=='/courses' && <div className="w-[28%] max-lg:hidden"><SearchBox name="headerSearch" placeholder="Search courses" onSearch={(text)=>navigate(`/courses?search=${encodeURIComponent(text)}`)}></SearchBox></div>}
                <div className="flex items-center gap-[12px] max-sm:gap-[4px]">
                    <div className="hidden max-lg:block"><Link to="/courses" title="Search courses" className="btn-icon"><i className="fa-solid fa-magnifying-glass"></i></Link></div>
                    {token ?
                        <>
                            <BellLink></BellLink>
                            <div className="max-lg:hidden"><AccountMenu></AccountMenu></div>
                        </>
                        : <>
                            <div className="flex items-center gap-[12px] max-lg:hidden"><LinkButton to="/login" label="Log in" variant="btn-quiet"></LinkButton><LinkButton to="/register" label="Sign up"></LinkButton></div>
                            <div className="hidden max-lg:block"><LinkButton to="/register" label="Sign up" variant="btn btn-small"></LinkButton></div>
                        </>
                    }
                    <div className="hidden max-lg:block"><Button label="" icon={isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} title={isOpen ? 'Close menu' : 'Open menu'} variant="btn-icon" onClick={()=>setOpen(!isOpen)}></Button></div>
                </div>
            </div>
            {isOpen && <MobileMenu onClose={()=>setOpen(false)}></MobileMenu>}
        </header>
    )
}
