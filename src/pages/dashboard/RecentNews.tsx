import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {NewsRow} from '../../components/card/NewsRow.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'

export function RecentNews(){
    const items = useSelector((state:RootState)=>state.notification.items);

    if(items.length===0){
        return null;
    }
    return(
        <section id="news">
            <div className="flex flex-wrap justify-between items-center gap-[12px] mb-[16px]"><h2>News</h2><LinkButton to="/notifications" label="All notifications" variant="btn-text"></LinkButton></div>
            <div className="flex flex-col gap-[10px]">{items.slice(0 , 5).map((item)=><NewsRow key={item.id} notification={item}></NewsRow>)}</div>
        </section>
    )
}
