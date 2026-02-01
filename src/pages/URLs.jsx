import React, { useState, useEffect } from 'react';
import ConfirmModal from '../components/ConfirmModal';

const STORAGE_KEY = 'user_urls';

const URLs = () => {
    const [searchTerm, setSearchTerm] = useState('');
    // Use lazy initialization to load from localStorage
    const [urls, setUrls] = useState(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    });
    const [showForm, setShowForm] = useState(false);
    const [newUrl, setNewUrl] = useState({ name: '', url: '', type: 'External' });
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({ name: '', url: '', type: 'External' });
    const [confirmModal, setConfirmModal] = useState({ isOpen: false, title: '', message: '', onConfirm: null });

    // Save to localStorage
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(urls));
    }, [urls]);

    const handleSave = () => {
        if (newUrl.name.trim() && newUrl.url.trim()) {
            setUrls([...urls, {
                ...newUrl,
                id: Date.now(),
                status: 'Active'
            }]);
            setNewUrl({ name: '', url: '', type: 'External' });
            setShowForm(false);
        }
    };

    const handleEdit = (item) => {
        setEditingId(item.id);
        setEditData({ name: item.name, url: item.url, type: item.type });
    };

    const handleSaveEdit = (id) => {
        if (editData.name.trim() && editData.url.trim()) {
            setConfirmModal({
                isOpen: true,
                title: 'Save Changes?',
                message: 'Are you sure you want to save the changes to this URL?',
                onConfirm: () => {
                    setUrls(urls.map(item =>
                        item.id === id
                            ? { ...item, name: editData.name.trim(), url: editData.url.trim(), type: editData.type }
                            : item
                    ));
                    setEditingId(null);
                    setEditData({ name: '', url: '', type: 'External' });
                    setConfirmModal({ isOpen: false, title: '', message: '', onConfirm: null });
                }
            });
        }
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setEditData({ name: '', url: '', type: 'External' });
    };

    const handleDelete = (id) => {
        setConfirmModal({
            isOpen: true,
            title: 'Delete URL?',
            message: 'Are you sure you want to permanently delete this URL?',
            onConfirm: () => {
                setUrls(urls.filter(url => url.id !== id));
                setConfirmModal({ isOpen: false, title: '', message: '', onConfirm: null });
            }
        });
    };

    const filteredUrls = urls.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.url.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 overflow-x-hidden">
            <ConfirmModal
                isOpen={confirmModal.isOpen}
                title={confirmModal.title}
                message={confirmModal.message}
                onConfirm={confirmModal.onConfirm}
                onCancel={() => setConfirmModal({ ...confirmModal, isOpen: false })}
            />

            <div className="py-16 px-6 perspective-2000">
                <div className="max-w-6xl mx-auto preserve-3d">
                    {/* Header */}
                    <div className="text-center mb-16 transform transition-all duration-700 hover:scale-105">
                        <h1 className="text-6xl font-black text-purple-800 mb-6 
                         drop-shadow-[0_15px_30px_rgba(126,34,206,0.3)] tracking-tight">
                            My URLs
                        </h1>
                        <p className="text-2xl text-purple-600 font-bold mb-10 tracking-wide">Command Center for your Digital Navigation</p>

                        <button
                            onClick={() => setShowForm(!showForm)}
                            className={`px-12 py-5 rounded-[2rem] font-black text-xl transition-all duration-300 transform
                          ${showForm
                                    ? 'bg-red-500 text-white shadow-[0_10px_0_rgb(185,28,28)] hover:translate-y-1 active:translate-y-2'
                                    : 'bg-purple-600 text-white shadow-[0_12px_0_rgb(88,28,135)] hover:shadow-[0_6px_0_rgb(88,28,135)] hover:translate-y-1 active:translate-y-2 active:shadow-none'}`}
                        >
                            {showForm ? '✕ Close Terminal' : '+ Initialize New URL'}
                        </button>
                    </div>

                    {/* Add URL Form - 3D Card */}
                    {showForm && (
                        <div className="bg-white rounded-[3rem] shadow-[0_45px_90px_-20px_rgba(126,34,206,0.25)] p-10 mb-20 border-t-8 border-purple-600 max-w-2xl mx-auto transform transition-all animate-[bounce_1s_once] hover:shadow-3d-purple">
                            <h3 className="text-3xl font-black text-purple-900 mb-8 text-center italic">Assigning New Protocol...</h3>
                            <div className="space-y-6">
                                <input
                                    type="text"
                                    value={newUrl.name}
                                    onChange={(e) => setNewUrl({ ...newUrl, name: e.target.value })}
                                    placeholder="Identifier (e.g., Main Dashboard) *"
                                    className="w-full px-8 py-4 rounded-2xl border-2 border-purple-50 focus:border-purple-600 bg-purple-50/30 focus:bg-white outline-none font-bold text-lg transition-all"
                                />
                                <input
                                    type="url"
                                    value={newUrl.url}
                                    onChange={(e) => setNewUrl({ ...newUrl, url: e.target.value })}
                                    placeholder="Universal Location (URL) *"
                                    className="w-full px-8 py-4 rounded-2xl border-2 border-purple-50 focus:border-purple-600 bg-purple-50/30 focus:bg-white outline-none font-bold text-lg transition-all"
                                />
                                <div className="relative">
                                    <select
                                        value={newUrl.type}
                                        onChange={(e) => setNewUrl({ ...newUrl, type: e.target.value })}
                                        className="w-full px-8 py-4 rounded-2xl border-2 border-purple-50 focus:border-purple-600 bg-purple-50/30 focus:bg-white outline-none font-black text-lg appearance-none cursor-pointer"
                                    >
                                        <option value="External">External Portal</option>
                                        <option value="Internal">Internal Buffer</option>
                                        <option value="API">API Gateway</option>
                                    </select>
                                    <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none text-purple-600 text-2xl font-black">↓</div>
                                </div>
                                <button
                                    onClick={handleSave}
                                    className="w-full bg-gradient-to-r from-purple-700 to-purple-900 text-white py-6 rounded-[2.5rem] font-black text-2xl
                                         shadow-[0_12px_0_rgb(67,20,119)] transition-all hover:translate-y-1 active:translate-y-3 active:shadow-none"
                                >
                                    Execute Initialization
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Search Bar - Floating 3D */}
                    <div className="bg-white/80 backdrop-blur-lg rounded-[2rem] shadow-[0_20px_40px_-10px_rgba(126,34,206,0.15)] p-6 mb-16 border-2 border-purple-50
                              transform transition-all duration-500 hover:[transform:translateZ(30px)] hover:shadow-2xl">
                        <div className="flex items-center px-6">
                            <svg className="w-8 h-8 text-purple-500 mr-5 animate-[pulse_2s_infinite]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Scanning across identifiers..."
                                className="flex-1 py-4 text-2xl font-black text-purple-900 focus:outline-none placeholder-purple-200 bg-transparent"
                            />
                        </div>
                    </div>

                    {/* URLs Display */}
                    {urls.length === 0 ? (
                        <div className="text-center py-24 bg-white/40 backdrop-blur-sm rounded-[4rem] border-4 border-dashed border-purple-200 transition-all hover:border-purple-400">
                            <div className="text-8xl md:text-[10rem] mb-10 animate-float">🌐</div>
                            <p className="text-2xl md:text-4xl font-black tracking-widest italic uppercase text-purple-400">Nexus Void Detected</p>
                            <p className="text-lg md:text-2xl font-bold text-purple-300 mt-4">Populate your universe above</p>
                        </div>
                    ) : (
                        <>
                            {/* Mobile & Tablet Card Layout (Visible on Small & Medium Screens) */}
                            <div className="lg:hidden space-y-6 px-2">
                                {filteredUrls.map((item) => (
                                    <div key={item.id} className="bg-white rounded-[2.5rem] p-8 shadow-xl border-t-8 border-purple-600 preserve-3d transition-all active:scale-95 shadow-3d-purple">
                                        {editingId === item.id ? (
                                            <div className="space-y-4">
                                                <input
                                                    type="text"
                                                    value={editData.name}
                                                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                                                    className="w-full px-6 py-4 rounded-xl border-2 border-purple-100 font-bold outline-none"
                                                    placeholder="Name"
                                                />
                                                <input
                                                    type="url"
                                                    value={editData.url}
                                                    onChange={(e) => setEditData({ ...editData, url: e.target.value })}
                                                    className="w-full px-6 py-4 rounded-xl border-2 border-purple-100 outline-none"
                                                    placeholder="URL"
                                                />
                                                <div className="grid grid-cols-2 gap-4">
                                                    <button onClick={() => handleSaveEdit(item.id)} className="bg-green-500 text-white py-4 rounded-xl font-black text-lg shadow-md">SAVE</button>
                                                    <button onClick={handleCancelEdit} className="bg-gray-400 text-white py-4 rounded-xl font-black text-lg shadow-md">ABORT</button>
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <div className="flex justify-between items-start mb-6">
                                                    <h3 className="text-3xl font-black text-purple-900 tracking-tight leading-none pr-4">{item.name}</h3>
                                                    <div className="flex gap-4">
                                                        <button onClick={() => handleEdit(item)} className="p-4 bg-purple-100 text-purple-700 rounded-2xl active:bg-purple-200 border border-purple-200 shadow-sm">
                                                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                            </svg>
                                                        </button>
                                                        <button onClick={() => handleDelete(item.id)} className="p-4 bg-red-100 text-red-600 rounded-2xl active:bg-red-200 border border-red-200 shadow-sm">
                                                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="space-y-4">
                                                    <div className="flex flex-col gap-1">
                                                        <span className="text-[10px] font-black uppercase tracking-widest text-purple-300">Target URL</span>
                                                        <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-purple-600 font-bold underline truncate text-lg">
                                                            {item.url}
                                                        </a>
                                                    </div>
                                                    <div className="flex justify-between items-center pt-4 border-t border-purple-50">
                                                        <span className="bg-purple-100 text-purple-700 px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest">{item.type}</span>
                                                        <span className="flex items-center text-green-500 font-black text-xs uppercase tracking-widest">
                                                            <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-ping"></span>
                                                            {item.status}
                                                        </span>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Large Screen Table Layout (Hidden on Mobile & Tablet) */}
                            <div className="hidden lg:block bg-white rounded-[3.5rem] shadow-[0_60px_100px_-20px_rgba(126,34,206,0.2)] overflow-hidden border-2 border-purple-50
                                      transition-all duration-700 hover:[transform:rotateX(2deg)]">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-gradient-to-r from-purple-800 to-purple-900 text-white">
                                            <tr className="preserve-3d shadow-xl">
                                                <th className="text-left py-8 px-10 font-black text-xl uppercase tracking-widest">Identifier</th>
                                                <th className="text-left py-8 px-10 font-black text-xl uppercase tracking-widest hidden md:table-cell">Coordinates</th>
                                                <th className="text-left py-8 px-10 font-black text-xl uppercase tracking-widest">Protocol</th>
                                                <th className="text-left py-8 px-10 font-black text-xl uppercase tracking-widest">Signal</th>
                                                <th className="py-8 px-10"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredUrls.map((item, index) => (
                                                <tr
                                                    key={item.id}
                                                    className={`border-b border-purple-50 hover:bg-purple-50/80 transition-all duration-300
                                                         ${index % 2 === 0 ? 'bg-white' : 'bg-purple-50/20'}`}
                                                >
                                                    {editingId === item.id ? (
                                                        /* Edit Mode */
                                                        <>
                                                            <td className="py-8 px-10">
                                                                <input
                                                                    type="text"
                                                                    value={editData.name}
                                                                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                                                                    className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 outline-none font-bold"
                                                                />
                                                            </td>
                                                            <td className="py-8 px-10 hidden md:table-cell">
                                                                <input
                                                                    type="url"
                                                                    value={editData.url}
                                                                    onChange={(e) => setEditData({ ...editData, url: e.target.value })}
                                                                    className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 outline-none"
                                                                />
                                                            </td>
                                                            <td className="py-8 px-10">
                                                                <select
                                                                    value={editData.type}
                                                                    onChange={(e) => setEditData({ ...editData, type: e.target.value })}
                                                                    className="px-4 py-3 rounded-xl border-2 border-purple-200 outline-none font-bold bg-white"
                                                                >
                                                                    <option value="External">External</option>
                                                                    <option value="Internal">Internal</option>
                                                                    <option value="API">API</option>
                                                                </select>
                                                            </td>
                                                            <td className="py-8 px-10">
                                                                <span className="px-6 py-2 rounded-2xl text-sm font-black bg-purple-100 text-purple-700 shadow-inner">
                                                                    {item.status}
                                                                </span>
                                                            </td>
                                                            <td className="py-8 px-10">
                                                                <div className="flex gap-3">
                                                                    <button
                                                                        onClick={() => handleSaveEdit(item.id)}
                                                                        className="text-green-500 hover:text-white hover:bg-green-500 p-2 rounded-xl transition-all hover:scale-125"
                                                                    >
                                                                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                                        </svg>
                                                                    </button>
                                                                    <button
                                                                        onClick={handleCancelEdit}
                                                                        className="text-gray-400 hover:text-white hover:bg-gray-400 p-2 rounded-xl transition-all hover:scale-125"
                                                                    >
                                                                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                                                                        </svg>
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </>
                                                    ) : (
                                                        /* View Mode */
                                                        <>
                                                            <td className="py-8 px-10 font-black text-gray-800 text-2xl tracking-tight">{item.name}</td>
                                                            <td className="py-8 px-10 text-purple-600 font-bold hidden md:table-cell truncate max-w-sm">
                                                                <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-purple-900 transition-colors underline decoration-2 decoration-purple-100 hover:decoration-purple-600">
                                                                    {item.url}
                                                                </a>
                                                            </td>
                                                            <td className="py-8 px-10">
                                                                <span className={`px-6 py-2 rounded-2xl text-sm font-black shadow-md border
                                                            ${item.type === 'Internal' ? 'bg-blue-600 text-white border-blue-400' :
                                                                        item.type === 'API' ? 'bg-indigo-600 text-white border-indigo-400' :
                                                                            'bg-purple-600 text-white border-purple-400'}`}>
                                                                    {item.type}
                                                                </span>
                                                            </td>
                                                            <td className="py-8 px-10">
                                                                <span className="flex items-center text-green-500 font-black text-sm uppercase tracking-widest">
                                                                    <span className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-ping"></span>
                                                                    {item.status}
                                                                </span>
                                                            </td>
                                                            <td className="py-8 px-10">
                                                                <div className="flex gap-4">
                                                                    <button
                                                                        onClick={() => handleEdit(item)}
                                                                        className="text-purple-300 hover:text-purple-700 p-3 bg-purple-50 rounded-2xl transition-all hover:scale-125 hover:shadow-lg"
                                                                    >
                                                                        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                                        </svg>
                                                                    </button>
                                                                    <button
                                                                        onClick={() => handleDelete(item.id)}
                                                                        className="text-purple-200 hover:text-red-500 p-3 bg-purple-50 rounded-2xl transition-all hover:scale-125 hover:shadow-lg"
                                                                    >
                                                                        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                                        </svg>
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </>
                                                    )}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default URLs;
