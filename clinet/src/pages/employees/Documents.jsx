import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, ClipboardList, Calendar, FileText,
  HelpCircle, Settings, LogOut, Search, Bell, ChevronDown, CalendarDays,
  User, ChevronLeft, ChevronRight, CloudUpload, Download, Eye,
  MoreHorizontal, RefreshCcw, FolderOpen,
} from "lucide-react";
import { getDocumentsData, uploadDocument } from "../../services/documentsService";

// ─── nav ──────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { label: "Dashboard",      icon: LayoutDashboard, path: "/employees/dashboard" },
  { label: "My Tasks",       icon: ClipboardList,   path: "/employee/tasks"      },
  { label: "Schedule",       icon: Calendar,        path: "/employee/schedule"   },
  { label: "Documents",      icon: FileText,        path: "/employee/documents"  },
  { label: "Help & Support", icon: HelpCircle,      path: "/employee/help"       },
  { label: "Settings",       icon: Settings,        path: "/employee/settings"   },
];

// ─── file type config ─────────────────────────────────────────────────────────
const FILE_TYPE_CONFIG = {
  PDF:  { bg: "bg-red-50",    color: "text-red-600",    iconBg: "bg-red-100"    },
  DOCX: { bg: "bg-blue-50",   color: "text-blue-600",   iconBg: "bg-blue-100"   },
  DOC:  { bg: "bg-blue-50",   color: "text-blue-600",   iconBg: "bg-blue-100"   },
  XLSX: { bg: "bg-green-50",  color: "text-green-600",  iconBg: "bg-green-100"  },
  XLS:  { bg: "bg-green-50",  color: "text-green-600",  iconBg: "bg-green-100"  },
  PPT:  { bg: "bg-orange-50", color: "text-orange-500", iconBg: "bg-orange-100" },
  PPTX: { bg: "bg-orange-50", color: "text-orange-500", iconBg: "bg-orange-100" },
  JPG:  { bg: "bg-purple-50", color: "text-purple-600", iconBg: "bg-purple-100" },
  PNG:  { bg: "bg-purple-50", color: "text-purple-600", iconBg: "bg-purple-100" },
};

const getFileExt = (name) => name?.split(".").pop()?.toUpperCase() || "FILE";
const getConfig  = (ext)  => FILE_TYPE_CONFIG[ext] || { bg: "bg-slate-50", color: "text-slate-600", iconBg: "bg-slate-100" };

function FileIcon({ ext }) {
  const cfg = getConfig(ext);
  const icons = {
    PDF:  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8" fill="none" stroke="white" strokeWidth="1.5"/><line x1="9" y1="15" x2="15" y2="15" stroke="white" strokeWidth="1.5"/><line x1="9" y1="11" x2="15" y2="11" stroke="white" strokeWidth="1.5"/></svg>,
    DOCX: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8" fill="none" stroke="white" strokeWidth="1.5"/><text x="6" y="18" fontSize="7" fill="white" fontWeight="bold">W</text></svg>,
    XLSX: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8" fill="none" stroke="white" strokeWidth="1.5"/><text x="5.5" y="18" fontSize="7" fill="white" fontWeight="bold">XL</text></svg>,
    JPG:  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5" fill="white"/><polyline points="21 15 16 10 5 21" fill="none" stroke="white" strokeWidth="1.5"/></svg>,
    PNG:  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5" fill="white"/><polyline points="21 15 16 10 5 21" fill="none" stroke="white" strokeWidth="1.5"/></svg>,
  };
  const iconEl = icons[ext] || icons.PDF;
  return (
    <div className={`w-9 h-9 rounded-lg ${cfg.iconBg} ${cfg.color} flex items-center justify-center shrink-0`}>
      {iconEl}
    </div>
  );
}

function TypeBadge({ ext }) {
  const cfg = getConfig(ext);
  const icons = { PDF: "📄", DOCX: "📝", DOC: "📝", XLSX: "📊", XLS: "📊", PPT: "📋", PPTX: "📋", JPG: "🖼", PNG: "🖼" };
  return (
    <div className={`flex items-center gap-1.5 text-sm font-semibold ${cfg.color}`}>
      <div className={`w-6 h-6 rounded ${cfg.iconBg} flex items-center justify-center text-xs`}>
        {icons[ext] || "📄"}
      </div>
      {ext}
    </div>
  );
}

// ─── mock data ────────────────────────────────────────────────────────────────
const MOCK_DOCS = [
  { id: 1,  name: "Offer Letter.pdf",          size: "2.45 MB", uploadedDate: "27 May 2026, 10:30 AM" },
  { id: 2,  name: "Project Report.docx",       size: "3.20 MB", uploadedDate: "26 May 2026, 04:15 PM" },
  { id: 3,  name: "March Timesheet.xlsx",      size: "850 KB",  uploadedDate: "24 May 2026, 09:45 AM" },
  { id: 4,  name: "Experience Certificate.pdf",size: "1.80 MB", uploadedDate: "23 May 2026, 03:10 PM" },
  { id: 5,  name: "Profile Photo.jpg",         size: "512 KB",  uploadedDate: "22 May 2026, 11:20 AM" },
  { id: 6,  name: "Client Agreement.docx",     size: "1.15 MB", uploadedDate: "21 May 2026, 02:40 PM" },
  { id: 7,  name: "ID Proof.pdf",              size: "760 KB",  uploadedDate: "20 May 2026, 01:05 PM" },
  { id: 8,  name: "Tax Returns 2025.pdf",      size: "1.20 MB", uploadedDate: "18 May 2026, 10:00 AM" },
  { id: 9,  name: "Q1 Report.xlsx",            size: "980 KB",  uploadedDate: "15 May 2026, 03:30 PM" },
  { id: 10, name: "Onboarding Docs.docx",      size: "2.10 MB", uploadedDate: "12 May 2026, 09:15 AM" },
  { id: 11, name: "Salary Slip April.pdf",     size: "430 KB",  uploadedDate: "10 May 2026, 11:45 AM" },
  { id: 12, name: "Performance Review.docx",   size: "1.60 MB", uploadedDate: "08 May 2026, 02:00 PM" },
];

const ROWS_OPTIONS = [10, 25, 50];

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
        <div className="relative w-full max-w-lg">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search anything..."
            className="w-full pl-9 pr-20 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-blue-400 bg-slate-50" />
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
export default function Documents() {
  const navigate      = useNavigate();
  const [collapsed,   setCollapsed]   = useState(false);
  const [activeNav,   setActiveNav]   = useState("Documents");
  const [employee,    setEmployee]    = useState({ name: "—", role: "—" });
  const [documents,   setDocuments]   = useState([]);
  const [search,      setSearch]      = useState("");
  const [page,        setPage]        = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isDragging,  setIsDragging]  = useState(false);

  const uploadRef = useRef();

  useEffect(() => {
    let isActive = true;
    const load = async () => {
      try {
        const data = await getDocumentsData({ page, rowsPerPage, search: search.trim() || undefined });
        if (!isActive) return;
        setEmployee(data.employee || { name: "—", role: "—" });
        setDocuments(Array.isArray(data.documents) ? data.documents : []);
      } catch {
        if (!isActive) return;
        setDocuments(MOCK_DOCS);
      }
    };
    load();
    return () => { isActive = false; };
  }, [page, rowsPerPage, search]);

  const handleFileUpload = async (files) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    const formData = new FormData();
    formData.append("file", file);
    try {
      await uploadDocument(formData);
    } catch (error) {
      console.error(error);
    }
    const size = file.size < 1024 * 1024
      ? `${(file.size / 1024).toFixed(0)} KB`
      : `${(file.size / (1024 * 1024)).toFixed(2)} MB`;
    const newDoc = {
      id: Date.now(),
      name: file.name,
      size,
      uploadedDate: new Date().toLocaleString("en-GB", {
        day: "numeric", month: "short", year: "numeric",
        hour: "2-digit", minute: "2-digit",
      }),
    };
    setDocuments(prev => [newDoc, ...prev]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileUpload(e.dataTransfer.files);
  };

  const filtered   = documents.filter(d =>
    search.trim() === "" || d.name.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const start      = (page - 1) * rowsPerPage;
  const paginated  = filtered.slice(start, start + rowsPerPage);
  const showStart  = filtered.length === 0 ? 0 : start + 1;
  const showEnd    = Math.min(start + rowsPerPage, filtered.length);
  const mainLeft   = collapsed ? "left-0" : "left-[200px]";

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Sidebar collapsed={collapsed} employee={employee} activeNav={activeNav} setActiveNav={setActiveNav} navigate={navigate} />
      <Header collapsed={collapsed} setCollapsed={setCollapsed} employee={employee} />

      <main className={`fixed top-[60px] right-0 bottom-0 overflow-y-auto transition-all duration-300 ${mainLeft}`}>
        <div className="p-5 space-y-5">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <button type="button" onClick={() => navigate("/employees/dashboard")} className="hover:text-slate-600">Dashboard</button>
            <span>›</span>
            <span className="font-semibold text-slate-700">Schedule</span>
          </div>

          {/* Title row */}
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="text-left">
              <h2 className="text-2xl font-bold text-slate-800">Documents</h2>
              <p className="text-sm text-slate-400 mt-0.5">Upload and manage your documents in one place.</p>
            </div>
            <div className="flex items-center gap-4 bg-white border border-gray-200 rounded-2xl px-5 py-3 shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
                <FolderOpen className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-left">
                <p className="text-sm text-slate-500">Total Documents</p>
                <h2 className="text-2xl font-bold text-slate-800">{documents.length}</h2>
              </div>
            </div>
          </div>

          {/* Drag & Drop Upload Zone */}
          <div
            onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => uploadRef.current.click()}
            className={`border-2 border-dashed rounded-2xl py-10 flex flex-col items-center justify-center cursor-pointer transition-all ${
              isDragging
                ? "border-blue-500 bg-blue-50"
                : "border-blue-300 bg-white hover:bg-blue-50 hover:border-blue-400"
            }`}
          >
            <CloudUpload className="w-14 h-14 text-blue-500 mb-3" />
            <p className="text-base font-semibold text-slate-700 mb-3">
              Drag & drop files here or click to browse
            </p>
            <button
              type="button"
              onClick={e => { e.stopPropagation(); uploadRef.current.click(); }}
              className="px-6 py-2 text-sm font-semibold text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all"
            >
              Browse Files
            </button>
            <p className="text-xs text-slate-400 mt-3">
              Supports: PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, JPG, PNG (Max. 20MB)
            </p>
            <input
              ref={uploadRef}
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png"
              onChange={e => handleFileUpload(e.target.files)}
            />
          </div>

          {/* Search bar + refresh */}
          <div className="flex items-center justify-between gap-3">
            <div className="relative w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search documents..."
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1); }}
                className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-400 bg-white"
              />
            </div>
            <button
              type="button"
              onClick={() => { setSearch(""); setPage(1); }}
              className="p-2 rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 transition-colors"
            >
              <RefreshCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Documents table */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-slate-500 text-left">
                    <th className="px-5 py-4 font-semibold w-10"></th>
                    <th className="px-5 py-4 font-semibold">Document Name</th>
                    <th className="px-5 py-4 font-semibold">Type</th>
                    <th className="px-5 py-4 font-semibold">Size</th>
                    <th className="px-5 py-4 font-semibold">Uploaded Date</th>
                    <th className="px-5 py-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {paginated.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-16 text-slate-400">
                        No documents found.
                      </td>
                    </tr>
                  ) : (
                    paginated.map(doc => {
                      const ext = getFileExt(doc.name);
                      return (
                        <tr key={doc.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-4">
                            <FileIcon ext={ext} />
                          </td>
                          <td className="px-5 py-4 text-left">
                            <span className="text-sm font-semibold text-slate-800">{doc.name}</span>
                          </td>
                          <td className="px-5 py-4 text-left">
                            <TypeBadge ext={ext} />
                          </td>
                          <td className="px-5 py-4 text-left">
                            <span className="text-sm text-slate-600">{doc.size}</span>
                          </td>
                          <td className="px-5 py-4 text-left">
                            <span className="text-sm text-slate-600">{doc.uploadedDate}</span>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center justify-end gap-2">
                              <button type="button"
                                className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50 transition-all"
                                title="Download">
                                <Download className="w-4 h-4" />
                              </button>
                              <button type="button"
                                className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50 transition-all"
                                title="View">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button type="button"
                                className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-all"
                                title="More options">
                                <MoreHorizontal className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-t border-gray-100">
              <p className="text-sm text-slate-500">
                {filtered.length === 0 ? "No documents" : `Showing ${showStart} to ${showEnd} of ${filtered.length} documents`}
              </p>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 text-sm text-slate-500 mr-2">
                  Rows per page:
                  <div className="relative">
                    <select value={rowsPerPage} onChange={e => { setRowsPerPage(Number(e.target.value)); setPage(1); }}
                      className="appearance-none pl-2 pr-6 py-1 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 outline-none focus:border-blue-400">
                      {ROWS_OPTIONS.map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                    <ChevronDown className="w-3 h-3 text-slate-400 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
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
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}