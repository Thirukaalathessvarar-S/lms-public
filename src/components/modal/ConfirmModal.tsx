import {Modal} from './Modal.tsx'
import {Button} from '../common/Button.tsx'
import type {ConfirmModalProps} from '../../interfaces/types.ts'

export function ConfirmModal({icon , title , text , label , variant = 'btn' , action , onClose} : ConfirmModalProps){
    return(
        <Modal title={title} onClose={onClose}>
            <form onSubmit={(event)=>{event.preventDefault();action();onClose()}} className="flex flex-col gap-[24px]">
                <div className="flex items-start gap-[16px]">
                    <span className="icon-box"><i className={`fa-solid ${icon}`}></i></span>
                    <p>{text}</p>
                </div>
                <div className="flex flex-wrap justify-end gap-[12px]">
                    <Button label="Cancel" variant="btn-quiet" onClick={onClose}></Button>
                    <Button label={label} type="submit" variant={variant}></Button>
                </div>
            </form>
        </Modal>
    )
}
