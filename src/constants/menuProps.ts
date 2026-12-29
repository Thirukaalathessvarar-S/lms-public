import type {NavLink , StudentLink , SelectOption , FeatureItem , SocialLink} from '../interfaces/types.ts'

export const headerLinks : NavLink[] = [
    {to:'/courses' , label:'Courses'},
    {to:'/verify' , label:'Verify certificate'}
]

export const studentLinks : StudentLink[] = [
    {to:'/dashboard' , label:'Home' , icon:'fa-solid fa-house'},
    {to:'/my-courses' , label:'My courses' , icon:'fa-solid fa-book-open'},
    {to:'/certificates' , label:'Certificates' , icon:'fa-solid fa-award'},
    {to:'/notifications' , label:'Notifications' , icon:'fa-solid fa-bell'},
    {to:'/profile' , label:'Profile' , icon:'fa-solid fa-user'}
]

export const levelOptions : SelectOption[] = [
    {value:'beginner' , label:'Beginner'},
    {value:'intermediate' , label:'Intermediate'},
    {value:'advanced' , label:'Advanced'}
]

export const priceOptions : SelectOption[] = [
    {value:'true' , label:'Free'},
    {value:'false' , label:'With a price'}
]

export const sortOptions : SelectOption[] = [
    {value:'newest' , label:'Newest'},
    {value:'rating' , label:'Top rated'},
    {value:'price' , label:'Lowest price'}
]

export const benefitItems : FeatureItem[] = [
    {icon:'fa-solid fa-circle-play' , title:'Short video lessons' , text:'Learn at your own pace'},
    {icon:'fa-solid fa-video' , title:'Live classes' , text:'Ask your teacher live'},
    {icon:'fa-solid fa-comments' , title:'Answers from teachers' , text:'Ask under any lesson'},
    {icon:'fa-solid fa-award' , title:'A certificate to show' , text:'Verified by its code'}
]

export const stepItems : FeatureItem[] = [
    {icon:'fa-solid fa-circle-play' , title:'Watch' , text:'Lessons open one after the other, so nothing is skipped.'},
    {icon:'fa-solid fa-pen-to-square' , title:'Practise' , text:'Quizzes and assignments show what you already know.'},
    {icon:'fa-solid fa-stopwatch' , title:'Take the exam' , text:'One timed exam at the end, marked by your teacher.'},
    {icon:'fa-solid fa-award' , title:'Get the certificate' , text:'Download it as a PDF with a code for employers.'}
]

// placeholders until the school has its own pages , put the real addresses here
export const socialLinks : SocialLink[] = [
    {label:'Facebook' , icon:'fa-brands fa-facebook' , url:'https://www.facebook.com'},
    {label:'Instagram' , icon:'fa-brands fa-instagram' , url:'https://www.instagram.com'},
    {label:'YouTube' , icon:'fa-brands fa-youtube' , url:'https://www.youtube.com'},
    {label:'LinkedIn' , icon:'fa-brands fa-linkedin' , url:'https://www.linkedin.com'}
]
