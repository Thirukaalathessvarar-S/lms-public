import type {ProgressBarProps} from '../../interfaces/types.ts'

export function ProgressBar({percent} : ProgressBarProps){
    const whole = Math.max(0 , Math.min(100 , Math.floor(percent)));

    return(
        <div className="flex items-center gap-[12px]">
            <div className="progress-track"><span className={`progress-bar w-[${whole}%]`}></span></div>
            <span className="label">{whole}%</span>
        </div>
    )
}
