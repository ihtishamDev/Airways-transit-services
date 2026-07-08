import { useState } from "react";
import { Inp, PrimaryBtn } from "../components/UI";
import { forgotPassword } from "../api";

export default function ForgotPasswordPage({
  onBack,
  onOTPsent,
}) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    try {
      setLoading(true);

      await forgotPassword(email);

      // Save email for Reset Password page
      sessionStorage.setItem("reset_email", email);

      setSuccess("OTP has been sent to your email.");

      // Wait a second then navigate
      setTimeout(() => {
        onOTPsent();
      }, 1000);

    } catch (err) {
      setError(err.message || "Failed to send OTP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center page-bg px-4">
      <div className="w-full max-w-md">

        {/* Back Button */}

        <button
          onClick={onBack}
          className="flex items-center gap-2 mb-4 text-sm font-bold text-slate-500 hover:text-amber-600 transition-all"
        >
          ← Back to Login
        </button>

        {/* Logo */}

        <div
          className="rounded-3xl p-8 mb-6 text-center"
          style={{
            background:
              "linear-gradient(135deg,#0d1b3e 0%,#1a2f5a 50%,#1e3a8a 100%)",
            boxShadow: "0 8px 32px rgba(13,27,62,0.3)",
          }}
        >
          <div
            className="w-14 h-14 rounded-xl overflow-hidden bg-white flex items-center justify-center mx-auto mb-3 shadow-lg"
            style={{
              boxShadow: "0 0 0 2px rgba(245,158,11,0.5)",
            }}
          >
            <img
              src="/logo.png"
              alt="ATS"
              className="w-12 h-12 object-contain"
            />
          </div>

          <h1 className="text-2xl font-black text-white">
            Forgot Password
          </h1>

          <p className="text-blue-300 text-sm mt-1">
            Enter your registered email address
          </p>
        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="form-card p-6"
        >

          <Inp
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {error && (
            <div className="mt-4 px-4 py-3 rounded-xl text-red-700 bg-red-50 border border-red-200">
              {error}
            </div>
          )}

          {success && (
            <div className="mt-4 px-4 py-3 rounded-xl text-green-700 bg-green-50 border border-green-200">
              {success}
            </div>
          )}

          <PrimaryBtn
            className="justify-center mt-6"
            onClick={handleSubmit}
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </PrimaryBtn>

        </form>

      </div>
    </div>
  );
}