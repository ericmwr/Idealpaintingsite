"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  LayoutDashboard,
  FolderOpen,
  MessageSquare,
  FileText,
  Settings,
  Phone,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/portal", icon: LayoutDashboard },
  { label: "Projects", href: "/portal/projects", icon: FolderOpen },
  { label: "Messages", href: "/portal/messages", icon: MessageSquare },
  { label: "Invoices", href: "/portal/invoices", icon: FileText },
  { label: "Settings", href: "/portal/settings", icon: Settings },
];

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar — Desktop */}
      <aside className="hidden md:flex md:w-64 bg-navy text-white flex-col shrink-0">
        <div className="p-6 border-b border-white/10">
          <Link href="/portal">
            <h1 className="text-xl font-bold">Client Portal</h1>
          </Link>
          <p className="text-gray-400 text-sm mt-1">Ideal Painting</p>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors text-sm"
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-6 border-t border-white/10">
          <a
            href="tel:9896575446"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-orange transition-colors"
          >
            <Phone size={14} />
            (989) 657-5446
          </a>
          <Link
            href="/"
            className="block mt-3 text-xs text-gray-500 hover:text-gray-300 transition-colors"
          >
            Back to Main Site
          </Link>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden bg-navy text-white px-4 py-3 flex items-center justify-between shrink-0">
          <Link href="/portal">
            <h1 className="text-lg font-bold">Client Portal</h1>
          </Link>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Toggle navigation"
          >
            {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </header>

        {/* Mobile Nav Overlay */}
        {sidebarOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/40 z-40 md:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <nav className="fixed top-[52px] left-0 right-0 bg-navy text-white z-50 md:hidden shadow-lg">
              <ul className="p-3 space-y-1">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors text-sm"
                      onClick={() => setSidebarOpen(false)}
                    >
                      <item.icon size={18} />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="px-4 py-3 border-t border-white/10">
                <Link
                  href="/"
                  className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
                  onClick={() => setSidebarOpen(false)}
                >
                  Back to Main Site
                </Link>
              </div>
            </nav>
          </>
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
