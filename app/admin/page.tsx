'use client';

import React, { useState, useEffect } from 'react';
import { ShieldCheck, RefreshCw, AlertCircle, CheckCircle2, Lock, LogOut } from 'lucide-react';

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
      <div className="min-h-screen bg-steel-950 flex items-center justify-center p-4 font-sans text-white">
        <div className="bg-steel-900 border border-steel-800 rounded-lg p-8 max-w-md w-full space-y-6 shadow-2xl">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-brand-orange text-white rounded flex items-center justify-center font-bold text-xl mx-auto">
              AN
            </div>
            <h1 className="text-xl font-bold font-mono uppercase tracking-tight">AL NAWRAS ADMIN PORTAL</h1>
            <p className="text-xs text-steel-400">Enterprise Content & CRM Lead Queue Administration</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-steel-300 mb-1">ADMIN EMAIL</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@alnawrassteel.com"
                className="w-full text-xs p-3 bg-steel-950 border border-steel-700 rounded text-white focus:outline-none focus:border-brand-orange"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-steel-300 mb-1">PASSWORD</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full text-xs p-3 bg-steel-950 border border-steel-700 rounded text-white focus:outline-none focus:border-brand-orange"
              />
            </div>

            {loginError && (
              <div className="p-3 bg-red-950 border border-red-800 text-red-300 text-xs rounded flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold uppercase py-3 rounded tracking-wider shadow-md transition"
            >
              {loading ? 'AUTHENTICATING...' : 'SIGN IN TO ADMIN'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900">
      {/* Top Header */}
      <header className="bg-steel-950 text-white px-8 py-4 flex justify-between items-center border-b-2 border-brand-orange">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-orange text-white rounded flex items-center justify-center font-bold text-sm font-mono">
            AN
          </div>
          <div>
            <h1 className="text-sm font-bold font-mono uppercase">AL NAWRAS STEEL — ADMIN DASHBOARD</h1>
            <p className="text-[10px] text-brand-orange font-bold uppercase">Role: SUPER_ADMIN</p>
          </div>
        </div>

        <button
          onClick={() => setIsLoggedIn(false)}
          className="inline-flex items-center gap-1 text-xs text-steel-400 hover:text-white transition font-mono"
        >
          <LogOut className="w-3.5 h-3.5" /> LOG OUT
        </button>
      </header>

      {/* Main Admin Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-8">
        <div className="flex justify-between items-center border-b border-steel-200 pb-4">
          <div>
            <h2 className="text-xl font-bold font-mono text-steel-950 uppercase">PERSISTENT CRM LEAD QUEUE MONITOR</h2>
            <p className="text-xs text-steel-600">Track form submissions, queue states, and CRM dispatch responses.</p>
          </div>

          <button
            onClick={fetchLeads}
            disabled={fetchingLeads}
            className="bg-steel-900 hover:bg-brand-orange text-white text-xs font-bold uppercase px-4 py-2 rounded.inline-flex items-center gap-1.5 transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${fetchingLeads ? 'animate-spin' : ''}`} />
            <span>REFRESH QUEUE</span>
          </button>
        </div>

        {actionMsg && (
          <div className="p-3 bg-blue-50 border border-blue-200 text-blue-900 text-xs font-mono rounded">
            {actionMsg}
          </div>
        )}

        {/* Lead Table */}
        <div className="bg-white border border-steel-200 rounded overflow-hidden shadow-sm">
          <table className="w-full text-xs text-left">
            <thead className="bg-steel-950 text-white font-mono uppercase">
              <tr>
                <th className="p-3">NAME & EMAIL</th>
                <th className="p-3">PHONE</th>
                <th className="p-3">SERVICE / REQ</th>
                <th className="p-3">QUEUE STATUS</th>
                <th className="p-3">CRM ID / ERROR</th>
                <th className="p-3">SUBMITTED</th>
                <th className="p-3">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-steel-200">
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-steel-500 font-mono">
                    No lead records logged in queue yet.
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-steel-50">
                    <td className="p-3">
                      <div className="font-bold text-steel-950 font-mono">{lead.firstName} {lead.lastName}</div>
                      <div className="text-steel-500 text-[11px]">{lead.email}</div>
                    </td>
                    <td className="p-3 font-mono">{lead.phone}</td>
                    <td className="p-3">
                      <div className="font-medium text-steel-900">{lead.service || 'General Inquiry'}</div>
                      <div className="text-steel-500 text-[11px] truncate max-w-xs">{lead.message}</div>
                    </td>
                    <td className="p-3 font-mono font-bold">
                      {lead.status === 'SYNCED' && (
                        <span className="inline-flex items-center gap-1 text-green-700 bg-green-100 px-2 py-0.5 rounded text-[10px]">
                          <CheckCircle2 className="w-3 h-3" /> SYNCED
                        </span>
                      )}
                      {lead.status === 'PENDING' && (
                        <span className="inline-flex items-center gap-1 text-amber-700 bg-amber-100 px-2 py-0.5 rounded text-[10px]">
                          PENDING
                        </span>
                      )}
                      {lead.status === 'FAILED' && (
                        <span className="inline-flex items-center gap-1 text-red-700 bg-red-100 px-2 py-0.5 rounded text-[10px]">
                          <AlertCircle className="w-3 h-3" /> FAILED
                        </span>
                      )}
                    </td>
                    <td className="p-3 font-mono text-[11px]">
                      {lead.crmId ? (
                        <span className="text-steel-800 font-bold">{lead.crmId}</span>
                      ) : (
                        <span className="text-red-600">{lead.syncError || 'Awaiting sync'}</span>
                      )}
                    </td>
                    <td className="p-3 font-mono text-steel-500 text-[11px]">
                      {new Date(lead.createdAt).toLocaleString()}
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => handleResync(lead.id)}
                        className="text-[11px] font-bold text-brand-orange hover:underline font-mono"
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
