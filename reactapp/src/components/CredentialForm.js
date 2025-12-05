// src/components/CredentialForm.js
import React, { useState, useEffect } from 'react';

const CredentialForm = ({ onAdd, onUpdate, isEdit = false, initialValues = {} }) => {
  const [site, setSite] = useState(initialValues.site || '');
  const [username, setUsername] = useState(initialValues.username || '');
  const [password, setPassword] = useState(initialValues.password || '');

  useEffect(() => {
    if (isEdit && initialValues) {
      setSite(initialValues.site || '');
      setUsername(initialValues.username || '');
      setPassword(initialValues.password || '');
    }
  }, [isEdit, initialValues]);

  const handleGeneratePassword = () => {
    const rand = Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-4).toUpperCase();
    setPassword(rand);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (site && username && password) {
      if (isEdit && onUpdate) {
        onUpdate(initialValues.id, { ...initialValues, site, username, password });
      } else {
        const createdAt = Date.now();
        const id = Date.now() + Math.random();
        onAdd({ id, site, username, password, createdAt });
        setSite('');
        setUsername('');
        setPassword('');
      }
    }
  };

  return (
    <form className="credential-form" onSubmit={handleSubmit}>
      <input type="text" placeholder="Website" value={site} onChange={(e) => setSite(e.target.value)} required />
      <input type="text" placeholder="Username or Email" value={username} onChange={(e) => setUsername(e.target.value)} required />
      <div className="password-row">
        <input type="text" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="button" onClick={handleGeneratePassword}>🔐</button>
      </div>
      <button type="submit">{isEdit ? 'Update' : 'Save'}</button>
    </form>
  );
};

export default CredentialForm;
