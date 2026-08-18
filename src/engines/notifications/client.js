// Push-notification registration (Firebase Cloud Messaging).
//
// This only handles the browser side: asking permission and getting a
// device token. It does NOT send anything — actual sends need a backend
// (a Cloud Function, typically) that reads the spaced-repetition
// scheduler's output and calls the FCM API, which isn't set up yet since
// no Firebase project is connected. Safe to import and call in local
// mode: every function below no-ops instead of throwing.
import { getMessaging, getToken, onMessage } from "firebase/messaging";
import { app, firebaseReady } from "../../lib/firebase.js";

/**
 * Requests notification permission and returns an FCM device token, or
 * null if unsupported/denied/not configured. Requires a VAPID key (from
 * Firebase console > Project settings > Cloud Messaging) and a
 * `firebase-messaging-sw.js` service worker once a real project exists.
 */
export async function registerForPush(vapidKey) {
  if (!firebaseReady || !("serviceWorker" in navigator) || !("Notification" in window)) {
    return null;
  }

  const permission = await Notification.requestPermission();
  if (permission !== "granted") return null;

  try {
    const messaging = getMessaging(app);
    return await getToken(messaging, { vapidKey });
  } catch {
    return null;
  }
}

/** Subscribes to messages that arrive while the tab is in the foreground. */
export function onForegroundMessage(callback) {
  if (!firebaseReady) return () => {};
  const messaging = getMessaging(app);
  return onMessage(messaging, callback);
}
