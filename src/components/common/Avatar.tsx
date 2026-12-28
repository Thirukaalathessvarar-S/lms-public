import {useState} from 'react'
import type {AvatarProps} from '../../interfaces/types.ts'

export function Avatar({name , url , isLarge} : AvatarProps){
    const [brokenUrl , setBrokenUrl] = useState<string>('');
    const look = `avatar ${isLarge ? 'avatar-large' : ''}`;
    const initials = name.split(' ').filter((word)=>word!=='').map((word)=>word.charAt(0).toUpperCase());

    if(url && url!==brokenUrl){
        return <img src={url} alt={name} onError={()=>setBrokenUrl(url)} className={look}></img>
    }
    return <span title={name} className={look}>{initials[0]}{initials.length > 1 && initials[initials.length - 1]}</span>
}
