"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Lock, Mail, ArrowRight, ShieldCheck, AlertCircle } from "lucide-react";
import { adminLogin } from "@/lib/adminApi";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@twofoldbeauty.ae");
  const [password, setPassword] = useState("TwoFold@Dubai2026");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await adminLogin(email, password);
      if (res.success) {
        window.location.href = "/admin";
      } else {
        setError(res.error || "Invalid credentials. Please verify your email and password.");
      }
    } catch (err: any) {
      setError(err.message || "Failed to reach backend server. Ensure API is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF1EE] flex flex-col justify-center items-center px-6 py-12">
      {/* Brand Monogram Header */}
      <div className="text-center mb-8 space-y-3">
        <div className="w-16 h-16 rounded-3xl bg-[#4D0E13] border border-[#C8A49F]/50 flex items-center justify-center mx-auto shadow-2xl font-serif text-2xl font-normal text-[#C8A49F]">
          TF
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#4D0E13] tracking-tight">
          Two Fold Beauty Salon
        </h1>
        <p className="text-xs uppercase tracking-[0.25em] text-[#C8A49F] font-sans font-semibold">
          Concierge & Management System
        </p>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md bg-[#FFF9F6] p-8 sm:p-10 rounded-3xl border border-[#C8A49F]/40 shadow-2xl space-y-6">
        <div>
          <h2 className="font-serif text-2xl text-[#2A0A0D] font-light">
            Salon Staff Sign In
          </h2>
          <p className="text-xs text-[#2A0A0D]/70 font-sans mt-1">
            Access client bookings, update services, and manage media content.
          </p>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-sans flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@twofoldbeauty.ae"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
              />
              <Mail className="w-4 h-4 text-[#C8A49F] absolute left-3.5 top-3.5" />
            </div>
          </div>

          <div>
            <label className="text-[11px] uppercase tracking-wider text-[#4D0E13] font-sans font-semibold block mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FBF1EE] border border-[#C8A49F]/40 text-xs text-[#2A0A0D] focus:outline-none focus:border-[#4D0E13]"
              />
              <Lock className="w-4 h-4 text-[#C8A49F] absolute left-3.5 top-3.5" />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#4D0E13] text-[#FFF9F6] text-xs uppercase tracking-[0.2em] font-medium shadow-xl hover:bg-[#64151C] transition-all disabled:opacity-50"
            >
              <span>{loading ? "Authenticating..." : "Open Concierge"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        <div className="pt-4 border-t border-[#C8A49F]/20 flex items-center justify-between text-[11px] text-[#2A0A0D]/60 font-sans">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C8A49F]" />
            Dubai Encrypted Session
          </span>
          <Link href="/" className="hover:text-[#4D0E13] underline">
            Return to public site
          </Link>
        </div>
      </div>
    </div>
  );
}

