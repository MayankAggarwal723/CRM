import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, ClipboardList, Calendar, FileText,
  HelpCircle, Settings, LogOut, Search, Bell, ChevronDown, CalendarDays,
  User, ChevronLeft, ChevronRight, Plus, MoreHorizontal, X, Clock,
  Users, Phone, Briefcase, PhoneForwarded, ExternalLink, CheckCircle2,
} from "lucide-react";
import { getScheduleData, addScheduleItem } from "../../services/scheduleService";

// ─── nav ──────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { label: "Dashboard",      icon: LayoutDashboard, path: "/employees/dashboard" },
  { label: "My Tasks",       icon: ClipboardList,   path: "/employee/tasks"      },
  { label: "Schedule",       icon: Calendar,        path: "/employee/schedule"   },
  { label: "Documents",      icon: FileText,        path: "/employee/documents"  },
  { label: "Help & Support", icon: HelpCircle,      path: "/employee/help"       },
  { label: "Settings",       icon: Settings,        path: "/employee/settings"   },
];

// ─── style maps ───────────────────────────────────────────────────────────────
const TYPE_CONFIG = {
  Meeting:      { icon: Users,          bg: "bg-blue-50",   color: "text-blue-600",   border: "border-blue-200"   },
  "Client Call":{ icon: Phone,          bg: "bg-purple-50", color: "text-purple-600", border: "border-purple-200" },
  Work:         { icon: Briefcase,      bg: "bg-orange-50", color: "text-orange-500", border: "border-orange-200" },
  "Follow-up":  { icon: PhoneForwarded, bg: "bg-green-50",  color: "text-green-600",  border: "border-green-200"  },
  Interview:    { icon: User,           bg: "bg-indigo-50", color: "text-indigo-600", border: "border-indigo-200" },
  Task:         { icon: ClipboardList,  bg: "bg-slate-50",  color: "text-slate-600",  border: "border-slate-200"  },
};

const STATUS_STYLES = {
  Completed:    "bg-green-100 text-green-700",
  "In Progress":"bg-blue-100 text-blue-700",
  Pending:      "bg-orange-100 text-orange-500",
  Scheduled:    "bg-indigo-100 text-indigo-600",
  Cancelled:    "bg-red-100 text-red-600",
};

const TYPE_OPTIONS   = ["Meeting", "Client Call", "Work", "Follow-up", "Interview", "Task"];
const STATUS_OPTIONS = ["Scheduled", "In Progress", "Completed", "Pending", "Cancelled"];
const REMIND_OPTIONS = ["5 minutes before", "10 minutes before", "15 minutes before", "30 minutes before", "1 hour before", "2 hours before"];
const ROWS_OPTIONS   = [10, 25, 50];

// ─── mock data ─────────────────────────────────────────────────────────────────
const MOCK_SCHEDULES = [
  { id: 1, startTime: "09:00 AM", endTime: "10:00 AM", title: "Team Standup Meeting",   subtitle: "Daily team sync and updates",            type: "Meeting",     location: "Conference Room A", locationIsLink: false, status: "Completed"   },
  { id: 2, startTime: "11:00 AM", endTime: "12:00 PM", title: "Client Call - ABC Corp", subtitle: "Project discussion and requirements",    type: "Client Call", location: "Google Meet",       locationIsLink: true,  status: "In Progress" },
  { id: 3, startTime: "02:00 PM", endTime: "03:00 PM", title: "Proposal Review",        subtitle: "Review and finalize proposal",           type: "Work",        location: "Office",            locationIsLink: false, status: "Pending"     },
  { id: 4, startTime: "04:00 PM", endTime: "05:00 PM", title: "Follow-up with Leads",   subtitle: "Follow up on pending leads",             type: "Follow-up",   location: "-",                 locationIsLink: false, status: "Pending"     },
];
const MOCK_STATS = { todaySchedule: 2, upcoming: 5, meetings: 3, completed: 8 };

// ─── type badge ───────────────────────────────────────────────────────────────
function TypeBadge({ type }) {
  const cfg = TYPE_CONFIG[type] || TYPE_CONFIG.Task;
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${cfg.bg} ${cfg.color} ${cfg.border}`}>
      <Icon className="w-3 h-3 shrink-0" />
      {type}
    </span>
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
            const Icon = item.icon;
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

// ─── add schedule panel ───────────────────────────────────────────────────────
function AddSchedulePanel({ onClose, onAdd }) {
  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    title: "", type: "", date: today,
    startTime: "09:00", endTime: "10:00",
    location: "", description: "",
    remindMe: "15 minutes before", status: "Scheduled",
  });
  const [saving, setSaving] = useState(false);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const formatDisplayDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  };

  const handleSubmit = async () => {
    if (!form.title || !form.type || !form.date) return;
    setSaving(true);
    try {
      await onAdd(form);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const inputCls = "w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-400 bg-white text-slate-800 placeholder-slate-400";
  const selectCls = "appearance-none w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-400 bg-white text-slate-700 cursor-pointer";
  const labelCls = "block text-sm font-medium text-slate-700 mb-1.5";

  return (
    <>
      <div className="fixed inset-0 bg-black/10 z-40" onClick={onClose} />
      <div className="fixed top-0 right-0 h-screen w-[450px] bg-white border-l border-gray-200 z-50 flex flex-col text-left">

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 shrink-0">
          <h2 className="text-base font-bold text-slate-800">Add Schedule</h2>
          <button type="button" onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">

          {/* Title */}
          <div>
            <label className={labelCls}>Title <span className="text-red-500">*</span></label>
            <input type="text" value={form.title} onChange={e => set("title", e.target.value)}
              placeholder="Enter schedule title" className={inputCls} />
          </div>

          {/* Type */}
          <div>
            <label className={labelCls}>Type <span className="text-red-500">*</span></label>
            <div className="relative">
              <select value={form.type} onChange={e => set("type", e.target.value)} className={selectCls}>
                <option value="">Select type</option>
                {TYPE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Date */}
          <div>
            <label className={labelCls}>Date <span className="text-red-500">*</span></label>
            <div className="relative">
              <input type="date" value={form.date} onChange={e => set("date", e.target.value)}
                className={inputCls} />
              <CalendarDays className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            {form.date && (
              <p className="text-xs text-slate-400 mt-1">{formatDisplayDate(form.date)}</p>
            )}
          </div>

          {/* Start + End Time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Start Time <span className="text-red-500">*</span></label>
              <div className="relative">
                <input type="time" value={form.startTime} onChange={e => set("startTime", e.target.value)}
                  className={inputCls} />
                <Clock className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className={labelCls}>End Time <span className="text-red-500">*</span></label>
              <div className="relative">
                <input type="time" value={form.endTime} onChange={e => set("endTime", e.target.value)}
                  className={inputCls} />
                <Clock className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Location */}
          <div>
            <label className={labelCls}>Location / Link</label>
            <input type="text" value={form.location} onChange={e => set("location", e.target.value)}
              placeholder="Enter location or meeting link" className={inputCls} />
          </div>

          {/* Description */}
          <div>
            <label className={labelCls}>Description</label>
            <textarea value={form.description} onChange={e => set("description", e.target.value)}
              placeholder="Add description..." rows={4}
              className={`${inputCls} resize-none`} />
          </div>

          {/* Remind Me */}
          <div>
            <label className={labelCls}>Remind Me</label>
            <div className="relative">
              <select value={form.remindMe} onChange={e => set("remindMe", e.target.value)} className={selectCls}>
                {REMIND_OPTIONS.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Status */}
          <div>
            <label className={labelCls}>Status</label>
            <div className="relative">
              <select value={form.status} onChange={e => set("status", e.target.value)}
                className={`${selectCls} ${form.status === "Scheduled" ? "text-indigo-600 bg-indigo-50" : ""}`}>
                {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 px-5 py-4 border-t border-gray-100 shrink-0">
          <button type="button" onClick={onClose}
            className="flex-1 py-2.5 text-sm font-semibold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50">
            Cancel
          </button>
          <button type="button" onClick={handleSubmit} disabled={saving}
            className="flex-1 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg disabled:opacity-50">
            {saving ? "Adding..." : "Add Schedule"}
          </button>
        </div>
      </div>
    </>
  );
}

// ─── page ─────────────────────────────────────────────────────────────────────
export default function Schedule() {
  const navigate     = useNavigate();
  const [collapsed,  setCollapsed]  = useState(false);
  const [activeNav,  setActiveNav]  = useState("Schedule");
  const [employee,   setEmployee]   = useState({ name: "—", role: "—" });
  const [schedules,  setSchedules]  = useState([]);
  const [stats,      setStats]      = useState(MOCK_STATS);
  const [error,      setError]      = useState(null);

  const [currentDate,   setCurrentDate]   = useState(new Date());
  const [typeFilter,    setTypeFilter]    = useState("All Types");
  const [statusFilter,  setStatusFilter]  = useState("All Status");
  const [page,          setPage]          = useState(1);
  const [rowsPerPage,   setRowsPerPage]   = useState(10);
  const [showAddPanel,  setShowAddPanel]  = useState(false);

  useEffect(() => {
    let isActive = true;
    const load = async () => {
      try {
        const data = await getScheduleData({
          date:   currentDate.toISOString().split("T")[0],
          type:   typeFilter   !== "All Types"  ? typeFilter   : undefined,
          status: statusFilter !== "All Status" ? statusFilter : undefined,
        });
        if (!isActive) return;
        setEmployee(data.employee || { name: "—", role: "—" });
        setSchedules(Array.isArray(data.schedules) ? data.schedules : []);
        setStats(data.stats || MOCK_STATS);
        setError(null);
      } catch {
        if (!isActive) return;
        setSchedules(MOCK_SCHEDULES);
        setStats(MOCK_STATS);
        setError(null);
      }
    };
    load();
    return () => { isActive = false; };
  }, [currentDate, typeFilter, statusFilter]);

  const handleAddSchedule = async (formData) => {
    try {
      await addScheduleItem(formData);
    } catch {""}
    const newItem = {
      id: Date.now(),
      startTime: formData.startTime,
      endTime:   formData.endTime,
      title:     formData.title,
      subtitle:  formData.description || "",
      type:      formData.type,
      location:  formData.location || "-",
      locationIsLink: formData.location?.startsWith("http"),
      status:    formData.status,
    };
    setSchedules(prev => [...prev, newItem]);
    setStats(prev => ({ ...prev, todaySchedule: prev.todaySchedule + 1 }));
  };

  // client-side filtering
  const filtered = schedules.filter(s => {
    const matchType   = typeFilter   === "All Types"  || s.type   === typeFilter;
    const matchStatus = statusFilter === "All Status" || s.status === statusFilter;
    return matchType && matchStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const start      = (page - 1) * rowsPerPage;
  const paginated  = filtered.slice(start, start + rowsPerPage);
  const showStart  = filtered.length === 0 ? 0 : start + 1;
  const showEnd    = Math.min(start + rowsPerPage, filtered.length);

  const formatDate = (d) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const prevDay    = () => { const d = new Date(currentDate); d.setDate(d.getDate() - 1); setCurrentDate(d); setPage(1); };
  const nextDay    = () => { const d = new Date(currentDate); d.setDate(d.getDate() + 1); setCurrentDate(d); setPage(1); };
  const goToday    = () => { setCurrentDate(new Date()); setPage(1); };

  const mainLeft = collapsed ? "left-0" : "left-[200px]";

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Sidebar collapsed={collapsed} employee={employee} activeNav={activeNav} setActiveNav={setActiveNav} navigate={navigate} />
      <Header collapsed={collapsed} setCollapsed={setCollapsed} employee={employee} />

      <main className={`fixed top-[60px] right-0 bottom-0 overflow-y-auto transition-all duration-300 ${mainLeft}`}>
        <div className="p-5 space-y-5">

          {error && (
            <div className="bg-red-50 text-red-700 text-sm rounded-xl px-4 py-3 border border-red-100">{error}</div>
          )}

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <button type="button" onClick={() => navigate("/employees/dashboard")} className="hover:text-slate-600">Dashboard</button>
            <span>›</span>
            <span className="font-semibold text-slate-700">Schedule</span>
          </div>

          {/* Title row */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="text-left">
              <h2 className="text-2xl font-bold text-slate-800">Schedule</h2>
              <p className="text-sm text-slate-400 mt-0.5">View your schedule, meetings and important events.</p>
            </div>
            <div className="flex items-center gap-2">
              {/* Today button */}
              <button type="button" onClick={goToday}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium border border-slate-200 rounded-lg bg-white text-slate-700 hover:bg-slate-50 transition-colors">
                <CalendarDays className="w-4 h-4 text-slate-400" />
                Today
              </button>
              {/* Date nav */}
              <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white">
                <button type="button" onClick={prevDay}
                  className="p-2 hover:bg-slate-50 text-slate-500 transition-colors border-r border-slate-200">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-4 py-2 text-sm font-medium text-slate-700 whitespace-nowrap">
                  {formatDate(currentDate)}
                </span>
                <button type="button" onClick={nextDay}
                  className="p-2 hover:bg-slate-50 text-slate-500 transition-colors border-l border-slate-200">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              {/* Add Schedule */}
              <button type="button" onClick={() => setShowAddPanel(true)}
                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
                <Plus className="w-4 h-4" /> Add Schedule
              </button>
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                <CalendarDays className="w-7 h-7 text-blue-600" />
              </div>
              <div className="text-left">
                <p className="text-sm text-slate-500">Today's Schedule</p>
                <h2 className="text-3xl font-bold text-slate-800">{String(stats.todaySchedule).padStart(2,"0")}</h2>
                <p className="text-xs text-slate-400">Events</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex items-center gap-4">
              <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center shrink-0">
                <Clock className="w-7 h-7 text-green-500" />
              </div>
              <div className="text-left">
                <p className="text-sm text-slate-500">Upcoming</p>
                <h2 className="text-3xl font-bold text-slate-800">{String(stats.upcoming).padStart(2,"0")}</h2>
                <p className="text-xs text-slate-400">Events</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex items-center gap-4">
              <div className="w-14 h-14 bg-purple-50 rounded-full flex items-center justify-center shrink-0">
                <Users className="w-7 h-7 text-purple-500" />
              </div>
              <div className="text-left">
                <p className="text-sm text-slate-500">Meetings</p>
                <h2 className="text-3xl font-bold text-slate-800">{String(stats.meetings).padStart(2,"0")}</h2>
                <p className="text-xs text-slate-400">This Week</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex items-center gap-4">
              <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-7 h-7 text-orange-500" />
              </div>
              <div className="text-left">
                <p className="text-sm text-slate-500">Completed</p>
                <h2 className="text-3xl font-bold text-slate-800">{String(stats.completed).padStart(2,"0")}</h2>
                <p className="text-xs text-slate-400">This Month</p>
              </div>
            </div>
          </div>

          {/* Schedule table */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

            {/* Table header row */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-slate-500" />
                <h3 className="text-sm font-bold text-slate-800">Today's Schedule</h3>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <select value={typeFilter} onChange={e => { setTypeFilter(e.target.value); setPage(1); }}
                    className="appearance-none pl-3 pr-8 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 cursor-pointer outline-none focus:border-blue-400">
                    <option value="All Types">All Types</option>
                    {TYPE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
                <div className="relative">
                  <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}
                    className="appearance-none pl-3 pr-8 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 cursor-pointer outline-none focus:border-blue-400">
                    <option value="All Status">All Status</option>
                    {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-slate-500 text-left">
                    <th className="px-5 py-3 font-semibold">Time</th>
                    <th className="px-5 py-3 font-semibold">Title</th>
                    <th className="px-5 py-3 font-semibold">Type</th>
                    <th className="px-5 py-3 font-semibold">Location / Link</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {paginated.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-16 text-slate-400">No schedules for this day.</td>
                    </tr>
                  ) : (
                    paginated.map(item => (
                      <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-4 text-left">
                          <p className="text-sm font-semibold text-slate-700">{item.startTime}</p>
                          <p className="text-xs text-slate-400">- {item.endTime}</p>
                        </td>
                        <td className="px-5 py-4 text-left">
                          <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                          <p className="text-xs text-slate-400">{item.subtitle}</p>
                        </td>
                        <td className="px-5 py-4 text-left">
                          <TypeBadge type={item.type} />
                        </td>
                        <td className="px-5 py-4 text-left">
                          {!item.location || item.location === "-" ? (
                            <span className="text-slate-400 text-sm">-</span>
                          ) : item.locationIsLink ? (
                            <button type="button" className="flex items-center gap-1.5 text-blue-600 hover:underline text-sm font-medium">
                              {item.location}
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <span className="text-sm text-slate-600">{item.location}</span>
                          )}
                        </td>
                        <td className="px-5 py-4 text-left">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLES[item.status] || "bg-slate-100 text-slate-600"}`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-left">
                          <button type="button" className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 transition-colors">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-t border-gray-100">
              <p className="text-sm text-slate-500">
                {filtered.length === 0 ? "No schedules" : `Showing ${showStart} to ${showEnd} of ${filtered.length} schedules`}
              </p>
              <div className="flex items-center gap-1">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                  className="p-1.5 rounded-lg border border-slate-200 text-slate-500 disabled:opacity-40 hover:bg-slate-50">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <button key={p} onClick={() => setPage(p)}
                    className={`w-8 h-8 text-sm rounded-lg font-medium ${p === page ? "bg-blue-600 text-white" : "border border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                    {p}
                  </button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                  className="p-1.5 rounded-lg border border-slate-200 text-slate-500 disabled:opacity-40 hover:bg-slate-50">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                Rows per page:
                <div className="relative">
                  <select value={rowsPerPage} onChange={e => { setRowsPerPage(Number(e.target.value)); setPage(1); }}
                    className="appearance-none pl-2 pr-6 py-1 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 outline-none">
                    {ROWS_OPTIONS.map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                  <ChevronDown className="w-3 h-3 text-slate-400 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      {showAddPanel && (
        <AddSchedulePanel
          onClose={() => setShowAddPanel(false)}
          onAdd={handleAddSchedule}
        />
      )}
    </div>
  );
}