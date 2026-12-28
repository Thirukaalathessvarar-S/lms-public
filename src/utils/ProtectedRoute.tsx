import {Navigate , Outlet , useLocation} from 'react-router'
import {useSelector} from 'react-redux'
import type {RootState} from '../store/store.ts'
import {loginPath} from './links.ts'

// the backend checks the token again on every call , this only picks the page
export function ProtectedRoute(){
    const auth = useSelector((state:RootState)=>state.auth);
    const {pathname , search} = useLocation();

    if(!auth.accessToken){
        return <Navigate to={loginPath(`${pathname}${search}`)} replace={true}></Navigate>
    }
    return <Outlet></Outlet>
}
