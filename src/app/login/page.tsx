"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError("Invalid email or password");
      setLoading(false);
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] px-4">
      <div className="w-full max-w-md">
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 mb-4">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white">RetainIQ</h1>
          <p className="text-slate-400 mt-2">Employee Retention & Training Platform</p>
        </div>

        {/* Login Card */}
        <div className="card">
          <h2 className="text-xl font-semibold text-white mb-6">Sign in to your account</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#0f172a] border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="admin@textile.co"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#0f172a] border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-2 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Demo Accounts */}
          <div className="mt-6 pt-6 border-t border-slate-700">
            <p className="text-xs text-slate-500 uppercase tracking-wide mb-3">Demo Accounts</p>
            <div className="space-y-2 text-sm">
              <button
                onClick={() => { setEmail("admin@textile.co"); setPassword("password123"); }}
                className="w-full text-left px-3 py-2 rounded-lg bg-[#0f172a] hover:bg-slate-700 transition-colors"
              >
                <span className="text-purple-400 font-medium">Admin</span>
                <span className="text-slate-500 ml-2">admin@textile.co</span>
              </button>
              <button
                onClick={() => { setEmail("hr@textile.co"); setPassword("password123"); }}
                className="w-full text-left px-3 py-2 rounded-lg bg-[#0f172a] hover:bg-slate-700 transition-colors"
              >
                <span className="text-green-400 font-medium">HR Manager</span>
                <span className="text-slate-500 ml-2">hr@textile.co</span>
              </button>
              <button
                onClick={() => { setEmail("akira.tanaka@textile.co"); setPassword("password123"); }}
                className="w-full text-left px-3 py-2 rounded-lg bg-[#0f172a] hover:bg-slate-700 transition-colors"
              >
                <span className="text-amber-400 font-medium">Floor Worker</span>
                <span className="text-slate-500 ml-2">akira.tanaka@textile.co</span>
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-slate-600 text-xs mt-6">
          Adapted from Japanese employee retention models for textile manufacturing
        </p>
      </div>
    </div>
  );
}
