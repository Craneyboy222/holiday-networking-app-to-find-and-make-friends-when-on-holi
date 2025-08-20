import { expect } from '@playwright/test';

// Custom matchers
expect.extend({
  toBeVisibleInViewport(received) {
    const boundingBox = received.boundingBox();
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;
    const isVisible = boundingBox.y >= 0 && boundingBox.y + boundingBox.height <= viewportHeight && boundingBox.x >= 0 && boundingBox.x + boundingBox.width <= viewportWidth;
    return {
      message: () => `expected element ${isVisible ? 'not ' : ''}to be visible in viewport`,
      pass: isVisible,
    };
  },
});