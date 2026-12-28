// every type of the app , one file (his rule for these projects)

// api
// the part of an axios error the app reads , nest sends one message or a list
export type ApiError = {
    response?:{status?:number; headers?:{[name:string]:string}; data?:{message?:string | string[]}};
}

// what every call resolves to , the interceptor returns the body itself
export type ApiBody = {
    success:boolean;
    statusCode:number;
    data:any;                   // each endpoint sends its own shape , the thunk gives it its type
    message?:string;
    total?:number;              // paged lists only
    hasMore?:boolean;
}

// what the api client needs from the store , set once by store.ts
export type AuthHandlers = {
    getAccessToken:()=>string;
    signOut:()=>void;
}

// user and auth
export type Role = 'super_admin' | 'admin' | 'teacher' | 'student'

export type User = {
    id:string;
    firstName:string;
    lastName:string;
    email:string;
    role:Role;
    status:'active' | 'suspended';
    avatarUrl:string | null;
    isEmailVerified:boolean;
    createdAt:string;
}

export type Auth = {
    accessToken:string | null;
    user:User | null;
}

export type LoginResult = {
    accessToken:string;
    user:User;
}

export type AuthState = {
    loading:boolean;
    error:string;
    message:string;
}

export type UserState = {
    me:User | null;
    loading:boolean;
    error:string;
    saving:boolean;
    savingId:string | null;
}

// courses
export type CourseLevel = 'beginner' | 'intermediate' | 'advanced'

export type Course = {
    id:string;
    title:string;
    slug:string;
    description:string;
    thumbnailUrl:string | null;
    category:string;
    level:CourseLevel;
    price:number;
    teacherId:string;
    status:string;
    reviewNote:string | null;
    ratingAverage:number;
    ratingCount:number;
    publishedAt:string | null;
    createdAt:string;
    revisionId:string | null;
}

export type CourseState = {
    detail:Course | null;
    loading:boolean;
    error:string;
    saving:boolean;
    savingId:string | null;
}

export type IdQuery = {
    id:string;
    token:string;
}

// public
export type PublicTeacherSummary = {
    id:string;
    name:string;
    avatarUrl:string | null;
    bio?:string | null;                 // optional : an older api leaves them out
    yearsOfExperience?:number | null;
}

export type PublicCourse = {
    id:string;
    title:string;
    slug:string;
    description:string;
    thumbnailUrl:string | null;
    category:string;
    level:CourseLevel;
    price:number;
    ratingAverage:number;
    ratingCount:number;
    publishedAt:string | null;
    lessonCount:number;
    totalDurationSeconds:number;
    teacher:PublicTeacherSummary;
}

export type PublicLesson = {
    id:string;
    title:string;
    order:number;
    type:string;
    durationSeconds:number | null;
    isFreePreview:boolean;
}

export type PublicReview = {
    rating:number;
    body:string;
    reviewerName:string;
    createdAt:string;
}

export type PublicTeacher = {
    id:string;
    name:string;
    avatarUrl:string | null;
    bio?:string | null;
    yearsOfExperience?:number | null;
    studentsTaught?:number;
    ratingAverage?:number;
    ratingCount?:number;
    courses:PublicCourse[];
}

export type LessonPreview = {
    title:string;
    notes:string | null;
    videoUrl:string | null;
    durationSeconds:number | null;
}

export type PublicCourseQuery = {
    search?:string;
    category?:string;
    level?:string;
    isFree?:string;             // 'true' or 'false' , left out = both
    sort?:string;
    skip?:number;
    limit?:number;
}

export type PublicReviewQuery = {
    slug:string;
    skip:number;
}

// a review on the home page , with the course it is about
export type HomeReview = PublicReview & {
    courseTitle:string;
    courseSlug:string;
}

export type PublicState = {
    courses:PublicCourse[];
    total:number;
    categories:string[];
    detail:PublicCourse | null;
    lessons:PublicLesson[];
    reviews:PublicReview[];
    reviewTotal:number;
    homeReviews:HomeReview[];
    suggested:PublicCourse[];           // shown under a search with no match
    teacher:PublicTeacher | null;
    preview:LessonPreview | null;
    previewError:string;
    categoryError:string;
    loadingReviews:boolean;
    loading:boolean;
    error:string;
}

// lessons
export type Progress = {
    lastPositionSeconds:number;
    watchedSeconds:number;
    isVideoFinished:boolean;
    completedAt:string | null;
}

export type Lesson = {
    id:string;
    courseId:string;
    title:string;
    order:number;
    type:'video' | 'live';
    videoUrl:string | null;
    durationSeconds:number | null;
    notes:string | null;
    isFreePreview:boolean;
    startsAt:string | null;
    durationMinutes:number | null;
    meetingUrl:string | null;
    recordingUrl:string | null;
    cancelledAt:string | null;
    progress:Progress | null;
    isLocked?:boolean;          // the lesson list only
    isCompleted?:boolean;
}

export type LessonState = {
    items:Lesson[];
    detail:Lesson | null;
    loading:boolean;
    error:string;
    saving:boolean;
    savingId:string | null;
}

export type ProgressQuery = {
    lessonId:string;
    courseId:string;
    fromSeconds:number;
    toSeconds:number;
    token:string;
}

export type ProgressResult = {
    lessonId:string;
    progress:Progress;
}

// q&a under a lesson
export type Comment = {
    id:string;
    lessonId:string;
    parentId:string | null;
    body:string;
    authorId:string;
    authorName:string;
    authorRole:Role;
    isEdited:boolean;
    isApproved:boolean;         // false = the teacher has not answered yet
    likesCount:number;
    createdAt:string;
}

export type CommentState = {
    items:Comment[];
    replies:Comment[];
    loading:boolean;
    error:string;
    saving:boolean;
}

export type CommentQuery = {
    lessonId:string;
    body:string;
    parentId?:string;
    token:string;
}

// questions , shared by quizzes and exams
export type QuestionType = 'single' | 'multiple' | 'true_false' | 'fill_blank' | 'matching' | 'ordering' | 'hotspot' | 'code' | 'essay' | 'file_upload'

export type OptionContent = {
    body:string;
    isCorrect:boolean;
}

export type FileType = 'pdf' | 'docx' | 'zip' | 'jpg' | 'png' | 'csv'

export type CodeLanguage = 'python' | 'javascript' | 'sql'

// a file kept in the storage bucket , the database keeps only this
export type StoredFile = {
    key:string;
    name:string;
    type:FileType;
    sizeBytes:number;
}

// the browser sends the file to uploadUrl , then the file goes back to the api unchanged
export type UploadLink = {
    file:StoredFile;
    uploadUrl:string;
    contentType:string;
}

export type CodeTestCase = {
    input:string;
    expectedOutput:string;
    isHidden:boolean;
}

export type SqlCell = string | number | boolean | null

// the settings of every question type in one shape , each type fills its own fields
export type QuestionSettings = {
    blanks?:string[][];                             // fill blank : the accepted answers of each blank
    pairs?:{left:string; right:string}[];           // matching
    items?:string[];                                // ordering , in the right order
    image?:StoredFile;                              // hotspot
    area?:{leftPercent:number; topPercent:number; widthPercent:number; heightPercent:number};
    language?:CodeLanguage;                         // code
    starterCode?:string;
    referenceSolution?:string;
    testCases?:CodeTestCase[];
    sampleDatabase?:string;
    csvFile?:StoredFile;
    correctQuery?:string;
    expectedRows?:SqlCell[][];
    isOrderImportant?:boolean;
    allowedFileTypes?:FileType[];                   // file upload
    maxFileSizeBytes?:number;
}

export type QuestionContent = {
    id?:string;
    body:string;
    type:QuestionType;
    settings:QuestionSettings;
    explanation:string | null;
    options:OptionContent[];
    marks?:number;
}

// what a student gets , nothing that gives the answer away (code keeps its tests , the browser runs them)
export type StudentSettings = {
    blankCount?:number;
    lefts?:string[];
    rights?:string[];
    items?:string[];
    imageUrl?:string;
    language?:CodeLanguage;
    starterCode?:string;
    testCases?:CodeTestCase[];
    sampleDatabase?:string;
    csvUrl?:string;
    expectedRows?:SqlCell[][];
    isOrderImportant?:boolean;
    allowedFileTypes?:FileType[];
    maxFileSizeBytes?:number;
}

export type StudentQuestion = {
    id:string;
    type:QuestionType;
    body:string;
    options:{id:string; body:string}[];
    settings:StudentSettings;
}

// one answer of any type , the api checks it against the question type
export type AnswerValue = {
    optionIds?:string[];
    blanks?:string[];
    matches?:string[];
    items?:string[];
    xPercent?:number;
    yPercent?:number;
    code?:string;
    passedTests?:boolean[];
    text?:string;
    files?:StoredFile[];
}

export type SubmittedAnswer = {
    questionId:string;
    answer:AnswerValue | null;
}

export type AnswerResult = {
    answerId:string;
    question:StudentQuestion;
    answer:AnswerValue | null;
    points:number | null;
    correctOptionIds:string[];
    correctSettings:QuestionSettings;
    explanation:string | null;
    penaltyPoints:number | null;
    penaltyReason:string | null;
    maxMarks?:number;                   // exams only
    feedback?:string | null;
}

// quizzes
export type Quiz = {
    id:string;
    lessonId:string;
    title:string;
    type:'normal' | 'practice';
    timeLimitSeconds:number | null;
    passPercent:number;
    isRequired:boolean;
    questions?:QuestionContent[];
}

export type QuizAttempt = {
    id:string;
    quizId:string;
    studentId:string;
    status:string;
    passPercent:number;
    scorePercent:number | null;
    isPassed:boolean;
    startedAt:string;
    submittedAt:string | null;
    questions?:StudentQuestion[];
    results?:AnswerResult[];
}

// answers per attempt , then per question
export type QuizDrafts = {
    [attemptId:string]:{[questionId:string]:AnswerValue | null};
}

export type DraftAnswer = {
    attemptId:string;
    questionId:string;
    answer:AnswerValue | null;
}

export type QuizState = {
    drafts:QuizDrafts;
    items:Quiz[];
    detail:Quiz | null;                 // one quiz with its questions , for editing
    attempt:QuizAttempt | null;
    attempts:QuizAttempt[];
    loading:boolean;
    error:string;
    saving:boolean;
}

export type SubmitQuizQuery = {
    attemptId:string;
    answers:SubmittedAnswer[];
    token:string;
}

// assignments
export type Assignment = {
    id:string;
    courseId:string;
    lessonId:string | null;
    title:string;
    instructions:string;
    dueAt:string;
    cutOffAt:string | null;
    isPublished:boolean;
    isRequired:boolean;
    maxMarks:number;
    passMarks:number;
    allowsText:boolean;
    allowsFiles:boolean;
    allowedFileTypes:FileType[];
    maxFileSizeBytes:number;
    unlockLessonId:string | null;
    deletedAt?:string | null;
}

export type Submission = {
    id:string;
    assignmentId:string;
    studentId:string;
    status:string;
    textAnswer:string | null;
    files:StoredFile[];
    marks:number | null;
    feedback:string | null;
    isLate:boolean;
    submittedAt:string | null;
    gradedAt:string | null;
}

export type AssignmentState = {
    items:Assignment[];
    detail:Assignment | null;
    submission:Submission | null;
    loading:boolean;
    error:string;
    saving:boolean;
    savingId:string | null;
}

export type SaveSubmissionQuery = {
    assignmentId:string;
    textAnswer:string;
    files:StoredFile[];         // already uploaded and kept
    newFiles:File[];            // uploaded by the thunk before the save
    isSubmit:boolean;           // false = save a draft only
    token:string;
}

export type FileLinkQuery = {
    id:string;                  // the submission or the exam answer
    file:StoredFile;
    token:string;
}

// exams
export type Exam = {
    id:string;
    title:string;
    instructions:string;
    isPublished:boolean;
    isMandatory:boolean;
    mode:'self_paced' | 'batch';
    windowDays:number | null;
    timeLimitSeconds:number;
    questionCount:number;
    passPercent:number;
    maxAttempts:number;
    retryWaitHours:number;
    revisionId:string | null;
    questions?:QuestionContent[];
    isUnlocked?:boolean;        // student only
    opensAt?:string | null;
    closesAt?:string | null;
}

export type ExamQuestion = StudentQuestion & {
    answer:AnswerValue | null;
}

export type ExamAttempt = {
    id:string;
    examId:string;
    studentId:string;
    status:string;
    scorePercent:number | null;
    isPassed:boolean | null;
    startedAt:string;
    deadlineAt:string;
    submittedAt:string | null;
    passPercent:number;
    publishedAt:string | null;
    questions?:ExamQuestion[];
    results?:AnswerResult[];
    answers?:ReviewAnswer[];    // staff only
}

export type ChecklistItem = {
    id:string;
    title:string;
    note:string;
    to:string;
}

export type ExamChecklist = {
    courseId:string;
    items:ChecklistItem[];
}

export type ExamState = {
    checklist:ExamChecklist | null;     // what is still open before a locked exam
    items:Exam[];
    detail:Exam | null;         // one exam with its pool , for editing
    attempt:ExamAttempt | null;
    attempts:ExamAttempt[];
    courseId:string;            // the course of the open exam , the api does not send it with the exam
    loading:boolean;
    error:string;
    saving:boolean;
    savingIds:string[];         // the questions whose answer is on its way
    failedIds:string[];         // the questions whose last save failed
}

export type ExamAnswerQuery = {
    attemptId:string;
    questionId:string;
    answer:AnswerValue | null;
    token:string;
}

export type ExamFileQuery = {
    attemptId:string;
    questionId:string;
    files:StoredFile[];         // kept
    newFiles:File[];            // uploaded first
    token:string;
}

// enrollments , reviews , certificates , notifications
export type Enrollment = {
    id:string;
    courseId:string;
    status:string;
    type:string;
    progressPercent:number;
    isInactive:boolean;
    enrolledAt:string;
    expiresAt:string | null;
    lastAccessedAt:string | null;
    completedAt:string | null;
}

// what comes next in one course , for the student home
export type CourseOutlook = {
    courseId:string;
    lessons:Lesson[];
    assignments:Assignment[];
    exams:Exam[];
}

export type IdListQuery = {
    ids:string[];
    token:string;
}

export type EnrollmentQuery = {
    skip:number;
    limit:number;
    token:string;
}

export type EnrollmentState = {
    items:Enrollment[];
    total:number;
    courses:{[courseId:string]:Course | null};      // null = the course no longer opens
    outlooks:CourseOutlook[];
    outlookError:string;
    loading:boolean;
    error:string;
    saving:boolean;
    savingId:string | null;
}

export type Review = {
    id:string;
    courseId:string;
    status:string;
    rating:number | null;       // the api hides both until an admin approves the review
    body:string | null;
}

export type ReviewBody = {
    courseId:string;
    rating:number;
    body:string;
}

export type ReviewState = {
    mine:Review | null;
    loading:boolean;
    error:string;
    saving:boolean;
    savingId:string | null;
}

export type Certificate = {
    id:string;
    certificateCode:string;
    courseId:string;
    studentName:string;
    courseTitle:string;
    teacherName:string;
    issuedAt:string;
    revokedAt:string | null;
    revokeReason:string | null;
}

export type VerifiedCertificate = {
    studentName:string;
    courseTitle:string;
    teacherName:string;
    issuedAt:string;
    validity:'valid' | 'revoked';
}

export type CertificateState = {
    items:Certificate[];
    total:number;
    verified:VerifiedCertificate | null;
    loading:boolean;
    error:string;
    savingId:string | null;
}

export type DownloadQuery = {
    id:string;
    code:string;
    token:string;
}

export type Notification = {
    id:string;
    title:string;
    body:string;
    event:string;
    link:string;
    readAt:string | null;
    createdAt:string;
}

export type NoticeText = {
    title:string;
    body:string;
    link:string;
    action:string;
}

export type NotificationState = {
    items:Notification[];
    total:number;
    unreadCount:number;
    loading:boolean;
    error:string;
}

export type ProfileBody = {
    firstName:string;
    lastName:string;
    avatarUrl:string | null;
}

export type PasswordBody = {
    currentPassword:string;
    newPassword:string;
}

// batches , groups of students in one course
export type Batch = {
    id:string;
    courseId:string;
    name:string;
    createdAt:string;
}

export type BatchState = {
    mine:Batch | null;                  // the student's own batch
    loading:boolean;
    error:string;
    saving:boolean;
    savingId:string | null;
}

// marking : what the staff sees of one answer , with the flag and the penalty
export type ReviewAnswer = {
    id:string;
    attemptId:string;
    studentId:string;
    questionId:string;
    questionBody:string;
    questionType:QuestionType;
    questionSettings:QuestionSettings;
    answer:AnswerValue | null;
    points:number | null;
    isFlagged:boolean;
    suggestedPenaltyPoints:number | null;
    suggestedReason:string | null;
    suggestedById:string | null;
    penaltyPoints:number | null;
    penaltyReason:string | null;
    penalisedById:string | null;
    penalisedAt:string | null;
    maxMarks?:number;                   // exam answers only
    feedback?:string | null;
    rerunPassed?:boolean | null;
    rerunAt?:string | null;
    reviewedById?:string | null;
    reviewedAt?:string | null;
}


// running code in the browser
export type DatasetTable = {
    name:string;
    columns:string[];
    rows:(string | number)[][];
}

export type TestResult = {
    input:string;
    expectedOutput:string;
    output:string;
    error:string;
    isPassed:boolean;
    isHidden:boolean;
}

export type CodeRun = {
    passedTests:boolean[];
    tests:TestResult[];                 // python and javascript
    rows:SqlCell[][];                   // sql
    columns:string[];
    error:string;
}

export type CodeRunQuery = {
    key:string;                         // where the result shows , a question or an answer id
    language:CodeLanguage;
    code:string;
    testCases?:CodeTestCase[];
    sampleDatabase?:string;
    csvUrl?:string;
    expectedRows?:SqlCell[][];
    isOrderImportant?:boolean;
}

export type CodeState = {
    samples:DatasetTable[];
    runs:{[key:string]:CodeRun};
    runningKey:string;
    error:string;
}

// forms
// what collectErrors returns , it fits every <Form>Errors type below
export type FieldErrors = {[field:string]:string}

export type LoginValues = {
    email:string;
    password:string;
}

export type RegisterValues = {
    firstName:string;
    lastName:string;
    email:string;
    password:string;
}

export type SelectOption = {
    value:string;
    label:string;
}

export type StatusLook = {
    label:string;
    icon:string;
    variant:string;                     // badge-mustard , badge-slate , badge-dark , badge-sage
}

export type SocialLink = {
    label:string;
    icon:string;
    url:string;
}

export type FeatureItem = {
    icon:string;
    title:string;
    text:string;
}

export type StudentLink = {
    to:string;
    label:string;
    icon:string;
}

export type NavLink = {
    to:string;
    label:string;
}

export type LoginErrors = {
    email?:string;
    password?:string;
}

export type LoginField = 'email' | 'password'

export type RegisterErrors = {
    firstName?:string;
    lastName?:string;
    email?:string;
    password?:string;
}

export type RegisterField = 'firstName' | 'lastName' | 'email' | 'password'

export type ResetValues = {
    newPassword:string;
    confirmPassword:string;
}

export type ResetErrors = {
    newPassword?:string;
    confirmPassword?:string;
}

export type ResetField = 'newPassword' | 'confirmPassword'

export type PasswordValues = {
    currentPassword:string;
    newPassword:string;
}

export type PasswordErrors = {
    currentPassword?:string;
    newPassword?:string;
}

export type PasswordField = 'currentPassword' | 'newPassword'

export type ReviewValues = {
    rating:number;
    body:string;
}

export type ReviewErrors = {
    rating?:string;
    body?:string;
}

export type ReviewField = 'rating' | 'body'

export type ProfileValues = {
    firstName:string;
    lastName:string;
    avatarUrl?:string;
}

export type ProfileErrors = {
    firstName?:string;
    lastName?:string;
    avatarUrl?:string;
}

export type ProfileField = 'firstName' | 'lastName' | 'avatarUrl'

// props
export type ButtonProps = {
    label:string;                       // empty = an icon button , it then needs a title
    icon?:string;                       // font awesome classes , e.g. 'fa-solid fa-xmark'
    variant?:string;                    // an index.css class name , never utilities
    type?:'button' | 'submit';
    title?:string;
    isDisabled?:boolean;
    isLoading?:boolean;
    onClick?:()=>void;
    children?:React.ReactNode;
}

export type LinkButtonProps = {
    to:string;
    label:string;
    icon?:string;
    variant?:string;
    isOutside?:boolean;                 // a link to another site
}

export type InputProps = {
    label:string;
    name:string;                        // also the id , the label points at it
    type?:string;
    placeholder?:string;
    defaultValue?:string | number;
    inputMode?:'text' | 'numeric' | 'decimal' | 'email' | 'tel' | 'url';
    autoComplete?:string;
    isRequired?:boolean;
    isTextarea?:boolean;
    isDisabled?:boolean;
    help?:string;
    error?:string;
    onChange?:(value:string)=>void;
    onBlur?:()=>void;
    children?:React.ReactNode;          // a button inside the field , on the right
}

export type PasswordInputProps = {
    label:string;
    name:string;
    placeholder?:string;
    autoComplete?:string;
    isRequired?:boolean;
    help?:string;
    error?:string;
    onChange?:()=>void;
}

export type SelectProps = {
    label:string;
    name:string;
    options:SelectOption[];
    defaultValue?:string;
    placeholder?:string;
    isAnyAllowed?:boolean;              // the first option can be picked again , for filters
    isRequired?:boolean;
    isDisabled?:boolean;
    error?:string;
    onChange?:(value:string)=>void;
}

export type SearchSelectProps = {
    label:string;
    name:string;
    options:SelectOption[];
    defaultValue?:string;
    placeholder?:string;
    isRequired?:boolean;
    error?:string;
    onChange?:(value:string)=>void;
}

export type SearchBoxProps = {
    name:string;
    placeholder:string;
    defaultValue?:string;
    onSearch:(text:string)=>void;
}

export type CheckOptionProps = {
    label:string;
    name?:string;
    type?:'checkbox' | 'radio';
    variant?:string;
    isChecked?:boolean;                 // controlled when onChange is given
    defaultChecked?:boolean;
    isDisabled?:boolean;
    onChange?:(isChecked:boolean)=>void;
}

export type FileInputProps = {
    label:string;
    accept:string;                      // .pdf,.png
    isMultiple?:boolean;
    isDisabled?:boolean;
    error?:string;
    onChange:(files:File[])=>void;
}

export type CodeEditorProps = {
    label:string;
    name:string;
    value:string;
    onChange:(value:string)=>void;
}

export type BadgeProps = {
    label:string;
    icon:string;
    variant?:string;
}

export type StatusBadgeProps = {
    status:string;
}

export type AvatarProps = {
    name:string;
    url?:string | null;
    isLarge?:boolean;
}

export type RatingProps = {
    average:number;
    count?:number;
}

export type ProgressBarProps = {
    percent:number;
}

export type StatBlockProps = {
    icon:string;
    value:string | number;
    label:string;
    isCompact?:boolean;                 // three in one row on a phone , the icon sits above the number
}

export type BreadcrumbProps = {
    links:NavLink[];
    current:string;
}

export type TabItem = {
    id:string;
    label:string;
    icon?:string;
    count?:number;
}

export type TabsProps = {
    items:TabItem[];
    activeId:string;
    onPick:(id:string)=>void;
}

export type PaginationProps = {
    currentPage:number;
    pageSize:number;
    total:number;
    onPage:(page:number)=>void;
}

export type MenuAction = {
    label:string;
    icon:string;
    onPick:()=>void;
}

export type RowMenuProps = {
    title:string;
    actions:MenuAction[];
}

export type CourseCoverProps = {
    title:string;
    category:string;
    url?:string | null;
    isPlain?:boolean;                   // no words on the cover , for small sizes
}

export type LoaderProps = {
    kind:'cards' | 'rows' | 'page' | 'panel';
    count?:number;
}

export type EmptyStateProps = {
    icon:string;
    title:string;
    text:string;
    children?:React.ReactNode;          // one action
}

export type ErrorStateProps = {
    message:string;
    onRetry?:()=>void;
    children?:React.ReactNode;
}

export type ErrorTextProps = {
    message?:string;
}

export type SectionHeadProps = {
    eyebrow?:string;
    title:string;
    text?:string;
}

export type ModalProps = {
    title:string;
    isWide?:boolean;
    onClose:()=>void;
    children:React.ReactNode;
}

export type ConfirmModalProps = {
    icon:string;                       // font awesome name , fa-right-from-bracket
    title:string;
    text:string;
    label:string;                      // the confirm button text
    variant?:string;                   // btn-danger for a risky action
    action:()=>void;                   // runs when the user confirms
    onClose:()=>void;
}

export type TextEditModalProps = {
    title:string;
    label:string;
    value:string;
    isSaving:boolean;
    action:(value:string)=>void;
    onClose:()=>void;
}

export type CourseCardProps = {
    course:PublicCourse;
    aos?:string;
}

export type EnrolledCardProps = {
    enrollment:Enrollment;
    course:Course | null | undefined;   // undefined = still loading
    onLeave:()=>void;
}

export type FeatureCardProps = {
    item:FeatureItem;
    step?:number;
    aos:string;
}

export type AuthPanelProps = {
    title:string;
    text:string;
    image:string;
    alt:string;
    children:React.ReactNode;
}

export type EnrollCardProps = {
    course:PublicCourse;
}

export type PreviewModalProps = {
    lessonId:string;
    onClose:()=>void;
}

export type VerifyResultProps = {
    certificate:VerifiedCertificate;
}

export type ComingItem = {
    id:string;
    icon:string;
    title:string;
    courseTitle:string;
    at:string;
    word:string;                        // Starts , Due , Closes
    to:string;
}

export type CertificateCardProps = {
    certificate:Certificate;
    isOpen:boolean;
}

export type LessonProps = {
    lesson:Lesson;
}

export type LessonOutlineProps = {
    lessonId:string;                    // the open lesson , empty when a panel is open
    onPick:(lessonId:string)=>void;
}

export type VideoPlayerProps = {
    url:string;
    title:string;
    startSeconds:number;
    onStretch?:(fromSeconds:number , toSeconds:number)=>void;
}

export type VideoControlsProps = {
    isPlaying:boolean;
    isMuted:boolean;
    time:number;
    duration:number;
    speed:number;
    onToggle:()=>void;
    onSeek:(seconds:number)=>void;
    onMute:()=>void;
    onSpeed:()=>void;
    onFull:()=>void;
}

export type CoursePanelProps = {
    courseId:string;
}

export type CommentBodyProps = {
    comment:Comment;
}

export type StarInputProps = {
    name:string;
    defaultValue:number;
    error?:string;
    onChange:()=>void;
}

export type CommentCardProps = {
    comment:Comment;
    isOpen:boolean;
    onToggle:()=>void;
}

export type AnswerFieldProps = {
    question:StudentQuestion;
    answer:AnswerValue | null;
    onAnswer:(answer:AnswerValue | null)=>void;
    onFiles?:(files:File[])=>void;
}

export type QuizRunProps = {
    attempt:QuizAttempt;
    courseId:string;
}

export type ExamRunProps = {
    attempt:ExamAttempt;
    exitTo:string;
}

export type ResultSummaryProps = {
    percent:number | null;
    passPercent:number;
    isPassed:boolean | null;
    text:string;
    children?:React.ReactNode;
}

export type AttemptListProps = {
    attempts:{id:string; status:string; scorePercent:number | null; isPassed:boolean | null; startedAt:string}[];
    onOpen:(attemptId:string)=>void;
}

export type AnswerViewProps = {
    type:QuestionType;
    answer:AnswerValue | null;
    options?:{id:string; body:string}[];
    onFile?:(file:StoredFile)=>void;
}

export type ResultCardProps = {
    result:AnswerResult;
    number:number;
    onFile?:(answerId:string , file:StoredFile)=>void;
}

export type QuestionStageProps = {
    questions:StudentQuestion[];
    answers:{[questionId:string]:AnswerValue | null};
    note:string;                        // where the answers are kept
    isSubmitting:boolean;
    onAnswer:(questionId:string , answer:AnswerValue | null)=>void;
    onFiles?:(questionId:string , files:File[])=>void;
    onSubmit:()=>void;
    stateOf?:(questionId:string)=>string;       // '' , 'saving' , 'saved' , 'failed'
    onRetry?:(questionId:string)=>void;
}

export type QuestionNavigatorProps = {
    questions:StudentQuestion[];
    answers:{[questionId:string]:AnswerValue | null};
    current:number;
    onPick:(index:number)=>void;
}

export type FocusHeadProps = {
    title:string;
    exitTo:string;
    exitLabel:string;
    endsAt?:string;                     // shows the clock
    onEnd?:()=>void;
}

export type ExamIntroProps = {
    exam:Exam;
    courseId:string;
    exitTo:string;
    onOpen:(attemptId:string)=>void;
}

export type AssignmentHeadProps = {
    assignment:Assignment;
}

export type SubmissionStateProps = {
    isClosed:boolean;
    canWrite:boolean;
}

export type QuizIntroProps = {
    quiz:Quiz;
    onOpen:(attemptId:string)=>void;
}

export type AnswerFormProps = {
    assignment:Assignment;
    submission:Submission | null;
}

export type MobileMenuProps = {
    onClose:()=>void;
}

export type ResendButtonProps = {
    email:string;
    variant?:string;
}

export type NewsRowProps = {
    notification:Notification;
}

export type CertificateDownloadProps = {
    certificate:Certificate;
}

export type CopyButtonProps = {
    text:string;
    title:string;
}

export type LinkResolverProps = {
    kind:'lesson' | 'exam' | 'quiz';
}

export type CodeResultProps = {
    run:CodeRun;
    isSql:boolean;
}

export type FileRowProps = {
    name:string;
    sizeBytes:number;
    onOpen?:()=>void;
    onRemove?:()=>void;
}

export type AttemptResultProps = {
    exitTo:string;
    exitLabel:string;
    onClose:()=>void;
}
