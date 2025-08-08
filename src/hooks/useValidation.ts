type Validator<T> = (value: T) => string | null;

export function useValidation<T>(validators: { [key in keyof T]?: Validator<T[key]> }) {
  return (values: T) => {
    const errors: { [key in keyof T]?: string } = {};
    for (const key in validators) {
      const value = values[key];
      const validator = validators[key];
      if (validator) {
        const error = validator(value);
        if (error) {
          errors[key] = error;
        }
      }
    }
    return errors;
  };
}