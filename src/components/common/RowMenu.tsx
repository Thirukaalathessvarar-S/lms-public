import {useRef , useState} from 'react'
import useOutsideClick from '../../hooks/UseOutsideClick.ts'
import {Button} from './Button.tsx'
import type {RowMenuProps} from '../../interfaces/types.ts'

export function RowMenu({title , actions} : RowMenuProps){
    const [isOpen , setOpen] = useState<boolean>(false);
    const boxRef = useRef<HTMLDivElement | null>(null);
    useOutsideClick(boxRef , ()=>setOpen(false));

    if(actions.length===0){
        return null;
    }
    return(
        <div ref={boxRef} className="relative">
            <Button label="" icon="fa-solid fa-ellipsis-vertical" title={title} variant="btn-icon" onClick={()=>setOpen(!isOpen)}></Button>
            {isOpen &&
                <div className="menu-panel on-dark">
                    {actions.map((action)=>(
                        <Button key={action.label} label={action.label} icon={`${action.icon} fa-fw`} variant="menu-item" onClick={()=>{setOpen(false);action.onPick()}}></Button>
                    ))}
                </div>
            }
        </div>
    )
}
