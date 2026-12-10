import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase/config';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import LogPage from './pages/LogPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import ProtectedRoute from './components/ProtectedRoute';
import AppHeader from './components/AppHeader';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';

const AppShell = ({ user, children }) => (
  <>
    <AppHeader user={user} />
    <main className="flex-1">{children}</main>
    <Footer />
  </>
);

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <Router>
      <div className="flex min-h-screen min-h-[100dvh] flex-col bg-paper">
        <Routes>
          <Route path="/" element={user ? <Navigate to="/home" replace /> : <LoginPage />} />
          <Route
            path="/home"
            element={
              <ProtectedRoute user={user}>
                <AppShell user={user}>
                  <HomePage user={user} />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/logs"
            element={
              <ProtectedRoute user={user}>
                <AppShell user={user}>
                  <LogPage user={user} />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
