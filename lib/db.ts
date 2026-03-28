import { db } from './firebase';
import { collection, doc, setDoc, getDocs, query, orderBy } from 'firebase/firestore';
import { storage, WorkoutData, UserProfile } from './storage';

const COLLECTION_NAME = 'workouts';
const PROFILE_COLLECTION = 'profiles';
const USER_ID = 'default-user';

let workoutsCache: WorkoutData[] | null = null;
let profileCache: UserProfile | null = null;
let cacheTime = 0;
const CACHE_DURATION = 5000; // 5 seconds

export const dbService = {
  saveWorkout: async (workout: WorkoutData) => {
    workoutsCache = null; // Invalidate cache
    try {
      await setDoc(doc(db, COLLECTION_NAME, workout.date), workout);
      storage.saveWorkout(workout);
    } catch (error) {
      console.error('Firebase error, using localStorage:', error);
      storage.saveWorkout(workout);
    }
  },

  getWorkouts: async (): Promise<WorkoutData[]> => {
    const now = Date.now();
    if (workoutsCache && (now - cacheTime) < CACHE_DURATION) {
      return workoutsCache;
    }

    try {
      const q = query(collection(db, COLLECTION_NAME), orderBy('date', 'desc'));
      const snapshot = await getDocs(q);
      workoutsCache = snapshot.docs.map(doc => doc.data() as WorkoutData);
      cacheTime = now;
      return workoutsCache;
    } catch (error) {
      console.error('Firebase error, using localStorage:', error);
      const localData = storage.getWorkouts();
      workoutsCache = localData;
      cacheTime = now;
      return localData;
    }
  },

  saveProfile: async (profile: UserProfile) => {
    profileCache = null; // Invalidate cache
    try {
      await setDoc(doc(db, PROFILE_COLLECTION, USER_ID), profile);
      storage.saveProfile(profile);
    } catch (error) {
      console.error('Firebase error, using localStorage:', error);
      storage.saveProfile(profile);
    }
  },

  getProfile: async (): Promise<UserProfile | null> => {
    const now = Date.now();
    if (profileCache && (now - cacheTime) < CACHE_DURATION) {
      return profileCache;
    }

    try {
      const snapshot = await getDocs(collection(db, PROFILE_COLLECTION));
      if (!snapshot.empty) {
        profileCache = snapshot.docs[0].data() as UserProfile;
        cacheTime = now;
        return profileCache;
      }
      return null;
    } catch (error) {
      console.error('Firebase error, using localStorage:', error);
      const localData = storage.getProfile();
      profileCache = localData;
      cacheTime = now;
      return localData;
    }
  },
};
