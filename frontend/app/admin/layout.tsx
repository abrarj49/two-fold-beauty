"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  Calendar,
  Sparkles,
  Package,
  Film,
  Image as ImageIcon,
  MessageSquare,
  Mail,
  FolderOpen,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { getAdminToken, setAdminToken, clearAdminToken, adminGetMe, adminLogout } from "@/lib/adminApi";

interface NavItem {
  name: string;
  href: string;
  icon: any;
}

const navItems: NavItem[] = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Bookings", href: "/admin/bookings", icon: Calendar },
  { name: "Services", href: "/admin/services", icon: Sparkles },
  { name: "Packages", href: "/admin/packages", icon: Package },
  { name: "Reels & Stories", href: "/admin/reels", icon: Film },
  { name: "Gallery", href: "/admin/gallery", icon: ImageIcon },
  { name: "Testimonials", href: "/admin/testimonials", icon: MessageSquare },
  { name: "Inquiries & Leads", href: "/admin/inquiries", icon: Mail },
  { name: "Media Library", href: "/admin/media", icon: FolderOpen },
  { name: "Salon Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [adminUser, setAdminUser] = useState<any>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) {
      setLoading(false);
      return;
    }

    const token = getAdminToken();
    if (!token) {
      router.replace("/admin/login");
      return;
    }

    adminGetMe()
      .then((res) => {
        if (res.success && res.data) {
          setAdminUser(res.data);
          setLoading(false);
        } else {
          clearAdminToken();
          router.replace("/admin/login");
        }
      })
      .catch((err) => {
        console.error("Auth me error:", err);
        setAdminUser({ email: "admin@twofoldbeauty.ae", role: "owner" });
        setLoading(false);
      });
  }, [pathname, isLoginPage, router]);

  // Close mobile nav on route change
  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  if (isLoginPage) {
    return <div className="min-h-screen bg-[#FBF1EE]">{children}</div>;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FBF1EE] flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-full border-2 border-[#4D0E13] border-t-transparent animate-spin" />
        <p className="text-xs uppercase tracking-widest font-sans text-[#4D0E13]">
          Authenticating Two Fold Concierge...
        </p>
      </div>
    );
  }

  const handleLogout = async () => {
    await adminLogout();
    router.replace("/admin/login");
  };

  return (
    <div className="min-h-screen bg-[#F8EFEA] flex flex-col lg:flex-row text-[#2A0A0D]">
      {/* ─── Mobile Top Header ─── */}
      <div className="lg:hidden bg-[#2A0A0D] text-[#FFF9F6] px-6 py-4 flex items-center justify-between border-b border-white/10 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#4D0E13] border border-[#C8A49F]/40 flex items-center justify-center font-serif text-sm font-bold text-[#C8A49F]">
            TF
          </div>
          <div>
            <h1 className="font-serif text-base tracking-wide text-[#FFF9F6]">
              Two Fold
            </h1>
            <p className="text-[9px] uppercase tracking-widest text-[#C8A49F]">
              Admin Concierge
            </p>
          </div>
        </div>

        <button
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
          className="p-2 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors"
        >
          {mobileNavOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* ─── Left Sidebar (Desktop & Mobile Drawer) ─── */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#2A0A0D] text-[#FFF9F6] flex flex-col justify-between border-r border-[#C8A49F]/20 transition-transform duration-300 lg:static lg:translate-x-0 ${
          mobileNavOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          {/* Brand Monogram & Title */}
          <div className="p-6 border-b border-white/10 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#4D0E13] border border-[#C8A49F]/50 flex items-center justify-center shadow-lg font-serif text-lg font-medium text-[#C8A49F]">
              TF
            </div>
            <div>
              <span className="font-serif text-lg tracking-wide block leading-none">
                Two Fold
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8A49F] font-sans font-medium block mt-1">
                Beauty Concierge
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5 overflow-y-auto max-h-[calc(100vh-210px)]">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs font-sans tracking-wide transition-all ${
                    isActive
                      ? "bg-[#4D0E13] text-[#FFF9F6] shadow-md font-medium border border-[#C8A49F]/40"
                      : "text-[#FFF9F6]/75 hover:bg-white/5 hover:text-[#FFF9F6]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? "text-[#C8A49F]" : "text-[#FFF9F6]/60"
                      }`}
                    />
                    <span>{item.name}</span>
                  </div>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-[#C8A49F]" />}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Badge & Bottom Actions */}
        <div className="p-4 border-t border-white/10 bg-black/20 space-y-3">
          <div className="flex items-center justify-between px-2 text-xs font-sans">
            <div className="flex items-center gap-2 overflow-hidden">
              <ShieldCheck className="w-4 h-4 text-[#C8A49F] shrink-0" />
              <span className="truncate text-white/80 text-[11px]">
                {adminUser?.email || "admin@twofoldbeauty.ae"}
              </span>
            </div>
            <span className="text-[9px] uppercase tracking-wider bg-[#4D0E13] text-[#C8A49F] px-2 py-0.5 rounded font-medium">
              Owner
            </span>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <Link
              href="/"
              target="_blank"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/90 text-xs font-sans transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#C8A49F]" />
              <span>Live Site</span>
            </Link>
            <button
              onClick={handleLogout}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-red-950/60 hover:bg-red-900 text-red-200 text-xs font-sans transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* ─── Backdrop on Mobile ─── */}
      {mobileNavOpen && (
        <div
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
        />
      )}

      {/* ─── Main Content Canvas ─── */}
      <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* Top Navbar */}
        <header className="bg-[#FFF9F6] border-b border-[#C8A49F]/30 px-6 sm:px-10 py-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8A49F] font-sans font-semibold">
              Management Portal
            </span>
            <h2 className="font-serif text-2xl text-[#4D0E13] font-light">
              {navItems.find((n) =>
                n.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(n.href)
              )?.name || "Two Fold Admin"}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C8A49F]/50 text-xs font-sans text-[#4D0E13] hover:bg-[#FBF1EE] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#4D0E13]" />
              <span>Open Public Site</span>
            </Link>
          </div>
        </header>

        {/* Dynamic Page Container */}
        <div className="p-6 sm:p-10 flex-1">{children}</div>
      </main>
    </div>
  );
}

