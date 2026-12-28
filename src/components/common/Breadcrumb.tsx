import {Link} from 'react-router'
import type {BreadcrumbProps} from '../../interfaces/types.ts'

export function Breadcrumb({links , current} : BreadcrumbProps){
    return(
        <nav className="flex flex-wrap items-center gap-[8px] small-text">
            {links.map((link)=>(
                <span key={link.to} className="flex items-center gap-[8px]"><Link to={link.to} className="link">{link.label}</Link><i className="fa-solid fa-chevron-right"></i></span>
            ))}
            <span className="wrap-anywhere">{current}</span>
        </nav>
    )
}
