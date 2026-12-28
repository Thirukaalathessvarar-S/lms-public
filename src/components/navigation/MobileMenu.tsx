import {createPortal} from 'react-dom'
import {Link , useNavigate} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {clearUser} from '../../store/slice/auth/authSlice.ts'
import {headerLinks , studentLinks} from '../../constants/menuProps.ts'
import {categoryIcon} from '../../constants/categoryIcons.ts'
import {SearchBox} from '../common/SearchBox.tsx'
import {Button} from '../common/Button.tsx'
import {LinkButton} from '../common/LinkButton.tsx'
import type {MobileMenuProps} from '../../interfaces/types.ts'

// it sits in the body , the header above it keeps the close button in reach
export function MobileMenu({onClose} : MobileMenuProps){
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const token = useSelector((state:RootState)=>state.auth.accessToken);
    const categories = useSelector((state:RootState)=>state.public.categories);
    const links = token ? [...studentLinks , ...headerLinks] : headerLinks;

    function handleSearch(text:string){
        onClose();
        navigate(`/courses?search=${encodeURIComponent(text)}`);
    }

    async function handleLogout(){
        onClose();
        await navigate('/');
        dispatch(clearUser());
    }

    return(
        <>
            {createPortal(
                <div id="menu" data-open="true" className="mobile-menu menu-fade-in">
                    <div className="container flex flex-col gap-[24px]">
                        <SearchBox name="menuSearch" placeholder="Search courses" onSearch={handleSearch}></SearchBox>
                        <div className="flex flex-col items-start gap-[4px]">
                            {links.map((link)=>(
                                <Link key={link.to} to={link.to} onClick={onClose} className="nav-link">{link.label}</Link>
                            ))}
                        </div>
                        {categories.length > 0 &&
                            <div className="flex flex-col gap-[8px]">
                                <p className="eyebrow">Categories</p>
                                <div className="flex flex-wrap justify-between gap-y-[4px]">
                                    {categories.map((category)=>(
                                        <Link key={category} to={`/courses?category=${encodeURIComponent(category)}`} onClick={onClose} className="w-[48%] overflow-hidden nav-link"><i className={`${categoryIcon(category)} fa-fw meta-icon`}></i><span className="truncate">{category}</span></Link>
                                    ))}
                                </div>
                            </div>
                        }
                        {token ?
                            <div><Button label="Log out" icon="fa-solid fa-right-from-bracket" variant="btn-quiet" onClick={handleLogout}></Button></div>
                            : <div onClick={onClose} className="flex flex-wrap items-center gap-[16px]"><LinkButton to="/register" label="Sign up"></LinkButton><LinkButton to="/login" label="Log in" variant="btn-quiet"></LinkButton></div>
                        }
                    </div>
                </div>
            , document.body)}
        </>
    )
}
