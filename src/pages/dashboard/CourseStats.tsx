import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {StatBlock} from '../../components/common/StatBlock.tsx'

export function CourseStats(){
    const items = useSelector((state:RootState)=>state.enrollment.items);
    const certificateTotal = useSelector((state:RootState)=>state.certificate.total);

    return(
        <section id="stats" className="flex flex-wrap justify-between gap-y-[16px]">
            <div className="w-[32%]"><StatBlock icon="fa-solid fa-book-open" value={items.filter((item)=>item.status==='active').length} label="Active courses" isCompact={true}></StatBlock></div>
            <div className="w-[32%]"><StatBlock icon="fa-solid fa-circle-check" value={items.filter((item)=>item.status==='completed').length} label="Completed" isCompact={true}></StatBlock></div>
            <div className="w-[32%]"><StatBlock icon="fa-solid fa-award" value={certificateTotal} label="Certificates" isCompact={true}></StatBlock></div>
        </section>
    )
}
