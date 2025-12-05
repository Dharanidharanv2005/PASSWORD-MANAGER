// src/components/CredentialList.js
import React, { useMemo, useState } from 'react';

const CredentialList = ({ credentials, onDelete, onEdit }) => {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('site-asc');
  const [revealed, setRevealed] = useState({}); // by index in filtered list

  const evaluateStrength = (pwd) => {
    let score = 0;
    if (!pwd) return { label: 'N/A', cls: 'weak' };
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    if (pwd.length >= 12) score++;
    if (score <= 2) return { label: 'Weak', cls: 'weak' };
    if (score === 3) return { label: 'Moderate', cls: 'moderate' };
    return { label: 'Strong', cls: 'strong' };
  };

  const filtered = useMemo(() => {
    return credentials.filter(c =>
      c.site?.toLowerCase().includes(search.toLowerCase())
    );
  }, [credentials, search]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    if (sort === 'site-asc') arr.sort((a,b) => (a.site||'').localeCompare(b.site||''));
    if (sort === 'site-desc') arr.sort((a,b) => (b.site||'').localeCompare(a.site||''));
    if (sort === 'newest') arr.sort((a,b) => (b.createdAt||0) - (a.createdAt||0));
    if (sort === 'oldest') arr.sort((a,b) => (a.createdAt||0) - (b.createdAt||0));
    return arr;
  }, [filtered, sort]);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const toggleReveal = (idx) => setRevealed(prev => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <div className="credential-list">
      <div className="row">
        <input className="search" type="text" placeholder="Search by site..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="site-asc">Site A→Z</option>
          <option value="site-desc">Site Z→A</option>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>
      </div>
      <ul className="cred-list">
        {sorted.map((cred, idx) => {
          const open = !!revealed[idx];
          const st = evaluateStrength(cred.password);
          return (
            <li className="cred-item" key={idx}>
              <div className="cred-main">
                <div className="site">{cred.site}</div>
                <div className="user muted">{cred.username}</div>
                <div className="pwd">
                  <span className={`strength-dot ${st.cls}`} title={`Strength: ${st.label}`} />
                  {open ? (
                    <span className="mono">{cred.password}</span>
                  ) : (
                    <span className="mask">••••••••••</span>
                  )}
                </div>
              </div>
              <div className="item-actions">
                <button className="mini" onClick={() => toggleReveal(idx)}>{open ? 'Hide' : 'Show'}</button>
                <button className="mini" onClick={() => handleCopy(cred.password)}>Copy Pass</button>
                <button className="mini" onClick={() => handleCopy(cred.username)}>Copy User</button>
                <button className="mini" onClick={() => handleCopy(cred.site)}>Copy Site</button>
                {onEdit && <button className="mini" onClick={() => onEdit(cred.id, cred)}>Update</button>}
                {onDelete && <button className="mini" onClick={() => onDelete(cred.id)}>Delete</button>}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default CredentialList;
