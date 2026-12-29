import {Outlet} from 'react-router'
import {Header} from '../components/navigation/Header.tsx'
import {Footer} from '../components/navigation/Footer.tsx'

export function AppLayout(){
    return(
        <div className="min-h-screen flex flex-col">
            <Header></Header>
            <main className="flex-1"><Outlet></Outlet></main>
            <Footer></Footer>
        </div>
    )
}
