import React, { useState } from 'react';

const AdminLogin = ({ onLogin }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password === '250196') {
            onLogin();
        } else {
            setError('Senha incorreta');
        }
    };

    return (
        <div className="step-container fade-in">
            <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Área Administrativa</h2>
            <div className="card" style={{ maxWidth: '400px', margin: '0 auto' }}>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Senha de Acesso</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-color)',
                                fontSize: '1rem'
                            }}
                            placeholder="Digite a senha"
                        />
                    </div>
                    {error && <p style={{ color: '#EF4444', marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}
                    <button type="submit" style={{ width: '100%' }}>Entrar</button>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
