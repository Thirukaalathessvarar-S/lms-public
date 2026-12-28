import {Link} from 'react-router'
import {BRAND} from '../../constants/brand.ts'

export function Logo(){
    return(
        <Link to="/" title={`${BRAND} home`} className="inline-flex items-center gap-[10px]">
            <i className="fa-solid fa-seedling teak-icon"></i>
            <span className="logo-text">{BRAND}</span>
        </Link>
    )
}
