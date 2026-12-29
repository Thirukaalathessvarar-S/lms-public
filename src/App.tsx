import {Routes , Route} from 'react-router'
import {Toaster} from 'react-hot-toast'
import {ScrollToTop} from './utils/ScrollToTop.tsx'
import {AppLayout} from './layout/AppLayout.tsx'
import {Home} from './pages/Home.tsx'
import {Verify} from './pages/Verify.tsx'
import {OpenApp} from './pages/links/OpenApp.tsx'

export default function App(){
    return(
        <>
            <ScrollToTop></ScrollToTop>
            <Toaster position="top-center" toastOptions={{className:'toast' , style:{animation:'none'} , duration:4000 , removeDelay:0 , success:{icon:<i className="fa-solid fa-circle-check"></i>} , error:{duration:6000 , icon:<i className="fa-solid fa-triangle-exclamation toast-warning"></i>}}}></Toaster>
            <Routes>
                <Route element={<AppLayout></AppLayout>}>
                    <Route path="/" element={<Home></Home>}></Route>
                    <Route path="/verify" element={<Verify></Verify>}></Route>
                    <Route path="/verify/:code" element={<Verify></Verify>}></Route>
                    <Route path="*" element={<OpenApp></OpenApp>}></Route>
                </Route>
            </Routes>
        </>
    )
}
