import {NavLink} from 'react-router'
import {studentLinks} from '../../constants/menuProps.ts'

export function StudentMenu(){
    return(
        <nav className="w-[20%] max-lg:w-[100%] flex flex-col gap-[6px] max-lg:flex-row max-lg:overflow-x-auto max-lg:p-[3px] [scrollbar-width:none]">
            {studentLinks.map((link)=>(
                <NavLink key={link.to} to={link.to} className={({isActive})=>isActive ? 'side-link side-link-active' : 'side-link'}><i className={`${link.icon} fa-fw`}></i>{link.label}</NavLink>
            ))}
        </nav>
    )
}
