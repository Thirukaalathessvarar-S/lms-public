import {useRef} from 'react'
import type {CodeEditorProps} from '../../interfaces/types.ts'

// a plain code box : Tab puts 4 spaces , Escape then Tab leaves the box
export function CodeEditor({label , name , value , onChange} : CodeEditorProps){
    const boxRef = useRef<HTMLTextAreaElement | null>(null);
    const isLeavingRef = useRef<boolean>(false);

    function handleKey(key:string){
        const box = boxRef.current;
        if(key==='Escape'){
            isLeavingRef.current = true;
            return false;
        }
        if(key!=='Tab' || !box || isLeavingRef.current){
            isLeavingRef.current = false;
            return false;
        }
        const start = box.selectionStart;
        onChange(value.slice(0 , start) + '    ' + value.slice(box.selectionEnd));
        requestAnimationFrame(()=>box.setSelectionRange(start + 4 , start + 4));
        return true;
    }

    return(
        <div>
            <label htmlFor={name} className="block label">{label}</label>
            <textarea ref={boxRef} id={name} value={value} spellCheck={false} onChange={(event)=>onChange(event.target.value)} onKeyDown={(event)=>{if(handleKey(event.key)){event.preventDefault()}}} className="input code-input mt-[6px]"></textarea>
        </div>
    )
}
