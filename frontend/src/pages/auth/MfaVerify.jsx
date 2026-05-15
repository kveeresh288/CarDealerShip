import { useState, useRef } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useDispatch } from "react-redux";
import { asyncVerifyMfa } from "../../store/actions/appActions";
import {
  notifyErrorPromise,
  notifyPendingPromise,
  notifySuccessPromise,
} from "../../utils/Toast";

const MfaVerify = ({ sessionToken, email, userType, onSuccess, onBack }) => {
  const dispatch = useDispatch();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputs = useRef([]);

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 5) inputs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted.length === 6) {
      setOtp(pasted.split(""));
      inputs.current[5]?.focus();
    }
    e.preventDefault();
  };

  const handleSubmit = () => {
    const code = otp.join("");
    if (code.length < 6) return;
    const id = notifyPendingPromise("Verifying OTP...");
    dispatch(asyncVerifyMfa({ sessionToken, otp: code, userType })).then((res) => {
      if (res === 200) {
        notifySuccessPromise(id, "Signed in successfully!");
        onSuccess?.();
      } else {
        notifyErrorPromise(id, res?.message || "Invalid OTP");
      }
    });
  };

  const maskedEmail = email
    ? email.replace(/(.{2}).+(@.+)/, "$1***$2")
    : "your email";

  return (
    <div className="xl:mx-auto xl:w-full xl:max-w-sm 2xl:max-w-md">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
          <ShieldCheck size={20} className="text-[#1572D3]" />
        </div>
        <div>
          <h2 className="text-2xl font-bold leading-tight text-black">
            Verify your identity
          </h2>
          <p className="text-sm text-gray-500">Two-factor authentication</p>
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-6">
        We sent a 6-digit code to{" "}
        <span className="font-semibold text-gray-800">{maskedEmail}</span>.
        Enter it below to sign in.
      </p>

      <div className="flex gap-2 mb-6" onPaste={handlePaste}>
        {otp.map((digit, i) => (
          <input
            key={i}
            ref={(el) => (inputs.current[i] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className="w-12 h-12 text-center text-xl font-bold border-2 rounded-lg focus:outline-none focus:border-[#1572D3] focus:ring-2 focus:ring-blue-200 transition-colors"
            style={{ borderColor: digit ? "#1572D3" : "#d1d5db" }}
          />
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={otp.join("").length < 6}
          className="inline-flex w-full items-center justify-center rounded-lg bg-[#1572D3] hover:bg-blue-700 active:bg-blue-800 px-3.5 py-2.5 font-semibold text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Verify & Sign In <ArrowRight className="ml-2" size={16} />
        </button>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex w-full items-center justify-center rounded-lg border-2 border-gray-300 bg-white px-3.5 py-2.5 font-semibold text-gray-700 hover:bg-gray-50 transition-colors focus:outline-none"
        >
          ← Back to Sign In
        </button>
      </div>

      <p className="text-xs text-gray-400 mt-4 text-center">
        Didn&apos;t receive the code? Check your spam folder. The code expires in 5 minutes.
      </p>
    </div>
  );
};

export default MfaVerify;
