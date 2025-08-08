import * as yup from 'yup';

const userFormSchema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  role: yup.mixed().oneOf(['employee', 'admin']).required('Role is required'),
});

export { userFormSchema };