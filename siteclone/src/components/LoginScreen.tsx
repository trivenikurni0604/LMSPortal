import React, { useState } from 'react';
import { Shield, User, Lock, Eye, EyeOff, AlertCircle, ArrowLeft, Key } from 'lucide-react';

interface LoginScreenProps {
  type: 'student' | 'admin';
  onLoginSuccess: () => void;
  onBackToAcademy: () => void;
}

export default function LoginScreen({ type, onLoginSuccess, onBackToAcademy }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Default login constants
  const defaultUser = type === 'admin' ? 'admin' : 'karthik';
  const defaultPass = type === 'admin' ? 'admin123' : 'student123';

  const handleAutofill = () => {
    setUsername(defaultUser);
    setPassword(defaultPass);
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!username.trim() || !password.trim()) {
      setErrorMsg('Please enter both username and password.');
      return;
    }

    setIsLoading(true);

    // Simulate authenticating briefly for realistic UX
    setTimeout(() => {
      setIsLoading(false);
      const isCorrectUser = username.trim().toLowerCase() === defaultUser;
      const isCorrectPass = password === defaultPass;

      if (isCorrectUser && isCorrectPass) {
        onLoginSuccess();
      } else {
        setErrorMsg('Invalid credentials. Check the helper card below for default credentials.');
      }
    }, 600);
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans transition-all duration-300">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl border border-slate-100 shadow-xl transition-all relative">
        
        {/* Back Link Button */}
        <button
          onClick={onBackToAcademy}
          className="absolute top-5 left-5 inline-flex items-center gap-1.5 text-slate-400 hover:text-slate-700 text-xs font-semibold cursor-pointer transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Landing Home
        </button>

        {/* Brand Icon representation */}
        <div className="text-center pt-4">
          <div className="mx-auto h-14 w-14 rounded-2xl flex items-center justify-center bg-gradient-to-tr shadow-md mb-4 text-white">
            {type === 'admin' ? (
              <div className="bg-indigo-600 h-full w-full rounded-2xl flex items-center justify-center">
                <Shield className="w-7 h-7" />
              </div>
            ) : (
              <div className="bg-blue-600 h-full w-full rounded-2xl flex items-center justify-center animate-pulse">
                <User className="w-7 h-7" />
              </div>
            )}
          </div>
          
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">
            {type === 'admin' ? 'Trainer Control Access' : 'Student Learning Portal'}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
            {type === 'admin' 
              ? 'Authorized dashboard for Instructor Ashwini K.' 
              : 'Sign in to access your modules & mock assignments.'
            }
          </p>
        </div>

        {/* Input Form Panel */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {errorMsg && (
            <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl p-3 text-xs flex items-start gap-2 animate-shake">
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Authentication failed: </span>
                <span>{errorMsg}</span>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {/* Username Input */}
            <div>
              <label htmlFor="username" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Username / Email ID
              </label>
              <div className="relative rounded-lg shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <User className="h-4.5 w-4.5" />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={type === 'admin' ? 'admin' : 'karthik'}
                  className="block w-full pl-10 pr-3 py-2.5 text-sm border border-slate-200 bg-slate-50 hover:bg-white text-slate-800 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative rounded-lg shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4.5 w-4.5" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-10 py-2.5 text-sm border border-slate-200 bg-slate-50 hover:bg-white text-slate-800 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition"
                >
                  {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Action Login triggers */}
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className={`group relative w-full flex justify-center py-2.5 px-4 border border-transparent text-sm font-semibold rounded-lg text-white shadow-md transition-all duration-200 active:scale-95 ${
                type === 'admin' 
                  ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/10 hover:shadow-indigo-600/30' 
                  : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/10 hover:shadow-blue-600/30'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isLoading ? (
                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <span>Access Dashboard</span>
              )}
            </button>
          </div>
        </form>

        {/* Demo Helper box to assist users testing the applet */}
        <div className="mt-6 bg-slate-50 rounded-xl border p-4 text-xs">
          <div className="flex items-center gap-2 text-slate-700 font-bold mb-1.5">
            <Key className="w-4 h-4 text-amber-500" />
            <span>Development Guest Credentials</span>
          </div>
          <p className="text-slate-500 mb-3">
            This workspace includes client credential check logic. Use the pre-mapped details listed below to test successfully.
          </p>
          
          <div className="grid grid-cols-2 gap-2 text-slate-600 font-mono text-[10px] bg-white p-2.5 rounded border mb-3">
            <div>
              <span className="text-slate-400 block font-sans">USERNAME</span>
              <span className="font-bold">{defaultUser}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-sans">PASSWORD</span>
              <span className="font-bold">{defaultPass}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAutofill}
            className={`w-full py-1.5 px-3 rounded text-[10px] font-bold border uppercase tracking-wider transition ${
              type === 'admin' 
                ? 'bg-indigo-50 border-indigo-100 hover:bg-indigo-100 text-indigo-700' 
                : 'bg-blue-50 border-blue-100 hover:bg-blue-100 text-blue-700'
            }`}
          >
            Autofill Default Credentials
          </button>
        </div>

      </div>
    </div>
  );
}
