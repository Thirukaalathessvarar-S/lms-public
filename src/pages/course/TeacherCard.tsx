import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {countWord} from '../../utils/format.ts'
import {Avatar} from '../../components/common/Avatar.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'

export function TeacherCard(){
    const teacher = useSelector((state:RootState)=>state.public.detail?.teacher);

    if(!teacher){
        return null;
    }
    return(
        <div>
            <h2 className="mb-[16px]">Your Teacher</h2>
            <div className="flex flex-wrap items-center gap-[20px]">
                <Avatar name={teacher.name} url={teacher.avatarUrl} isLarge={true}></Avatar>
                <div className="flex-1 flex flex-col gap-[6px]">
                    <h3>{teacher.name}</h3>
                    {!!teacher.yearsOfExperience && <p className="small-text">{countWord(teacher.yearsOfExperience , 'year')} of trading experience</p>}
                    {teacher.bio && <p className="body-text line-clamp-2">{teacher.bio}</p>}
                    <div><LinkButton to={`/teachers/${teacher.id}`} label="All courses by this teacher" variant="btn-text"></LinkButton></div>
                </div>
            </div>
        </div>
    )
}
