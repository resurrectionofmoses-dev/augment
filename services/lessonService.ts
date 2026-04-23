/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  limit, 
  getDocs, 
  serverTimestamp,
  doc,
  getDocFromServer
} from 'firebase/firestore';
import { db, handleFirestoreError } from '../lib/firebase';
import { Lesson, AnalysisResult } from '../types';

const LESSONS_COLLECTION = 'lessons';

export const saveLesson = async (action: string, analysis: AnalysisResult, userId: string): Promise<string> => {
  // Synthesize a summary from the analysis segments (Stewardship: The Teaching Moment)
  const summary = analysis.segments
    .map(s => `${s.icon} ${s.label}: ${s.description.substring(0, 60)}...`)
    .slice(0, 3)
    .join('\n');

  try {
    const docRef = await addDoc(collection(db, LESSONS_COLLECTION), {
      anonymousAction: action,
      aiSummary: summary,
      createdAt: serverTimestamp(),
      userId: userId
    });
    return docRef.id;
  } catch (error) {
    return handleFirestoreError(error, 'create', LESSONS_COLLECTION);
  }
};

export const getRecentLessons = async (max: number = 10): Promise<Lesson[]> => {
  try {
    const q = query(
      collection(db, LESSONS_COLLECTION), 
      orderBy('createdAt', 'desc'), 
      limit(max)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Lesson[];
  } catch (error) {
    return handleFirestoreError(error, 'list', LESSONS_COLLECTION);
  }
};

export const validateConnection = async () => {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error: any) {
    if (error.message?.includes('the client is offline')) {
      console.error("Please check your Firebase configuration or network status.");
    }
  }
};
