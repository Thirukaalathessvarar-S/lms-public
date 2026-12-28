import {formatDate} from '../../utils/format.ts'
import {StatusBadge} from '../common/StatusBadge.tsx'
import type {VerifyResultProps} from '../../interfaces/types.ts'

export function VerifyResult({certificate} : VerifyResultProps){
    const facts = [
        {label:'Course' , value:certificate.courseTitle},
        {label:'Teacher' , value:certificate.teacherName},
        {label:'Given on' , value:formatDate(certificate.issuedAt)}
    ];

    return(
        <div className="fact-panel">
            <div className="flex flex-wrap justify-between items-start gap-[12px]">
                <div><p className="small-text">Certificate of</p><h2>{certificate.studentName}</h2></div>
                <StatusBadge status={certificate.validity}></StatusBadge>
            </div>
            {facts.map((fact)=>(
                <div key={fact.label} className="flex justify-between gap-[16px]"><span>{fact.label}</span><span className="label text-right wrap-anywhere">{fact.value}</span></div>
            ))}
            {certificate.validity==='revoked' && <p className="label">The school has taken this certificate back. It no longer counts.</p>}
        </div>
    )
}
