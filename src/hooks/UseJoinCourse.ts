import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store/store.ts';
import { enrollCourse } from '../store/asyncThunk/enrollmentThunk.ts';
import type { PublicCourse } from '../interfaces/types.ts';

// the course card and the phone bar join the same way
export default function useJoinCourse(course: PublicCourse) {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { accessToken, user } = useSelector((state: RootState) => state.auth);
  const { items, savingId } = useSelector((state: RootState) => state.enrollment);
  const [joinError, setJoinError] = useState<string>('');
  const enrollment = items.find((item) => item.courseId === course.id);
  const isIn = enrollment?.status === 'active' || enrollment?.status === 'completed';

  async function handleJoin() {
    setJoinError('');
    try {
      await dispatch(enrollCourse({ id: course.id, token: accessToken ?? '' })).unwrap();
      toast.success('you are in, start with the first lesson');
      navigate(`/learn/${course.id}`);
    } catch (err) {
      setJoinError(typeof err === 'string' ? err : 'could not join the course');
    }
  }

  return { accessToken, user, enrollment, isIn, isJoining: savingId === course.id, joinError, handleJoin };
}
