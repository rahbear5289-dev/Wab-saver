import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Home from './pages/Home';
import WabSaver from './pages/WabSaver';
import Links from './pages/Links';
import URLs from './pages/URLs';
import TodoList from './pages/TodoList';
import GetStarted from './pages/GetStarted';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-purple-50 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/get-started" element={<GetStarted />} />

            {/* Protected Routes */}
            <Route path="/wabsaver" element={
              <SignedIn>
                <WabSaver />
              </SignedIn>
            } />
            <Route path="/links" element={
              <SignedIn>
                <Links />
              </SignedIn>
            } />
            <Route path="/urls" element={
              <SignedIn>
                <URLs />
              </SignedIn>
            } />
            <Route path="/todolist" element={
              <SignedIn>
                <TodoList />
              </SignedIn>
            } />

            {/* Redirect any other unknown routes or sign-in state handling */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;