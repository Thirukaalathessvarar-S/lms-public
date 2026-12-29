import {appLink} from '../../utils/links.ts'
import {useRef , useState} from 'react'
import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import useOutsideClick from '../../hooks/UseOutsideClick.ts'
import {categoryIcon} from '../../constants/categoryIcons.ts'
import {Button} from '../common/Button.tsx'

export function CategoryMenu(){
    const categories = useSelector((state:RootState)=>state.public.categories);
    const [isOpen , setOpen] = useState<boolean>(false);
    const boxRef = useRef<HTMLDivElement | null>(null);
    useOutsideClick(boxRef , ()=>setOpen(false));

    if(categories.length===0){
        return null;
    }
    return(
        <div ref={boxRef} className="relative">
            <Button label="Categories" icon="fa-solid fa-list" variant="nav-link" onClick={()=>setOpen(!isOpen)}></Button>
            {isOpen &&
                <div className="menu-panel menu-panel-left">
                    {categories.map(({name:category})=>(
                        <a key={category} href={appLink(`/courses?category=${encodeURIComponent(category)}`)} onClick={()=>setOpen(false)} className="menu-item"><i className={`${categoryIcon(category)} fa-fw meta-icon`}></i>{category}</a>
                    ))}
                </div>
            }
        </div>
    )
}
