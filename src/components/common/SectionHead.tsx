import type {SectionHeadProps} from '../../interfaces/types.ts'

export function SectionHead({title , text , children} : SectionHeadProps){
    return(
        <div className="flex flex-wrap justify-between items-end gap-[16px] mb-[24px]">
            <div>
                <h2>{title}</h2>
                {text && <p className="mt-[8px] max-w-[640px]">{text}</p>}
            </div>
            {children}
        </div>
    )
}
