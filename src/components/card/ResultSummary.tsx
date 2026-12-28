import {Badge} from '../common/Badge.tsx'
import type {ResultSummaryProps} from '../../interfaces/types.ts'

export function ResultSummary({percent , passPercent , isPassed , text , children} : ResultSummaryProps){
    return(
        <div className="fact-panel">
            <div className="flex flex-wrap justify-between items-start gap-[12px]">
                <div><p className="stat-number">{Math.round((percent ?? 0) * 10) / 10}%</p><p className="small-text">{passPercent}% needed to pass</p></div>
                {isPassed ? <Badge label="Passed" icon="fa-solid fa-circle-check" variant="badge-slate"></Badge> : <Badge label="Not passed" icon="fa-solid fa-circle-xmark" variant="badge-dark"></Badge>}
            </div>
            <p>{text}</p>
            <div className="flex flex-wrap gap-[12px]">{children}</div>
        </div>
    )
}
