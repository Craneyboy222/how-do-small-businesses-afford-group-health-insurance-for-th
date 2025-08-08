import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { TextInput, Button } from '../UI';

interface LoginFormData {
  email: string;
  password: string;
}

const schema = yup.object().shape({
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters long').required('Password is required'),
});

const LoginForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
    resolver: yupResolver(schema),
  });
  const navigate = useNavigate();

  const onSubmit = async (data: LoginFormData) => {
    try {
      // Call API to authenticate
      // If successful, navigate to dashboard
      navigate('/dashboard');
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
      <Button type="submit" disabled={isSubmitting} loading={isSubmitting}>
        Login
      </Button>
    </form>
  );
};

export default LoginForm;