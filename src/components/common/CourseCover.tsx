import {useState} from 'react'
import {categoryIcon} from '../../constants/categoryIcons.ts'
import type {CourseCoverProps} from '../../interfaces/types.ts'

// the teacher's picture , or one cream tile with a teak icon when there is none or its link is broken
export function CourseCover({title , category , url , isPlain} : CourseCoverProps){
    const [brokenUrl , setBrokenUrl] = useState<string>('');

    if(url && url!==brokenUrl){
        return <img src={url} alt={title} onError={()=>setBrokenUrl(url)} className="cover cover-photo"></img>
    }
    return(
        <div className="cover cover-plain">
            <i className={`${categoryIcon(category)} cover-icon`}></i>
            {!isPlain && <span className="cover-title">{title}</span>}
        </div>
    )
}
