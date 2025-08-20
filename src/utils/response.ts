export function handleSuccess(data: any, message: string = 'Success') {
  return {
    status: 'success',
    message,
    data
  };
}

export function handleError(error: any) {
  return {
    status: 'error',
    message: error.message || 'An error occurred',
    error
  };
}