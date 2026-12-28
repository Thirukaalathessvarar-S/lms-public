import {useEffect} from 'react'
import {useLocation} from 'react-router'
import {staffLink} from '../../utils/links.ts'
import {EmptyState} from '../../components/common/EmptyState.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'

// teachers get links to pages of the staff site
export function StaffRedirect(){
    const {pathname , search} = useLocation();
    const target = staffLink(`${pathname}${search}`);

    useEffect(()=>{
        window.location.replace(target);
    },[target])

    return <div className="container page"><EmptyState icon="fa-solid fa-arrow-up-right-from-square" title="This Page Is on the Staff Site" text="It opens by itself. If it does not, use the button."><LinkButton to={target} label="Open the staff site" isOutside={true}></LinkButton></EmptyState></div>
}
