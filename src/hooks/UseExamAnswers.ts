import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store/store.ts';
import { saveExamAnswer, saveExamFiles } from '../store/asyncThunk/examThunk.ts';
import type { AnswerValue, ExamAttempt } from '../interfaces/types.ts';

const TYPING_PAUSE = 900;

// keeps the answers on screen and sends each one to the server , one after the other
export default function useExamAnswers(attempt: ExamAttempt) {
  const dispatch = useDispatch<AppDispatch>();
  const token = useSelector((state: RootState) => state.auth.accessToken) ?? '';
  const [answers, setAnswers] = useState<{ [questionId: string]: AnswerValue | null }>(() => Object.fromEntries((attempt.questions ?? []).map((question) => [question.id, question.answer])));
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const waitingRef = useRef<{ [questionId: string]: AnswerValue | null }>({});
  const failedRef = useRef<{ [questionId: string]: AnswerValue | null }>({});
  const timerRef = useRef<number>(0);
  const chainRef = useRef<Promise<void>>(Promise.resolve());

  async function saveOne(questionId: string, answer: AnswerValue | null) {
    try {
      await dispatch(saveExamAnswer({ attemptId: attempt.id, questionId, answer, token })).unwrap();
      delete failedRef.current[questionId];
      setSavedIds((prev) => [...prev.filter((id) => id !== questionId), questionId]);
    } catch {
      failedRef.current[questionId] = answer;
    }
  }

  // sends everything that waits , resolves when all of it is done
  function flush() {
    window.clearTimeout(timerRef.current);
    const waiting = waitingRef.current;
    waitingRef.current = {};
    for (const questionId of Object.keys(waiting)) {
      chainRef.current = chainRef.current.then(() => saveOne(questionId, waiting[questionId]));
    }
    return chainRef.current;
  }

  // leaving the page sends the last words too
  useEffect(() => {
    const handleHide = () => {
      if (document.visibilityState === 'hidden') {
        flush();
      }
    };
    document.addEventListener('visibilitychange', handleHide);
    return () => {
      document.removeEventListener('visibilitychange', handleHide);
      flush();
    };
  }, []);

  function setAnswer(questionId: string, answer: AnswerValue | null) {
    // another question has started , what waits for the last one goes out now
    if (Object.keys(waitingRef.current).some((id) => id !== questionId)) {
      flush();
    }
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
    setSavedIds((prev) => prev.filter((id) => id !== questionId));
    waitingRef.current[questionId] = answer;
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(flush, TYPING_PAUSE);
  }

  async function addFiles(questionId: string, newFiles: File[]) {
    await flush();
    try {
      const saved = await dispatch(saveExamFiles({ attemptId: attempt.id, questionId, files: answers[questionId]?.files ?? [], newFiles, token })).unwrap();
      setAnswers((prev) => ({ ...prev, [questionId]: saved.answer }));
      setSavedIds((prev) => [...prev.filter((id) => id !== questionId), questionId]);
    } catch (err) {
      toast.error(typeof err === 'string' ? err : 'could not upload the file');
    }
  }

  // true when the server has every answer
  async function saveAll() {
    for (const questionId of Object.keys(failedRef.current)) {
      waitingRef.current[questionId] ??= failedRef.current[questionId];
    }
    await flush();
    return Object.keys(failedRef.current).length === 0;
  }

  return { answers, savedIds, setAnswer, addFiles, saveAll };
}
