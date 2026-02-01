import React, { useState, useEffect } from 'react';
import ConfirmModal from '../components/ConfirmModal';

const STORAGE_KEY = 'wabsaver_urls';

const WabSaver = () => {
    const [url, setUrl] = useState('');
    const [title, setTitle] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editUrl, setEditUrl] = useState('');
    const [editTitle, setEditTitle] = useState('');
    const [confirmModal, setConfirmModal] = useState({ isOpen: false, title: '', message: '', onConfirm: null });

    // Use lazy initialization to load from localStorage
    const [savedUrls, setSavedUrls] = useState(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    });

    // Save to localStorage whenever savedUrls changes
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedUrls));
    }, [savedUrls]);

    const handleSave = () => {
        if (url.trim()) {
            const newUrl = {
                id: Date.now(),
                url: url.trim(),
                title: title.trim() || url.replace(/https?:\/\//, '').split('/')[0],
                category: 'Saved',
                createdAt: new Date().toISOString()
            };
            setSavedUrls([...savedUrls, newUrl]);
            setUrl('');
            setTitle('');
        }
    };

    const handleEdit = (item) => {
        setEditingId(item.id);
        setEditUrl(item.url);
        setEditTitle(item.title);
    };

    const handleSaveEdit = (id) => {
        if (editUrl.trim()) {
            setConfirmModal({
                isOpen: true,
                title: 'Save Changes?',
                message: 'Are you sure you want to save the changes to this URL?',
                onConfirm: () => {
                    setSavedUrls(savedUrls.map(item =>
                        item.id === id
                            ? { ...item, url: editUrl.trim(), title: editTitle.trim() || editUrl.replace(/https?:\/\//, '').split('/')[0] }
                            : item
                    ));
                    setEditingId(null);
                    setEditUrl('');
                    setEditTitle('');
                    setConfirmModal({ isOpen: false, title: '', message: '', onConfirm: null });
                }
            });
        }
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setEditUrl('');
        setEditTitle('');
    };

    const handleDelete = (id) => {
        setConfirmModal({
            isOpen: true,
            title: 'Delete URL?',
            message: 'Are you sure you want to permanently delete this saved URL?',
            onConfirm: () => {
                setSavedUrls(savedUrls.filter(item => item.id !== id));
                setConfirmModal({ isOpen: false, title: '', message: '', onConfirm: null });
            }
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 overflow-x-hidden">
            <ConfirmModal
                isOpen={confirmModal.isOpen}
                title={confirmModal.title}
                message={confirmModal.message}
                onConfirm={confirmModal.onConfirm}
                onCancel={() => setConfirmModal({ ...confirmModal, isOpen: false })}
            />

            <div className="py-12 px-4 perspective-2000">
                <div className="max-w-5xl mx-auto preserve-3d">
                    {/* Header */}
                    <div className="text-center mb-16 transform transition-transform hover:scale-105 duration-500">
                        <h1 className="text-4xl md:text-6xl font-black text-purple-800 mb-4 
                             drop-shadow-[0_10px_20px_rgba(126,34,206,0.3)]">
                            WabSaver
                        </h1>
                        <p className="text-xl text-purple-600 font-bold tracking-tight">Save and organize your favorite URLs permanently</p>
                    </div>

                    {/* URL Input Section - 3D Card */}
                    <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(126,34,206,0.15)] p-8 mb-16 border-2 border-purple-100/50
                                  transform transition-all duration-500 hover:[transform:rotateX(2deg)_rotateY(-1deg)_translateY(-5px)] hover:shadow-3d-purple">
                        <div className="flex flex-col gap-6">
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Link Title (optional)"
                                className="px-8 py-4 rounded-2xl border-2 border-purple-50 focus:border-purple-500 
                                         focus:outline-none text-lg transition-all shadow-inner bg-purple-50/30 focus:bg-white"
                            />
                            <div className="flex flex-col md:flex-row gap-4">
                                <input
                                    type="url"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    placeholder="Enter URL to save..."
                                    className="flex-1 px-8 py-5 rounded-2xl border-2 border-purple-50 focus:border-purple-500 
                                             focus:outline-none text-lg transition-all shadow-inner bg-purple-50/30 focus:bg-white"
                                />
                                <button
                                    onClick={handleSave}
                                    className="bg-purple-600 text-white px-12 py-5 rounded-2xl font-black text-xl
                                             shadow-[0_10px_0_rgb(88,28,135)] transition-all duration-150 transform
                                             hover:shadow-[0_5px_0_rgb(88,28,135)] hover:translate-y-[5px]
                                             active:shadow-none active:translate-y-[10px]"
                                >
                                    Save URL
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Saved URLs Count */}
                    <div className="text-center mb-8">
                        <span className="bg-white/80 backdrop-blur-sm text-purple-700 px-8 py-3 rounded-2xl font-black text-lg shadow-md border border-purple-100">
                            {savedUrls.length} URL{savedUrls.length !== 1 ? 's' : ''} saved
                        </span>
                    </div>

                    {/* Saved URLs Grid */}
                    {savedUrls.length === 0 ? (
                        <div className="text-center py-20 bg-white/50 backdrop-blur-sm rounded-[3rem] border-4 border-dashed border-purple-200
                                      transition-all hover:border-purple-400">
                            <div className="text-8xl mb-6 animate-bounce">📭</div>
                            <p className="text-purple-400 text-2xl font-black">No URLs saved yet. Add your first one!</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {savedUrls.map((item) => (
                                <div
                                    key={item.id}
                                    className="group relative bg-white rounded-[2rem] p-8 shadow-xl border-l-[10px] border-purple-600/30
                                               transition-all duration-500 hover:[transform:rotateX(5deg)_rotateY(-2deg)_translateY(-8px)]
                                               hover:border-purple-600 hover:shadow-3d-purple"
                                >
                                    {editingId === item.id ? (
                                        /* Edit Mode */
                                        <div className="space-y-4">
                                            <input
                                                type="text"
                                                value={editTitle}
                                                onChange={(e) => setEditTitle(e.target.value)}
                                                placeholder="Title"
                                                className="w-full px-4 py-3 rounded-xl border-2 border-purple-100 focus:border-purple-500 focus:outline-none font-bold"
                                            />
                                            <input
                                                type="url"
                                                value={editUrl}
                                                onChange={(e) => setEditUrl(e.target.value)}
                                                placeholder="URL"
                                                className="w-full px-4 py-3 rounded-xl border-2 border-purple-100 focus:border-purple-500 focus:outline-none"
                                            />
                                            <div className="flex gap-2 pt-2">
                                                <button
                                                    onClick={() => handleSaveEdit(item.id)}
                                                    className="flex-1 bg-green-500 text-white py-3 rounded-xl font-black hover:bg-green-600 transition-colors shadow-md"
                                                >
                                                    ✓ Save
                                                </button>
                                                <button
                                                    onClick={handleCancelEdit}
                                                    className="flex-1 bg-gray-400 text-white py-3 rounded-xl font-black hover:bg-gray-500 transition-colors shadow-md"
                                                >
                                                    ✕ Cancel
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        /* View Mode */
                                        <>
                                            <div className="flex items-start justify-between mb-6">
                                                <span className="text-xs font-black text-white bg-purple-600 px-4 py-2 rounded-xl shadow-sm tracking-widest uppercase">
                                                    {item.category}
                                                </span>
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleEdit(item)}
                                                        className="text-purple-600 hover:text-purple-800 transition-all hover:scale-125 p-3 bg-purple-50 rounded-2xl border border-purple-100 shadow-sm"
                                                    >
                                                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                        </svg>
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(item.id)}
                                                        className="text-red-500 hover:text-red-700 transition-all hover:scale-125 p-3 bg-red-50 rounded-2xl border border-red-100 shadow-sm"
                                                    >
                                                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>
                                            <h3 className="text-2xl font-black text-gray-800 mb-4 truncate group-hover:text-purple-700 transition-colors">{item.title}</h3>
                                            <a
                                                href={item.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-purple-500 font-bold hover:text-purple-700 text-sm truncate block underline decoration-2 decoration-purple-100 hover:decoration-purple-500 transition-all"
                                            >
                                                {item.url}
                                            </a>
                                            <div className="mt-8 flex items-center justify-between border-t border-purple-50 pt-4">
                                                <span className="text-xs font-bold text-gray-400">
                                                    {new Date(item.createdAt).toLocaleDateString()}
                                                </span>
                                                <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600 font-black group-hover:rotate-12 transition-transform">
                                                    ↗
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WabSaver;
