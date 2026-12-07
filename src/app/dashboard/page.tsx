"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  fetchContent,
  upsertProject,
  removeProject,
  upsertService,
  removeService,
  loginAdmin,
  logoutAdmin,
  verifyAdminSession,
} from "@/app/actions/content";
import { ProjectItem, ServiceItem } from "@/types";
import {
  Sparkles,
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  LogOut,
  Lock,
  Layers,
  Star,
  CheckCircle2,
  AlertCircle,
  X,
  Terminal,
  Globe,
  Film,
  Building,
  Sliders,
  Cpu,
  ArrowRight,
  Eye,
} from "lucide-react";

export default function DashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Content Data
  const [activeTab, setActiveTab] = useState<"projects" | "services">("projects");
  const [projectsEn, setProjectsEn] = useState<ProjectItem[]>([]);
  const [projectsAr, setProjectsAr] = useState<ProjectItem[]>([]);
  const [servicesEn, setServicesEn] = useState<ServiceItem[]>([]);
  const [servicesAr, setServicesAr] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Notifications
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  // Project Modal State
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectFormLang, setProjectFormLang] = useState<"ar" | "en">("ar");

  // Project Form
  const [projId, setProjId] = useState("");
  const [projCategory, setProjCategory] = useState("ARCHITECTURAL CGI");
  const [projCategoryKey, setProjCategoryKey] = useState<string>("cgi");
  const [projImage, setProjImage] = useState("");
  const [projFeatured, setProjFeatured] = useState(false);
  const [projSystemBadge, setProjSystemBadge] = useState("4K REALTIME // UNREAL ENGINE 5");
  const [projBadgeColor, setProjBadgeColor] = useState<string>("secondary");

  // Project Language-specific fields
  const [projTitleEn, setProjTitleEn] = useState("");
  const [projTitleAr, setProjTitleAr] = useState("");
  const [projTaglineEn, setProjTaglineEn] = useState("");
  const [projTaglineAr, setProjTaglineAr] = useState("");
  const [projDescEn, setProjDescEn] = useState("");
  const [projDescAr, setProjDescAr] = useState("");
  const [projTagsEn, setProjTagsEn] = useState("");
  const [projTagsAr, setProjTagsAr] = useState("");
  // Stats
  const [stat1LabelEn, setStat1LabelEn] = useState("FIDELITY");
  const [stat1ValEn, setStat1ValEn] = useState("8K UHD");
  const [stat1LabelAr, setStat1LabelAr] = useState("الدقة");
  const [stat1ValAr, setStat1ValAr] = useState("8K UHD");

  const [stat2LabelEn, setStat2LabelEn] = useState("PIPELINE");
  const [stat2ValEn, setStat2ValEn] = useState("Unreal 5.4");
  const [stat2LabelAr, setStat2LabelAr] = useState("المحرك");
  const [stat2ValAr, setStat2ValAr] = useState("Unreal 5.4");

  const [stat3LabelEn, setStat3LabelEn] = useState("FRAMERATE");
  const [stat3ValEn, setStat3ValEn] = useState("60 FPS");
  const [stat3LabelAr, setStat3LabelAr] = useState("معدل الإطارات");
  const [stat3ValAr, setStat3ValAr] = useState("60 FPS");

  // Service Modal State
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [servId, setServId] = useState("");
  const [servCode, setServCode] = useState("01 // CODE ARCHITECTURE");
  const [servIcon, setServIcon] = useState("Terminal");
  const [servTitleEn, setServTitleEn] = useState("");
  const [servTitleAr, setServTitleAr] = useState("");
  const [servDescEn, setServDescEn] = useState("");
  const [servDescAr, setServDescAr] = useState("");
  const [servTagsEn, setServTagsEn] = useState("");
  const [servTagsAr, setServTagsAr] = useState("");
  const [servFormLang, setServFormLang] = useState<"ar" | "en">("ar");

  // Initial Auth Check
  useEffect(() => {
    async function checkAuth() {
      const valid = await verifyAdminSession();
      setIsAuthenticated(valid);
      if (valid) {
        loadData();
      }
    }
    checkAuth();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchContent();
      setProjectsEn(data.projects.en);
      setProjectsAr(data.projects.ar);
      setServicesEn(data.services.en);
      setServicesAr(data.services.ar);
    } catch (err) {
      showToast("فشل تحميل البيانات من الخادم", "error");
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");
    try {
      const res = await loginAdmin(passwordInput);
      if (res.success) {
        setIsAuthenticated(true);
        loadData();
      } else {
        setLoginError(res.error || "كلمة المرور غير صحيحة");
      }
    } catch {
      setLoginError("حدث خطأ أثناء محاولة تسجيل الدخول");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setIsAuthenticated(false);
  };

  // Open Project Modal for Create
  const handleNewProject = () => {
    setEditingProjectId(null);
    const newId = `project-${Date.now().toString().slice(-4)}`;
    setProjId(newId);
    setProjCategory("ARCHITECTURAL CGI");
    setProjCategoryKey("cgi");
    setProjImage(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBSYs4TS5BN9_odNPph_rUeZiywmNiHkqN3gqbSdkycBIGLEij-QDNGQ4wUnutIZfIuE6tuv-klqQ67t8Y0UOGONtyyafGqmcmVXBdMfaOEn5nEnKXVuXGL2L4Uusbaq9yzxsfkIZWbJkFu0Y-NKF1an9pTndQiOJr1S7IKub2nu1AVZrLBCywOPwm4bhsOjj0DmP1elJmMN4BPVG8LK-D6kaVX50l8mi7xkUbEYYs"
    );
    setProjFeatured(false);
    setProjSystemBadge("4K REALTIME // UNREAL ENGINE 5");
    setProjBadgeColor("secondary");

    setProjTitleEn("");
    setProjTitleAr("");
    setProjTaglineEn("");
    setProjTaglineAr("");
    setProjDescEn("");
    setProjDescAr("");
    setProjTagsEn("Spatial Audio, Ray-Tracing, Lumen GI");
    setProjTagsAr("صوت مكاني, تتبع الأشعة, إضاءة Lumen");

    setProjectModalOpen(true);
  };

  // Open Project Modal for Edit
  const handleEditProject = (itemEn: ProjectItem) => {
    const itemAr = projectsAr.find((p) => p.id === itemEn.id) || itemEn;
    setEditingProjectId(itemEn.id);
    setProjId(itemEn.id);
    setProjCategory(itemEn.category);
    setProjCategoryKey(itemEn.categoryKey || "cgi");
    setProjImage(itemEn.image);
    setProjFeatured(!!itemEn.featured);
    setProjSystemBadge(itemEn.systemBadge);
    setProjBadgeColor(itemEn.badgeColor || "secondary");

    setProjTitleEn(itemEn.title || "");
    setProjTitleAr(itemAr.title || "");
    setProjTaglineEn(itemEn.tagline || "");
    setProjTaglineAr(itemAr.tagline || "");
    setProjDescEn(itemEn.description || "");
    setProjDescAr(itemAr.description || "");
    setProjTagsEn(itemEn.techTags ? itemEn.techTags.join(", ") : "");
    setProjTagsAr(itemAr.techTags ? itemAr.techTags.join(", ") : "");

    // Stats
    if (itemEn.stats && itemEn.stats[0]) {
      setStat1LabelEn(itemEn.stats[0].label);
      setStat1ValEn(itemEn.stats[0].value);
    }
    if (itemAr.stats && itemAr.stats[0]) {
      setStat1LabelAr(itemAr.stats[0].label);
      setStat1ValAr(itemAr.stats[0].value);
    }

    if (itemEn.stats && itemEn.stats[1]) {
      setStat2LabelEn(itemEn.stats[1].label);
      setStat2ValEn(itemEn.stats[1].value);
    }
    if (itemAr.stats && itemAr.stats[1]) {
      setStat2LabelAr(itemAr.stats[1].label);
      setStat2ValAr(itemAr.stats[1].value);
    }

    if (itemEn.stats && itemEn.stats[2]) {
      setStat3LabelEn(itemEn.stats[2].label);
      setStat3ValEn(itemEn.stats[2].value);
    }
    if (itemAr.stats && itemAr.stats[2]) {
      setStat3LabelAr(itemAr.stats[2].label);
      setStat3ValAr(itemAr.stats[2].value);
    }

    setProjectModalOpen(true);
  };

  // Save Project
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitleEn || !projTitleAr) {
      showToast("يرجى إدخال عنوان المشروع باللغتين", "error");
      return;
    }

    const payloadEn: ProjectItem = {
      id: projId,
      tag: projFeatured ? "KEYNOTE SPOTLIGHT" : `PROJECT // ${projId.toUpperCase()}`,
      category: projCategory,
      categoryKey: projCategoryKey,
      title: projTitleEn,
      tagline: projTaglineEn,
      description: projDescEn,
      techTags: projTagsEn.split(",").map((s) => s.trim()).filter(Boolean),
      systemBadge: projSystemBadge,
      badgeColor: projBadgeColor,
      image: projImage,
      link: "#contact",
      featured: projFeatured,
      stats: [
        { label: stat1LabelEn, value: stat1ValEn },
        { label: stat2LabelEn, value: stat2ValEn },
        { label: stat3LabelEn, value: stat3ValEn },
      ],
    };

    const payloadAr: ProjectItem = {
      id: projId,
      tag: projFeatured ? "مشروع الريادة الرئيسي" : `مشروع // ${projId.toUpperCase()}`,
      category:
        projCategoryKey === "cgi"
          ? "تجسيد معماري سينمائي"
          : projCategoryKey === "webgl"
          ? "منصة ويب مالية و WebGL"
          : "هوية حركية وبصرية",
      categoryKey: projCategoryKey,
      title: projTitleAr,
      tagline: projTaglineAr,
      description: projDescAr,
      techTags: projTagsAr.split(",").map((s) => s.trim()).filter(Boolean),
      systemBadge: projSystemBadge,
      badgeColor: projBadgeColor,
      image: projImage,
      link: "#contact",
      featured: projFeatured,
      stats: [
        { label: stat1LabelAr, value: stat1ValAr },
        { label: stat2LabelAr, value: stat2ValAr },
        { label: stat3LabelAr, value: stat3ValAr },
      ],
    };

    const res = await upsertProject({
      id: projId,
      en: payloadEn,
      ar: payloadAr,
      isNew: !editingProjectId,
    });

    if (res.success) {
      showToast(editingProjectId ? "تم تحديث المشروع بنجاح" : "تمت إضافة المشروع الجديد بنجاح");
      setProjectModalOpen(false);
      loadData();
    } else {
      showToast(res.error || "حدث خطأ أثناء الحفظ", "error");
    }
  };

  // Delete Project
  const handleDeleteProject = async (id: string) => {
    if (!confirm("هل أنت متأكد من رغبتك في حذف هذا المشروع نهائياً؟")) return;
    const res = await removeProject(id);
    if (res.success) {
      showToast("تم حذف المشروع بنجاح");
      loadData();
    } else {
      showToast(res.error || "فشل حذف المشروع", "error");
    }
  };

  // Toggle Project Featured
  const handleToggleFeatured = async (itemEn: ProjectItem) => {
    const itemAr = projectsAr.find((p) => p.id === itemEn.id) || itemEn;
    const updatedEn = { ...itemEn, featured: !itemEn.featured };
    const updatedAr = { ...itemAr, featured: !itemAr.featured };

    const res = await upsertProject({
      id: itemEn.id,
      en: updatedEn,
      ar: updatedAr,
      isNew: false,
    });
    if (res.success) {
      showToast(updatedEn.featured ? "تم تعيين المشروع كعرض رئيسي Keynote" : "تم إلغاء التعيين الرئيسي");
      loadData();
    }
  };

  // ==========================================
  // SERVICES HANDLERS
  // ==========================================
  const handleNewService = () => {
    setEditingServiceId(null);
    const id = `service-${Date.now().toString().slice(-4)}`;
    setServId(id);
    setServCode(`0${servicesEn.length + 1} // CAPABILITY`);
    setServIcon("Terminal");
    setServTitleEn("");
    setServTitleAr("");
    setServDescEn("");
    setServDescAr("");
    setServTagsEn("NEXT.JS 15, TYPESCRIPT, THREE.JS");
    setServTagsAr("نكست جي إس 15, تايب سكريبت, ثري جي إس");
    setServiceModalOpen(true);
  };

  const handleEditService = (itemEn: ServiceItem) => {
    const itemAr = servicesAr.find((s) => s.id === itemEn.id) || itemEn;
    setEditingServiceId(itemEn.id);
    setServId(itemEn.id);
    setServCode(itemEn.code);
    setServIcon(itemEn.icon);
    setServTitleEn(itemEn.title);
    setServTitleAr(itemAr.title);
    setServDescEn(itemEn.description);
    setServDescAr(itemAr.description);
    setServTagsEn(itemEn.tags.join(", "));
    setServTagsAr(itemAr.tags.join(", "));
    setServiceModalOpen(true);
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!servTitleEn || !servTitleAr) {
      showToast("يرجى إدخال عنوان الخدمة باللغتين", "error");
      return;
    }

    const payloadEn: ServiceItem = {
      id: servId,
      code: servCode,
      title: servTitleEn,
      description: servDescEn,
      icon: servIcon,
      tags: servTagsEn.split(",").map((t) => t.trim()).filter(Boolean),
    };

    const payloadAr: ServiceItem = {
      id: servId,
      code: servCode,
      title: servTitleAr,
      description: servDescAr,
      icon: servIcon,
      tags: servTagsAr.split(",").map((t) => t.trim()).filter(Boolean),
    };

    const res = await upsertService({
      id: servId,
      en: payloadEn,
      ar: payloadAr,
      isNew: !editingServiceId,
    });

    if (res.success) {
      showToast(editingServiceId ? "تم تحديث الخدمة بنجاح" : "تمت إضافة الخدمة بنجاح");
      setServiceModalOpen(false);
      loadData();
    } else {
      showToast(res.error || "فشل حفظ الخدمة", "error");
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذه الخدمة؟")) return;
    const res = await removeService(id);
    if (res.success) {
      showToast("تم حذف الخدمة بنجاح");
      loadData();
    } else {
      showToast(res.error || "فشل حذف الخدمة", "error");
    }
  };

  // Helper Icon Render
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "Globe":
        return <Globe className="w-5 h-5" />;
      case "Film":
        return <Film className="w-5 h-5" />;
      case "Building":
        return <Building className="w-5 h-5" />;
      case "Sliders":
        return <Sliders className="w-5 h-5" />;
      case "Cpu":
        return <Cpu className="w-5 h-5" />;
      default:
        return <Terminal className="w-5 h-5" />;
    }
  };

  // ----------------------------------------------------
  // LOGIN SCREEN
  // ----------------------------------------------------
  if (isAuthenticated === false) {
    return (
      <div className="min-h-screen bg-[#070e1b] flex items-center justify-center p-4 selection:bg-secondary selection:text-[#070e1b]">
        <div className="w-full max-w-md p-8 rounded-[2rem] apple-glass-card border-hairline text-center flex flex-col gap-6 relative overflow-hidden shadow-2xl">
          <div className="w-16 h-16 rounded-2xl hairline-pill mx-auto flex items-center justify-center text-primary border border-white/10 shadow-lg">
            <Lock className="w-7 h-7 text-secondary" />
          </div>

          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold font-display-hero text-white tracking-tight">
              لوحة التحكم // APTDEV
            </h1>
            <p className="text-xs text-on-surface-variant font-mono">
              STUDIO CONTENT MANAGEMENT SYSTEM
            </p>
          </div>

          {loginError && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2 justify-center">
              <AlertCircle className="w-4 h-4" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2 text-start">
              <label className="text-xs font-mono text-on-surface-variant">كلمة المرور (Default: admin123)</label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest/80 border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all font-mono text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3.5 rounded-full bg-white text-[#070e1b] font-display-hero text-sm font-bold hover:bg-neutral-200 transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loginLoading ? "جاري التحقق..." : "دخول إلى النظام"}
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </form>

          <div className="hairline-divider" />
          <Link
            href="/"
            className="text-xs font-mono text-secondary hover:underline flex items-center gap-1.5 justify-center"
          >
            <span>العودة إلى الموقع الرئيسي</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  // Loading Screen
  if (isAuthenticated === null || loading) {
    return (
      <div className="min-h-screen bg-[#070e1b] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-secondary border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-mono text-on-surface-variant tracking-widest uppercase">
            INITIALIZING STUDIO CMS...
          </span>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // MAIN DASHBOARD INTERFACE
  // ----------------------------------------------------
  return (
    <div className="min-h-screen bg-[#070e1b] text-on-surface flex flex-col selection:bg-secondary selection:text-[#070e1b]">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-2xl backdrop-blur-xl border flex items-center gap-3 shadow-2xl transition-all ${
            toast.type === "success"
              ? "bg-emerald-950/80 border-emerald-500/30 text-emerald-300"
              : "bg-rose-950/80 border-rose-500/30 text-rose-300"
          }`}
        >
          {toast.type === "success" ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}

      {/* Top Navbar */}
      <header className="sticky top-0 z-40 w-full bg-[#0d1321]/90 backdrop-blur-2xl border-b border-hairline px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl hairline-pill flex items-center justify-center text-primary font-mono font-bold text-sm">
              <Sparkles className="w-4 h-4 text-secondary" />
            </div>
            <div className="flex flex-col text-start">
              <span className="text-sm font-bold font-display-hero text-white tracking-tight">
                APTDEV // CONTROL CENTER
              </span>
              <span className="text-[10px] font-mono text-on-surface-variant">
                STUDIO DYNAMIC ENGINE
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="px-4 py-2 rounded-full hairline-pill text-xs font-mono text-white flex items-center gap-2 hover:bg-white/10 transition-all"
            >
              <Eye className="w-3.5 h-3.5 text-secondary" />
              <span>معاينة الموقع الحي</span>
            </Link>

            <button
              onClick={handleLogout}
              className="p-2.5 rounded-full hairline-pill text-on-surface-variant hover:text-red-400 hover:bg-red-500/10 transition-all"
              title="تسجيل الخروج"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto w-full p-6 sm:p-8 flex flex-col gap-8 flex-1">
        {/* Navigation Tabs Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-hairline pb-6">
          <div className="flex items-center gap-2 p-1.5 rounded-full border-hairline bg-surface-container-lowest/60 backdrop-blur-xl">
            <button
              onClick={() => setActiveTab("projects")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === "projects"
                  ? "bg-white text-[#070e1b] shadow-md"
                  : "text-on-surface-variant hover:text-white"
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>المشاريع والأعمال ({projectsEn.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("services")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === "services"
                  ? "bg-white text-[#070e1b] shadow-md"
                  : "text-on-surface-variant hover:text-white"
              }`}
            >
              <Terminal className="w-4 h-4" />
              <span>الخدمات والمميزات ({servicesEn.length})</span>
            </button>
          </div>

          <div>
            {activeTab === "projects" ? (
              <button
                onClick={handleNewProject}
                className="px-5 py-2.5 rounded-full bg-secondary text-[#070e1b] font-display-hero text-xs sm:text-sm font-bold hover:bg-secondary/90 transition-all shadow-lg flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة مشروع جديد</span>
              </button>
            ) : (
              <button
                onClick={handleNewService}
                className="px-5 py-2.5 rounded-full bg-primary text-[#070e1b] font-display-hero text-xs sm:text-sm font-bold hover:bg-primary/90 transition-all shadow-lg flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة ميزة / خدمة جديدة</span>
              </button>
            )}
          </div>
        </div>

        {/* ------------------------------------------------ */}
        {/* PROJECTS TAB                                     */}
        {/* ------------------------------------------------ */}
        {activeTab === "projects" && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-on-surface-variant tracking-wider uppercase">
                LIST OF ACTIVE ARCHIVE PROJECTS
              </span>
              <span className="text-xs font-mono text-secondary">
                ★ = Keynote Spotlight
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projectsEn.map((project) => {
                const projectAr = projectsAr.find((p) => p.id === project.id);
                return (
                  <div
                    key={project.id}
                    className={`rounded-[2rem] overflow-hidden apple-glass-card border-hairline p-5 flex flex-col justify-between group transition-all ${
                      project.featured ? "ring-2 ring-secondary/50 shadow-2xl" : ""
                    }`}
                  >
                    <div>
                      {/* Thumbnail Container */}
                      <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-4 border border-white/5 bg-surface-container-lowest">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                        {project.featured && (
                          <div className="absolute top-3 left-3 bg-secondary text-[#070e1b] font-mono text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-lg">
                            <Star className="w-3 h-3 fill-current" />
                            <span>KEYNOTE SPOTLIGHT</span>
                          </div>
                        )}

                        <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md hairline-pill text-[10px] font-mono text-white font-medium">
                          {project.category}
                        </div>
                      </div>

                      {/* Content Titles */}
                      <div className="flex flex-col gap-1 text-start mb-3">
                        <div className="flex items-center justify-between">
                          <h3 className="font-display-hero text-lg font-bold text-white group-hover:text-secondary transition-colors">
                            {project.title}
                          </h3>
                          <span className="font-mono text-[10px] text-on-surface-variant">
                            {project.id}
                          </span>
                        </div>
                        {projectAr && (
                          <span className="text-xs text-on-surface-variant font-medium">
                            {projectAr.title}
                          </span>
                        )}
                        <p className="text-xs text-on-surface-variant line-clamp-2 mt-1">
                          {project.tagline || project.description}
                        </p>
                      </div>

                      {/* Stats Hairline Row */}
                      {project.stats && (
                        <div className="grid grid-cols-3 divide-x divide-white/10 border-y border-hairline py-2 my-2 text-center">
                          {project.stats.map((s, idx) => (
                            <div key={idx} className="px-1 flex flex-col">
                              <span className="text-[8px] font-mono text-on-surface-variant">
                                {s.label}
                              </span>
                              <span className="text-[10px] font-bold text-white truncate">
                                {s.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Action Bar */}
                    <div className="flex items-center justify-between pt-3 border-t border-hairline-subtle mt-2">
                      <button
                        onClick={() => handleToggleFeatured(project)}
                        className={`text-xs font-mono px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                          project.featured
                            ? "bg-secondary/20 text-secondary border border-secondary/30"
                            : "text-on-surface-variant hover:text-white hairline-pill"
                        }`}
                        title="تبديل العرض الرئيسي"
                      >
                        <Star className={`w-3.5 h-3.5 ${project.featured ? "fill-current" : ""}`} />
                        <span>{project.featured ? "Spotlight" : "Make Hero"}</span>
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditProject(project)}
                          className="p-2 rounded-lg hairline-pill text-on-surface-variant hover:text-white transition-all"
                          title="تعديل"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProject(project.id)}
                          className="p-2 rounded-lg hairline-pill text-on-surface-variant hover:text-red-400 hover:bg-red-500/10 transition-all"
                          title="حذف"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ------------------------------------------------ */}
        {/* SERVICES TAB                                     */}
        {/* ------------------------------------------------ */}
        {activeTab === "services" && (
          <div className="flex flex-col gap-6">
            <span className="text-xs font-mono text-on-surface-variant tracking-wider uppercase">
              ACTIVE AGENCY CAPABILITIES & SERVICES
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {servicesEn.map((service) => {
                const serviceAr = servicesAr.find((s) => s.id === service.id);
                return (
                  <div
                    key={service.id}
                    className="rounded-[2rem] apple-glass-card border-hairline p-6 flex flex-col justify-between group text-start"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl hairline-pill flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                          {renderIcon(service.icon)}
                        </div>
                        <span className="font-mono text-xs text-outline">{service.code}</span>
                      </div>

                      <h3 className="font-display-hero text-lg font-bold text-white mb-1">
                        {service.title}
                      </h3>
                      {serviceAr && (
                        <h4 className="text-sm font-semibold text-secondary mb-2">
                          {serviceAr.title}
                        </h4>
                      )}

                      <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-3 mb-4">
                        {service.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {service.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-md hairline-pill text-[10px] font-mono text-on-surface-variant"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-3 border-t border-hairline-subtle">
                      <button
                        onClick={() => handleEditService(service)}
                        className="p-2 rounded-lg hairline-pill text-on-surface-variant hover:text-white transition-all"
                        title="تعديل"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteService(service.id)}
                        className="p-2 rounded-lg hairline-pill text-on-surface-variant hover:text-red-400 hover:bg-red-500/10 transition-all"
                        title="حذف"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* ========================================================= */}
      {/* MODAL: ADD / EDIT PROJECT                                 */}
      {/* ========================================================= */}
      {projectModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-3xl my-8 rounded-[2rem] apple-glass-card border-hairline p-6 sm:p-8 flex flex-col gap-6 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl hairline-pill flex items-center justify-center text-secondary">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold font-display-hero text-white">
                    {editingProjectId ? "تعديل تفاصيل المشروع" : "إضافة مشروع جديد إلى الأرشيف"}
                  </h2>
                  <span className="text-xs font-mono text-on-surface-variant">
                    ID: {projId}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setProjectModalOpen(false)}
                className="p-2 rounded-full hairline-pill text-on-surface-variant hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="flex flex-col gap-6">
              {/* Core Global Settings */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1 text-start">
                  <label className="text-xs font-mono text-on-surface-variant">تصنيف المشروع</label>
                  <select
                    value={projCategoryKey}
                    onChange={(e) => {
                      const val = e.target.value as "cgi" | "webgl" | "motion";
                      setProjCategoryKey(val);
                      if (val === "cgi") setProjCategory("ARCHITECTURAL CGI");
                      else if (val === "webgl") setProjCategory("WEB PLATFORM & WEBGL");
                      else setProjCategory("MOTION & BRAND SYSTEM");
                    }}
                    className="w-full px-3 py-2.5 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-secondary"
                  >
                    <option value="cgi">Architectural CGI</option>
                    <option value="webgl">WebGL & Web OS</option>
                    <option value="motion">Motion & Branding</option>
                  </select>
                </div>

                <div className="sm:col-span-2 flex flex-col gap-1 text-start">
                  <label className="text-xs font-mono text-on-surface-variant">رابط الصورة (Image URL)</label>
                  <input
                    type="url"
                    required
                    value={projImage}
                    onChange={(e) => setProjImage(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3 py-2.5 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-secondary"
                  />
                </div>
              </div>

              {/* System Badge & Featured Toggle */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1 text-start">
                  <label className="text-xs font-mono text-on-surface-variant">شارة النظام (Badge)</label>
                  <input
                    type="text"
                    value={projSystemBadge}
                    onChange={(e) => setProjSystemBadge(e.target.value)}
                    placeholder="4K REALTIME // UNREAL ENGINE 5"
                    className="w-full px-3 py-2.5 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-secondary"
                  />
                </div>

                <div className="flex items-center gap-3 pt-6">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={projFeatured}
                      onChange={(e) => setProjFeatured(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
                  </label>
                  <span className="text-xs font-semibold text-white">
                    عرض كمشروع رئيسي بأسلوب Apple (Keynote Spotlight)
                  </span>
                </div>
              </div>

              {/* Language Switcher Tabs for Content */}
              <div className="border border-hairline rounded-2xl p-4 bg-surface-container-lowest/40">
                <div className="flex items-center justify-between border-b border-hairline pb-3 mb-4">
                  <span className="text-xs font-mono text-secondary font-semibold">
                    محتوى المشروع ثنائي اللغة
                  </span>
                  <div className="flex items-center gap-1 hairline-pill p-1 rounded-full">
                    <button
                      type="button"
                      onClick={() => setProjectFormLang("ar")}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        projectFormLang === "ar" ? "bg-white text-black font-bold" : "text-white/70"
                      }`}
                    >
                      العربية (AR)
                    </button>
                    <button
                      type="button"
                      onClick={() => setProjectFormLang("en")}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        projectFormLang === "en" ? "bg-white text-black font-bold" : "text-white/70"
                      }`}
                    >
                      English (EN)
                    </button>
                  </div>
                </div>

                {projectFormLang === "ar" ? (
                  <div className="flex flex-col gap-4 text-start">
                    <div>
                      <label className="text-xs text-on-surface-variant font-medium">عنوان المشروع (بالعربية)</label>
                      <input
                        type="text"
                        required
                        value={projTitleAr}
                        onChange={(e) => setProjTitleAr(e.target.value)}
                        placeholder="مثال: نيو-متروبوليس ثلاثي الأبعاد"
                        className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-sm focus:outline-none focus:border-secondary mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-on-surface-variant font-medium">الشعار التسويقي (Tagline)</label>
                      <input
                        type="text"
                        value={projTaglineAr}
                        onChange={(e) => setProjTaglineAr(e.target.value)}
                        placeholder="عبارة مركزة تظهر أسفل العنوان الرئيسي"
                        className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-sm focus:outline-none focus:border-secondary mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-on-surface-variant font-medium">الوصف التفصيلي</label>
                      <textarea
                        rows={3}
                        value={projDescAr}
                        onChange={(e) => setProjDescAr(e.target.value)}
                        placeholder="نبذة شاملة عن المشروع والتحديات والحلول..."
                        className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-sm focus:outline-none focus:border-secondary mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-on-surface-variant font-medium">الوسوم التقنية (مفصولة بفواصل)</label>
                      <input
                        type="text"
                        value={projTagsAr}
                        onChange={(e) => setProjTagsAr(e.target.value)}
                        placeholder="صوت مكاني, تتبع الأشعة, إضاءة Lumen"
                        className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-sm focus:outline-none focus:border-secondary mt-1"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4 text-start">
                    <div>
                      <label className="text-xs text-on-surface-variant font-medium">Project Title (English)</label>
                      <input
                        type="text"
                        required
                        value={projTitleEn}
                        onChange={(e) => setProjTitleEn(e.target.value)}
                        placeholder="e.g. Neo-Metropolis 3D"
                        className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-sm focus:outline-none focus:border-secondary mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-on-surface-variant font-medium">Project Tagline</label>
                      <input
                        type="text"
                        value={projTaglineEn}
                        onChange={(e) => setProjTaglineEn(e.target.value)}
                        placeholder="Bold marketing sub-headline"
                        className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-sm focus:outline-none focus:border-secondary mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-on-surface-variant font-medium">Full Description</label>
                      <textarea
                        rows={3}
                        value={projDescEn}
                        onChange={(e) => setProjDescEn(e.target.value)}
                        placeholder="Comprehensive project narrative..."
                        className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-sm focus:outline-none focus:border-secondary mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-on-surface-variant font-medium">Technical Tags (comma separated)</label>
                      <input
                        type="text"
                        value={projTagsEn}
                        onChange={(e) => setProjTagsEn(e.target.value)}
                        placeholder="Spatial Audio, Ray-Tracing, Lumen GI"
                        className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-sm focus:outline-none focus:border-secondary mt-1"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Apple-Style 3 Specs / Stats */}
              <div className="border border-hairline rounded-2xl p-4 bg-surface-container-lowest/40">
                <span className="text-xs font-mono text-secondary font-semibold block mb-3 text-start">
                  مواصفات الأداء (Apple Hairline Specs Bar - 3 نقاط)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="flex flex-col gap-1 text-start">
                    <label className="text-[10px] font-mono text-on-surface-variant">المواصفة 1 (Label / Value)</label>
                    <input
                      type="text"
                      value={stat1LabelEn}
                      onChange={(e) => setStat1LabelEn(e.target.value)}
                      placeholder="Label (EN)"
                      className="px-2.5 py-1.5 rounded-lg bg-surface-container-lowest border border-white/10 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={stat1ValEn}
                      onChange={(e) => setStat1ValEn(e.target.value)}
                      placeholder="Value"
                      className="px-2.5 py-1.5 rounded-lg bg-surface-container-lowest border border-white/10 text-xs text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1 text-start">
                    <label className="text-[10px] font-mono text-on-surface-variant">المواصفة 2 (Label / Value)</label>
                    <input
                      type="text"
                      value={stat2LabelEn}
                      onChange={(e) => setStat2LabelEn(e.target.value)}
                      placeholder="Label (EN)"
                      className="px-2.5 py-1.5 rounded-lg bg-surface-container-lowest border border-white/10 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={stat2ValEn}
                      onChange={(e) => setStat2ValEn(e.target.value)}
                      placeholder="Value"
                      className="px-2.5 py-1.5 rounded-lg bg-surface-container-lowest border border-white/10 text-xs text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1 text-start">
                    <label className="text-[10px] font-mono text-on-surface-variant">المواصفة 3 (Label / Value)</label>
                    <input
                      type="text"
                      value={stat3LabelEn}
                      onChange={(e) => setStat3LabelEn(e.target.value)}
                      placeholder="Label (EN)"
                      className="px-2.5 py-1.5 rounded-lg bg-surface-container-lowest border border-white/10 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={stat3ValEn}
                      onChange={(e) => setStat3ValEn(e.target.value)}
                      placeholder="Value"
                      className="px-2.5 py-1.5 rounded-lg bg-surface-container-lowest border border-white/10 text-xs text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-hairline">
                <button
                  type="button"
                  onClick={() => setProjectModalOpen(false)}
                  className="px-5 py-2.5 rounded-full hairline-pill text-xs font-semibold text-white hover:bg-white/10"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-secondary text-[#070e1b] font-display-hero text-xs font-bold hover:bg-secondary/90 transition-all shadow-lg"
                >
                  {editingProjectId ? "حفظ التعديلات" : "إضافة المشروع"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: ADD / EDIT SERVICE                                 */}
      {/* ========================================================= */}
      {serviceModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl my-8 rounded-[2rem] apple-glass-card border-hairline p-6 sm:p-8 flex flex-col gap-6 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl hairline-pill flex items-center justify-center text-primary">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold font-display-hero text-white">
                    {editingServiceId ? "تعديل الميزة / الخدمة" : "إضافة ميزة أو خدمة جديدة"}
                  </h2>
                  <span className="text-xs font-mono text-on-surface-variant">
                    ID: {servId}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setServiceModalOpen(false)}
                className="p-2 rounded-full hairline-pill text-on-surface-variant hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveService} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1 text-start">
                  <label className="text-xs font-mono text-on-surface-variant">رمز الخدمة (Code)</label>
                  <input
                    type="text"
                    required
                    value={servCode}
                    onChange={(e) => setServCode(e.target.value)}
                    placeholder="01 // CODE ARCHITECTURE"
                    className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="flex flex-col gap-1 text-start">
                  <label className="text-xs font-mono text-on-surface-variant">الأيقونة (Icon)</label>
                  <select
                    value={servIcon}
                    onChange={(e) => setServIcon(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-primary"
                  >
                    <option value="Terminal">Terminal (برمجة)</option>
                    <option value="Globe">Globe (ويب / WebGL)</option>
                    <option value="Film">Film (سينما وأنيميشن)</option>
                    <option value="Building">Building (عمارة CGI)</option>
                    <option value="Sliders">Sliders (مونتاج وألوان)</option>
                    <option value="Cpu">Cpu (حوسبة وأداء)</option>
                  </select>
                </div>
              </div>

              {/* Language Switcher Tabs */}
              <div className="border border-hairline rounded-2xl p-4 bg-surface-container-lowest/40">
                <div className="flex items-center justify-between border-b border-hairline pb-3 mb-4">
                  <span className="text-xs font-mono text-primary font-semibold">
                    النصوص ثنائية اللغة
                  </span>
                  <div className="flex items-center gap-1 hairline-pill p-1 rounded-full">
                    <button
                      type="button"
                      onClick={() => setServFormLang("ar")}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        servFormLang === "ar" ? "bg-white text-black font-bold" : "text-white/70"
                      }`}
                    >
                      العربية (AR)
                    </button>
                    <button
                      type="button"
                      onClick={() => setServFormLang("en")}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        servFormLang === "en" ? "bg-white text-black font-bold" : "text-white/70"
                      }`}
                    >
                      English (EN)
                    </button>
                  </div>
                </div>

                {servFormLang === "ar" ? (
                  <div className="flex flex-col gap-4 text-start">
                    <div>
                      <label className="text-xs text-on-surface-variant">عنوان الخدمة (بالعربية)</label>
                      <input
                        type="text"
                        required
                        value={servTitleAr}
                        onChange={(e) => setServTitleAr(e.target.value)}
                        placeholder="مثال: هندسة وتطوير البرمجيات"
                        className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-sm mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-on-surface-variant">الوصف التفصيلي (بالعربية)</label>
                      <textarea
                        rows={3}
                        value={servDescAr}
                        onChange={(e) => setServDescAr(e.target.value)}
                        placeholder="نبذة عن الميزة والخدمة..."
                        className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-sm mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-on-surface-variant">الوسوم التقنية (مفصولة بفواصل)</label>
                      <input
                        type="text"
                        value={servTagsAr}
                        onChange={(e) => setServTagsAr(e.target.value)}
                        placeholder="رياكت نيتف, ريست, نكست جي إس"
                        className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-sm mt-1"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4 text-start">
                    <div>
                      <label className="text-xs text-on-surface-variant">Service Title (English)</label>
                      <input
                        type="text"
                        required
                        value={servTitleEn}
                        onChange={(e) => setServTitleEn(e.target.value)}
                        placeholder="e.g. Software & Application Engineering"
                        className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-sm mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-on-surface-variant">Description (English)</label>
                      <textarea
                        rows={3}
                        value={servDescEn}
                        onChange={(e) => setServDescEn(e.target.value)}
                        placeholder="Brief summary of capability..."
                        className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-sm mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-on-surface-variant">Technical Tags (comma separated)</label>
                      <input
                        type="text"
                        value={servTagsEn}
                        onChange={(e) => setServTagsEn(e.target.value)}
                        placeholder="NEXT.JS 15, RUST CORE, KUBERNETES"
                        className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-white/10 text-white text-sm mt-1"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-hairline">
                <button
                  type="button"
                  onClick={() => setServiceModalOpen(false)}
                  className="px-5 py-2.5 rounded-full hairline-pill text-xs font-semibold text-white hover:bg-white/10"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-primary text-[#070e1b] font-display-hero text-xs font-bold hover:bg-primary/90 transition-all shadow-lg"
                >
                  {editingServiceId ? "حفظ التعديلات" : "إضافة الخدمة"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
