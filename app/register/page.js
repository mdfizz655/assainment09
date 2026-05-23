"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const name = e.target.name.value;
    const email = e.target.email.value;
    const photo = e.target.photo.value;
    const password = e.target.password.value;

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      setLoading(false);
      return;
    }
    if (!/[A-Z]/.test(password)) {
      setError("Password must contain an uppercase letter.");
      setLoading(false);
      return;
    }
    if (!/[a-z]/.test(password)) {
      setError("Password must contain a lowercase letter.");
      setLoading(false);
      return;
    }

    try {
      await axios.post(`${API_URL}/auth/register`, { name, email, photo, password });
      toast.success("Account created! Please sign in.");
      router.push("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-10 px-4 bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-sm w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block text-xl font-black text-blue-700 tracking-tight mb-4">
            DRIVE<span className="text-gray-900">FLEET</span>
          </Link>
          <h1 className="text-2xl font-extrabold text-gray-900">Create your account</h1>
          <p className="text-gray-400 text-sm mt-1">Join DriveFleet today</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1.5">Full Name</label>
            <input
              type="text"
              name="name"
              required
              placeholder="Enter your name"
              className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-50 outline-none transition-all"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1.5">Email Address</label>
            <input
              type="email"
              name="email"
              required
              placeholder="name@example.com"
              className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-50 outline-none transition-all"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1.5">
              Photo URL <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <input
              type="url"
              name="photo"
              placeholder="https://example.com/photo.jpg"
              className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-50 outline-none transition-all"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1.5">Password</label>
            <input
              type="password"
              name="password"
              required
              placeholder="At least 6 characters"
              className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-50 outline-none transition-all"
            />
            {error && (
              <p className="text-red-500 text-xs mt-2 font-medium">{error}</p>
            )}
            <p className="text-gray-400 text-xs mt-1.5">Must have uppercase, lowercase and 6+ characters</p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-1"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-gray-100" />
          <span className="text-gray-400 text-xs font-medium uppercase tracking-wide">or</span>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        <button
          onClick={() => signIn("google", { callbackUrl: "/" })}
          className="w-full flex items-center justify-center gap-3 border border-gray-200 py-3 rounded-xl font-semibold text-sm hover:bg-gray-50 transition-all"
        >
          <FcGoogle className="text-xl" /> Continue with Google
        </button>

        <p className="text-center text-gray-500 text-sm mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 font-bold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
