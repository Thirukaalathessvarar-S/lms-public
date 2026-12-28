import {Button} from './Button.tsx'
import type {TabsProps} from '../../interfaces/types.ts'

export function Tabs({items , activeId , onPick} : TabsProps){
    return(
        <div className="scroll-row">
            {items.map((item)=>(
                <Button key={item.id} label={item.count===undefined ? item.label : `${item.label} (${item.count})`} icon={item.icon} variant={item.id===activeId ? 'chip-active' : 'chip'} onClick={()=>onPick(item.id)}></Button>
            ))}
        </div>
    )
}
