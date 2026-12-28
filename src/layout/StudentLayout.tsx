import {Outlet} from 'react-router'
import {Header} from '../components/navigation/Header.tsx'
import {VerifyBanner} from '../components/navigation/VerifyBanner.tsx'
import {StudentMenu} from '../components/navigation/StudentMenu.tsx'

export function StudentLayout(){
    return(
        <div className="min-h-screen flex flex-col">
            <Header></Header>
            <VerifyBanner></VerifyBanner>
            <div className="container page flex-1 flex max-lg:flex-col justify-between max-lg:justify-start gap-[24px]">
                <StudentMenu></StudentMenu>
                <main className="w-[77%] max-lg:w-[100%]"><Outlet></Outlet></main>
            </div>
        </div>
    )
}
