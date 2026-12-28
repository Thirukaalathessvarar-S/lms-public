import type {StatusLook} from '../interfaces/types.ts'

// every status of the api as a plain word , an icon and a tone
const statusLooks : {[status:string]:StatusLook} = {
    active:{label:'Active' , icon:'fa-solid fa-circle-play' , variant:'badge-green'},
    completed:{label:'Completed' , icon:'fa-solid fa-circle-check' , variant:'badge-green'},
    published:{label:'Result is out' , icon:'fa-solid fa-circle-check' , variant:'badge-green'},
    passed:{label:'Passed' , icon:'fa-solid fa-circle-check' , variant:'badge-green'},
    approved:{label:'Published' , icon:'fa-solid fa-circle-check' , variant:'badge-green'},
    valid:{label:'Valid' , icon:'fa-solid fa-circle-check' , variant:'badge-green'},
    open:{label:'Open now' , icon:'fa-solid fa-lock-open' , variant:'badge-green'},
    draft:{label:'Draft' , icon:'fa-solid fa-pen' , variant:'badge-mustard'},
    pending:{label:'Being checked' , icon:'fa-solid fa-hourglass-half' , variant:'badge-mustard'},
    returned:{label:'Marked' , icon:'fa-solid fa-reply' , variant:'badge-green'},
    due_soon:{label:'Due soon' , icon:'fa-solid fa-clock' , variant:'badge-mustard'},
    submitted:{label:'Handed in' , icon:'fa-solid fa-paper-plane' , variant:'badge-slate'},
    graded:{label:'Being checked' , icon:'fa-solid fa-hourglass-half' , variant:'badge-slate'},
    in_progress:{label:'In progress' , icon:'fa-solid fa-spinner' , variant:'badge-slate'},
    scheduled:{label:'Scheduled' , icon:'fa-solid fa-calendar' , variant:'badge-slate'},
    failed:{label:'Not passed' , icon:'fa-solid fa-circle-xmark' , variant:'badge-dark'},
    cancelled:{label:'Cancelled' , icon:'fa-solid fa-ban' , variant:'badge-dark'},
    expired:{label:'Expired' , icon:'fa-solid fa-calendar-xmark' , variant:'badge-dark'},
    overdue:{label:'Overdue' , icon:'fa-solid fa-triangle-exclamation' , variant:'badge-dark'},
    rejected:{label:'Not published' , icon:'fa-solid fa-circle-xmark' , variant:'badge-dark'},
    revoked:{label:'Revoked' , icon:'fa-solid fa-ban' , variant:'badge-dark'},
    closed:{label:'Closed' , icon:'fa-solid fa-lock' , variant:'badge-dark'},
    not_open:{label:'Not open yet' , icon:'fa-solid fa-lock' , variant:'badge-sage'},
    not_started:{label:'Not started' , icon:'fa-regular fa-circle' , variant:'badge-sage'}
}

export function statusLook(status:string): StatusLook{
    return statusLooks[status] ?? {label:status.replaceAll('_' , ' ') , icon:'fa-solid fa-circle-info' , variant:'badge-sage'};
}
