import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { TextInput, Button } from '../UI';

interface ProfileFormData {
  name: string;
  email: string;
}

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email format').required('Email is required'),
});

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProfileFormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: ProfileFormData) => {
    try {
      // Call API to update profile
      console.log('Profile updated', data);
    } catch (error) {
      console.error('Profile update failed', error);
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
      <Button type="submit" disabled={isSubmitting} loading={isSubmitting}>
        Update Profile
      </Button>
    </form>
  );
};

export default ProfileForm;