import type {ApiError} from '../interfaces/types.ts'

// the backend's own message , or the fallback when there is none (no network , server down)
export function errorMessage(err:unknown , fallback:string){
    const message = (err as ApiError).response?.data?.message;
    if(Array.isArray(message)){
        return message[0] ?? fallback;
    }
    const waitSeconds = Number((err as ApiError).response?.headers?.['retry-after']);
    if(message && waitSeconds > 0){
        return `${message} (in ${waitSeconds > 90 ? `${Math.ceil(waitSeconds / 60)} minutes` : `${waitSeconds} seconds`})`;
    }
    return message ?? fallback;
}
