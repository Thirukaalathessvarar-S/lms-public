let taken = '';

// the email link ends with #token=... , it is read once and taken out of the address bar
export function takeHashToken(){
    const token = new URLSearchParams(window.location.hash.slice(1)).get('token') ?? '';
    if(token!==''){
        taken = token;
        window.history.replaceState(window.history.state , '' , window.location.pathname);
    }
    return token || taken;
}
