import type {SectionHeadProps} from '../../interfaces/types.ts'

export function SectionHead({eyebrow , title , text} : SectionHeadProps){
    return(
        <div className="flex flex-col items-center gap-[10px] mb-[32px] text-center">
            {eyebrow && <span className="badge badge-sage">{eyebrow}</span>}
            <h2>{title}</h2>
            {text && <p>{text}</p>}
        </div>
    )
}
