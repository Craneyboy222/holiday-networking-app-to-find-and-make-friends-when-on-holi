import { useState, useEffect } from 'react';

interface ValidationRule {
  rule: (value: string) => boolean;
  message: string;
}

export const useValidation = (value: string, rules: ValidationRule[]) => {
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    for (const { rule, message } of rules) {
      if (!rule(value)) {
        setError(message);
        return;
      }
    }
    setError(null);
  }, [value, rules]);

  return error;
};