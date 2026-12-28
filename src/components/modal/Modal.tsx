import {useEffect} from 'react'
import {createPortal} from 'react-dom'
import useScrollLock from '../../hooks/UseScrollLock.ts'
import {Button} from '../common/Button.tsx'
import type {ModalProps} from '../../interfaces/types.ts'

// body is the parent , so an aos transform on the caller can not trap the fixed overlay
export function Modal({title , isWide , onClose , children} : ModalProps){
    useScrollLock();

    useEffect(()=>{
        function handleKey(event:KeyboardEvent){
            if(event.key==='Escape'){
                onClose();
            }
        }
        window.addEventListener('keydown' , handleKey);
        return ()=>{
            window.removeEventListener('keydown' , handleKey);
        };
    },[onClose])

    return(
        <>
            {createPortal(
                <div className="modal-overlay">
                    <div className={`modal-card ${isWide ? 'modal-wide' : ''}`}>
                        <div className="flex justify-between items-start gap-[12px]">
                            <h3>{title}</h3>
                            <Button label="" icon="fa-solid fa-xmark" title="Close" variant="btn-icon" onClick={onClose}></Button>
                        </div>
                        {children}
                    </div>
                </div>
            , document.body)}
        </>
    )
}
