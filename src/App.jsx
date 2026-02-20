import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './hooks/useAuth';

// Components
import Navbar from './components/Navigation/Navbar';
import Dashboard from './components/Dashboard/Dashboard';
import ActivityList from './components/Activities/ActivityList';
import ActivityForm from './components/Activities/ActivityForm';
import Analytics from './components/Analytics/Analytics';
import GoalsList from './components/Goals/GoalsList';
import GoalForm from './components/Goals/GoalForm';
import Profile from './components/Profile/Profile';
import ProfileSettings from './components/Profile/ProfileSettings';
import LoginForm from './components/Auth/LoginForm';
import SignupForm from './components/Auth/SignupForm';

const App = () => {
  const { user } = useAuth();

  // Protected route component
  const ProtectedRoute = ({ children }) => {
    if (!user) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {user && <Navbar />}
      
      <main className="container mx-auto px-4 py-8">
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={!user ? <LoginForm /> : <Navigate to="/" replace />} />
          <Route path="/signup" element={!user ? <SignupForm /> : <Navigate to="/" replace />} />
          
          {/* Protected routes */}
          <Route path="/" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/activities" element={
            <ProtectedRoute>
              <ActivityList />
            </ProtectedRoute>
          } />
          
          <Route path="/activities/new" element={
            <ProtectedRoute>
              <ActivityForm />
            </ProtectedRoute>
          } />
          
          <Route path="/activities/edit/:id" element={
            <ProtectedRoute>
              <ActivityForm />
            </ProtectedRoute>
          } />
          
          <Route path="/analytics" element={
            <ProtectedRoute>
              <Analytics />
            </ProtectedRoute>
          } />
          
          <Route path="/goals" element={
            <ProtectedRoute>
              <GoalsList />
            </ProtectedRoute>
          } />
          
          <Route path="/goals/new" element={
            <ProtectedRoute>
              <GoalForm />
            </ProtectedRoute>
          } />
          
          <Route path="/goals/edit/:id" element={
            <ProtectedRoute>
              <GoalForm />
            </ProtectedRoute>
          } />
          
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
          
          <Route path="/profile/settings" element={
            <ProtectedRoute>
              <ProfileSettings />
            </ProtectedRoute>
          } />
          
          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      
      {/* Toast notifications */}
      <Toaster position="bottom-right" />
    </div>
  );
};

export default App;