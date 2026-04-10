import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const VerifyEmail = () => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const [resendDisabled, setResendDisabled] = useState(false);
  const { verifyEmail, resendOTP, loading, error: authError, pendingEmail, testOTP } = useAuth();
  const navigate = useNavigate();

  // Redirect if no pending email
  useEffect(() => {
    if (!pendingEmail) {
      navigate('/register');
    }
  }, [pendingEmail, navigate]);

  // Timer for resend button
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setResendDisabled(false);
    }
  }, [resendTimer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    try {
      await verifyEmail(pendingEmail, otp);
      navigate('/dashboard');
    } catch (err) {
      // Error is already set in context
    }
  };

  const handleResendOTP = async () => {
    setError('');
    setResendDisabled(true);
    setResendTimer(30);

    try {
      await resendOTP(pendingEmail);
    } catch (err) {
      // Error is already set in context
    }
  };

  const handleCopyOTP = () => {
    navigator.clipboard.writeText(testOTP);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-gray-800 rounded-lg shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-white mb-2">Verify Email</h1>
        <p className="text-center text-gray-400 mb-6">Enter the OTP sent to your email</p>

        <div className="bg-gray-700 border border-gray-600 rounded-lg p-4 mb-6">
          <p className="text-gray-300 text-sm mb-1">Email:</p>
          <p className="text-white font-semibold break-all">{pendingEmail}</p>
        </div>

        {testOTP && (
          <div className="bg-blue-500/20 border border-blue-500 rounded-lg p-4 mb-6">
            <p className="text-blue-300 text-sm mb-2">📧 Email service unavailable - Use test OTP:</p>
            <div className="flex items-center justify-between bg-blue-600/30 rounded p-3">
              <span className="text-white font-mono text-lg font-bold">{testOTP}</span>
              <button
                type="button"
                onClick={handleCopyOTP}
                className="ml-2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
              >
                Copy
              </button>
            </div>
          </div>
        )}

        {(error || authError) && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg mb-4">
            {error || authError}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-gray-300 text-sm font-bold mb-2">OTP Code</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 text-center text-2xl tracking-widest font-mono focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              placeholder="000000"
              maxLength="6"
              required
            />
            <p className="text-gray-500 text-xs mt-2">OTP expires in 10 minutes</p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-500 text-white py-2 rounded-lg font-semibold hover:bg-cyan-600 transition disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Verify Email'}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-700">
          <p className="text-center text-gray-400 text-sm mb-3">Didn't receive the OTP?</p>
          <button
            onClick={handleResendOTP}
            disabled={resendDisabled || loading}
            className="w-full bg-gray-700 text-cyan-400 py-2 rounded-lg font-semibold hover:bg-gray-600 transition disabled:opacity-50"
          >
            {resendDisabled ? `Resend OTP (${resendTimer}s)` : 'Resend OTP'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
