import {useState} from 'react'
import * as yup from 'yup'
import {Modal} from './Modal.tsx'
import {Input} from '../common/Input.tsx'
import {Button} from '../common/Button.tsx'
import {textRule} from '../../validation/rules.ts'
import type {TextEditModalProps} from '../../interfaces/types.ts'

export function TextEditModal({title , label , value , isSaving , action , onClose} : TextEditModalProps){
    const [textError , setTextError] = useState<string>('');

    async function handleSave(formElement:HTMLFormElement){
        const form = new FormData(formElement);
        try{
            const text = await textRule(label , 1 , 2000).validate(form.get('text'));
            setTextError('');
            action(text);
        }
        catch(err){
            if(err instanceof yup.ValidationError){
                setTextError(err.message);
                return;
            }
            throw err;
        }
    }

    return(
        <Modal title={title} onClose={onClose}>
            <form noValidate onSubmit={(event)=>{event.preventDefault();handleSave(event.currentTarget)}} className="flex flex-col gap-[20px]">
                <Input label={label} name="text" defaultValue={value} isRequired={true} isTextarea={true} error={textError} onChange={()=>setTextError('')}></Input>
                <div className="flex flex-wrap justify-end gap-[12px]">
                    <Button label="Cancel" variant="btn-quiet" onClick={onClose}></Button>
                    <Button label="Save" type="submit" isLoading={isSaving}></Button>
                </div>
            </form>
        </Modal>
    )
}
