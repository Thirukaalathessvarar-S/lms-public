import type {StatBlockProps} from '../../interfaces/types.ts'

export function StatBlock({icon , value , label} : StatBlockProps){
    return(
        <div className="fact-panel fact-panel-row">
            <span className="icon-box"><i className={icon}></i></span>
            <div>
                <p className="stat-number">{value}</p>
                <p className="small-text">{label}</p>
            </div>
        </div>
    )
}
