import { Inp, PrimaryBtn } from "../components/UI";
import { useState, useEffect } from "react";

import {
  forgotPassword,
  verifyOTP,
  resetPassword,
} from "../api";



export default function ResetPasswordPage({
  onBack,
  onSuccess,
}) {
  const email = sessionStorage.getItem("reset_email");
  const [otp, setOTP] = useState("");
  const [verified, setVerified] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  useEffect(() => {

    if (timer <= 0) {
      setCanResend(true);
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);

  }, [timer]);

  //------------------------------------------
  // Verify OTP
  //------------------------------------------

  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!otp.trim()) {
      setError("OTP is required.");
      return;
    }


    try {
      setLoading(true);
      if (!/^\d{6}$/.test(otp)) {
        setError("OTP must contain exactly 6 digits.");
        return;
      }
      await verifyOTP(email, otp);

      setVerified(true);

      setSuccess("OTP verified successfully.");

    } catch (err) {

      setError(err.message || "Invalid OTP.");

    } finally {

      setLoading(false);

    }
  };

  const handleResendOTP = async () => {

    try {

      await forgotPassword(email);

      setSuccess("OTP sent again.");

      setTimer(60);

      setCanResend(false);

    } catch (err) {

      setError(err.message);

    }

  };
  //------------------------------------------
  // Reset Password
  //------------------------------------------

  const handleResetPassword = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");

    if (!newPassword || !confirmPassword) {
      setError("Please fill all fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {

      setLoading(true);

      await resetPassword(email, newPassword);

      sessionStorage.removeItem("reset_email");

      setSuccess("Password reset successfully.");

      setTimeout(() => {

        onSuccess();

      }, 1000);

    } catch (err) {

      setError(err.message || "Failed to reset password.");

    } finally {

      setLoading(false);

    }
  };

  //------------------------------------------
  // UI
  //------------------------------------------

  return (
    <div className="min-h-screen flex items-center justify-center page-bg px-4">

      <div className="w-full max-w-md">

        <button
          onClick={onBack}
          className="flex items-center gap-2 mb-4 text-sm font-bold text-slate-500 hover:text-amber-600"
        >
          ← Back
        </button>

        <div
          className="rounded-3xl p-8 mb-6 text-center"
          style={{
            background:
              "linear-gradient(135deg,#0d1b3e 0%,#1a2f5a 50%,#1e3a8a 100%)",
            boxShadow: "0 8px 32px rgba(13,27,62,0.3)",
          }}
        >
          <div
            className="w-14 h-14 rounded-xl overflow-hidden bg-white flex items-center justify-center mx-auto mb-3"
          >
            <img
              src="/logo.png"
              alt="ATS"
              className="w-12 h-12 object-contain"
            />
          </div>

          <h1 className="text-2xl font-black text-white">
            Reset Password
          </h1>

          <p className="text-blue-300 text-sm mt-1">

            {!verified
              ? "Enter the OTP sent to your email"
              : "Create your new password"}

          </p>
        </div>

        {/* OTP FORM */}

        {!verified && (

          <form
            onSubmit={handleVerifyOTP}
            className="form-card p-6"
          >

            <Inp
              label="OTP"
              value={otp}
              placeholder="Enter OTP"
              onChange={(e) => setOTP(e.target.value)}
            />

            {error && (
              <div className="mt-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700">
                {error}
              </div>
            )}

            {success && (
              <div className="mt-4 px-4 py-3 rounded-xl bg-green-50 border border-green-200 text-green-700">
                {success}
              </div>
            )}

            <PrimaryBtn
              className="justify-center mt-6"
              onClick={handleVerifyOTP}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </PrimaryBtn>
            <div className="text-center mt-4">

              {canResend ? (

                <button
                  type="button"
                  onClick={handleResendOTP}
                  className="text-amber-600 font-semibold hover:underline"
                >
                  Resend OTP
                </button>

              ) : (

                <p className="text-sm text-slate-500">
                  Resend OTP in {timer}s
                </p>

              )}

            </div>

          </form>

        )}

        {/* PASSWORD FORM */}

        {verified && (

          <form
            onSubmit={handleResetPassword}
            className="form-card p-6"
          >

            <Inp
              label="New Password"
              type={showPassword ? "text" : "password"}
              value={newPassword}
              placeholder="New Password"
              onChange={(e) => setNewPassword(e.target.value)}
            />

            <button
              type="button"
              className="text-sm text-amber-600 mt-1"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide Password" : "Show Password"}
            </button>

            <Inp
              label="Confirm Password"
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              placeholder="Confirm Password"
              onChange={(e) => setConfirmPassword(e.target.value)}
            />s

            <button
              type="button"
              className="text-sm text-amber-600 mt-1"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? "Hide Password" : "Show Password"}
            </button>

            {error && (
              <div className="mt-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700">
                {error}
              </div>
            )}

            {success && (
              <div className="mt-4 px-4 py-3 rounded-xl bg-green-50 border border-green-200 text-green-700">
                {success}
              </div>
            )}

            <PrimaryBtn
              className="justify-center mt-6"
              onClick={handleResetPassword}
            >
              {loading ? "Updating..." : "Reset Password"}
            </PrimaryBtn>

          </form>

        )}

      </div>

    </div>
  );
}