export interface WorkoutData {
  date: string;
  exercises: {
    pushups: boolean;
    squats: boolean;
    planks: boolean;
  };
  results?: {
    pushups: number;
    squats: number;
    plankDuration: number;
  };
  type: 'fullbody' | 'cardio';
}

export interface UserProfile {
  startDate: string;
  currentPhase: number;
}

const STORAGE_KEYS = {
  WORKOUTS: 'workouts',
  PROFILE: 'profile',
};

export const storage = {
  getWorkouts: (): WorkoutData[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.WORKOUTS);
    return data ? JSON.parse(data) : [];
  },

  saveWorkout: (workout: WorkoutData) => {
    const workouts = storage.getWorkouts();
    const index = workouts.findIndex(w => w.date === workout.date);
    if (index >= 0) {
      workouts[index] = workout;
    } else {
      workouts.push(workout);
    }
    localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify(workouts));
  },

  getProfile: (): UserProfile | null => {
    if (typeof window === 'undefined') return null;
    const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
    return data ? JSON.parse(data) : null;
  },

  saveProfile: (profile: UserProfile) => {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  },
};
