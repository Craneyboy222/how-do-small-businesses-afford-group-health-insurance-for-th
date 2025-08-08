import { useState } from 'react';

interface FormState<T> {
  values: T;
  errors: { [key in keyof T]?: string };
  isSubmitting: boolean;
}

export function useForm<T>(initialValues: T, validate: (values: T) => { [key in keyof T]?: string }) {
  const [state, setState] = useState<FormState<T>>({ values: initialValues, errors: {}, isSubmitting: false });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setState((prevState) => ({
      ...prevState,
      values: { ...prevState.values, [name]: value },
      errors: { ...prevState.errors, [name]: validate({ ...prevState.values, [name]: value })[name] }
    }));
  };

  const handleSubmit = (callback: () => void) => (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = validate(state.values);
    setState((prevState) => ({ ...prevState, errors, isSubmitting: true }));
    if (Object.keys(errors).length === 0) {
      callback();
    }
    setState((prevState) => ({ ...prevState, isSubmitting: false }));
  };

  return { ...state, handleChange, handleSubmit };
}