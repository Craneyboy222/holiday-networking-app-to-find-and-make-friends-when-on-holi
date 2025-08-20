export function bindEvent(elementId: string, eventType: string, callback: EventListener) {
  const element = document.getElementById(elementId);
  if (element) {
    element.addEventListener(eventType, callback);
  }
}