import {formatDateTime} from '../../utils/format.ts'
import {StatusBadge} from '../common/StatusBadge.tsx'
import {Button} from '../common/Button.tsx'
import type {AttemptListProps} from '../../interfaces/types.ts'

// earlier tries of a quiz or an exam , a score shows only when it is out
export function AttemptList({attempts , onOpen} : AttemptListProps){
    if(attempts.length===0){
        return null;
    }
    return(
        <div className="flex flex-col gap-[10px]">
            <h2>Your Tries</h2>
            {attempts.map((attempt)=>(
                <div key={attempt.id} className="row-card">
                    <div><p className="label">{formatDateTime(attempt.startedAt)}</p>{attempt.scorePercent!==null && <p className="small-text">{Math.round(attempt.scorePercent * 10) / 10}%</p>}</div>
                    <div className="flex items-center gap-[12px]"><StatusBadge status={attempt.scorePercent===null ? attempt.status : attempt.isPassed ? 'passed' : 'failed'}></StatusBadge><Button label="Open" variant="btn-text" onClick={()=>onOpen(attempt.id)}></Button></div>
                </div>
            ))}
        </div>
    )
}
