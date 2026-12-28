import {useRef , useState} from 'react'
import {Link , useNavigate} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {clearUser} from '../../store/slice/auth/authSlice.ts'
import useOutsideClick from '../../hooks/UseOutsideClick.ts'
import {studentLinks} from '../../constants/menuProps.ts'
import {fullName} from '../../utils/names.ts'
import {Avatar} from '../common/Avatar.tsx'
import {Button} from '../common/Button.tsx'

export function AccountMenu(){
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const user = useSelector((state:RootState)=>state.auth.user);
    const [isOpen , setOpen] = useState<boolean>(false);
    const boxRef = useRef<HTMLDivElement | null>(null);
    useOutsideClick(boxRef , ()=>setOpen(false));

    async function handleLogout(){
        await navigate('/');
        dispatch(clearUser());
    }

    return(
        <div ref={boxRef} className="relative">
            <Button label="" title="Your account" variant="account-button" onClick={()=>setOpen(!isOpen)}>
                <Avatar name={fullName(user)} url={user?.avatarUrl}></Avatar>
                <i className="fa-solid fa-chevron-down small-text"></i>
            </Button>
            {isOpen &&
                <div className="menu-panel">
                    <p className="py-[8px] px-[12px] truncate font-bold text-[color:var(--headline)]">{fullName(user)}</p>
                    {studentLinks.map((link)=>(
                        <Link key={link.to} to={link.to} onClick={()=>setOpen(false)} className="menu-item"><i className={`${link.icon} fa-fw meta-icon`}></i>{link.label}</Link>
                    ))}
                    <Button label="Log out" icon="fa-solid fa-right-from-bracket fa-fw meta-icon" variant="menu-item" onClick={handleLogout}></Button>
                </div>
            }
        </div>
    )
}
