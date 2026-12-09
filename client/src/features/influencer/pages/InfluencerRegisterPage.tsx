import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { BackgroundBeams } from '../../../components/ui/background-beams';
import { registerInfluencer } from '../api/influencer-auth.api';
import { AxiosError } from 'axios';

// ─── Validation Schema (matches backend RegisterInfluencerSchema exactly) ────
const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters'),
  email: z
    .string()
    .trim()
    .email('Invalid email format'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Must contain at least one number'),
});

type RegisterFormData = z.infer<typeof registerSchema>;

// ─── Component ───────────────────────────────────────────────────────────────
export default function InfluencerRegisterPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
  });

  const onSubmit = async (data: RegisterFormData) => {
    setApiError(null);

    try {
      await registerInfluencer({
        name: data.name.trim(),
        email: data.email.trim(),
        password: data.password,
      });

      // Navigate to login with a success indication
      navigate('/influencer/login', {
        state: { registrationSuccess: true },
        replace: true,
      });
    } catch (error) {
      if (error instanceof AxiosError && error.response?.data) {
        const serverMessage = error.response.data.message;

        if (typeof serverMessage === 'string') {
          setApiError(serverMessage);
        } else {
          setApiError('Registration failed. Please try again.');
        }
      } else if (error instanceof AxiosError && !error.response) {
        setApiError('Unable to reach the server. Please check your connection.');
      } else {
        setApiError('Something went wrong. Please try again.');
      }
    }
  };

  return (
    <BackgroundBeams className="relative min-h-screen bg-black overflow-hidden">
      <div className="flex items-center justify-center min-h-screen px-4 py-12">
        <div className="w-full max-w-md bg-black/70 backdrop-blur-lg border border-purple-500/30 rounded-2xl shadow-xl p-8">

          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-purple-400">
              Create Account
            </h1>
            <p className="text-gray-400 text-sm mt-2">
              Join Influnite as a creator
            </p>
          </div>

          {/* API Error Banner */}
          {apiError && (
            <div className="mb-5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {apiError}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>

            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm text-gray-300 mb-2">
                Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your full name"
                autoComplete="name"
                {...register('name')}
                className={`w-full px-4 py-3 rounded-lg bg-black border text-white text-sm focus:outline-none transition-colors ${
                  errors.name
                    ? 'border-red-500/60 focus:border-red-500'
                    : 'border-purple-500/30 focus:border-purple-500'
                }`}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-400">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm text-gray-300 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                {...register('email')}
                className={`w-full px-4 py-3 rounded-lg bg-black border text-white text-sm focus:outline-none transition-colors ${
                  errors.email
                    ? 'border-red-500/60 focus:border-red-500'
                    : 'border-purple-500/30 focus:border-purple-500'
                }`}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm text-gray-300 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  {...register('password')}
                  className={`w-full px-4 py-3 pr-11 rounded-lg bg-black border text-white text-sm focus:outline-none transition-colors ${
                    errors.password
                      ? 'border-red-500/60 focus:border-red-500'
                      : 'border-purple-500/30 focus:border-purple-500'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-400">{errors.password.message}</p>
              )}
              {!errors.password && (
                <p className="mt-1.5 text-xs text-gray-500">
                  At least 8 characters, with uppercase, lowercase, and a number.
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-lg bg-purple-600 hover:bg-purple-700 disabled:opacity-60 disabled:cursor-not-allowed transition text-white font-semibold flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Creating account…
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-grow h-px bg-gray-700" />
            <span className="px-3 text-gray-500 text-xs">OR</span>
            <div className="flex-grow h-px bg-gray-700" />
          </div>

          {/* Google Register — not implemented */}
          <button
            type="button"
            disabled
            className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-gray-700 text-gray-500 text-sm cursor-not-allowed opacity-50"
            title="Google sign-up will be available soon"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              className="w-4 h-4 grayscale"
              alt=""
            />
            Google sign-up coming soon
          </button>

          {/* Login link */}
          <p className="text-center text-gray-400 text-sm mt-6">
            Already have an account?{' '}
            <Link
              to="/influencer/login"
              className="text-purple-400 hover:text-purple-300 transition-colors"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </BackgroundBeams>
  );
}
