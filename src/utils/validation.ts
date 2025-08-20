export function isEmailValid(email: string): boolean {
  const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  return emailRegex.test(email);
}

export function isPasswordStrong(password: string): boolean {
  return password.length >= 8;
}