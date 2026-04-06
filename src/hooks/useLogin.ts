

import { useState } from 'react';
import { useAuthStore } from '../state/useAuthStore';

interface LoginFields {
  email: string;
  password: string;
}

interface UseLoginReturn {
  fields: LoginFields;
  showPassword: boolean;
  error: string;
  loading: boolean;
  setEmail: (val: string) => void;
  setPassword: (val: string) => void;
  toggleShowPassword: () => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
}

export function useLogin(): UseLoginReturn {
  const login = useAuthStore((s) => s.login);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const toggleShowPassword = () => setShowPassword((prev) => !prev);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!email.trim()) {
      setError('Email is required.');
      return;
    }
    if (!password) {
      setError('Password is required.');
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 500)); 
    const result = login(email, password);
    setLoading(false);

    if (!result.success) {
      setError(result.error ?? 'Login failed. Please try again.');
    }
  };

  return {
    fields: { email, password },
    showPassword,
    error,
    loading,
    setEmail,
    setPassword,
    toggleShowPassword,
    handleSubmit,
  };
}
