'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Linkedin,
  Plus,
  RefreshCw,
  Edit2,
  Trash2,
  Star,
  ExternalLink,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

interface LinkedInPost {
  id: string;
  author: string;
  position: string;
  postExcerpt: string;
  publishedDate: string;
  imageUrl?: string | null;
  postUrl: string;
  category?: string | null;
  featured: boolean;
  displayOrder: number;
}

export default function AdminLinkedInPage() {
  const [posts, setPosts] = useState<LinkedInPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<LinkedInPost | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    author: '',
    position: '',
    postExcerpt: '',
    publishedDate: new Date().toISOString().split('T')[0],
    imageUrl: '',
    postUrl: '',
    category: 'Industry Insights',
    featured: false,
    displayOrder: 0,
  });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/linkedin/posts');
      const data = await res.json();
      if (data.success) {
        setPosts(data.posts);
      }
    } catch (err) {
      console.error('Failed to fetch LinkedIn posts', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSync = async () => {
    setSyncing(true);
    setMessage({ text: 'Connecting to LinkedIn API...', type: 'success' });
    try {
      const res = await fetch('/api/admin/linkedin/sync', { method: 'POST' });
      const data = await res.json();
      setMessage({ text: data.message, type: data.success ? 'success' : 'error' });
      fetchPosts();
    } catch (err: any) {
      setMessage({ text: 'Sync failed: ' + err.message, type: 'error' });
    } finally {
      setSyncing(false);
    }
  };

  const openAddModal = () => {
    setEditingPost(null);
    setFormData({
      author: 'Al Nawras Steel ME',
      position: 'Corporate Communication',
      postExcerpt: '',
      publishedDate: new Date().toISOString().split('T')[0],
      imageUrl: '',
      postUrl: '',
      category: 'Company Update',
      featured: false,
      displayOrder: 0,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (post: LinkedInPost) => {
    setEditingPost(post);
    setFormData({
      author: post.author,
      position: post.position,
      postExcerpt: post.postExcerpt,
      publishedDate: new Date(post.publishedDate).toISOString().split('T')[0],
      imageUrl: post.imageUrl || '',
      postUrl: post.postUrl,
      category: post.category || 'General',
      featured: post.featured,
      displayOrder: post.displayOrder || 0,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const method = editingPost ? 'PUT' : 'POST';
      const body = editingPost ? { id: editingPost.id, ...formData } : formData;

      const res = await fetch('/api/admin/linkedin/posts', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (data.success) {
        setMessage({
          text: `Post ${editingPost ? 'updated' : 'created'} successfully!`,
          type: 'success',
        });
        setIsModalOpen(false);
        fetchPosts();
      } else {
        setMessage({ text: data.error || 'Failed to save post', type: 'error' });
      }
    } catch (err: any) {
      setMessage({ text: 'Error saving post: ' + err.message, type: 'error' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this LinkedIn post highlight?')) return;
    try {
      const res = await fetch(`/api/admin/linkedin/posts?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setMessage({ text: 'Post deleted successfully', type: 'success' });
        fetchPosts();
      }
    } catch (err: any) {
      setMessage({ text: 'Delete failed', type: 'error' });
    }
  };

  const toggleFeatured = async (post: LinkedInPost) => {
    try {
      const res = await fetch('/api/admin/linkedin/posts', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: post.id, featured: !post.featured }),
      });
      const data = await res.json();
      if (data.success) {
        fetchPosts();
      }
    } catch (err) {
      console.error('Failed to toggle featured status', err);
    }
  };

  return (
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      {/* Top Bar */}
      <header className="bg-industrial-dark border-b border-industrial-border px-6 py-4 flex justify-between items-center font-mono">
        <div className="flex items-center gap-3">
          <Link href="/admin" className="text-industrial-muted hover:text-white transition">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-9 h-9 bg-industrial-surface border border-industrial-red text-white rounded flex items-center justify-center font-bold text-sm">
            <Linkedin className="w-5 h-5 text-industrial-red-bright" />
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase">LINKEDIN HIGHLIGHTS MANAGEMENT</h1>
            <div className="text-[10px] text-industrial-muted">CMS & API SYNC ENGINE</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSync}
            disabled={syncing}
            className="inline-flex items-center gap-2 bg-industrial-surface border border-industrial-border hover:border-industrial-red/50 text-white text-xs font-mono font-bold uppercase px-4 py-2 rounded transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
            <span>SYNC FROM LINKEDIN API</span>
          </button>

          <Button variant="primary" size="sm" onClick={openAddModal} className="inline-flex items-center gap-1">
            <Plus className="w-4 h-4" /> ADD LINKEDIN POST
          </Button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-8">
        {message && (
          <div
            className={`p-4 rounded-lg border font-mono text-xs flex items-center gap-2 ${
              message.type === 'success'
                ? 'bg-industrial-dark border-green-800 text-green-300'
                : 'bg-industrial-dark border-industrial-red text-industrial-red-bright'
            }`}
          >
            {message.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-industrial-red-bright shrink-0" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        {/* Posts Table */}
        <div className="bg-industrial-dark border border-industrial-border rounded-lg overflow-hidden font-mono shadow-industrial">
          <table className="w-full text-xs text-left">
            <thead className="bg-industrial-surface text-industrial-red-bright uppercase border-b border-industrial-border">
              <tr>
                <th className="p-4 border-r border-industrial-border">AUTHOR & ROLE</th>
                <th className="p-4 border-r border-industrial-border">EXCERPT</th>
                <th className="p-4 border-r border-industrial-border">CATEGORY</th>
                <th className="p-4 border-r border-industrial-border">DATE</th>
                <th className="p-4 border-r border-industrial-border">FEATURED</th>
                <th className="p-4 border-r border-industrial-border">ORDER</th>
                <th className="p-4">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-industrial-border text-gray-300">
              {loading ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-industrial-muted">
                    Loading LinkedIn highlights...
                  </td>
                </tr>
              ) : posts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-industrial-muted">
                    No LinkedIn highlights found. Click "Add LinkedIn Post" above.
                  </td>
                </tr>
              ) : (
                posts.map((post) => (
                  <tr key={post.id} className="hover:bg-industrial-surface/50 transition">
                    <td className="p-4 border-r border-industrial-border">
                      <div className="font-bold text-white">{post.author}</div>
                      <div className="text-industrial-muted text-[11px]">{post.position}</div>
                    </td>
                    <td className="p-4 border-r border-industrial-border max-w-sm">
                      <p className="line-clamp-2 text-gray-300 font-sans text-xs">{post.postExcerpt}</p>
                      <a
                        href={post.postUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] text-industrial-red-bright hover:underline mt-1 font-mono"
                      >
                        <span>View on LinkedIn</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                    <td className="p-4 border-r border-industrial-border">
                      <Badge variant="mono">{post.category || 'General'}</Badge>
                    </td>
                    <td className="p-4 border-r border-industrial-border text-industrial-muted">
                      {new Date(post.publishedDate).toLocaleDateString()}
                    </td>
                    <td className="p-4 border-r border-industrial-border">
                      <button
                        onClick={() => toggleFeatured(post)}
                        className={`p-1.5 rounded border transition ${
                          post.featured
                            ? 'bg-industrial-red/20 border-industrial-red text-industrial-red-bright'
                            : 'bg-industrial-surface border-industrial-border text-industrial-muted hover:text-white'
                        }`}
                        title="Toggle Featured Status"
                      >
                        <Star className={`w-4 h-4 ${post.featured ? 'fill-industrial-red-bright' : ''}`} />
                      </button>
                    </td>
                    <td className="p-4 border-r border-industrial-border font-bold text-white">
                      {post.displayOrder}
                    </td>
                    <td className="p-4 flex items-center gap-2">
                      <button
                        onClick={() => openEditModal(post)}
                        className="p-1.5 bg-industrial-surface border border-industrial-border hover:border-white rounded text-gray-200 transition"
                        title="Edit Post"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="p-1.5 bg-industrial-surface border border-industrial-border hover:border-industrial-red rounded text-industrial-red-bright transition"
                        title="Delete Post"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-industrial-dark border border-industrial-border rounded-lg max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <div className="border-b border-industrial-border pb-4 flex justify-between items-center font-mono">
              <h2 className="text-lg font-bold text-white uppercase">
                {editingPost ? 'EDIT LINKEDIN POST' : 'ADD NEW LINKEDIN POST'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-industrial-muted hover:text-white text-sm">
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 font-bold mb-1">AUTHOR NAME</label>
                  <input
                    type="text"
                    required
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="e.g. Al Nawras Steel ME or Executive Name"
                    className="w-full p-3 bg-industrial-surface border border-industrial-border rounded text-white focus:outline-none focus:border-industrial-red"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-bold mb-1">DESIGNATION / ROLE</label>
                  <input
                    type="text"
                    required
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    placeholder="e.g. Managing Director or Corporate Update"
                    className="w-full p-3 bg-industrial-surface border border-industrial-border rounded text-white focus:outline-none focus:border-industrial-red"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">LINKEDIN POST URL</label>
                <input
                  type="url"
                  required
                  value={formData.postUrl}
                  onChange={(e) => setFormData({ ...formData, postUrl: e.target.value })}
                  placeholder="https://www.linkedin.com/posts/..."
                  className="w-full p-3 bg-industrial-surface border border-industrial-border rounded text-white focus:outline-none focus:border-industrial-red"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">POST EXCERPT / CONTENT</label>
                <textarea
                  required
                  rows={4}
                  value={formData.postExcerpt}
                  onChange={(e) => setFormData({ ...formData, postExcerpt: e.target.value })}
                  placeholder="Summary of the LinkedIn post..."
                  className="w-full p-3 bg-industrial-surface border border-industrial-border rounded text-white focus:outline-none focus:border-industrial-red font-sans"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-300 font-bold mb-1">CATEGORY</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="e.g. Company Update"
                    className="w-full p-3 bg-industrial-surface border border-industrial-border rounded text-white focus:outline-none focus:border-industrial-red"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-bold mb-1">PUBLISHED DATE</label>
                  <input
                    type="date"
                    required
                    value={formData.publishedDate}
                    onChange={(e) => setFormData({ ...formData, publishedDate: e.target.value })}
                    className="w-full p-3 bg-industrial-surface border border-industrial-border rounded text-white focus:outline-none focus:border-industrial-red"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-bold mb-1">DISPLAY ORDER</label>
                  <input
                    type="number"
                    value={formData.displayOrder}
                    onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) || 0 })}
                    className="w-full p-3 bg-industrial-surface border border-industrial-border rounded text-white focus:outline-none focus:border-industrial-red"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">THUMBNAIL IMAGE URL (OPTIONAL)</label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full p-3 bg-industrial-surface border border-industrial-border rounded text-white focus:outline-none focus:border-industrial-red"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-4 h-4 accent-industrial-red rounded"
                />
                <label htmlFor="featured" className="text-white font-bold cursor-pointer">
                  MARK AS FEATURED HIGHLIGHT
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-industrial-border">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 bg-industrial-surface border border-industrial-border text-gray-300 hover:text-white rounded text-xs uppercase"
                >
                  CANCEL
                </button>
                <Button type="submit" variant="primary" size="md">
                  {editingPost ? 'UPDATE POST' : 'SAVE POST'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
