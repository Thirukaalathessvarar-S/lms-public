import {useEffect} from 'react'
import {Link , useLocation} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchUnreadCount} from '../../store/asyncThunk/notificationThunk.ts'

// the count loads again on every page change and when the tab comes back
export function BellLink(){
    const dispatch = useDispatch<AppDispatch>();
    const {pathname} = useLocation();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const unreadCount = useSelector((state:RootState)=>state.notification.unreadCount);

    useEffect(()=>{
        const request = dispatch(fetchUnreadCount(token));
        function handleFocus(){
            dispatch(fetchUnreadCount(token));
        }
        window.addEventListener('focus' , handleFocus);
        return ()=>{
            request.abort();
            window.removeEventListener('focus' , handleFocus);
        };
    },[pathname , token])

    return(
        <Link to="/notifications" title={unreadCount > 0 ? `${unreadCount} new notifications` : 'Notifications'} className="btn-icon relative">
            <i className="fa-solid fa-bell"></i>
            {unreadCount > 0 && <span className="absolute top-[2px] right-[0px] badge-count">{unreadCount > 99 ? '99+' : unreadCount}</span>}
        </Link>
    )
}
