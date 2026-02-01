import React, { useState, useEffect } from 'react';
import ConfirmModal from '../components/ConfirmModal';

const STORAGE_KEY = 'user_links';

const Links = () => {
    // Use lazy initialization to load from localStorage
    const [links, setLinks] = useState(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    });
    const [showForm, setShowForm] = useState(false);
    const [newLink, setNewLink] = useState({ name: '', url: '', category: '', desc: '' });
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({ name: '', url: '', category: '', desc: '' });
    const [confirmModal, setConfirmModal] = useState({ isOpen: false, title: '', message: '', onConfirm: null });

    // Save to localStorage
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
    }, [links]);

    const handleSave = () => {
        if (newLink.name.trim() && newLink.url.trim()) {
            setLinks([...links, {
                ...newLink,
                id: Date.now(),
                category: newLink.category.trim() || 'Uncategorized',
                desc: newLink.desc.trim() || 'No description'
            }]);
            setNewLink({ name: '', url: '', category: '', desc: '' });
            setShowForm(false);
        }
    };

    const handleEdit = (link) => {
        setEditingId(link.id);
        setEditData({ name: link.name, url: link.url, category: link.category, desc: link.desc });
    };

    const handleSaveEdit = (id) => {
        if (editData.name.trim() && editData.url.trim()) {
            setConfirmModal({
                isOpen: true,
                title: 'Save Changes?',
                message: 'Are you sure you want to save the changes to this link?',
                onConfirm: () => {
                    setLinks(links.map(item =>
                        item.id === id
                            ? { ...item, name: editData.name.trim(), url: editData.url.trim(), category: editData.category.trim() || 'Uncategorized', desc: editData.desc.trim() || 'No description' }
                            : item
                    ));
                    setEditingId(null);
                    setEditData({ name: '', url: '', category: '', desc: '' });
                    setConfirmModal({ isOpen: false, title: '', message: '', onConfirm: null });
                }
            });
        }
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setEditData({ name: '', url: '', category: '', desc: '' });
    };

    const handleDelete = (id) => {
        setConfirmModal({
            isOpen: true,
            title: 'Delete Link?',
            message: 'Are you sure you want to permanently delete this link?',
            onConfirm: () => {
                setLinks(links.filter(link => link.id !== id));
                setConfirmModal({ isOpen: false, title: '', message: '', onConfirm: null });
            }
        });
    };

    // Group links by category
    const groupedLinks = links.reduce((acc, link) => {
        const cat = link.category || 'Uncategorized';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(link);
        return acc;
    }, {});

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 py-16 px-6 perspective-2000 overflow-x-hidden">
            <ConfirmModal
                isOpen={confirmModal.isOpen}
                title={confirmModal.title}
                message={confirmModal.message}
                onConfirm={confirmModal.onConfirm}
                onCancel={() => setConfirmModal({ ...confirmModal, isOpen: false })}
            />
            <div className="max-w-7xl mx-auto preserve-3d">
                {/* Header */}
                <div className="text-center mb-20 transform transition-all duration-700 hover:scale-105">
                    <h1 className="text-4xl md:text-7xl font-black text-purple-800 mb-6 
                         drop-shadow-[0_15px_30px_rgba(126,34,206,0.4)] tracking-tight">
                        My Links
                    </h1>
                    <p className="text-2xl text-purple-600 font-bold mb-10 tracking-wide">Securely store and navigate your digital universe</p>

                    <button
                        onClick={() => setShowForm(!showForm)}
                        className={`px-12 py-5 rounded-[2rem] font-black text-xl transition-all duration-300 transform
                          ${showForm
                                ? 'bg-red-500 text-white shadow-[0_10px_0_rgb(185,28,28)] hover:translate-y-1 active:translate-y-2'
                                : 'bg-purple-600 text-white shadow-[0_12px_0_rgb(88,28,135)] hover:shadow-[0_6px_0_rgb(88,28,135)] hover:translate-y-1 active:translate-y-2 active:shadow-none'}`}
                    >
                        {showForm ? '✕ Cancel Entry' : '+ Create New Entry'}
                    </button>
                </div>

                {/* Add Link Form - 3D Card */}
                {showForm && (
                    <div className="bg-white rounded-[3rem] shadow-[0_40px_80px_-15px_rgba(126,34,206,0.2)] p-10 mb-20 border-t-4 border-purple-500 max-w-3xl mx-auto transform transition-all animate-[bounce_1s_once] hover:shadow-3d-purple">
                        <h3 className="text-4xl font-black text-purple-800 mb-8 flex items-center justify-center">
                            New Discovery
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input
                                type="text"
                                value={newLink.name}
                                onChange={(e) => setNewLink({ ...newLink, name: e.target.value })}
                                placeholder="Link Name *"
                                className="px-6 py-4 rounded-2xl border-2 border-purple-100 focus:border-purple-500 bg-purple-50/30 focus:bg-white outline-none font-bold placeholder-purple-300"
                            />
                            <input
                                type="url"
                                value={newLink.url}
                                onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                                placeholder="https://... *"
                                className="px-6 py-4 rounded-2xl border-2 border-purple-100 focus:border-purple-500 bg-purple-50/30 focus:bg-white outline-none font-bold placeholder-purple-300"
                            />
                            <input
                                type="text"
                                value={newLink.category}
                                onChange={(e) => setNewLink({ ...newLink, category: e.target.value })}
                                placeholder="Category (e.g., Design)"
                                className="px-6 py-4 rounded-2xl border-2 border-purple-100 focus:border-purple-500 bg-purple-50/30 focus:bg-white outline-none font-bold placeholder-purple-300"
                            />
                            <input
                                type="text"
                                value={newLink.desc}
                                onChange={(e) => setNewLink({ ...newLink, desc: e.target.value })}
                                placeholder="Short Description"
                                className="px-6 py-4 rounded-2xl border-2 border-purple-100 focus:border-purple-500 bg-purple-50/30 focus:bg-white outline-none font-bold placeholder-purple-300"
                            />
                            <button
                                onClick={handleSave}
                                className="md:col-span-2 bg-gradient-to-r from-purple-600 to-purple-800 text-white py-5 rounded-[2rem] font-black text-2xl
                                         shadow-[0_12px_0_rgb(88,28,135)] transition-all hover:translate-y-1 active:translate-y-3"
                            >
                                Confirm Save Link
                            </button>
                        </div>
                    </div>
                )}

                {/* Links Display */}
                {links.length === 0 ? (
                    <div className="text-center py-24 bg-white/40 backdrop-blur-sm rounded-[4rem] border-4 border-dashed border-purple-200">
                        <div className="text-9xl mb-8 animate-float">🔗</div>
                        <p className="text-purple-400 text-3xl font-black italic">Your portal is empty...</p>
                        <p className="text-purple-300 mt-4 text-xl">Add your first connection above!</p>
                    </div>
                ) : (
                    <div className="space-y-20">
                        {Object.entries(groupedLinks).map(([category, categoryLinks]) => (
                            <div key={category} className="perspective-2000">
                                <h2 className="text-4xl md:text-5xl font-black text-purple-900 mb-10 flex items-center group">
                                    <span className="w-12 h-12 bg-purple-600 rounded-2xl mr-4 shadow-lg group-hover:rotate-12 transition-transform"></span>
                                    {category}
                                    <span className="ml-6 text-xl bg-purple-100 text-purple-700 px-5 py-1.5 rounded-2xl shadow-inner font-black">
                                        {categoryLinks.length}
                                    </span>
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                                    {categoryLinks.map((link) => (
                                        <div
                                            key={link.id}
                                            className="group relative p-8 bg-white rounded-[2.5rem] shadow-2xl border-t-2 border-purple-50
                                                       transition-all duration-500 hover:[transform:rotateX(8deg)_rotateY(-3deg)_translateY(-12px)]
                                                       hover:shadow-3d-purple cursor-default"
                                        >
                                            {editingId === link.id ? (
                                                /* Edit Mode */
                                                <div className="space-y-4">
                                                    <input
                                                        type="text"
                                                        value={editData.name}
                                                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                                                        className="w-full px-4 py-3 rounded-xl border-2 border-purple-100 font-bold outline-none"
                                                    />
                                                    <input
                                                        type="url"
                                                        value={editData.url}
                                                        onChange={(e) => setEditData({ ...editData, url: e.target.value })}
                                                        className="w-full px-4 py-3 rounded-xl border-2 border-purple-100 outline-none"
                                                    />
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => handleSaveEdit(link.id)}
                                                            className="flex-1 bg-green-500 text-white py-3 rounded-xl font-black shadow-md hover:bg-green-600"
                                                        >
                                                            Save
                                                        </button>
                                                        <button
                                                            onClick={handleCancelEdit}
                                                            className="flex-1 bg-gray-400 text-white py-3 rounded-xl font-black shadow-md hover:bg-gray-500"
                                                        >
                                                            Abort
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : (
                                                /* View Mode */
                                                <>
                                                    <div className="absolute top-6 right-6 flex gap-2 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                        <button
                                                            onClick={() => handleEdit(link)}
                                                            className="text-purple-400 hover:text-purple-600 p-2 bg-purple-50 rounded-xl transition-all hover:scale-110"
                                                        >
                                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                            </svg>
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(link.id)}
                                                            className="text-purple-400 hover:text-red-500 p-2 bg-purple-50 rounded-xl transition-all hover:scale-110"
                                                        >
                                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                    <h3 className="text-3xl font-black text-gray-800 mb-3 group-hover:text-purple-700 transition-colors pr-12 line-clamp-1">
                                                        {link.name}
                                                    </h3>
                                                    <p className="text-gray-400 font-medium text-lg mb-8 line-clamp-2 h-[3.5rem]">{link.desc}</p>
                                                    <a
                                                        href={link.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center px-8 py-3 bg-purple-50 text-purple-700 font-black rounded-2xl hover:bg-purple-100 transition-all group-hover:[transform:translateZ(20px)] shadow-sm"
                                                    >
                                                        Visit Nexus
                                                        <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                                        </svg>
                                                    </a>
                                                </>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Links;
