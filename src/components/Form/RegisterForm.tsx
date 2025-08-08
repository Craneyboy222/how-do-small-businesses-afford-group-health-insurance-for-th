import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { TextInput, Button } from '../UI';

interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters long').required('Password is required'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Confirm Password is required'),
});

const RegisterForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterFormData>({
    resolver: yupResolver(schema),
  });
  const navigate = useNavigate();

  const onSubmit = async (data: RegisterFormData) => {
    try {
      // Call API to register
      // If successful, navigate to login
      navigate('/login');
    } catch (error) {
      console.error('Registration failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <TextInput
        label="Name"
        {...register('name')}
        error={errors.name?.message}
        aria-invalid={!!errors.name}
        aria-describedby="name-error"
      />
      <TextInput
        label="Email"
        {...register('email')}
        error={errors.email?.message}
        aria-invalid={!!errors.email}
        aria-describedby="email-error"
      />
      <TextInput
        type="password"
        label="Password"
        {...register('password')}
        error={errors.password?.message}
        aria-invalid={!!errors.password}
        aria-describedby="password-error"
      />
      <TextInput
        type="password"
        label="Confirm Password"
        {...register('confirmPassword')}
        error={errors.confirmPassword?.message}
        aria-invalid={!!errors.confirmPassword}
        aria-describedby="confirm-password-error"
      />
      <Button type="submit" disabled={isSubmitting} loading={isSubmitting}>
        Register
      </Button>
    </form>
  );
};

export default RegisterForm;