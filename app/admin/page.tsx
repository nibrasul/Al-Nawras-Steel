'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, RefreshCw, AlertCircle, CheckCircle2, LogOut } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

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

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false);

  const [leads, setLeads] = useState<Lead[]>([]);
  const [fetchingLeads, setFetchingLeads] = useState(false);
  const [actionMsg, setActionMsg] = useState('');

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
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Login failed');
      }
      setIsLoggedIn(true);
      fetchLeads();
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
      if (data.success) {
        setLeads(data.leads);
      }
    } catch (err) {
      console.error('Failed to fetch leads', err);
    } finally {
      setFetchingLeads(false);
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
      fetchLeads();
    } catch (err) {
      setActionMsg('Error attempting CRM re-sync');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-industrial-black flex items-center justify-center p-4 font-sans text-white">
        <div className="bg-industrial-dark border border-industrial-border rounded-lg p-8 max-w-md w-full space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-industrial-red" />
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-industrial-surface border border-industrial-red text-white rounded flex items-center justify-center font-mono font-bold text-xl mx-auto">
              AN
            </div>
            <h1 className="text-xl font-bold font-mono uppercase tracking-tight">AL NAWRAS ADMIN PORTAL</h1>
            <p className="text-xs text-industrial-muted">Enterprise CRM Lead Queue & System Administration</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-mono font-bold text-gray-200 uppercase">ADMIN EMAIL</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@alnawrassteel.com"
                className="w-full text-xs p-3 bg-industrial-surface border border-industrial-border rounded text-white focus:outline-none focus:border-industrial-red transition"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-mono font-bold text-gray-200 uppercase">PASSWORD</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full text-xs p-3 bg-industrial-surface border border-industrial-border rounded text-white focus:outline-none focus:border-industrial-red transition"
              />
            </div>

            {loginError && (
              <div className="p-3 bg-red-950/80 border border-industrial-red text-red-200 text-xs rounded flex items-center gap-2 font-mono">
                <AlertCircle className="w-4 h-4 shrink-0 text-industrial-red-bright" />
                <span>{loginError}</span>
              </div>
            )}

            <Button type="submit" variant="primary" size="lg" isLoading={loading} className="w-full">
              SIGN IN TO ADMIN
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      {/* Top Admin Header */}
      <header className="bg-industrial-dark border-b border-industrial-border px-6 py-4 flex justify-between items-center font-mono">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-industrial-surface border border-industrial-red text-white rounded flex items-center justify-center font-bold text-sm">
              AN
            </div>
            <div>
              <h1 className="text-sm font-bold uppercase">AL NAWRAS STEEL — ADMIN DASHBOARD</h1>
              <div className="text-[10px] text-industrial-red-bright font-bold uppercase">Role: SUPER_ADMIN</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3 text-xs">
            <span className="px-3 py-1 bg-industrial-surface border border-industrial-red text-white rounded">
              CRM LEADS
            </span>
            <Link
              href="/admin/insights/linkedin"
              className="px-3 py-1 text-industrial-muted hover:text-white transition"
            >
              LINKEDIN HIGHLIGHTS
            </Link>
          </div>
        </div>

        <button
          onClick={() => setIsLoggedIn(false)}
          className="inline-flex items-center gap-1.5 text-xs text-industrial-muted hover:text-white transition"
        >
          <LogOut className="w-4 h-4" /> LOG OUT
        </button>
      </header>

      {/* Main Admin Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-industrial-border pb-4 font-mono">
          <div>
            <Badge variant="mono">[CRM QUEUE MONITOR]</Badge>
            <h2 className="text-xl font-bold text-white uppercase pt-1">LEAD & DISPATCH MANAGEMENT</h2>
          </div>

          <button
            onClick={fetchLeads}
            disabled={fetchingLeads}
            className="inline-flex items-center gap-2 bg-industrial-dark hover:bg-industrial-surface border border-industrial-border text-white text-xs font-mono font-bold uppercase px-4 py-2.5 rounded transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${fetchingLeads ? 'animate-spin' : ''}`} />
            <span>REFRESH QUEUE</span>
          </button>
        </div>

        {actionMsg && (
          <div className="p-3 bg-industrial-surface border border-industrial-border text-industrial-red-bright text-xs font-mono rounded">
            {actionMsg}
          </div>
        )}

        {/* Lead Table */}
        <div className="bg-industrial-dark border border-industrial-border rounded-lg overflow-hidden font-mono shadow-industrial">
          <table className="w-full text-xs text-left">
            <thead className="bg-industrial-surface text-industrial-red-bright uppercase border-b border-industrial-border">
              <tr>
                <th className="p-4 border-r border-industrial-border">CLIENT & EMAIL</th>
                <th className="p-4 border-r border-industrial-border">PHONE</th>
                <th className="p-4 border-r border-industrial-border">SERVICE / REQ</th>
                <th className="p-4 border-r border-industrial-border">STATUS</th>
                <th className="p-4 border-r border-industrial-border">CRM ID / ERROR</th>
                <th className="p-4 border-r border-industrial-border">SUBMITTED</th>
                <th className="p-4">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-industrial-border text-gray-300">
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-industrial-muted font-mono">
                    No lead records logged in database queue.
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-industrial-surface/50 transition">
                    <td className="p-4 border-r border-industrial-border">
                      <div className="font-bold text-white">{lead.firstName} {lead.lastName}</div>
                      <div className="text-industrial-muted text-[11px]">{lead.email}</div>
                    </td>
                    <td className="p-4 border-r border-industrial-border font-mono">{lead.phone}</td>
                    <td className="p-4 border-r border-industrial-border">
                      <div className="font-bold text-white">{lead.service || 'General Inquiry'}</div>
                      <div className="text-industrial-muted text-[11px] truncate max-w-xs">{lead.message}</div>
                    </td>
                    <td className="p-4 border-r border-industrial-border font-bold">
                      {lead.status === 'SYNCED' && (
                        <span className="inline-flex items-center gap-1 text-green-400 bg-green-950/60 border border-green-800 px-2 py-0.5 rounded text-[10px]">
                          <CheckCircle2 className="w-3 h-3" /> SYNCED
                        </span>
                      )}
                      {lead.status === 'PENDING' && (
                        <span className="inline-flex items-center gap-1 text-amber-400 bg-amber-950/60 border border-amber-800 px-2 py-0.5 rounded text-[10px]">
                          PENDING
                        </span>
                      )}
                      {lead.status === 'FAILED' && (
                        <span className="inline-flex items-center gap-1 text-industrial-red-bright bg-red-950/60 border border-industrial-red px-2 py-0.5 rounded text-[10px]">
                          <AlertCircle className="w-3 h-3" /> FAILED
                        </span>
                      )}
                    </td>
                    <td className="p-4 border-r border-industrial-border text-[11px]">
                      {lead.crmId ? (
                        <span className="text-white font-bold">{lead.crmId}</span>
                      ) : (
                        <span className="text-industrial-red-bright">{lead.syncError || 'Awaiting sync'}</span>
                      )}
                    </td>
                    <td className="p-4 border-r border-industrial-border text-industrial-muted text-[11px]">
                      {new Date(lead.createdAt).toLocaleString()}
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleResync(lead.id)}
                        className="text-[11px] font-bold text-industrial-red-bright hover:text-white uppercase transition"
                      >
                        RE-SYNC
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
