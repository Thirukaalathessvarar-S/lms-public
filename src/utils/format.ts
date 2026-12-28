export function formatDate(value:string | null){
    if(!value){
        return '-';
    }
    return new Date(value).toLocaleDateString('en-in' , {year:'numeric' , month:'short' , day:'numeric'});
}

export function formatDateTime(value:string | null){
    if(!value){
        return '-';
    }
    return new Date(value).toLocaleString('en-in' , {year:'numeric' , month:'short' , day:'numeric' , hour:'2-digit' , minute:'2-digit'});
}

export function formatPrice(price:number){
    return price===0 ? 'Free' : `₹${price.toLocaleString('en-in' , {minimumFractionDigits:price % 1===0 ? 0 : 2 , maximumFractionDigits:2})}`;
}

// 5400 -> 1 h 30 min
export function formatLength(seconds:number | null){
    if(!seconds){
        return '-';
    }
    const minutes = Math.max(1 , Math.round(seconds / 60));
    const hours = Math.floor(minutes / 60);
    if(hours===0){
        return `${minutes} min`;
    }
    return minutes % 60===0 ? `${hours} h` : `${hours} h ${minutes % 60} min`;
}

// 75 -> 1:15 , for a clock
export function formatClock(seconds:number){
    const whole = Math.max(0 , Math.floor(seconds));
    const hours = Math.floor(whole / 3600);
    const minutes = Math.floor(whole / 60) % 60;
    const rest = String(whole % 60).padStart(2 , '0');
    return hours > 0 ? `${hours}:${String(minutes).padStart(2 , '0')}:${rest}` : `${minutes}:${rest}`;
}

export function countWord(count:number , word:string){
    return `${count} ${word}${count===1 ? '' : word.endsWith('z') ? 'zes' : 's'}`;
}

export function levelWord(level:string){
    return level.charAt(0).toUpperCase() + level.slice(1);
}

// a date inside a backend message comes as an iso time , shown here as a local one
export function readableDates(message:string){
    return message.replace(/\d{4}-\d{2}-\d{2}T[\d:.]+Z/g , (value)=>formatDateTime(value));
}

export function isPast(date:string | null | undefined){
    return !!date && new Date(date).getTime() <= Date.now();
}
