/**
 * Hook Layer — useRegister.ts
 * Encapsulates all registration form logic: field state, validation, submission.
 * The UI layer (RegisterPage.jsx) imports this and renders only — no logic there.
 */

import { useState } from 'react';
import { useAuthStore } from '../state/useAuthStore';

interface RegisterFields {
  name: string;
  email: string;
  password: string;
  confirm: string;
}

interface UseRegisterReturn {
  fields: RegisterFields;
  showPassword: boolean;
  error: string;
  loading: boolean;
  setName: (val: string) => void;
  setEmail: (val: string) => void;
  setPassword: (val: string) => void;
  setConfirm: (val: string) => void;
  toggleShowPassword: () => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
}

export function useRegister(): UseRegisterReturn {
  const signup = useAuthStore((s) => s.signup);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const toggleShowPassword = () => setShowPassword((prev) => !prev);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!name.trim()) {
      setError('Full name is required.');
      return;
    }
    if (!email.trim()) {
      setError('Email is required.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 500)); // UX micro-delay
    const result = signup(name, email, password);
    setLoading(false);

    if (!result.success) {
      setError(result.error ?? 'Registration failed. Please try again.');
    }
  };

  return {
    fields: { name, email, password, confirm },
    showPassword,
    error,
    loading,
    setName,
    setEmail,
    setPassword,
    setConfirm,
    toggleShowPassword,
    handleSubmit,
  };
}
