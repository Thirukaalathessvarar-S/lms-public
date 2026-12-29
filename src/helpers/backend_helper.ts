import { get, post, put, patch, del, getFile, putFile, getText } from './api_client';
import * as url from './url_helper';
import type { ReviewBody, ProfileBody, PasswordBody, PublicCourseQuery, SubmittedAnswer, AnswerValue, StoredFile } from '../interfaces/types';

const auth = (token: string) => ({ headers: { Authorization: `Bearer ${token}` } });

// Auth
export const postLogin = (data: { email: string; password: string }) => post(`/${url.AUTH}/login`, data);
export const postRegister = (data: { firstName: string; lastName: string; email: string; password: string }) => post(`/${url.AUTH}/register`, data);
export const postForgotPassword = (email: string) => post(`/${url.AUTH}/forgot-password`, { email });
export const postResetPassword = (token: string, newPassword: string) => post(`/${url.AUTH}/reset-password`, { token, newPassword });
export const postVerifyEmail = (token: string) => post(`/${url.AUTH}/verify-email`, { token });
export const postResendVerification = (email: string) => post(`/${url.AUTH}/resend-verification`, { email });

// User
export const getMe = (token: string) => get(`/${url.USER}/me`, auth(token));
export const updateMe = (data: ProfileBody, token: string) => patch(`/${url.USER}/me`, data, auth(token));
export const postChangePassword = (data: PasswordBody, token: string) => post(`/${url.USER}/me/change-password`, data, auth(token));

// Public
export const getPublicCourses = (query: PublicCourseQuery) => get(`/${url.PUBLIC}/${url.COURSE}`, { params: query });
export const getPublicCategories = () => get(`/${url.PUBLIC}/${url.COURSE}/categories`);
export const getPublicCourse = (slug: string) => get(`/${url.PUBLIC}/${url.COURSE}/${slug}`);
export const getPublicLessons = (slug: string) => get(`/${url.PUBLIC}/${url.COURSE}/${slug}/lessons`);
export const getPublicReviews = (slug: string, skip: number, limit: number) => get(`/${url.PUBLIC}/${url.COURSE}/${slug}/reviews`, { params: { skip, limit } });
export const getLessonPreview = (lessonId: string) => get(`/${url.PUBLIC}/${url.LESSON}/${lessonId}/preview`);
export const getPublicTestimonials = () => get(`/${url.PUBLIC}/testimonials`, { params: { limit: 3 } });
export const getPublicTeacher = (teacherId: string) => get(`/${url.PUBLIC}/teachers/${teacherId}`);

// Course
export const getCourse = (id: string, token: string) => get(`/${url.COURSE}/${id}`, auth(token));

// Lesson
export const getLessons = (courseId: string, token: string) => get(`/${url.COURSE}/${courseId}/${url.LESSON}`, auth(token));
export const getLesson = (id: string, token: string) => get(`/${url.LESSON}/${id}`, auth(token));
export const updateProgress = (id: string, fromSeconds: number, toSeconds: number, token: string) => patch(`/${url.LESSON}/${id}/progress`, { fromSeconds, toSeconds }, auth(token));

// Lesson comments (q&a)
export const getComments = (lessonId: string, token: string) => get(`/${url.LESSON}/${lessonId}/comments`, { ...auth(token), params: { limit: 50 } });
export const getReplies = (commentId: string, token: string) => get(`/${url.LESSON_COMMENT}/${commentId}/replies`, { ...auth(token), params: { limit: 50 } });
export const postComment = (lessonId: string, body: string, parentId: string | undefined, token: string) => post(`/${url.LESSON}/${lessonId}/comments`, parentId ? { body, parentId } : { body }, auth(token));
export const deleteComment = (id: string, token: string) => del(`/${url.LESSON_COMMENT}/${id}`, auth(token));
export const updateComment = (id: string, body: string, token: string) => patch(`/${url.LESSON_COMMENT}/${id}`, { body }, auth(token));
export const postCommentLike = (id: string, token: string) => post(`/${url.LESSON_COMMENT}/${id}/like`, undefined, auth(token));

// Enrollment
export const postEnrollment = (courseId: string, token: string) => post(`/${url.ENROLLMENT}`, { courseId }, auth(token));
export const getMyEnrollments = (skip: number, limit: number, token: string) => get(`/${url.ENROLLMENT}/mine`, { ...auth(token), params: { skip, limit } });
export const cancelEnrollment = (id: string, token: string) => patch(`/${url.ENROLLMENT}/${id}/cancel`, undefined, auth(token));

// Review
export const getMyReview = (courseId: string, token: string) => get(`/${url.COURSE}/${courseId}/${url.REVIEW}/mine`, auth(token));
export const postReview = (data: ReviewBody, token: string) => post(`/${url.REVIEW}`, data, auth(token));
export const deleteReview = (id: string, token: string) => del(`/${url.REVIEW}/${id}`, auth(token));
export const updateReview = (id: string, data: { rating: number; body: string }, token: string) => patch(`/${url.REVIEW}/${id}`, data, auth(token));

// Quiz
export const getQuizzes = (lessonId: string, token: string) => get(`/${url.LESSON}/${lessonId}/${url.QUIZ}`, auth(token));
export const getQuiz = (id: string, token: string) => get(`/${url.QUIZ}/${id}`, auth(token));
export const getQuizAttempt = (attemptId: string, token: string) => get(`/${url.QUIZ_ATTEMPT}/${attemptId}`, auth(token));
export const postQuizAttempt = (quizId: string, token: string) => post(`/${url.QUIZ}/${quizId}/attempts`, undefined, auth(token));
export const getMyQuizAttempts = (quizId: string, token: string) => get(`/${url.QUIZ}/${quizId}/attempts/mine`, auth(token));
export const postQuizSubmit = (attemptId: string, answers: SubmittedAnswer[], token: string) => post(`/${url.QUIZ_ATTEMPT}/${attemptId}/submit`, { answers }, auth(token));

// Assignment
export const getAssignments = (courseId: string, token: string) => get(`/${url.COURSE}/${courseId}/${url.ASSIGNMENT}`, auth(token));
export const getAssignment = (id: string, token: string) => get(`/${url.ASSIGNMENT}/${id}`, auth(token));
export const getMySubmission = (assignmentId: string, token: string) => get(`/${url.ASSIGNMENT}/${assignmentId}/submission`, auth(token));
export const putSubmission = (assignmentId: string, textAnswer: string, files: StoredFile[], token: string) => put(`/${url.ASSIGNMENT}/${assignmentId}/submission`, { textAnswer, files }, auth(token));
export const postSubmissionUpload = (assignmentId: string, file: { name: string; type: string; sizeBytes: number }, token: string) => post(`/${url.ASSIGNMENT}/${assignmentId}/submission/uploads`, file, auth(token));
export const getSubmissionFile = (id: string, key: string, token: string) => get(`/${url.SUBMISSION}/${id}/file`, { ...auth(token), params: { key } });
export const postSubmissionSubmit = (assignmentId: string, token: string) => post(`/${url.ASSIGNMENT}/${assignmentId}/submission/submit`, undefined, auth(token));

// Exam
export const getExams = (courseId: string, token: string) => get(`/${url.COURSE}/${courseId}/${url.EXAM}`, auth(token));
export const getExam = (id: string, token: string) => get(`/${url.EXAM}/${id}`, auth(token));
export const postExamAttempt = (examId: string, token: string) => post(`/${url.EXAM}/${examId}/attempts`, undefined, auth(token));
export const getMyExamAttempts = (examId: string, token: string) => get(`/${url.EXAM}/${examId}/attempts/mine`, auth(token));
export const getExamAttempt = (attemptId: string, token: string) => get(`/${url.EXAM_ATTEMPT}/${attemptId}`, auth(token));
export const putExamAnswer = (attemptId: string, questionId: string, answer: AnswerValue | null, token: string) => put(`/${url.EXAM_ATTEMPT}/${attemptId}/answers/${questionId}`, { answer }, auth(token));
export const getExamAnswerFile = (id: string, key: string, token: string) => get(`/${url.EXAM_ANSWER}/${id}/file`, { ...auth(token), params: { key } });
export const postExamAnswerUpload = (attemptId: string, questionId: string, file: { name: string; type: string; sizeBytes: number }, token: string) => post(`/${url.EXAM_ATTEMPT}/${attemptId}/answers/${questionId}/uploads`, file, auth(token));
export const postExamSubmit = (attemptId: string, token: string) => post(`/${url.EXAM_ATTEMPT}/${attemptId}/submit`, undefined, auth(token));


// Question files (hotspot images , csv tables) and the storage bucket
export const putStorageFile = (uploadUrl: string, file: File, contentType: string) => putFile(uploadUrl, file, contentType);
export const getStorageText = (signedUrl: string) => getText(signedUrl);
export const getSampleDatabases = (token: string) => get(`/${url.DATASET}/samples`, auth(token));

// Batches
export const getMyBatch = (courseId: string, token: string) => get(`/${url.COURSE}/${courseId}/${url.BATCH}/mine`, auth(token));

// Certificate
export const getMyCertificates = (skip: number, limit: number, token: string) => get(`/${url.CERTIFICATE}/mine`, { ...auth(token), params: { skip, limit } });
export const getVerifiedCertificate = (code: string) => get(`/${url.CERTIFICATE}/verify/${code}`);
export const getCertificateFile = (id: string, token: string) => getFile(`/${url.CERTIFICATE}/${id}/download`, auth(token));

// Notification
export const getNotifications = (skip: number, limit: number, token: string) => get(`/${url.NOTIFICATION}`, { ...auth(token), params: { skip, limit } });
export const getUnreadCount = (token: string) => get(`/${url.NOTIFICATION}/unread-count`, auth(token));
export const updateNotificationRead = (id: string, token: string) => patch(`/${url.NOTIFICATION}/${id}/read`, undefined, auth(token));
export const updateReadAll = (token: string) => patch(`/${url.NOTIFICATION}/read-all`, undefined, auth(token));
