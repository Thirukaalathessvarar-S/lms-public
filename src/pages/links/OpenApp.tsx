import {useEffect} from 'react'
import {useLocation} from 'react-router'
import {appLink} from '../../utils/links.ts'
import {EmptyState} from '../../components/common/EmptyState.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'

// old links and links from emails keep working , the hash carries the token of an email link
export function OpenApp(){
    const {pathname , search , hash} = useLocation();
    const target = appLink(`${pathname}${search}${hash}`);

    useEffect(()=>{
        window.location.replace(target);
    },[target])

    return <div className="container page"><EmptyState icon="fa-solid fa-arrow-up-right-from-square" title="Opening Your Page" text="It opens by itself. If it does not, use the button."><LinkButton to={target} label="Continue" isOutside={true}></LinkButton></EmptyState></div>
}
