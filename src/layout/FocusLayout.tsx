import {Outlet} from 'react-router'

// no menu and no footer , each page brings its own slim bar
export function FocusLayout(){
    return <div className="min-h-screen"><Outlet></Outlet></div>
}
