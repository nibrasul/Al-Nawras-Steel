'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Clock,
  Search,
  Eye,
  X,
  Plus,
  ArrowLeft,
  Loader2,
  Server,
  Trash2,
  UserPlus,
  History,
  FileText,
  ExternalLink,
} from 'lucide-react';
import AdminShell, { AdminSection } from '@/components/admin/AdminShell';

interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string | null;
  industry: string | null;
  service: string | null;
  message: string;
  status: string;
  crmId: string | null;
  syncError: string | null;
  retryCount: number;
  createdAt: string;
}

interface SyncLog {
  id: string;
  leadId: string;
  endpoint: string;
  statusCode: number | null;
  responseBody: string | null;
  createdAt: string;
  lead?: { firstName: string; lastName: string; email: string } | null;
}

interface FieldMapping {
  id: string;
  websiteField: string;
  crmField: string;
}

interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
}

interface MediaItem {
  id: string;
  filename: string;
  url: string;
  folder: string;
}

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  _count?: { auditLogs: number };
}

interface AuditLogEntry {
  id: string;
  action: string;
  details: string;
  createdAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  authorName: string;
  published: boolean;
  publishedAt: string;
}

const ROLES = ['SUPER_ADMIN', 'CONTENT_MANAGER', 'LEAD_MANAGER', 'SALES', 'SEO_MANAGER'] as const;

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState({ email: 'admin@alnawrassteel.com', role: 'SUPER_ADMIN' });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false);

  const [activeSection, setActiveSection] = useState<AdminSection>('leads');
  const [actionMsg, setActionMsg] = useState('');

  // Leads
  const [leads, setLeads] = useState<Lead[]>([]);
  const [fetchingLeads, setFetchingLeads] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'SYNCED' | 'PENDING' | 'FAILED'>('ALL');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  // CRM
  const [syncLogs, setSyncLogs] = useState<SyncLog[]>([]);
  const [fieldMappings, setFieldMappings] = useState<FieldMapping[]>([]);
  const [fetchingCrm, setFetchingCrm] = useState(false);

  // Projects
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [fetchingProjects, setFetchingProjects] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    slug: '',
    category: 'Oil & Gas',
    description: '',
  });

  // Media
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [fetchingMedia, setFetchingMedia] = useState(false);
  const [newMedia, setNewMedia] = useState({
    filename: '',
    url: '',
    folder: 'uploads',
    altText: '',
  });

  // Blogs
  const [blogs, setBlogs] = useState<BlogPostItem[]>([]);
  const [fetchingBlogs, setFetchingBlogs] = useState(false);
  const [newBlog, setNewBlog] = useState({
    title: '',
    slug: '',
    category: 'Engineering',
    authorName: 'Al Nawras Steel ME',
    excerpt: '',
    content: '',
    published: true,
  });

  // Admin Users & Access
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [fetchingUsers, setFetchingUsers] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    role: 'CONTENT_MANAGER',
  });

  // Employee Activity Logs
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [fetchingLogs, setFetchingLogs] = useState(false);
  const [logSearch, setLogSearch] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setLoginError('');

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Login failed');
      if (data.user) setUserInfo({ email: data.user.email, role: data.user.role });
      setIsLoggedIn(true);
      await Promise.all([
        fetchLeads(),
        fetchCrm(),
        fetchProjects(),
        fetchMedia(),
        fetchBlogs(),
        fetchUsers(),
        fetchLogs(),
      ]);
    } catch (err: any) {
      setLoginError(err.message || 'Authentication error');
    } finally {
      setLoading(false);
    }
  };

  const fetchLeads = async () => {
    setFetchingLeads(true);
    try {
      const res = await fetch('/api/admin/leads');
      const data = await res.json();
      if (data.success) setLeads(data.leads || []);
    } finally {
      setFetchingLeads(false);
    }
  };

  const fetchCrm = async () => {
    setFetchingCrm(true);
    try {
      const res = await fetch('/api/admin/crm');
      const data = await res.json();
      if (data.success) {
        setSyncLogs(data.syncLogs || []);
        setFieldMappings(data.fieldMappings || []);
      }
    } finally {
      setFetchingCrm(false);
    }
  };

  const fetchProjects = async () => {
    setFetchingProjects(true);
    try {
      const res = await fetch('/api/admin/projects');
      const data = await res.json();
      if (data.success) setProjects(data.data || []);
    } finally {
      setFetchingProjects(false);
    }
  };

  const fetchMedia = async () => {
    setFetchingMedia(true);
    try {
      const res = await fetch('/api/admin/media');
      const data = await res.json();
      if (data.success) setMediaItems(data.data || []);
    } finally {
      setFetchingMedia(false);
    }
  };

  const fetchBlogs = async () => {
    setFetchingBlogs(true);
    try {
      const res = await fetch('/api/admin/blogs');
      const data = await res.json();
      if (data.success) setBlogs(data.posts || []);
    } finally {
      setFetchingBlogs(false);
    }
  };

  const fetchUsers = async () => {
    setFetchingUsers(true);
    try {
      const res = await fetch('/api/admin/users');
      const data = await res.json();
      if (data.success) setAdminUsers(data.users || []);
    } finally {
      setFetchingUsers(false);
    }
  };

  const fetchLogs = async () => {
    setFetchingLogs(true);
    try {
      const res = await fetch('/api/admin/logs');
      const data = await res.json();
      if (data.success) setAuditLogs(data.logs || []);
    } finally {
      setFetchingLogs(false);
    }
  };

  const handleResync = async (leadId: string) => {
    setActionMsg(`Re-syncing lead ${leadId}...`);
    try {
      const res = await fetch('/api/admin/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId }),
      });
      const data = await res.json();
      setActionMsg(data.message || 'Re-sync operation complete');
      await Promise.all([fetchLeads(), fetchCrm(), fetchLogs()]);
    } catch {
      setActionMsg('Error attempting CRM re-sync');
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionMsg('');
    try {
      const res = await fetch('/api/admin/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProject),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Failed to create project');
      setNewProject({ title: '', slug: '', category: 'Oil & Gas', description: '' });
      setActionMsg('Project added to catalogue.');
      fetchProjects();
    } catch (err: any) {
      setActionMsg(err.message || 'Failed to create project.');
    }
  };

  const handleCreateMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionMsg('');
    try {
      const res = await fetch('/api/admin/media', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMedia),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Failed to register media');
      setNewMedia({ filename: '', url: '', folder: 'uploads', altText: '' });
      setActionMsg('Media asset registered.');
      fetchMedia();
    } catch (err: any) {
      setActionMsg(err.message || 'Failed to register media.');
    }
  };

  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionMsg('');
    try {
      const res = await fetch('/api/admin/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBlog),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Failed to publish blog');
      setNewBlog({
        title: '',
        slug: '',
        category: 'Engineering',
        authorName: 'Al Nawras Steel ME',
        excerpt: '',
        content: '',
        published: true,
      });
      setActionMsg('Blog post saved.');
      await Promise.all([fetchBlogs(), fetchLogs()]);
    } catch (err: any) {
      setActionMsg(err.message || 'Failed to create blog post.');
    }
  };

  const handleToggleBlogPublished = async (blog: BlogPostItem) => {
    try {
      const res = await fetch('/api/admin/blogs', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: blog.id, published: !blog.published }),
      });
      const data = await res.json();
      if (data.success) {
        await Promise.all([fetchBlogs(), fetchLogs()]);
      }
    } catch {
      setActionMsg('Failed to update blog status.');
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!confirm('Delete this blog post?')) return;
    try {
      const res = await fetch(`/api/admin/blogs?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setActionMsg('Blog post deleted.');
        await Promise.all([fetchBlogs(), fetchLogs()]);
      }
    } catch {
      setActionMsg('Failed to delete blog post.');
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionMsg('');
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Failed to grant access');
      setNewUser({ name: '', email: '', password: '', role: 'CONTENT_MANAGER' });
      setActionMsg(`Granted ${data.user.role} access to ${data.user.email}.`);
      await Promise.all([fetchUsers(), fetchLogs()]);
    } catch (err: any) {
      setActionMsg(err.message || 'Failed to create admin user.');
    }
  };

  const handleUpdateUserRole = async (id: string, role: string) => {
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, role }),
      });
      const data = await res.json();
      if (data.success) {
        setActionMsg(`Updated role for ${data.user.email} to ${data.user.role}.`);
        await Promise.all([fetchUsers(), fetchLogs()]);
      }
    } catch {
      setActionMsg('Failed to update user role.');
    }
  };

  const handleDeleteUser = async (id: string, targetEmail: string) => {
    if (!confirm(`Revoke admin access for ${targetEmail}?`)) return;
    try {
      const res = await fetch(`/api/admin/users?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Failed to revoke access');
      setActionMsg(`Revoked admin access for ${targetEmail}.`);
      await Promise.all([fetchUsers(), fetchLogs()]);
    } catch (err: any) {
      setActionMsg(err.message || 'Failed to remove user.');
    }
  };

  const leadStats = useMemo(() => {
    return {
      total: leads.length,
      synced: leads.filter((l) => l.status === 'SYNCED').length,
      pending: leads.filter((l) => l.status === 'PENDING' || l.status === 'PROCESSING').length,
      failed: leads.filter((l) => l.status === 'FAILED').length,
    };
  }, [leads]);

  const filteredLeads = useMemo(() => {
    return leads.filter((l) => {
      const matchesStatus = statusFilter === 'ALL' || l.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        `${l.firstName} ${l.lastName}`.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        (l.company || '').toLowerCase().includes(q) ||
        (l.service || '').toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [leads, statusFilter, searchQuery]);

  const filteredLogs = useMemo(() => {
    const q = logSearch.trim().toLowerCase();
    if (!q) return auditLogs;
    return auditLogs.filter(
      (log) =>
        log.action.toLowerCase().includes(q) ||
        log.details.toLowerCase().includes(q) ||
        log.user.email.toLowerCase().includes(q) ||
        log.user.name.toLowerCase().includes(q)
    );
  }, [auditLogs, logSearch]);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-canvas-warm bg-architectural-grid flex items-center justify-center p-4 font-sans">
        <div className="bg-white border border-canvas-border shadow-editorial-lg p-8 sm:p-10 max-w-md w-full space-y-6 relative">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-accent-red" />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 bg-graphite-900 text-white flex items-center justify-center font-mono font-bold text-sm">
                AN
              </div>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs text-graphite-500 hover:text-graphite-900"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Public Site</span>
              </Link>
            </div>
            <div className="pt-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-graphite-400">
                Al Nawras Steel ME
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-graphite-900 mt-1">
                Admin Console Sign In
              </h1>
              <p className="text-xs text-graphite-500 mt-1">
                Enterprise CRM lead queue, blog CMS, employee access &amp; activity logs.
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-email" className="block text-xs font-medium text-graphite-700">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@alnawrassteel.com"
                className="w-full text-sm px-3.5 py-2.5 bg-canvas-warm/60 border border-canvas-border text-graphite-900 focus:bg-white focus:outline-none focus:border-graphite-900 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-password" className="block text-xs font-medium text-graphite-700">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full text-sm px-3.5 py-2.5 bg-canvas-warm/60 border border-canvas-border text-graphite-900 focus:bg-white focus:outline-none focus:border-graphite-900 transition-colors"
              />
            </div>

            {loginError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-accent-red" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-graphite-900 hover:bg-accent-red disabled:opacity-60 text-white py-3 px-4 text-sm font-semibold transition-colors"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <span>Sign In to Console</span>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const sectionMeta: Record<AdminSection, { title: string; subtitle: string }> = {
    leads: {
      title: 'CRM Lead Queue',
      subtitle: 'Inspect incoming website RFQs, contact inquiries, and CRM dispatch status.',
    },
    crm: {
      title: 'CRM Sync Health & Audit Logs',
      subtitle: 'Monitor Enterprise CRM adapter delivery logs and field mappings.',
    },
    blogs: {
      title: 'Blog Articles CMS',
      subtitle: 'Write, publish, and manage technical articles displayed on /insights.',
    },
    projects: {
      title: 'Projects Catalogue',
      subtitle: 'Manage structured fabrication project records stored in PostgreSQL.',
    },
    media: {
      title: 'Media Library',
      subtitle: 'Register and organize approved corporate & project image assets.',
    },
    linkedin: {
      title: 'LinkedIn Highlights',
      subtitle: 'Curated team and leadership posts.',
    },
    users: {
      title: 'Admin Users & Access Control',
      subtitle: 'Grant admin access, assign RBAC roles, and manage employee accounts.',
    },
    logs: {
      title: 'Employee Activity Logs',
      subtitle: 'Audit trail of logins, blog edits, lead re-syncs, and access changes.',
    },
  };

  const isRefreshing =
    fetchingLeads ||
    fetchingCrm ||
    fetchingProjects ||
    fetchingMedia ||
    fetchingBlogs ||
    fetchingUsers ||
    fetchingLogs;

  return (
    <AdminShell
      activeSection={activeSection}
      onSelectSection={setActiveSection}
      userEmail={userInfo.email}
      userRole={userInfo.role}
      onLogout={() => setIsLoggedIn(false)}
      title={sectionMeta[activeSection].title}
      subtitle={sectionMeta[activeSection].subtitle}
      headerAction={
        <button
          type="button"
          onClick={() => {
            if (activeSection === 'leads') fetchLeads();
            if (activeSection === 'crm') fetchCrm();
            if (activeSection === 'blogs') fetchBlogs();
            if (activeSection === 'projects') fetchProjects();
            if (activeSection === 'media') fetchMedia();
            if (activeSection === 'users') fetchUsers();
            if (activeSection === 'logs') fetchLogs();
          }}
          className="inline-flex items-center gap-2 bg-white hover:bg-canvas-warm border border-canvas-border text-graphite-900 text-xs font-medium px-3.5 py-2 transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      }
    >
      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-canvas-border p-5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-graphite-400">
            Total Leads
          </div>
          <div className="text-2xl font-semibold text-graphite-900 mt-1 font-mono">
            {leadStats.total}
          </div>
        </div>
        <div className="bg-white border border-canvas-border p-5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-700">
            Synced to CRM
          </div>
          <div className="text-2xl font-semibold text-graphite-900 mt-1 font-mono">
            {leadStats.synced}
          </div>
        </div>
        <div className="bg-white border border-canvas-border p-5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-graphite-500">
            Published Blogs
          </div>
          <div className="text-2xl font-semibold text-graphite-900 mt-1 font-mono">
            {blogs.filter((b) => b.published).length}
          </div>
        </div>
        <div className="bg-white border border-canvas-border p-5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-accent-red">
            Admin Accounts
          </div>
          <div className="text-2xl font-semibold text-graphite-900 mt-1 font-mono">
            {adminUsers.length}
          </div>
        </div>
      </div>

      {actionMsg && (
        <div className="p-3.5 bg-white border-l-2 border-accent-red border border-canvas-border text-xs font-mono text-graphite-800 flex items-center justify-between">
          <span>{actionMsg}</span>
          <button
            type="button"
            onClick={() => setActionMsg('')}
            className="text-graphite-400 hover:text-graphite-900"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* SECTION 1: LEADS */}
      {activeSection === 'leads' && (
        <div className="bg-white border border-canvas-border">
          <div className="p-4 sm:p-5 border-b border-canvas-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-graphite-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, email, company, service..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-canvas-warm/60 border border-canvas-border text-graphite-900 focus:bg-white focus:outline-none focus:border-graphite-900"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['ALL', 'SYNCED', 'PENDING', 'FAILED'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider border transition-colors ${
                    statusFilter === st
                      ? 'bg-graphite-900 text-white border-graphite-900'
                      : 'bg-white text-graphite-600 border-canvas-border hover:border-graphite-900'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-canvas-warm text-[11px] font-mono uppercase tracking-wider text-graphite-500 border-b border-canvas-border">
                <tr>
                  <th className="p-4">Client &amp; Email</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Sector / Service</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">CRM ID / Note</th>
                  <th className="p-4">Submitted</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-canvas-border">
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-10 text-center text-sm text-graphite-400">
                      No matching lead records found.
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-canvas-warm/40 transition-colors">
                      <td className="p-4">
                        <div className="font-semibold text-graphite-900">
                          {lead.firstName} {lead.lastName}
                        </div>
                        <div className="text-graphite-500 text-[11px]">{lead.email}</div>
                      </td>
                      <td className="p-4 font-mono text-graphite-700 whitespace-nowrap">
                        {lead.phone}
                      </td>
                      <td className="p-4">
                        <div className="font-medium text-graphite-900">
                          {lead.service || lead.industry || 'General Inquiry'}
                        </div>
                        <div className="text-graphite-400 text-[11px] truncate max-w-[220px]">
                          {lead.message}
                        </div>
                      </td>
                      <td className="p-4">
                        {lead.status === 'SYNCED' && (
                          <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 font-mono text-[10px] font-semibold">
                            <CheckCircle2 className="w-3 h-3" /> SYNCED
                          </span>
                        )}
                        {(lead.status === 'PENDING' || lead.status === 'PROCESSING') && (
                          <span className="inline-flex items-center gap-1 text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 font-mono text-[10px] font-semibold">
                            <Clock className="w-3 h-3" /> {lead.status}
                          </span>
                        )}
                        {lead.status === 'FAILED' && (
                          <span className="inline-flex items-center gap-1 text-accent-red bg-red-50 border border-red-200 px-2 py-0.5 font-mono text-[10px] font-semibold">
                            <AlertCircle className="w-3 h-3" /> FAILED
                          </span>
                        )}
                      </td>
                      <td className="p-4 font-mono text-[11px]">
                        {lead.crmId ? (
                          <span className="text-graphite-900 font-semibold">{lead.crmId}</span>
                        ) : (
                          <span className="text-graphite-400">{lead.syncError || 'Awaiting sync'}</span>
                        )}
                      </td>
                      <td className="p-4 text-graphite-500 text-[11px] whitespace-nowrap">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-4 text-right whitespace-nowrap space-x-3">
                        <button
                          type="button"
                          onClick={() => setSelectedLead(lead)}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-graphite-700 hover:text-graphite-900"
                        >
                          <Eye className="w-3.5 h-3.5" /> Inspect
                        </button>
                        <button
                          type="button"
                          onClick={() => handleResync(lead.id)}
                          className="text-[11px] font-mono font-semibold text-accent-red hover:underline uppercase"
                        >
                          Re-Sync
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION 2: BLOG ARTICLES CMS */}
      {activeSection === 'blogs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-canvas-border">
            <div className="p-5 border-b border-canvas-border flex items-center justify-between">
              <h2 className="text-sm font-semibold text-graphite-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-accent-red" /> Published &amp; Draft Articles ({blogs.length})
              </h2>
            </div>
            <div className="divide-y divide-canvas-border">
              {blogs.length === 0 ? (
                <div className="p-10 text-center text-xs text-graphite-400">
                  No blog articles created yet. Write your first article on the right.
                </div>
              ) : (
                blogs.map((b) => (
                  <div key={b.id} className="p-5 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-graphite-900">{b.title}</div>
                        <div className="text-[11px] font-mono text-graphite-400">
                          /insights/{b.slug} • {b.category} • {b.authorName}
                        </div>
                      </div>
                      <span
                        className={`text-[10px] font-mono uppercase px-2 py-0.5 border shrink-0 ${
                          b.published
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                            : 'bg-amber-50 border-amber-200 text-amber-700'
                        }`}
                      >
                        {b.published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    <p className="text-xs text-graphite-500 line-clamp-2">{b.excerpt}</p>
                    <div className="pt-2 flex items-center gap-4 text-[11px]">
                      <button
                        type="button"
                        onClick={() => handleToggleBlogPublished(b)}
                        className="font-medium text-graphite-700 hover:text-graphite-900 underline"
                      >
                        {b.published ? 'Move to Draft' : 'Publish'}
                      </button>
                      <Link
                        href={`/insights/${b.slug}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 text-graphite-600 hover:text-accent-red"
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDeleteBlog(b.id)}
                        className="inline-flex items-center gap-1 text-accent-red hover:underline ml-auto"
                      >
                        <Trash2 className="w-3 h-3" /> Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <form
            onSubmit={handleCreateBlog}
            className="lg:col-span-5 bg-white border border-canvas-border p-6 space-y-4"
          >
            <h3 className="text-sm font-semibold text-graphite-900 flex items-center gap-2">
              <Plus className="w-4 h-4 text-accent-red" /> Write New Blog Article
            </h3>
            <input
              type="text"
              required
              placeholder="Article Title"
              value={newBlog.title}
              onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
              className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Slug (optional)"
                value={newBlog.slug}
                onChange={(e) => setNewBlog({ ...newBlog, slug: e.target.value })}
                className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border font-mono"
              />
              <input
                type="text"
                placeholder="Category"
                value={newBlog.category}
                onChange={(e) => setNewBlog({ ...newBlog, category: e.target.value })}
                className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border"
              />
            </div>
            <input
              type="text"
              placeholder="Author Name"
              value={newBlog.authorName}
              onChange={(e) => setNewBlog({ ...newBlog, authorName: e.target.value })}
              className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border"
            />
            <textarea
              required
              rows={2}
              placeholder="Short summary / excerpt..."
              value={newBlog.excerpt}
              onChange={(e) => setNewBlog({ ...newBlog, excerpt: e.target.value })}
              className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border"
            />
            <textarea
              required
              rows={6}
              placeholder="Full article content..."
              value={newBlog.content}
              onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
              className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border"
            />
            <label className="flex items-center gap-2 text-xs text-graphite-700 cursor-pointer">
              <input
                type="checkbox"
                checked={newBlog.published}
                onChange={(e) => setNewBlog({ ...newBlog, published: e.target.checked })}
                className="w-4 h-4 accent-accent-red"
              />
              <span>Publish immediately on /insights</span>
            </label>
            <button
              type="submit"
              className="w-full bg-graphite-900 hover:bg-accent-red text-white py-2.5 text-xs font-semibold transition-colors"
            >
              Publish Blog Post
            </button>
          </form>
        </div>
      )}

      {/* SECTION 3: ADMIN USERS & ACCESS CONTROL */}
      {activeSection === 'users' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-canvas-border overflow-x-auto">
            <div className="p-5 border-b border-canvas-border">
              <h2 className="text-sm font-semibold text-graphite-900">
                Employee Admin Accounts ({adminUsers.length})
              </h2>
            </div>
            <table className="w-full text-xs text-left">
              <thead className="bg-canvas-warm text-[11px] font-mono uppercase tracking-wider text-graphite-500 border-b border-canvas-border">
                <tr>
                  <th className="p-4">Employee</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Actions Logged</th>
                  <th className="p-4 text-right">Access</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-canvas-border">
                {adminUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-canvas-warm/40">
                    <td className="p-4">
                      <div className="font-semibold text-graphite-900">{u.name}</div>
                      <div className="text-[11px] text-graphite-500">{u.email}</div>
                    </td>
                    <td className="p-4">
                      <select
                        value={u.role}
                        onChange={(e) => handleUpdateUserRole(u.id, e.target.value)}
                        className="text-[11px] font-mono px-2 py-1 bg-canvas-warm border border-canvas-border text-graphite-900"
                      >
                        {ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-4 font-mono text-graphite-700">
                      {u._count?.auditLogs ?? 0}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleDeleteUser(u.id, u.email)}
                        disabled={u.email === userInfo.email}
                        className="text-[11px] font-mono text-accent-red hover:underline disabled:opacity-40"
                      >
                        Revoke
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form
            onSubmit={handleCreateUser}
            className="lg:col-span-5 bg-white border border-canvas-border p-6 space-y-4"
          >
            <h3 className="text-sm font-semibold text-graphite-900 flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-accent-red" /> Grant Admin Access
            </h3>
            <input
              type="text"
              required
              placeholder="Employee Full Name"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border"
            />
            <input
              type="email"
              required
              placeholder="employee@alnawrassteel.com"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border"
            />
            <input
              type="password"
              required
              minLength={6}
              placeholder="Temporary Password (min 6 chars)"
              value={newUser.password}
              onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
              className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border"
            />
            <select
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border font-mono"
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="w-full bg-graphite-900 hover:bg-accent-red text-white py-2.5 text-xs font-semibold transition-colors"
            >
              Create &amp; Grant Access
            </button>
          </form>
        </div>
      )}

      {/* SECTION 4: EMPLOYEE ACTIVITY LOGS */}
      {activeSection === 'logs' && (
        <div className="bg-white border border-canvas-border">
          <div className="p-4 sm:p-5 border-b border-canvas-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-graphite-900">
              <History className="w-4 h-4 text-accent-red" />
              <span>Employee Audit Trail ({filteredLogs.length})</span>
            </div>
            <div className="relative max-w-xs w-full">
              <Search className="w-4 h-4 text-graphite-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={logSearch}
                onChange={(e) => setLogSearch(e.target.value)}
                placeholder="Filter by employee or action..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-canvas-warm/60 border border-canvas-border"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-canvas-warm text-[11px] font-mono uppercase tracking-wider text-graphite-500 border-b border-canvas-border">
                <tr>
                  <th className="p-4">Employee</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Action</th>
                  <th className="p-4">Details</th>
                  <th className="p-4">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-canvas-border">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-10 text-center text-graphite-400">
                      No employee activity logs recorded yet.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-canvas-warm/40">
                      <td className="p-4">
                        <div className="font-semibold text-graphite-900">{log.user.name}</div>
                        <div className="text-[11px] text-graphite-500">{log.user.email}</div>
                      </td>
                      <td className="p-4 font-mono text-[10px] text-graphite-600">{log.user.role}</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 bg-canvas-warm border border-canvas-border font-mono text-[10px] font-semibold text-graphite-900">
                          {log.action}
                        </span>
                      </td>
                      <td className="p-4 text-graphite-600 max-w-md">{log.details}</td>
                      <td className="p-4 text-[11px] font-mono text-graphite-400 whitespace-nowrap">
                        {new Date(log.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION 5: CRM SYNC HEALTH & LOGS */}
      {activeSection === 'crm' && (
        <div className="space-y-6">
          <div className="bg-white border border-canvas-border">
            <div className="p-5 border-b border-canvas-border flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-graphite-900">CRM Sync Audit Logs</h2>
                <p className="text-xs text-graphite-400">Latest 50 outbound CRM adapter attempts</p>
              </div>
              <Server className="w-4 h-4 text-graphite-400" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-canvas-warm text-[11px] font-mono uppercase tracking-wider text-graphite-500 border-b border-canvas-border">
                  <tr>
                    <th className="p-4">Lead</th>
                    <th className="p-4">Endpoint</th>
                    <th className="p-4">HTTP</th>
                    <th className="p-4">Response</th>
                    <th className="p-4">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-canvas-border">
                  {syncLogs.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-graphite-400">
                        No CRM sync logs recorded yet.
                      </td>
                    </tr>
                  ) : (
                    syncLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-canvas-warm/40">
                        <td className="p-4 font-medium text-graphite-900">
                          {log.lead ? `${log.lead.firstName} ${log.lead.lastName}` : log.leadId}
                        </td>
                        <td className="p-4 font-mono text-[11px] text-graphite-600">{log.endpoint}</td>
                        <td className="p-4 font-mono font-semibold">{log.statusCode ?? '—'}</td>
                        <td className="p-4 text-[11px] text-graphite-500 truncate max-w-xs">
                          {log.responseBody || '—'}
                        </td>
                        <td className="p-4 text-[11px] text-graphite-400">
                          {new Date(log.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white border border-canvas-border p-5 space-y-3">
            <h3 className="text-sm font-semibold text-graphite-900">CRM Field Mappings</h3>
            {fieldMappings.length === 0 ? (
              <p className="text-xs text-graphite-400">
                No custom field mappings configured yet (using DefaultCRMAdapter staging mapping).
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {fieldMappings.map((m) => (
                  <div key={m.id} className="p-3 bg-canvas-warm border border-canvas-border text-xs font-mono">
                    <span className="text-graphite-500">{m.websiteField}</span> →{' '}
                    <span className="font-semibold text-graphite-900">{m.crmField}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SECTION 6: PROJECTS CATALOGUE */}
      {activeSection === 'projects' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-canvas-border">
            <div className="p-5 border-b border-canvas-border">
              <h2 className="text-sm font-semibold text-graphite-900">
                Projects Database ({projects.length})
              </h2>
            </div>
            <div className="divide-y divide-canvas-border">
              {projects.length === 0 ? (
                <div className="p-8 text-center text-xs text-graphite-400">
                  No project entries created yet.
                </div>
              ) : (
                projects.map((p) => (
                  <div key={p.id} className="p-5 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-graphite-900">{p.title}</span>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 bg-canvas-warm border border-canvas-border text-graphite-600">
                        {p.category}
                      </span>
                    </div>
                    <p className="text-xs text-graphite-500">{p.description}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          <form
            onSubmit={handleCreateProject}
            className="lg:col-span-5 bg-white border border-canvas-border p-6 space-y-4"
          >
            <h3 className="text-sm font-semibold text-graphite-900 flex items-center gap-2">
              <Plus className="w-4 h-4 text-accent-red" /> Add Project Entry
            </h3>
            <input
              type="text"
              required
              placeholder="Project Title"
              value={newProject.title}
              onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
              className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border"
            />
            <input
              type="text"
              required
              placeholder="URL Slug (e.g. offshore-skid-frame)"
              value={newProject.slug}
              onChange={(e) => setNewProject({ ...newProject, slug: e.target.value })}
              className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border font-mono"
            />
            <input
              type="text"
              required
              placeholder="Category (e.g. Oil & Gas)"
              value={newProject.category}
              onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
              className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border"
            />
            <textarea
              required
              rows={3}
              placeholder="Verified project description..."
              value={newProject.description}
              onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
              className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border"
            />
            <button
              type="submit"
              className="w-full bg-graphite-900 hover:bg-accent-red text-white py-2.5 text-xs font-semibold transition-colors"
            >
              Save Project
            </button>
          </form>
        </div>
      )}

      {/* SECTION 7: MEDIA LIBRARY */}
      {activeSection === 'media' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-canvas-border p-5 space-y-4">
            <h2 className="text-sm font-semibold text-graphite-900">
              Registered Media Assets ({mediaItems.length})
            </h2>
            {mediaItems.length === 0 ? (
              <p className="text-xs text-graphite-400 py-6 text-center">
                No media records registered yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {mediaItems.map((m) => (
                  <div key={m.id} className="border border-canvas-border p-3 space-y-1.5">
                    <div className="text-xs font-semibold text-graphite-900 truncate">{m.filename}</div>
                    <div className="text-[11px] font-mono text-graphite-400 truncate">{m.url}</div>
                    <div className="text-[10px] font-mono uppercase text-accent-red">{m.folder}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={handleCreateMedia}
            className="lg:col-span-5 bg-white border border-canvas-border p-6 space-y-4"
          >
            <h3 className="text-sm font-semibold text-graphite-900 flex items-center gap-2">
              <Plus className="w-4 h-4 text-accent-red" /> Register Media Asset
            </h3>
            <input
              type="text"
              required
              placeholder="Filename (e.g. sharjah-bay-01.webp)"
              value={newMedia.filename}
              onChange={(e) => setNewMedia({ ...newMedia, filename: e.target.value })}
              className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border"
            />
            <input
              type="text"
              required
              placeholder="Asset URL (/images/...)"
              value={newMedia.url}
              onChange={(e) => setNewMedia({ ...newMedia, url: e.target.value })}
              className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border font-mono"
            />
            <input
              type="text"
              placeholder="Alt Text"
              value={newMedia.altText}
              onChange={(e) => setNewMedia({ ...newMedia, altText: e.target.value })}
              className="w-full text-xs px-3 py-2.5 bg-canvas-warm/60 border border-canvas-border"
            />
            <button
              type="submit"
              className="w-full bg-graphite-900 hover:bg-accent-red text-white py-2.5 text-xs font-semibold transition-colors"
            >
              Register Asset
            </button>
          </form>
        </div>
      )}

      {/* LEAD DETAIL INSPECTION MODAL */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-graphite-950/60 backdrop-blur-sm">
          <div className="bg-white border border-canvas-border shadow-editorial-lg max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-canvas-border pb-3">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-graphite-400">
                  Lead Record
                </div>
                <h3 className="text-lg font-semibold text-graphite-900">
                  {selectedLead.firstName} {selectedLead.lastName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="p-1 text-graphite-400 hover:text-graphite-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <div className="text-graphite-400">Email</div>
                <div className="font-medium text-graphite-900">{selectedLead.email}</div>
              </div>
              <div>
                <div className="text-graphite-400">Phone</div>
                <div className="font-mono text-graphite-900">{selectedLead.phone}</div>
              </div>
              <div>
                <div className="text-graphite-400">Company</div>
                <div className="text-graphite-900">{selectedLead.company || '—'}</div>
              </div>
              <div>
                <div className="text-graphite-400">Sector / Service</div>
                <div className="text-graphite-900">
                  {selectedLead.industry || selectedLead.service || 'General'}
                </div>
              </div>
            </div>

            <div className="p-4 bg-canvas-warm border border-canvas-border text-xs text-graphite-700 leading-relaxed">
              {selectedLead.message}
            </div>

            <div className="flex items-center justify-between pt-2 text-[11px] font-mono text-graphite-400">
              <span>Retries: {selectedLead.retryCount}</span>
              <span>CRM ID: {selectedLead.crmId || 'None'}</span>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
