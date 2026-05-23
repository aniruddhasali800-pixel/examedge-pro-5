import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Upload, FileText, Video, Loader2, Plus, Trash2 } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({ title: '', type: 'note', content: '' });
  const [file, setFile] = useState(null);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const resp = await axios.get(`${API_BASE_URL}/media`);
      setMedia(resp.data);
    } catch (err) {
      console.error('Error fetching media:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setUploading(true);
    const data = new FormData();
    data.append('title', formData.title);
    data.append('type', formData.type);
    if (formData.type === 'video') {
      data.append('file', file);
    } else {
      data.append('content', formData.content);
    }

    try {
      await axios.post(`${API_BASE_URL}/upload`, data);
      setFormData({ title: '', type: 'note', content: '' });
      setFile(null);
      fetchMedia();
    } catch (err) {
      console.error('Error uploading:', err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <header className="p-8 border-b border-slate-800 flex justify-between items-center max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
          Admin Media Center
        </h1>
        <div className="flex gap-4">
          <button className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition-all border border-slate-700">
            Export Logs
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Section */}
        <section className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-2xl h-fit">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Plus className="text-cyan-400 w-5 h-5" /> New Media upload
          </h2>
          <form onSubmit={handleUpload} className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-2">Title</label>
              <input
                type="text"
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 ring-0 outline-none focus:border-cyan-500 transition-colors"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2">Type</label>
              <select
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 ring-0 outline-none focus:border-cyan-500 transition-colors"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="note">Note</option>
                <option value="video">Video</option>
              </select>
            </div>
            {formData.type === 'video' ? (
              <div>
                <label className="block text-sm text-slate-400 mb-2">Video File</label>
                <input
                  type="file"
                  required
                  accept="video/*"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 file:mr-4 file:py-1 file:px-4 file:rounded-md file:border-0 file:text-sm file:bg-cyan-500 file:text-white"
                />
              </div>
            ) : (
              <div>
                <label className="block text-sm text-slate-400 mb-2">Note Content</label>
                <textarea
                  required
                  rows="4"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 ring-0 outline-none focus:border-cyan-500 transition-colors resize-none"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                />
              </div>
            )}
            <button
              disabled={uploading}
              className="w-full bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-medium py-3 rounded-xl transition-all flex justify-center items-center gap-2"
            >
              {uploading ? <Loader2 className="animate-spin" /> : <Upload size={18} />}
              {uploading ? 'Processing...' : 'Deploy to Frontend'}
            </button>
          </form>
        </section>

        {/* List Section */}
        <section className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Video className="text-indigo-400 w-5 h-5" /> Live Media Feed
            </h2>
            <span className="text-slate-500 text-sm">{media.length} items live</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {loading ? (
              <div className="col-span-full flex justify-center py-20">
                <Loader2 className="animate-spin text-cyan-500 w-12 h-12" />
              </div>
            ) : media.length === 0 ? (
              <div className="col-span-full py-20 bg-slate-900 rounded-2xl border border-dashed border-slate-800 text-center">
                <p className="text-slate-500 italic">No media currently deployed to frontend.</p>
              </div>
            ) : (
              media.map((item) => (
                <div key={item._id} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl hover:border-cyan-500/50 transition-all group shadow-lg">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-cyan-950/20 transition-colors">
                      {item.type === 'video' ? <Video className="w-5 h-5 text-cyan-400" /> : <FileText className="w-5 h-5 text-amber-400" />}
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 truncate" title={item.title}>{item.title}</h3>
                  <div className="text-sm text-slate-400">
                    {item.type === 'video' ? (
                      <video controls className="w-full rounded-lg mt-2 bg-black aspect-video shadow-inner">
                        <source src={item.url} type="video/mp4" />
                      </video>
                    ) : (
                      <p className="bg-slate-800/50 p-4 rounded-xl mt-2 line-clamp-3 italic text-slate-300">
                        "{item.url}"
                      </p>
                    )}
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-800/50 flex justify-between items-center opacity-70 group-hover:opacity-100 transition-opacity">
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                    <button className="text-slate-600 hover:text-red-400 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
