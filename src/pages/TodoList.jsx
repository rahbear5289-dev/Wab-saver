import React, { useState, useEffect } from 'react';

const STORAGE_KEY = 'wab_todolist';

const TodoList = () => {
    const [todo, setTodo] = useState('');
    const [todos, setTodos] = useState(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    });
    const [filter, setFilter] = useState('all'); // all, active, completed
    const [editingId, setEditingId] = useState(null);
    const [editValue, setEditValue] = useState('');

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }, [todos]);

    const handleAddTodo = (e) => {
        e.preventDefault();
        if (todo.trim()) {
            const newTodo = {
                id: Date.now(),
                text: todo.trim(),
                completed: false,
                createdAt: new Date().toISOString()
            };
            setTodos([newTodo, ...todos]);
            setTodo('');
        }
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(item =>
            item.id === id ? { ...item, completed: !item.completed } : item
        ));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(item => item.id !== id));
    };

    const startEditing = (item) => {
        setEditingId(item.id);
        setEditValue(item.text);
    };

    const handleSaveEdit = (id) => {
        if (editValue.trim()) {
            setTodos(todos.map(item =>
                item.id === id ? { ...item, text: editValue.trim() } : item
            ));
            setEditingId(null);
            setEditValue('');
        }
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setEditValue('');
    };

    const clearCompleted = () => {
        setTodos(todos.filter(item => !item.completed));
    };

    const filteredTodos = todos.filter(item => {
        if (filter === 'active') return !item.completed;
        if (filter === 'completed') return item.completed;
        return true;
    });

    const activeCount = todos.filter(item => !item.completed).length;

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 py-12 px-4 overflow-x-hidden">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-6xl font-black text-purple-800 mb-4 
                         drop-shadow-[0_8px_15px_rgba(126,34,206,0.25)] 
                         transform transition-transform hover:scale-105 duration-300">
                        Todo List
                    </h1>
                    <p className="text-xl text-purple-600 font-medium tracking-wide">Stay productive with a modern touch</p>
                </div>

                {/* Input Section - 3D Card */}
                <div className="group perspective-1000 mb-12">
                    <div className="bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(126,34,206,0.15)] p-8 
                                  border-2 border-purple-100 transform transition-all duration-500 
                                  hover:[transform:rotateX(2deg)_rotateY(-1deg)_translateY(-5px)] hover:shadow-[0_40px_80px_rgba(126,34,206,0.2)]">
                        <form onSubmit={handleAddTodo} className="flex flex-col md:flex-row gap-4">
                            <input
                                type="text"
                                value={todo}
                                onChange={(e) => setTodo(e.target.value)}
                                placeholder="Write your next mission..."
                                className="flex-1 px-8 py-5 rounded-2xl border-2 border-purple-100 focus:border-purple-500 
                                         focus:outline-none text-lg transition-all shadow-inner bg-purple-50/30 focus:bg-white
                                         placeholder-purple-300 font-medium"
                            />
                            <button
                                type="submit"
                                className="bg-purple-600 text-white px-12 py-5 rounded-2xl font-black text-xl
                                         shadow-[0_8px_0_rgb(88,28,135)] transition-all duration-150
                                         hover:shadow-[0_4px_0_rgb(88,28,135)] hover:translate-y-[4px]
                                         active:shadow-none active:translate-y-[8px]
                                         hover:bg-purple-700 active:scale-95"
                            >
                                Add Task
                            </button>
                        </form>
                    </div>
                </div>

                {/* Stats & Filters */}
                <div className="bg-white/90 backdrop-blur-md rounded-3xl p-5 mb-8 shadow-xl border border-purple-100 flex flex-wrap items-center justify-between gap-5
                              transform transition-all hover:shadow-2xl">
                    <div className="flex gap-3">
                        {['all', 'active', 'completed'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${filter === f
                                    ? 'bg-purple-600 text-white shadow-[0_4px_12px_rgba(126,34,206,0.3)] scale-105'
                                    : 'text-purple-600 hover:bg-purple-50 hover:scale-105'
                                    } capitalize`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-6 text-sm font-bold text-purple-700">
                        <span className="bg-purple-50 px-4 py-2 rounded-lg">{activeCount} tasks remaining</span>
                        <button
                            onClick={clearCompleted}
                            className="text-gray-400 hover:text-red-500 transition-all hover:scale-110 underline decoration-purple-200 underline-offset-4"
                        >
                            Clear finished
                        </button>
                    </div>
                </div>

                {/* Todo List - 3D Items */}
                <div className="space-y-6">
                    {filteredTodos.length === 0 ? (
                        <div className="text-center py-20 bg-white/40 backdrop-blur-sm rounded-[3rem] border-4 border-dashed border-purple-100
                                      transition-all hover:border-purple-300">
                            <div className="text-7xl mb-6 animate-bounce">🎯</div>
                            <p className="text-purple-400 text-2xl font-black">All missions cleared!</p>
                            <p className="text-purple-300 mt-2">Time for something new?</p>
                        </div>
                    ) : (
                        filteredTodos.map((item) => (
                            <div
                                key={item.id}
                                className={`group perspective-1000 transform transition-all duration-300`}
                            >
                                <div className={`bg-white rounded-[1.5rem] p-6 shadow-lg border-l-8 transition-all duration-500 
                                              flex items-center gap-5 hover:shadow-2xl 
                                              hover:[transform:rotateX(1deg)_rotateY(-1deg)_translateY(-3px)] ${item.completed
                                        ? 'border-green-400 opacity-60 grayscale-[0.5]'
                                        : 'border-purple-500'
                                    }`}>

                                    <button
                                        onClick={() => toggleTodo(item.id)}
                                        className={`w-10 h-10 rounded-2xl border-2 flex items-center justify-center transition-all duration-300 ${item.completed
                                            ? 'bg-green-500 border-green-500 text-white rotate-[360deg]'
                                            : 'border-purple-200 hover:border-purple-500 hover:rotate-12'
                                            } shadow-sm`}
                                    >
                                        {item.completed && (
                                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                                            </svg>
                                        )}
                                    </button>

                                    <div className="flex-1">
                                        {editingId === item.id ? (
                                            <div className="flex gap-2">
                                                <input
                                                    type="text"
                                                    value={editValue}
                                                    onChange={(e) => setEditValue(e.target.value)}
                                                    autoFocus
                                                    className="flex-1 px-4 py-2 rounded-lg border-2 border-purple-300 focus:border-purple-500 outline-none font-semibold text-gray-700 bg-purple-50/50"
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter') handleSaveEdit(item.id);
                                                        if (e.key === 'Escape') handleCancelEdit();
                                                    }}
                                                />
                                                <button
                                                    onClick={() => handleSaveEdit(item.id)}
                                                    className="bg-green-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-600 transition-colors"
                                                >
                                                    Save
                                                </button>
                                                <button
                                                    onClick={handleCancelEdit}
                                                    className="bg-gray-400 text-white px-4 py-2 rounded-lg font-bold hover:bg-gray-500 transition-colors"
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        ) : (
                                            <>
                                                <p className={`text-xl font-bold transition-all duration-300 ${item.completed ? 'text-gray-400 line-through italic' : 'text-gray-800'
                                                    }`}>
                                                    {item.text}
                                                </p>
                                                <p className="text-xs text-purple-300 font-medium mt-1">
                                                    Initiated: {new Date(item.createdAt).toLocaleString()}
                                                </p>
                                            </>
                                        )}
                                    </div>

                                    <div className="flex gap-2 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        {!item.completed && editingId !== item.id && (
                                            <button
                                                onClick={() => startEditing(item)}
                                                className="text-purple-600 hover:text-purple-800 transition-all hover:scale-125 p-3 bg-purple-50 rounded-2xl border border-purple-100 shadow-sm"
                                                title="Edit Task"
                                            >
                                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>
                                        )}
                                        <button
                                            onClick={() => deleteTodo(item.id)}
                                            className="text-red-500 hover:text-red-700 transition-all hover:scale-125 p-3 bg-red-50 rounded-2xl border border-red-100 shadow-sm"
                                            title="Abort Mission"
                                        >
                                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Global Perspective Style */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .perspective-1000 {
                    perspective: 1000px;
                }
            `}} />
        </div>
    );
};

export default TodoList;
