import {Outlet} from 'react-router'
import {Header} from '../components/navigation/Header.tsx'
import {VerifyBanner} from '../components/navigation/VerifyBanner.tsx'

// the lesson player has no marketing footer under it , nothing pulls the student away
export function LearnLayout(){
    return(
        <div className="min-h-screen flex flex-col">
            <Header></Header>
            <VerifyBanner></VerifyBanner>
            <main className="flex-1"><Outlet></Outlet></main>
        </div>
    )
}
