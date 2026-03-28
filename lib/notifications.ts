export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!('Notification' in window)) {
    console.log('Browser tidak support notifikasi');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
};

export const showWorkoutReminder = () => {
  if (Notification.permission === 'granted') {
    const notification = new Notification('Workout Reminder! 💪', {
      body: "Don't forget to complete today's workout!",
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      tag: 'workout-reminder',
      requireInteraction: false,
    });

    // Play sound
    playNotificationSound();

    notification.onclick = () => {
      window.focus();
      notification.close();
    };

    // Auto close after 10 seconds
    setTimeout(() => notification.close(), 10000);
  }
};

export const playNotificationSound = () => {
  try {
    const audio = new Audio('/notif olahraga.mp3');
    audio.volume = 0.7;
    
    // Handle autoplay restrictions
    const playPromise = audio.play();
    
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          console.log('Audio playing successfully');
        })
        .catch(err => {
          console.log('Audio play blocked by browser:', err);
          // Browser might block autoplay, user needs to interact first
        });
    }
  } catch (error) {
    console.log('Audio error:', error);
  }
};

export const scheduleWorkoutReminder = (callback: () => void) => {
  const checkTime = () => {
    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();
    
    // Trigger at 7:00 PM exactly
    if (hour === 19 && minute === 0) {
      callback();
    }
  };

  // Check every minute
  const interval = setInterval(checkTime, 60000);
  return () => clearInterval(interval);
};
