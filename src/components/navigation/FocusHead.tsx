import {Link} from 'react-router'
import useCountdown from '../../hooks/UseCountdown.ts'
import {formatClock} from '../../utils/format.ts'
import type {FocusHeadProps} from '../../interfaces/types.ts'

const WARN_SECONDS = 300;

// the slim bar of a quiz , an exam or an assignment
export function FocusHead({title , exitTo , exitLabel , endsAt , onEnd} : FocusHeadProps){
    const secondsLeft = useCountdown(endsAt , onEnd);
    const isEnding = secondsLeft <= WARN_SECONDS;

    return(
        <header className="site-header">
            <div className="container flex justify-between items-center gap-[16px] py-[12px]">
                <div className="flex items-center gap-[16px] overflow-hidden">
                    <Link to={exitTo} className="btn-text shrink-0"><i className="fa-solid fa-arrow-left"></i>{exitLabel}</Link>
                    <p className="card-title truncate max-sm:hidden">{title}</p>
                </div>
                {endsAt && <p className={`badge ${isEnding ? 'badge-dark' : 'badge-slate'} text-[length:var(--body-size)]`}><i className={isEnding ? 'fa-solid fa-triangle-exclamation' : 'fa-solid fa-clock'}></i>{formatClock(secondsLeft)} left</p>}
            </div>
        </header>
    )
}
