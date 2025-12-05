import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AuthForm from './components/AuthForm';
import Dashboard from './components/Dashboard';
import PasswordGeneratorPage from './components/PasswordGeneratorPage';
import AddCredentialPage from './components/AddCredentialPage';
import ViewCredentialPage from './components/ViewCredentialPage';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/password-generator" element={<PasswordGeneratorPage />} />
        <Route path="/add-credential" element={<AddCredentialPage />} />
        <Route path="/view-credentials" element={<ViewCredentialPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>
    </Router>
  );
};

export default App;
