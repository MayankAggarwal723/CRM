import { useState } from "react";
import {
  User, ShieldCheck, Lock, Eye, EyeOff, ArrowRight,
  CheckCircle2, TrendingUp, Users, Shield,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { login as loginRequest } from "../../services/authService";

const FEATURES = [
  { icon: TrendingUp,   text: "Real-time lead & sales tracking"         },
  { icon: Users,        text: "Team collaboration across departments"    },
  { icon: CheckCircle2, text: "Task management with smart follow-ups"    },
  { icon: Shield,       text: "Enterprise-grade security & compliance"   },
];

function RoleTab({ active, icon: Icon, title, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 flex items-center justify-center gap-2.5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
        active
          ? "bg-white text-blue-700 shadow-md"
          : "text-slate-500 hover:text-slate-700"
      }`}
    >
      <Icon className="w-4 h-4" />
      {title}
    </button>
  );
}

export default function Login() {
  const navigate = useNavigate();

  const [role,         setRole]         = useState("employee");
  const [loginId,      setLoginId]      = useState("");
  const [password,     setPassword]     = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe,   setRememberMe]   = useState(false);
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginRequest({ loginId, password, role });
      if (!data.success) {
        setError(data.message || "Invalid credentials. Please try again.");
        return;
      }
      localStorage.setItem("token", data.token);
      localStorage.setItem("user",  JSON.stringify(data.user));
      if (data.user.role === "admin") navigate("/admin/dashboard");
      else navigate("/employees/dashboard");
    } catch (err) {
      if (err.response) {
        setError(err.response.data?.message || "Invalid credentials. Please try again.");
      } else {
        setError("Unable to connect. Please check your connection.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* ── LEFT PANEL ───────────────────────────────────────────────────── */}
      <div
        className="hidden lg:flex w-[48%] flex-col relative overflow-hidden"
        style={{ background: "linear-gradient(145deg, #0A1628 0%, #0F2952 50%, #1a3a6e 100%)" }}
      >
        {/* Geometric background accents */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10"
            style={{ background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)" }} />
          <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full opacity-10"
            style={{ background: "radial-gradient(circle, #1D4ED8 0%, transparent 70%)" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-5"
            style={{ background: "radial-gradient(circle, #60A5FA 0%, transparent 70%)" }} />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-[0.04]"
            style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        </div>

        <div className="relative z-10 flex flex-col h-full px-12 py-10">
          {/* Logo */}
          <div className="mb-8">
            <img src="/logo.png" alt="YNRS" className="h-10 object-contain brightness-0 invert" />
          </div>

          {/* Main copy */}
          <div className="flex-1 flex flex-col justify-center text-left">
            <div className="mb-0">
              <span className="text-md font-semibold tracking-[0.2em] text-blue-400 uppercase">
                CRM Platform
              </span>
            </div>
            <h1 className="text-4xl font-bold text-white leading-tight">
              Run your business<br />
              <span className="text-blue-400">from one place.</span>
            </h1>
            <p className="text-slate-400 text-sm leading-relaxed mb-5 max-w-xs">
              Leads, tasks, teams, and performance — unified in a single intelligent workspace built for modern sales teams.
            </p>

            {/* Feature list */}
            <div className="space-y-3.5">
              {FEATURES.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-blue-400" />
                  </div>
                  <span className="text-sm text-slate-300">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom stat strip */}
          <div className="border-t border-white/10 pt-8 grid grid-cols-3 gap-6">
            {[
              { value: "10K+", label: "Active Users"   },
              { value: "98%",  label: "Uptime SLA"     },
              { value: "24/7", label: "Support"        },
            ].map(stat => (
              <div key={stat.label} className="text-left">
                <div className="text-xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right edge fade */}
        <div className="absolute right-0 top-0 bottom-0 w-8"
          style={{ background: "linear-gradient(to right, transparent, rgba(248,250,252,0.03))" }} />
      </div>

      {/* ── RIGHT PANEL ──────────────────────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center bg-[#F8FAFC] px-6 py-10">
        <div className="w-full max-w-[400px]">

          {/* Mobile logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <img src="/logo.png" alt="YNRS" className="h-9 object-contain" />
          </div>

          {/* Heading */}
          <div className="mb-8 justify-center text-center">
            <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
            <p className="text-sm text-slate-500 mt-1">Sign in to your account to continue</p>
          </div>

          {/* Role switcher */}
          <div className="flex bg-slate-100 rounded-xl p-1 mb-6" text-left>
            <RoleTab
              active={role === "employee"}
              icon={User}
              title="Employee"
              onClick={() => setRole("employee")}
            />
            <RoleTab
              active={role === "admin"}
              icon={ShieldCheck}
              title="Admin"
              onClick={() => setRole("admin")}
            />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
                {error}
              </div>
            )}

            {/* Login ID */}
            <div>
              <label htmlFor="loginId"
                className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide text-left">
                {role === "admin" ? "Admin ID" : "Employee ID"}
              </label>
              <div className="flex items-center gap-2.5 bg-white border border-slate-200 rounded-xl px-4 py-3.5 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10 transition-all">
                <User className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  id="loginId"
                  type="text"
                  value={loginId}
                  onChange={e => setLoginId(e.target.value)}
                  placeholder={role === "admin" ? "Enter admin ID or email" : "Enter employee ID or email"}
                  className="w-full text-sm text-slate-800 outline-none bg-transparent placeholder-slate-400"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password"
                  className="block text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  Password
                </label>
                <button type="button" className="text-xs text-blue-600 font-medium hover:text-blue-700 transition-colors">
                  Forgot password?
                </button>
              </div>
              <div className="flex items-center gap-2.5 bg-white border border-slate-200 rounded-xl px-4 py-3.5 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10 transition-all">
                <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full text-sm text-slate-800 outline-none bg-transparent placeholder-slate-400"
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-600 transition-colors shrink-0">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={e => setRememberMe(e.target.checked)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all ${
                  rememberMe ? "bg-blue-600 border-blue-600" : "bg-white border-slate-300"
                }`}>
                  {rememberMe && (
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 12 10">
                      <path d="M1 5l3.5 3.5L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              </div>
              <span className="text-sm text-slate-600">Keep me signed in</span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/30 mt-2"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in...
                </>
              ) : (
                <>
                  Sign In <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-xs text-slate-400 font-medium">YNRS Business Solutions</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          {/* Footer */}
          <div className="text-center space-y-2">
            <p className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              Your data is protected with enterprise-grade encryption
            </p>
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} YNRS Business Solutions. All rights reserved.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}