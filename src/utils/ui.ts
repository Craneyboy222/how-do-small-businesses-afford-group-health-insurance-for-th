import { toast } from 'react-toastify';

function showToast(message: string, type: 'info' | 'success' | 'error'): void {
  switch (type) {
    case 'info':
      toast.info(message);
      break;
    case 'success':
      toast.success(message);
      break;
    case 'error':
      toast.error(message);
      break;
    default:
      toast(message);
      break;
  }
}

export { showToast };