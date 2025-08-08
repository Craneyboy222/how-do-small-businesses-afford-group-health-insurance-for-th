/* Form configuration */
export const FORM_CONFIG = {
  validation: {
    email: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
    password: {
      minLength: 8,
      requireNumbers: true,
      requireSpecialChars: true
    }
  },
  maxFileSizeMB: 5, // Maximum file size for uploads
  allowedFileTypes: ['application/pdf', 'image/jpeg', 'image/png'],
  autoSaveInterval: 60000, // in milliseconds
};