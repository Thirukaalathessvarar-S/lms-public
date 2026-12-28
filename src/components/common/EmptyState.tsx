import type {EmptyStateProps} from '../../interfaces/types.ts'

export function EmptyState({icon , title , text , children} : EmptyStateProps){
    return(
        <div className="flex flex-col items-center gap-[12px] py-[48px] px-[16px] text-center">
            <i className={`${icon} teak-icon cover-icon`}></i>
            <h3>{title}</h3>
            <p className="max-w-[460px]">{text}</p>
            {children && <div className="flex flex-wrap justify-center gap-[12px] mt-[8px]">{children}</div>}
        </div>
    )
}
