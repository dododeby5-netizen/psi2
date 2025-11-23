import React from 'react';
import profilePhoto from '../assets/foto-perfil.jpg';

const Header = () => {
    return (
        <header style={{
            textAlign: 'center',
            marginBottom: '1rem'
        }}>
            <div style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                overflow: 'hidden',
                margin: '0 auto 1.5rem',
                border: '4px solid white',
                boxShadow: 'var(--shadow-md)',
                position: 'relative'
            }}>
                <img
                    src={profilePhoto}
                    alt="Psi. Maria Vitoria"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            </div>

            <h1 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                marginBottom: '0.5rem',
                color: 'var(--primary-dark)'
            }}>
                Psi. Maria Vitoria Ribeiro Moura
            </h1>

            <div style={{
                display: 'inline-block',
                padding: '0.25rem 0.75rem',
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary-dark)',
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: '600',
                marginBottom: '1rem'
            }}>
                CRP: 11/2265
            </div>

            <p style={{
                color: 'var(--text-secondary)',
                fontSize: '1rem',
                maxWidth: '400px',
                margin: '0 auto',
                lineHeight: '1.5'
            }}>
                Psicologia Clínica. Agende sua sessão online ou presencial de forma simples e segura.
            </p>
        </header>
    );
};

export default Header;
