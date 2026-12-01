'use client';

import React, { useState, useEffect } from 'react';
import {
  Plus,
  RefreshCw,
  Edit2,
  Trash2,
  Star,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  X,
} from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';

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

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<LinkedInPost | null>(null);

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
      if (data.success) setPosts(data.posts);
    } catch (err) {
      console.error('Failed to fetch LinkedIn posts', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSync = async () => {
    setSyncing(true);
    setMessage({ text: 'Refreshing LinkedIn Highlights...', type: 'success' });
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
          text: `Post ${editingPost ? 'updated' : 'created'} successfully.`,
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
        setMessage({ text: 'Post deleted successfully.', type: 'success' });
        fetchPosts();
      }
    } catch {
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
      if (data.success) fetchPosts();
    } catch (err) {
      console.error('Failed to toggle featured status', err);
    }
  };

  const inputClass =
    'w-full text-xs px-3.5 py-2.5 bg-canvas-warm/60 border border-canvas-border text-graphite-900 focus:bg-white focus:outline-none focus:border-graphite-900';

  return (
    <AdminShell
      activeSection="linkedin"
      title="LinkedIn Highlights CMS"
      subtitle="Curate and manage approved leadership and corporate LinkedIn highlights."
      headerAction={
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleSync}
            disabled={syncing}
            className="inline-flex items-center gap-1.5 bg-white hover:bg-canvas-warm border border-canvas-border text-graphite-900 text-xs font-medium px-3 py-2 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 bg-graphite-900 hover:bg-accent-red text-white text-xs font-semibold px-3.5 py-2 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Post</span>
          </button>
        </div>
      }
    >
      {message && (
        <div
          className={`p-3.5 border text-xs flex items-center justify-between ${
            message.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            {message.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            {message.text}
          </span>
          <button type="button" onClick={() => setMessage(null)}>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Posts Table */}
      <div className="bg-white border border-canvas-border overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-canvas-warm text-[11px] font-mono uppercase tracking-wider text-graphite-500 border-b border-canvas-border">
            <tr>
              <th className="p-4">Author &amp; Role</th>
              <th className="p-4">Excerpt</th>
              <th className="p-4">Category</th>
              <th className="p-4">Date</th>
              <th className="p-4">Featured</th>
              <th className="p-4">Order</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-canvas-border">
            {loading ? (
              <tr>
                <td colSpan={7} className="p-10 text-center text-graphite-400">
                  Loading LinkedIn highlights...
                </td>
              </tr>
            ) : posts.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-10 text-center text-graphite-400">
                  No LinkedIn highlights found. Click &ldquo;Add Post&rdquo; to publish one.
                </td>
              </tr>
            ) : (
              posts.map((post) => (
                <tr key={post.id} className="hover:bg-canvas-warm/40 transition-colors">
                  <td className="p-4">
                    <div className="font-semibold text-graphite-900">{post.author}</div>
                    <div className="text-graphite-400 text-[11px]">{post.position}</div>
                  </td>
                  <td className="p-4 max-w-sm">
                    <p className="line-clamp-2 text-graphite-600">{post.postExcerpt}</p>
                    <a
                      href={post.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-accent-red hover:underline mt-1"
                    >
                      <span>View on LinkedIn</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 bg-canvas-warm border border-canvas-border font-mono text-[10px] text-graphite-700">
                      {post.category || 'General'}
                    </span>
                  </td>
                  <td className="p-4 text-graphite-500 font-mono text-[11px]">
                    {new Date(post.publishedDate).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <button
                      type="button"
                      onClick={() => toggleFeatured(post)}
                      className={`p-1.5 border transition-colors ${
                        post.featured
                          ? 'bg-red-50 border-red-200 text-accent-red'
                          : 'bg-white border-canvas-border text-graphite-400 hover:text-graphite-900'
                      }`}
                      title="Toggle Featured Status"
                    >
                      <Star className={`w-3.5 h-3.5 ${post.featured ? 'fill-accent-red' : ''}`} />
                    </button>
                  </td>
                  <td className="p-4 font-mono font-semibold text-graphite-900">
                    {post.displayOrder}
                  </td>
                  <td className="p-4 text-right whitespace-nowrap space-x-2">
                    <button
                      type="button"
                      onClick={() => openEditModal(post)}
                      className="p-1.5 bg-white border border-canvas-border hover:border-graphite-900 text-graphite-700"
                      title="Edit Post"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(post.id)}
                      className="p-1.5 bg-white border border-canvas-border hover:border-accent-red text-accent-red"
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

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-graphite-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-canvas-border shadow-editorial-lg max-w-2xl w-full p-6 sm:p-8 space-y-6">
            <div className="border-b border-canvas-border pb-4 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-graphite-900">
                {editingPost ? 'Edit LinkedIn Highlight' : 'Add LinkedIn Highlight'}
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-graphite-400 hover:text-graphite-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-graphite-700">Author Name</label>
                  <input
                    type="text"
                    required
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-graphite-700">Designation / Role</label>
                  <input
                    type="text"
                    required
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-graphite-700">LinkedIn Post URL</label>
                <input
                  type="url"
                  required
                  value={formData.postUrl}
                  onChange={(e) => setFormData({ ...formData, postUrl: e.target.value })}
                  placeholder="https://www.linkedin.com/posts/..."
                  className={inputClass}
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-graphite-700">Post Excerpt</label>
                <textarea
                  required
                  rows={4}
                  value={formData.postExcerpt}
                  onChange={(e) => setFormData({ ...formData, postExcerpt: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-graphite-700">Category</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-graphite-700">Published Date</label>
                  <input
                    type="date"
                    required
                    value={formData.publishedDate}
                    onChange={(e) => setFormData({ ...formData, publishedDate: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-graphite-700">Display Order</label>
                  <input
                    type="number"
                    value={formData.displayOrder}
                    onChange={(e) =>
                      setFormData({ ...formData, displayOrder: parseInt(e.target.value) || 0 })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-4 h-4 accent-accent-red"
                />
                <label htmlFor="featured" className="text-xs font-medium text-graphite-700 cursor-pointer">
                  Mark as Featured Highlight
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-canvas-border">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-canvas-border text-xs font-medium text-graphite-700 hover:bg-canvas-warm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-graphite-900 hover:bg-accent-red text-white text-xs font-semibold transition-colors"
                >
                  {editingPost ? 'Update Post' : 'Save Post'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
