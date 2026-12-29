import {APP_URL} from '../constants/brand.ts'

// courses , accounts and lessons live in the signed in app
export function appLink(path:string){
    return `${APP_URL}${path}`;
}
