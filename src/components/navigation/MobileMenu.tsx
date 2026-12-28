import {createPortal} from 'react-dom'
import {Link , useNavigate} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {clearUser} from '../../store/slice/auth/authSlice.ts'
import {headerLinks , studentLinks} from '../../constants/menuProps.ts'
import {SearchBox} from '../common/SearchBox.tsx'
import {Button} from '../common/Button.tsx'
import {LinkButton} from '../common/LinkButton.tsx'
import type {MobileMenuProps} from '../../interfaces/types.ts'

// it sits in the body , the header above it keeps the close button in reach
export function MobileMenu({onClose} : MobileMenuProps){
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const token = useSelector((state:RootState)=>state.auth.accessToken);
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
                    <div className="container flex flex-col items-center gap-[24px] my-auto">
                        <SearchBox name="menuSearch" placeholder="Search courses" onSearch={handleSearch}></SearchBox>
                        {links.map((link)=>(
                            <Link key={link.to} to={link.to} onClick={onClose} className="nav-link">{link.label}</Link>
                        ))}
                        {token ?
                            <Button label="Log out" icon="fa-solid fa-right-from-bracket" variant="btn-quiet" onClick={handleLogout}></Button>
                            : <div onClick={onClose} className="flex flex-wrap justify-center gap-[12px]"><LinkButton to="/login" label="Log in" variant="btn-secondary"></LinkButton><LinkButton to="/register" label="Sign up"></LinkButton></div>
                        }
                    </div>
                </div>
            , document.body)}
        </>
    )
}
