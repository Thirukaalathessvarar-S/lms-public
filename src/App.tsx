import {Route , Routes} from 'react-router'
import {Toaster} from 'react-hot-toast'
import {ScrollToTop} from './utils/ScrollToTop.tsx'
import {ProtectedRoute} from './utils/ProtectedRoute.tsx'
import {AppLayout} from './layout/AppLayout.tsx'
import {FocusLayout} from './layout/FocusLayout.tsx'
import {StudentLayout} from './layout/StudentLayout.tsx'
import {LearnLayout} from './layout/LearnLayout.tsx'
import {Home} from './pages/Home.tsx'
import {Courses} from './pages/Courses.tsx'
import {Course} from './pages/Course.tsx'
import {Teacher} from './pages/Teacher.tsx'
import {Verify} from './pages/Verify.tsx'
import {Dashboard} from './pages/Dashboard.tsx'
import {MyCourses} from './pages/MyCourses.tsx'
import {Certificates} from './pages/Certificates.tsx'
import {Notifications} from './pages/Notifications.tsx'
import {Profile} from './pages/Profile.tsx'
import {Learn} from './pages/Learn.tsx'
import {Quiz} from './pages/Quiz.tsx'
import {Exam} from './pages/Exam.tsx'
import {Assignment} from './pages/Assignment.tsx'
import {LinkResolver} from './pages/links/LinkResolver.tsx'
import {StaffRedirect} from './pages/links/StaffRedirect.tsx'
import {CertificateLink} from './pages/links/CertificateLink.tsx'
import {CourseReviewLink} from './pages/links/CourseReviewLink.tsx'
import {NotFound} from './pages/NotFound.tsx'
import {Login} from './pages/auth/Login.tsx'
import {Register} from './pages/auth/Register.tsx'
import {ForgotPassword} from './pages/auth/ForgotPassword.tsx'
import {ResetPassword} from './pages/auth/ResetPassword.tsx'
import {VerifyEmail} from './pages/auth/VerifyEmail.tsx'

export default function App(){
    return(
        <>
            <ScrollToTop></ScrollToTop>
            <Toaster position="top-center" toastOptions={{className:'toast' , style:{animation:'none'} , duration:4000 , removeDelay:0 , success:{icon:<i className="fa-solid fa-circle-check"></i>} , error:{duration:6000 , icon:<i className="fa-solid fa-triangle-exclamation toast-warning"></i>}}}></Toaster>
            <Routes>
                <Route element={<AppLayout></AppLayout>}>
                    <Route path="/" element={<Home></Home>}></Route>
                    <Route path="/courses" element={<Courses></Courses>}></Route>
                    <Route path="/courses/:slug" element={<Course></Course>}></Route>
                    <Route path="/teachers/:teacherId" element={<Teacher></Teacher>}></Route>
                    <Route path="/verify" element={<Verify></Verify>}></Route>
                    <Route path="/verify/:code" element={<Verify></Verify>}></Route>
                    <Route path="/login" element={<Login></Login>}></Route>
                    <Route path="/register" element={<Register></Register>}></Route>
                    <Route path="/forgot-password" element={<ForgotPassword></ForgotPassword>}></Route>
                    <Route path="/reset-password" element={<ResetPassword></ResetPassword>}></Route>
                    <Route path="/verify-email" element={<VerifyEmail></VerifyEmail>}></Route>
                    <Route path="/courses/mine" element={<StaffRedirect></StaffRedirect>}></Route>
                    <Route path="/submissions/:id" element={<StaffRedirect></StaffRedirect>}></Route>
                    <Route path="/revisions/:id" element={<StaffRedirect></StaffRedirect>}></Route>
                    <Route path="*" element={<NotFound></NotFound>}></Route>
                </Route>
                <Route element={<ProtectedRoute></ProtectedRoute>}>
                    <Route element={<StudentLayout></StudentLayout>}>
                        <Route path="/dashboard" element={<Dashboard></Dashboard>}></Route>
                        <Route path="/my-courses" element={<MyCourses></MyCourses>}></Route>
                        <Route path="/certificates" element={<Certificates></Certificates>}></Route>
                        <Route path="/notifications" element={<Notifications></Notifications>}></Route>
                        <Route path="/profile" element={<Profile></Profile>}></Route>
                        <Route path="/lessons/:id" element={<LinkResolver kind="lesson"></LinkResolver>}></Route>
                        <Route path="/exam-attempts/:id" element={<LinkResolver kind="exam"></LinkResolver>}></Route>
                        <Route path="/quiz-attempts/:id" element={<LinkResolver kind="quiz"></LinkResolver>}></Route>
                    </Route>
                    <Route element={<LearnLayout></LearnLayout>}>
                        <Route path="/learn/:courseId" element={<Learn></Learn>}></Route>
                    </Route>
                    <Route path="/courses/:courseId/reviews" element={<CourseReviewLink></CourseReviewLink>}></Route>
                    <Route path="/certificates/:id" element={<CertificateLink></CertificateLink>}></Route>
                    <Route element={<FocusLayout></FocusLayout>}>
                        <Route path="/quizzes/:quizId" element={<Quiz></Quiz>}></Route>
                        <Route path="/exams/:examId" element={<Exam></Exam>}></Route>
                        <Route path="/assignments/:assignmentId" element={<Assignment></Assignment>}></Route>
                    </Route>
                </Route>
            </Routes>
        </>
    )
}
