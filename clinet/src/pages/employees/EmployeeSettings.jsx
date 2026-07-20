import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, ClipboardList, Calendar, FileText,
  HelpCircle, Settings, LogOut, Search, Bell, ChevronDown, CalendarDays,
  User, Eye, EyeOff, Sun, Moon, Monitor, Lock, UserCog,
  Mail, PhoneCall, Shield, Info,
} from "lucide-react";

// ─── nav ──────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { label: "Dashboard",      icon: LayoutDashboard, path: "/employees/dashboard" },
  { label: "My Tasks",       icon: ClipboardList,   path: "/employee/tasks"      },
  { label: "Schedule",       icon: Calendar,        path: "/employee/schedule"   },
  { label: "Documents",      icon: FileText,        path: "/employee/documents"  },
  { label: "Help & Support", icon: HelpCircle,      path: "/employee/help"       },
  { label: "Settings",       icon: Settings,        path: "/employee/settings"   },
];

const inputCls  = "w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-400 bg-white text-slate-800 placeholder-slate-400";
const selectCls = "appearance-none w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-400 bg-white text-slate-700 cursor-pointer";

// ─── reusable components ──────────────────────────────────────────────────────
function Field({ label, required, children }) {
  return (
    <div className="text-left">
      <label className="block text-xs font-medium text-slate-600 mb-1.5">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

function SectionCard({ icon: Icon, iconBg, iconColor, title, subtitle, children, buttonLabel, buttonColor, onSave }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-8 h-8 rounded-lg ${iconBg} flex items-center justify-center shrink-0`}>
          <Icon className={`w-4 h-4 ${iconColor}`} />
        </div>
        <div className="text-left">
          <h3 className="text-sm font-bold text-slate-800">{title}</h3>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {children}
      <div className="flex justify-end mt-5">
        <button type="button" onClick={onSave}
          className={`px-6 py-2.5 text-sm font-semibold text-white ${buttonColor} rounded-lg transition-colors`}>
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}

function CheckOption({ label, subLabel, checked, onChange }) {
  return (
    <label className="flex items-start gap-3 cursor-pointer select-none">
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)}
        className="w-4 h-4 mt-0.5 accent-blue-600 cursor-pointer shrink-0" />
      <div className="text-left">
        <p className="text-sm font-medium text-slate-700">{label}</p>
        {subLabel && <p className="text-xs text-slate-400 mt-0.5">{subLabel}</p>}
      </div>
    </label>
  );
}

// ─── sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ collapsed, employee, activeNav, setActiveNav, navigate }) {
  return (
    <aside className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-200 flex flex-col z-40 transition-all duration-300 ${collapsed ? "w-0 overflow-hidden" : "w-[200px]"}`}>
      <div className="h-[60px] px-5 flex items-center border-b border-slate-100 shrink-0">
        <img src="/logo.png" alt="Logo" className="h-8 object-contain" />
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-0.5">
          {NAV_ITEMS.map(item => {
            const Icon  = item.icon;
            const active = activeNav === item.label;
            return (
              <button key={item.label} type="button"
                onClick={() => { setActiveNav(item.label); navigate(item.path); }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  active
                    ? item.label === "Dashboard"
                      ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                      : "bg-blue-50 text-blue-600"
                    : "text-slate-600 hover:bg-slate-50"
                }`}>
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="border-t border-gray-100 p-4 shrink-0">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-blue-600" />
          </div>
          <div className="min-w-0 text-left">
            <p className="text-sm font-semibold text-slate-800 truncate">{employee?.name || "Employee"}</p>
            <p className="text-xs text-slate-400 truncate">{employee?.role || "—"}</p>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        </div>
        <button type="button"
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg transition-colors font-medium"
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "/";
          }}
>
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>
    </aside>
  );
}

// ─── header ───────────────────────────────────────────────────────────────────
function Header({ collapsed, employee }) {
  return (
    <header className={`fixed top-0 right-0 h-[60px] bg-white border-b border-gray-200 flex items-center gap-4 px-5 z-30 transition-all duration-300 ${collapsed ? "left-0" : "left-[200px]"}`}>
      <div className="flex-1 flex justify-center">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search anything..."
            className="w-full pl-9 pr-20 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-blue-400 bg-slate-50 placeholder-slate-400" />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 bg-white border border-slate-200 rounded px-1.5 py-0.5">
            Ctrl + /
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <button type="button" className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">5</span>
        </button>
        <button type="button" className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
          <CalendarDays className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 cursor-pointer hover:bg-slate-50 px-2 py-1.5 rounded-lg">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-blue-600" />
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-sm font-semibold text-slate-800 leading-none">{employee?.name || "Employee"}</p>
            <p className="text-xs text-slate-400 leading-none mt-0.5">{employee?.role || "—"}</p>
          </div>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </div>
      </div>
    </header>
  );
}

// ─── page ─────────────────────────────────────────────────────────────────────
export default function EmployeeSettings() {
  const navigate    = useNavigate();
  const [collapsed] = useState(false);
  const [activeNav, setActiveNav] = useState("Settings");

  const employee = { name: "Rahul Sharma", role: "Sales Executive" };

  // ── Profile ────────────────────────────────────────────────────────────────
  const [fullName,  setFullName]  = useState("Rahul Sharma");
  const [email,     setEmail]     = useState("rahul.sharma@ynrs.com");
  const [phone,     setPhone]     = useState("+91 98765 43210");
  const [timezone,  setTimezone]  = useState("Asia/Kolkata");
  const [language,  setLanguage]  = useState("English");

  // ── Password ───────────────────────────────────────────────────────────────
  const [currentPwd,  setCurrentPwd]  = useState("");
  const [newPwd,      setNewPwd]      = useState("");
  const [confirmPwd,  setConfirmPwd]  = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew,     setShowNew]     = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // ── Notifications ──────────────────────────────────────────────────────────
  const [notifs, setNotifs] = useState({
    taskAssigned:    true,
    taskDue:         true,
    meetingReminder: true,
    scheduleUpdate:  false,
    leaveApproval:   true,
    systemUpdates:   false,
  });
  const toggleNotif = key => setNotifs(prev => ({ ...prev, [key]: !prev[key] }));

  // ── Appearance ─────────────────────────────────────────────────────────────
  const [appearance, setAppearance] = useState("Light Mode");

  const mainLeft = collapsed ? "left-0" : "left-[200px]";

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Sidebar collapsed={collapsed} employee={employee} activeNav={activeNav} setActiveNav={setActiveNav} navigate={navigate} />
      <Header collapsed={collapsed} employee={employee} />

      <main className={`fixed top-[60px] right-0 bottom-0 overflow-y-auto transition-all duration-300 ${mainLeft}`}>
        <div className="p-5 space-y-5 max-w-[860px]">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <button type="button" onClick={() => navigate("/employees/dashboard")} className="hover:text-slate-600">Dashboard</button>
            <span>›</span>
            <span className="font-semibold text-slate-700">Settings</span>
          </div>

          {/* Title */}
          <div className="text-left">
            <h2 className="text-2xl font-bold text-slate-800">Settings</h2>
            <p className="text-sm text-slate-400 mt-0.5">Manage your profile, password and preferences.</p>
          </div>

          {/* ── 1. Profile ───────────────────────────────────────────────── */}
          <SectionCard
            icon={UserCog} iconBg="bg-blue-50" iconColor="text-blue-600"
            title="Profile Settings" subtitle="Update your personal information."
            buttonLabel="Save Profile" buttonColor="bg-blue-600 hover:bg-blue-700"
            onSave={() => {}}
          >
            {/* Avatar */}
            <div className="flex items-center gap-4 mb-5 pb-5 border-b border-slate-100">
              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <User className="w-7 h-7 text-blue-600" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-slate-800">{fullName}</p>
                <p className="text-xs text-slate-400">{employee.role}</p>
                <button type="button"
                  className="mt-1.5 text-xs font-semibold text-blue-600 border border-blue-200 rounded-lg px-3 py-1 hover:bg-blue-50 transition-colors">
                  Change Photo
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Full Name" required>
                <input type="text" value={fullName} onChange={e => setFullName(e.target.value)}
                  placeholder="Enter full name" className={inputCls} />
              </Field>
              <Field label="Email Address">
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="Enter email" className={`${inputCls} pl-9`} readOnly />
                </div>
              </Field>
              <Field label="Phone Number">
                <div className="relative">
                  <PhoneCall className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="text" value={phone} onChange={e => setPhone(e.target.value)}
                    placeholder="Enter phone number" className={`${inputCls} pl-9`} />
                </div>
              </Field>
              <Field label="Timezone">
                <div className="relative">
                  <select value={timezone} onChange={e => setTimezone(e.target.value)} className={selectCls}>
                    <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                    <option value="America/New_York">America/New_York (EST)</option>
                    <option value="Europe/London">Europe/London (GMT)</option>
                    <option value="Asia/Dubai">Asia/Dubai (GST)</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </Field>
              <Field label="Language">
                <div className="relative">
                  <select value={language} onChange={e => setLanguage(e.target.value)} className={selectCls}>
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Spanish</option>
                    <option>French</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </Field>
            </div>
          </SectionCard>

          {/* ── 2. Change Password ───────────────────────────────────────── */}
          <SectionCard
            icon={Lock} iconBg="bg-purple-50" iconColor="text-purple-600"
            title="Change Password" subtitle="Keep your account secure."
            buttonLabel="Update Password" buttonColor="bg-purple-600 hover:bg-purple-700"
            onSave={() => {}}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Field label="Current Password" required>
                <div className="relative">
                  <input type={showCurrent ? "text" : "password"} value={currentPwd}
                    onChange={e => setCurrentPwd(e.target.value)}
                    placeholder="Current password" className={`${inputCls} pr-10`} />
                  <button type="button" onClick={() => setShowCurrent(!showCurrent)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </Field>
              <Field label="New Password" required>
                <div className="relative">
                  <input type={showNew ? "text" : "password"} value={newPwd}
                    onChange={e => setNewPwd(e.target.value)}
                    placeholder="New password" className={`${inputCls} pr-10`} />
                  <button type="button" onClick={() => setShowNew(!showNew)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </Field>
              <Field label="Confirm Password" required>
                <div className="relative">
                  <input type={showConfirm ? "text" : "password"} value={confirmPwd}
                    onChange={e => setConfirmPwd(e.target.value)}
                    placeholder="Confirm password" className={`${inputCls} pr-10`} />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </Field>
            </div>
            {newPwd && confirmPwd && newPwd !== confirmPwd && (
              <p className="text-xs text-red-500 mt-2 text-left">Passwords do not match.</p>
            )}
            <div className="flex items-center gap-2 mt-4 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2.5">
              <Info className="w-4 h-4 text-blue-500 shrink-0" />
              <span className="text-xs text-blue-600">Minimum 8 characters with letters, numbers and symbols.</span>
            </div>
          </SectionCard>

          {/* ── 3. Notifications ─────────────────────────────────────────── */}
          <SectionCard
            icon={Bell} iconBg="bg-orange-50" iconColor="text-orange-500"
            title="Notification Settings" subtitle="Choose what notifications you want to receive."
            buttonLabel="Save Preferences" buttonColor="bg-orange-500 hover:bg-orange-600"
            onSave={() => {}}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CheckOption label="Task Assigned"       subLabel="When a new task is assigned to you"          checked={notifs.taskAssigned}    onChange={() => toggleNotif("taskAssigned")}    />
              <CheckOption label="Task Due Reminder"   subLabel="Reminder before a task deadline"             checked={notifs.taskDue}         onChange={() => toggleNotif("taskDue")}         />
              <CheckOption label="Meeting Reminder"    subLabel="Reminded before a scheduled meeting"         checked={notifs.meetingReminder} onChange={() => toggleNotif("meetingReminder")} />
              <CheckOption label="Schedule Update"     subLabel="When your schedule is updated"               checked={notifs.scheduleUpdate}  onChange={() => toggleNotif("scheduleUpdate")}  />
              <CheckOption label="Leave Approval"      subLabel="When your leave request is approved/rejected" checked={notifs.leaveApproval}   onChange={() => toggleNotif("leaveApproval")}   />
              <CheckOption label="System Updates"      subLabel="Occasional system announcements"             checked={notifs.systemUpdates}   onChange={() => toggleNotif("systemUpdates")}   />
            </div>
          </SectionCard>

          {/* ── 4. Appearance ────────────────────────────────────────────── */}
          <SectionCard
            icon={Sun} iconBg="bg-amber-50" iconColor="text-amber-500"
            title="Appearance" subtitle="Customize how the app looks."
            buttonLabel="Save Appearance" buttonColor="bg-amber-500 hover:bg-amber-600"
            onSave={() => {}}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { label: "Light Mode",     sub: "Clean white interface",       icon: Sun,     value: "Light Mode"     },
                { label: "Dark Mode",      sub: "Easy on the eyes at night",   icon: Moon,    value: "Dark Mode"      },
                { label: "System Default", sub: "Follows your device setting", icon: Monitor, value: "System Default" },
              ].map(opt => {
                const Icon   = opt.icon;
                const active = appearance === opt.value;
                return (
                  <button key={opt.value} type="button" onClick={() => setAppearance(opt.value)}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left ${
                      active ? "border-blue-500 bg-blue-50" : "border-slate-200 hover:bg-slate-50"
                    }`}>
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${active ? "bg-blue-100" : "bg-slate-100"}`}>
                      <Icon className={`w-4 h-4 ${active ? "text-blue-600" : "text-slate-500"}`} />
                    </div>
                    <div>
                      <p className={`text-sm font-semibold ${active ? "text-blue-700" : "text-slate-700"}`}>{opt.label}</p>
                      <p className="text-xs text-slate-400">{opt.sub}</p>
                    </div>
                    <div className={`ml-auto w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${active ? "border-blue-600" : "border-slate-300"}`}>
                      {active && <div className="w-2 h-2 rounded-full bg-blue-600" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </SectionCard>

          {/* ── 5. Privacy ───────────────────────────────────────────────── */}
          <SectionCard
            icon={Shield} iconBg="bg-green-50" iconColor="text-green-600"
            title="Privacy" subtitle="Control your visibility preferences."
            buttonLabel="Save Privacy" buttonColor="bg-green-600 hover:bg-green-700"
            onSave={() => {}}
          >
            <div className="space-y-4">
              <CheckOption
                label="Profile Visible to Team"
                subLabel="Other employees can see your profile and status"
                checked={true}
                onChange={() => {}}
              />
              <CheckOption
                label="Activity Visible to Manager"
                subLabel="Your manager can view your recent activity timeline"
                checked={false}
                onChange={() => {}}
              />
            </div>
          </SectionCard>

          {/* Info banner */}
          <div className="bg-blue-600 rounded-2xl px-5 py-3.5 flex items-center gap-3">
            <div className="w-5 h-5 rounded-full border-2 border-white/60 flex items-center justify-center shrink-0">
              <span className="text-white text-[10px] font-bold">i</span>
            </div>
            <p className="text-sm text-white font-medium">
              Changes to your profile and settings are saved immediately and apply across all your sessions.
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}