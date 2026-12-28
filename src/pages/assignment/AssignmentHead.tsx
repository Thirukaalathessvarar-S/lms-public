import {formatDateTime} from '../../utils/format.ts'
import {Badge} from '../../components/common/Badge.tsx'
import type {AssignmentHeadProps} from '../../interfaces/types.ts'

export function AssignmentHead({assignment} : AssignmentHeadProps){
    const facts = [
        {icon:'fa-solid fa-calendar' , label:'Due' , value:formatDateTime(assignment.dueAt)},
        {icon:'fa-solid fa-calendar-xmark' , label:'Last date' , value:assignment.cutOffAt ? formatDateTime(assignment.cutOffAt) : 'None, late work counts as late'},
        {icon:'fa-solid fa-star' , label:'Marks' , value:String(assignment.maxMarks)},
        {icon:'fa-solid fa-bullseye' , label:'To pass' , value:`${assignment.passMarks} marks`}
    ];

    return(
        <aside className="w-[31%] max-lg:w-[100%] fact-panel">
            {assignment.isRequired && <div><Badge label="Required for the course" icon="fa-solid fa-flag" variant="badge-mustard"></Badge></div>}
            {facts.map((fact)=>(
                <div key={fact.label} className="flex items-start gap-[12px]"><i className={`${fact.icon} fa-fw mt-[4px]`}></i><div><p className="small-text">{fact.label}</p><p className="label">{fact.value}</p></div></div>
            ))}
        </aside>
    )
}
