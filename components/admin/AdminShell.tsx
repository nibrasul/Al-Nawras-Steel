'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  Activity,
  FolderKanban,
  Image as ImageIcon,
  Linkedin,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Database,
  FileText,
  UserPlus,
  History,
} from 'lucide-react';

export type AdminSection =
  | 'leads'
  | 'crm'
  | 'blogs'
  | 'projects'
  | 'media'
  | 'linkedin'
  | 'users'
  | 'logs';

interface AdminShellProps {
  activeSection: AdminSection;
  onSelectSection?: (section: AdminSection) => void;
  userEmail?: string;
  userRole?: string;
  onLogout?: () => void;
  title: string;
  subtitle?: string;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}

export default function AdminShell({
  activeSection,
  onSelectSection,
  userEmail = 'admin@alnawrassteel.com',
  userRole = 'SUPER_ADMIN',
  onLogout,
  title,
  subtitle,
  headerAction,
  children,
}: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItemClass = (isActive: boolean) =>
    `w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-medium transition-colors ${
      isActive
        ? 'bg-graphite-800 text-white border-l-2 border-accent-red'
        : 'text-graphite-400 hover:text-white hover:bg-graphite-800/50 border-l-2 border-transparent'
    }`;

  const renderNavContent = () => (
    <div className="flex flex-col h-full justify-between">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="px-5 h-16 flex items-center justify-between border-b border-canvas-border-dark">
          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-accent-red text-white flex items-center justify-center font-mono font-bold text-xs">
              AN
            </div>
            <div>
              <div className="text-xs font-semibold text-white leading-none">Al Nawras Admin</div>
              <div className="text-[10px] font-mono text-graphite-400 mt-1 leading-none">
                Enterprise Console
              </div>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-graphite-400 hover:text-white"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Groups */}
        <div className="px-3 space-y-6">
          <div className="space-y-1">
            <div className="px-3.5 pb-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-graphite-500">
              Operations &amp; CRM
            </div>
            {onSelectSection ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onSelectSection('leads');
                    setSidebarOpen(false);
                  }}
                  className={navItemClass(activeSection === 'leads')}
                >
                  <Users className="w-4 h-4 shrink-0" />
                  <span>Lead Queue</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSelectSection('crm');
                    setSidebarOpen(false);
                  }}
                  className={navItemClass(activeSection === 'crm')}
                >
                  <Activity className="w-4 h-4 shrink-0" />
                  <span>CRM Health &amp; Logs</span>
                </button>
              </>
            ) : (
              <Link href="/admin" className={navItemClass(activeSection === 'leads')}>
                <LayoutDashboard className="w-4 h-4 shrink-0" />
                <span>Admin Overview</span>
              </Link>
            )}
          </div>

          <div className="space-y-1">
            <div className="px-3.5 pb-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-graphite-500">
              Content &amp; Assets
            </div>
            {onSelectSection ? (
              <button
                type="button"
                onClick={() => {
                  onSelectSection('blogs');
                  setSidebarOpen(false);
                }}
                className={navItemClass(activeSection === 'blogs')}
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>Blog Articles</span>
              </button>
            ) : (
              <Link href="/admin" className={navItemClass(false)}>
                <FileText className="w-4 h-4 shrink-0" />
                <span>Blog Articles</span>
              </Link>
            )}
            <Link
              href="/admin/insights/linkedin"
              className={navItemClass(activeSection === 'linkedin')}
            >
              <Linkedin className="w-4 h-4 shrink-0" />
              <span>LinkedIn Highlights</span>
            </Link>
            {onSelectSection ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onSelectSection('projects');
                    setSidebarOpen(false);
                  }}
                  className={navItemClass(activeSection === 'projects')}
                >
                  <FolderKanban className="w-4 h-4 shrink-0" />
                  <span>Projects Catalogue</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSelectSection('media');
                    setSidebarOpen(false);
                  }}
                  className={navItemClass(activeSection === 'media')}
                >
                  <ImageIcon className="w-4 h-4 shrink-0" />
                  <span>Media Library</span>
                </button>
              </>
            ) : (
              <Link href="/admin" className={navItemClass(false)}>
                <FolderKanban className="w-4 h-4 shrink-0" />
                <span>Projects &amp; Media</span>
              </Link>
            )}
          </div>

          <div className="space-y-1">
            <div className="px-3.5 pb-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-graphite-500">
              Access &amp; Governance
            </div>
            {onSelectSection ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onSelectSection('users');
                    setSidebarOpen(false);
                  }}
                  className={navItemClass(activeSection === 'users')}
                >
                  <UserPlus className="w-4 h-4 shrink-0" />
                  <span>Admin Users &amp; Access</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSelectSection('logs');
                    setSidebarOpen(false);
                  }}
                  className={navItemClass(activeSection === 'logs')}
                >
                  <History className="w-4 h-4 shrink-0" />
                  <span>Employee Activity Logs</span>
                </button>
              </>
            ) : (
              <Link href="/admin" className={navItemClass(false)}>
                <UserPlus className="w-4 h-4 shrink-0" />
                <span>Admin Users &amp; Logs</span>
              </Link>
            )}
          </div>

          <div className="space-y-1">
            <div className="px-3.5 pb-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-graphite-500">
              Website
            </div>
            <Link href="/" target="_blank" className={navItemClass(false)}>
              <ExternalLink className="w-4 h-4 shrink-0" />
              <span>View Live Site</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom User & Session */}
      <div className="p-4 border-t border-canvas-border-dark space-y-3">
        <div className="px-2 space-y-0.5">
          <div className="text-xs font-medium text-white truncate">{userEmail}</div>
          <div className="text-[10px] font-mono uppercase tracking-wider text-accent-red-light">
            {userRole}
          </div>
        </div>
        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-graphite-800 hover:bg-accent-red text-graphite-200 hover:text-white text-xs font-medium transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas-warm text-graphite-900 font-sans flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 bg-graphite-900 border-r border-canvas-border-dark shrink-0 sticky top-0 h-screen">
        {renderNavContent()}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-graphite-950/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 bg-graphite-900 h-full border-r border-canvas-border-dark">
            {renderNavContent()}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-canvas-border h-16 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-graphite-700 hover:text-graphite-900"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-semibold tracking-tight text-graphite-900 truncate">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xs text-graphite-400 truncate hidden sm:block">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 bg-canvas-warm border border-canvas-border text-[11px] font-mono text-graphite-600">
              <Database className="w-3 h-3 text-emerald-600" />
              <span>Neon PostgreSQL</span>
            </span>
            {headerAction}
          </div>
        </header>

        {/* Main Body */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}
