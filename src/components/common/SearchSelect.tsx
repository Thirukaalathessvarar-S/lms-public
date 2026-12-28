import {useEffect , useRef , useState} from 'react'
import {ErrorText} from './ErrorText.tsx'
import type {SearchSelectProps} from '../../interfaces/types.ts'

// a long list the user types to narrow , the hidden input carries the picked value to FormData
export function SearchSelect({label , name , options , defaultValue , placeholder = 'Type to search' , isRequired , error , onChange} : SearchSelectProps){
    const [value , setValue] = useState<string>(defaultValue ?? '');
    const [query , setQuery] = useState<string>(options.find((option)=>option.value===defaultValue)?.label ?? '');
    const [isOpen , setOpen] = useState<boolean>(false);
    const [activeIndex , setActiveIndex] = useState<number>(0);
    const boxRef = useRef<HTMLDivElement | null>(null);
    const listRef = useRef<HTMLDivElement | null>(null);
    const pickedLabel = options.find((option)=>option.value===value)?.label ?? '';

    // the picked value in the box shows the whole list , typed text narrows it
    const search = query.trim().toLowerCase();
    const isTyping = search!=='' && query!==pickedLabel;
    const matches = isTyping ? options.filter((option)=>option.label.toLowerCase().includes(search)) : options;

    useEffect(()=>{
        if(!isOpen){
            return;
        }
        function handleOutside(event:MouseEvent){
            if(!boxRef.current?.contains(event.target as Node)){
                handleClose();
            }
        }
        document.addEventListener('mousedown' , handleOutside);
        return ()=>{
            document.removeEventListener('mousedown' , handleOutside);
        };
    },[isOpen , query , value])

    // keeps the highlighted row in view
    useEffect(()=>{
        const row = listRef.current?.children[activeIndex];
        if(isOpen && row){
            row.scrollIntoView({block:'nearest'});
        }
    },[isOpen , activeIndex])

    function handlePick(picked:string){
        setValue(picked);
        setQuery(options.find((option)=>option.value===picked)?.label ?? '');
        setOpen(false);
        if(picked!==value){
            onChange?.(picked);
        }
    }

    // text that is not a picked option is never kept , an empty box clears the choice
    function handleClose(){
        const exact = options.find((option)=>option.label.toLowerCase()===search);
        if(exact || search===''){
            handlePick(exact?.value ?? '');
            return;
        }
        setQuery(pickedLabel);
        setOpen(false);
    }

    // true = the list used the key , so the form does not get it
    function handleKey(key:string){
        if(key==='ArrowDown'){
            setOpen(true);
            setActiveIndex(isOpen ? Math.min(activeIndex + 1 , matches.length - 1) : 0);
            return true;
        }
        if(key==='ArrowUp'){
            setActiveIndex(Math.max(activeIndex - 1 , 0));
            return true;
        }
        if(key==='Enter' && isOpen){
            if(matches[activeIndex]){
                handlePick(matches[activeIndex].value);
            }
            return true;
        }
        if(key==='Escape' && isOpen){
            handleClose();
            return true;
        }
        if(key==='Tab' && isOpen){
            handleClose();
        }
        return false;
    }

    return(
        <div>
            <label htmlFor={name} className="block label">{label}{isRequired && ' *'}</label>
            <div ref={boxRef} className="relative mt-[6px]">
                <input type="hidden" name={name} value={value}></input>
                <input id={name} value={query} onChange={(event)=>{setQuery(event.target.value);setActiveIndex(0);setOpen(true)}} onFocus={()=>setOpen(true)} onClick={()=>setOpen(true)} onKeyDown={(event)=>{if(handleKey(event.key)){event.preventDefault();event.stopPropagation()}}} placeholder={placeholder} autoComplete="off" spellCheck={false} className={`input select ${error ? 'input-error' : ''}`}></input>
                {isOpen &&
                    <div ref={listRef} className="search-panel">
                        {matches.length===0 && <p className="small-text py-[10px] px-[12px]">No match for "{query.trim()}"</p>}
                        {matches.map((option , index)=>(
                            <button type="button" key={option.value} tabIndex={-1} onMouseDown={(event)=>event.preventDefault()} onMouseMove={()=>setActiveIndex(index)} onClick={()=>handlePick(option.value)} className={`search-option ${index===activeIndex ? 'search-option-active' : ''} ${option.value===value ? 'search-option-picked' : ''}`}>{option.label}</button>
                        ))}
                    </div>
                }
            </div>
            <ErrorText message={error}></ErrorText>
        </div>
    )
}
