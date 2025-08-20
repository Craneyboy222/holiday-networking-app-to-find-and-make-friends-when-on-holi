export const generateRandomEmail = () => `user_${Math.random().toString(36).substr(2, 9)}@example.com`;
export const generateRandomPassword = () => Math.random().toString(36).substr(2, 12);