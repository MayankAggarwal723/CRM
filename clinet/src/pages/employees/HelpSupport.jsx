import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, ClipboardList, Calendar, FileText,
  HelpCircle, Settings, LogOut, Search, Bell, ChevronDown, CalendarDays,
  User, ChevronRight, MessageCircle, Phone, Mail, BookOpen,
  AlertCircle, CheckCircle2, ExternalLink, Send, X,
  Headphones, FileQuestion, Zap, Shield,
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

// ─── FAQ data ─────────────────────────────────────────────────────────────────
const FAQS = [
  {
    category: "Tasks",
    icon: ClipboardList,
    color: "text-blue-600",
    bg: "bg-blue-50",
    questions: [
      { q: "How do I update the status of a task?", a: "Go to My Tasks, click View on any task, then use the Update Status dropdown in the Task Details panel to change the status." },
      { q: "Can I add attachments to a task?", a: "Yes. Open the Task Details panel by clicking View on any task, scroll to Attachments, and click Upload Attachment." },
      { q: "What does the Overdue status mean?", a: "A task is marked Overdue when its due date has passed and the status is still Pending or In Progress." },
    ],
  },
  {
    category: "Schedule",
    icon: Calendar,
    color: "text-purple-600",
    bg: "bg-purple-50",
    questions: [
      { q: "How do I add a new schedule entry?", a: "On the Schedule page, click the + Add Schedule button at the top right. Fill in the required fields and click Add Schedule." },
      { q: "Can I navigate to a different day's schedule?", a: "Yes. Use the left and right arrow buttons next to the date on the Schedule page to move between days, or click Today to return to the current date." },
      { q: "How do I filter schedules by type or status?", a: "Use the All Types and All Status dropdowns inside the schedule table to filter your entries." },
    ],
  },
  {
    category: "Documents",
    icon: FileText,
    color: "text-green-600",
    bg: "bg-green-50",
    questions: [
      { q: "What file types can I upload?", a: "You can upload PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, JPG, and PNG files. Maximum file size is 20MB per file." },
      { q: "How do I upload a document?", a: "Go to the Documents page and either drag & drop your file into the upload zone, or click Browse Files to select from your device." },
      { q: "Can I search for a specific document?", a: "Yes. Use the search bar inside the Documents table to search by file name, or filter by file type using the Type dropdown." },
    ],
  },
  {
    category: "Account & Settings",
    icon: Settings,
    color: "text-orange-500",
    bg: "bg-orange-50",
    questions: [
      { q: "How do I change my password?", a: "Go to Settings, find the Change Password section, enter your current password and your new password, then click Update Password." },
      { q: "How do I update my profile information?", a: "In Settings under Profile Settings, you can update your name, email, phone, timezone, and language. Click Save Profile when done." },
      { q: "How do I control my notification preferences?", a: "Go to Settings, scroll to Notification Settings, and toggle the checkboxes for the types of notifications you want to receive." },
    ],
  },
];

// ─── quick links ──────────────────────────────────────────────────────────────
const QUICK_LINKS = [
  { title: "User Guide",       icon: BookOpen,      color: "text-blue-600",   bg: "bg-blue-50",   desc: "Complete guide to using the CRM system"      },
  { title: "Video Tutorials",  icon: Zap,           color: "text-purple-600", bg: "bg-purple-50", desc: "Step-by-step video walkthroughs"              },
  { title: "Release Notes",    icon: FileQuestion,  color: "text-green-600",  bg: "bg-green-50",  desc: "Latest updates and new features"             },
  { title: "Privacy Policy",   icon: Shield,        color: "text-orange-500", bg: "bg-orange-50", desc: "How we handle your data and privacy"         },
];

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

// ─── faq accordion item ───────────────────────────────────────────────────────
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden">
      <button type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-slate-50 transition-colors">
        <span className="text-sm font-medium text-slate-800 pr-4">{q}</span>
        <ChevronRight className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${open ? "rotate-90" : ""}`} />
      </button>
      {open && (
        <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-slate-50">
          {a}
        </div>
      )}
    </div>
  );
}

// ─── contact form panel ───────────────────────────────────────────────────────
function ContactPanel({ onClose }) {
  const [form, setForm]       = useState({ subject: "", category: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending,   setSending]   = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSend = async () => {
    if (!form.subject || !form.message) return;
    setSending(true);
    await new Promise(r => setTimeout(r, 800));
    setSending(false);
    setSubmitted(true);
  };

  const inputCls  = "w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-400 bg-white text-slate-800 placeholder-slate-400";
  const selectCls = "appearance-none w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-400 bg-white text-slate-700 cursor-pointer";

  return (
    <>
      <div className="fixed inset-0 bg-black/10 z-40" onClick={onClose} />
      <div className="fixed top-0 right-0 h-screen w-[380px] bg-white border-l border-gray-200 z-50 flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-blue-600" />
            <h2 className="text-base font-bold text-slate-800">Contact Support</h2>
          </div>
          <button type="button" onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400">
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="flex-1 flex flex-col items-center justify-center px-5 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-base font-bold text-slate-800 mb-2">Ticket Submitted!</h3>
            <p className="text-sm text-slate-500 mb-6">Our support team will get back to you within 24 hours.</p>
            <button type="button" onClick={onClose}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg">
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Subject <span className="text-red-500">*</span></label>
                <input type="text" value={form.subject} onChange={e => set("subject", e.target.value)}
                  placeholder="Brief description of your issue" className={inputCls} />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Category</label>
                <div className="relative">
                  <select value={form.category} onChange={e => set("category", e.target.value)} className={selectCls}>
                    <option value="">Select category</option>
                    <option value="Tasks">Tasks</option>
                    <option value="Schedule">Schedule</option>
                    <option value="Documents">Documents</option>
                    <option value="Account">Account & Settings</option>
                    <option value="Technical">Technical Issue</option>
                    <option value="Other">Other</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Message <span className="text-red-500">*</span></label>
                <textarea value={form.message} onChange={e => set("message", e.target.value)}
                  placeholder="Describe your issue in detail..."
                  rows={6} className={`${inputCls} resize-none`} />
              </div>
              <div className="flex items-start gap-2 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2.5">
                <AlertCircle className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <p className="text-xs text-blue-600">Average response time is within 24 hours on business days.</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-5 py-4 border-t border-gray-100 shrink-0">
              <button type="button" onClick={onClose}
                className="flex-1 py-2.5 text-sm font-semibold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50">
                Cancel
              </button>
              <button type="button" onClick={handleSend} disabled={sending || !form.subject || !form.message}
                className="flex-1 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg disabled:opacity-50 flex items-center justify-center gap-2">
                {sending ? "Sending..." : <><Send className="w-4 h-4" /> Send Ticket</>}
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

// ─── page ─────────────────────────────────────────────────────────────────────
export default function HelpSupport() {
  const navigate      = useNavigate();
  const [collapsed]    = useState(false);
  const [activeNav,   setActiveNav]    = useState("Help & Support");
  const [faqSearch,   setFaqSearch]    = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showContact, setShowContact]  = useState(false);

  const employee = { name: "Rahul Sharma", role: "Sales Executive" };
  const mainLeft = collapsed ? "left-0" : "left-[200px]";

  const categories = ["All", ...FAQS.map(f => f.category)];

  const filteredFaqs = FAQS
    .filter(cat => activeCategory === "All" || cat.category === activeCategory)
    .map(cat => ({
      ...cat,
      questions: cat.questions.filter(
        item => faqSearch.trim() === "" ||
          item.q.toLowerCase().includes(faqSearch.toLowerCase()) ||
          item.a.toLowerCase().includes(faqSearch.toLowerCase())
      ),
    }))
    .filter(cat => cat.questions.length > 0);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Sidebar collapsed={collapsed} employee={employee} activeNav={activeNav} setActiveNav={setActiveNav} navigate={navigate} />
      <Header collapsed={collapsed} employee={employee} />

      <main className={`fixed top-[60px] right-0 bottom-0 overflow-y-auto transition-all duration-300 ${mainLeft}`}>
        <div className="p-5 space-y-5">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <button type="button" onClick={() => navigate("/employees/dashboard")} className="hover:text-slate-600">Dashboard</button>
            <span>›</span>
            <span className="font-semibold text-slate-700">Help & Support</span>
          </div>

          {/* Title */}
          <div className="text-left">
            <h2 className="text-2xl font-bold text-slate-800">Help & Support</h2>
            <p className="text-sm text-slate-400 mt-0.5">Find answers, contact support, or browse resources.</p>
          </div>

          {/* Contact cards row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Raise a Ticket */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setShowContact(true)}>
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                <MessageCircle className="w-7 h-7 text-blue-600" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-800">Raise a Ticket</p>
                <p className="text-xs text-slate-400 mt-0.5">Submit a support request</p>
                <p className="text-xs text-blue-600 font-semibold mt-1.5 flex items-center gap-1">
                  Get Help <ChevronRight className="w-3 h-3" />
                </p>
              </div>
            </div>

            {/* Call Support */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex items-center gap-4">
              <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center shrink-0">
                <Phone className="w-7 h-7 text-green-600" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-800">Call Support</p>
                <p className="text-xs text-slate-400 mt-0.5">Mon–Fri, 9AM–6PM IST</p>
                <p className="text-xs text-green-600 font-semibold mt-1.5">+91 98765 00000</p>
              </div>
            </div>

            {/* Email Support */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex items-center gap-4">
              <div className="w-14 h-14 bg-purple-50 rounded-full flex items-center justify-center shrink-0">
                <Mail className="w-7 h-7 text-purple-600" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-800">Email Support</p>
                <p className="text-xs text-slate-400 mt-0.5">Response within 24 hrs</p>
                <p className="text-xs text-purple-600 font-semibold mt-1.5">support@ynrs.com</p>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

            {/* Card header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-slate-500" />
                <h3 className="text-sm font-bold text-slate-800">Frequently Asked Questions</h3>
              </div>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" placeholder="Search FAQs..."
                  value={faqSearch}
                  onChange={e => setFaqSearch(e.target.value)}
                  className="pl-9 pr-4 py-2 w-52 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-400 bg-white" />
              </div>
            </div>

            {/* Category tabs */}
            <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-100 overflow-x-auto">
              {categories.map(cat => (
                <button key={cat} type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}>
                  {cat}
                </button>
              ))}
            </div>

            {/* FAQ list */}
            <div className="p-5 space-y-5">
              {filteredFaqs.length === 0 ? (
                <div className="text-center py-10 text-slate-400 text-sm">
                  No FAQs found matching your search.
                </div>
              ) : (
                filteredFaqs.map(cat => {
                  const Icon = cat.icon;
                  return (
                    <div key={cat.category}>
                      <div className="flex items-center gap-2 mb-3">
                        <div className={`w-6 h-6 rounded-lg ${cat.bg} flex items-center justify-center shrink-0`}>
                          <Icon className={`w-3.5 h-3.5 ${cat.color}`} />
                        </div>
                        <h4 className="text-sm font-bold text-slate-700">{cat.category}</h4>
                      </div>
                      <div className="space-y-2">
                        {cat.questions.map((item, i) => (
                          <FaqItem key={i} q={item.q} a={item.a} />
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100">
              <BookOpen className="w-4 h-4 text-slate-500" />
              <h3 className="text-sm font-bold text-slate-800">Resources</h3>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-5">
              {QUICK_LINKS.map(link => {
                const Icon = link.icon;
                return (
                  <button key={link.title} type="button"
                    className="flex flex-col items-start gap-3 p-4 rounded-xl border border-slate-200 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-left group">
                    <div className={`w-10 h-10 rounded-lg ${link.bg} flex items-center justify-center shrink-0`}>
                      <Icon className={`w-5 h-5 ${link.color}`} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800 flex items-center gap-1">
                        {link.title}
                        <ExternalLink className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{link.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Support status banner */}
          <div className="bg-blue-600 rounded-2xl px-5 py-3.5 flex items-center gap-3">
            <div className="w-5 h-5 rounded-full border-2 border-white/60 flex items-center justify-center shrink-0">
              <Headphones className="w-3 h-3 text-white" />
            </div>
            <p className="text-sm text-white font-medium flex-1">
              Our support team is available Monday to Friday, 9AM–6PM IST. Average response time: 24 hours.
            </p>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-white/80 font-medium">Online</span>
            </div>
          </div>

        </div>
      </main>

      {showContact && (
        <ContactPanel onClose={() => setShowContact(false)} />
      )}
    </div>
  );
}