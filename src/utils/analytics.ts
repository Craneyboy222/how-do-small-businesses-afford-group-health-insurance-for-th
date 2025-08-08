/* Analytics utilities */

export const trackUserEvent = (eventName: string, userId: number, additionalData: object = {}): void => {
  try {
    console.log(`Tracking event: ${eventName}`, { userId, ...additionalData });
    // Here you would integrate with an actual analytics service
  } catch (error) {
    console.error('Error tracking user event:', error);
  }
};