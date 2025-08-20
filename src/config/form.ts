/* Form configuration */
export const FORM_CONFIG = {
  validation: {
    usernameMinLength: 3,
    usernameMaxLength: 20,
    passwordMinLength: 8,
    emailPattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/
  },
  errorMessages: {
    requiredField: 'This field is required',
    invalidEmail: 'Please enter a valid email address',
    passwordTooShort: 'Password must be at least 8 characters'
  }
};