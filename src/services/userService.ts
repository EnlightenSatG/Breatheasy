import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  getDocs,
  serverTimestamp 
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../components/firebase';
import { UserProfile, RiskAssessment } from '../types';

export const userService = {
  async getProfile(userId: string): Promise<UserProfile | null> {
    const path = `users/${userId}`;
    try {
      const docRef = doc(db, path);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return docSnap.data() as UserProfile;
      }
      return null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return null;
    }
  },

  async createProfile(userId: string, profile: Omit<UserProfile, 'userId'>): Promise<void> {
    const path = `users/${userId}`;
    try {
      const docRef = doc(db, path);
      await setDoc(docRef, {
        ...profile,
        userId,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  },

  async updateProfile(userId: string, profile: Partial<UserProfile>): Promise<void> {
    const path = `users/${userId}`;
    try {
      const docRef = doc(db, path);
      await updateDoc(docRef, {
        ...profile,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },

  async logAssessment(userId: string, assessment: { score: number; riskLevel: string; aqi: number }): Promise<void> {
    const path = `users/${userId}/assessments`;
    try {
      const colRef = collection(db, path);
      await addDoc(colRef, {
        ...assessment,
        userId,
        createdAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  },

  async getAssessmentHistory(userId: string) {
    const path = `users/${userId}/assessments`;
    try {
      const q = query(collection(db, path), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return [];
    }
  }
};
