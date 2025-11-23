import React, { useState } from 'react';

const FormStep = ({ onSubmit, onBack, isSubmitting }) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const inputStyle = {
        width: '100%',
        padding: '0.8rem',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-color)',
        fontSize: '1rem',
        marginBottom: '1.5rem',
        transition: 'border-color 0.2s',
        outline: 'none'
    };

    return (
        <div className="step-container fade-in">
            <h2 style={{
                textAlign: 'center',
                marginBottom: '1.5rem',
                fontSize: '1.25rem'
            }}>
                Seus dados
            </h2>

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '0.5rem' }}>
                    <label style={{
                        display: 'block',
                        marginBottom: '0.5rem',
                        fontSize: '0.9rem',
                        fontWeight: '500',
                        color: 'var(--text-secondary)'
                    }}>
                        Nome Completo
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Ex: Maria Silva"
                        style={inputStyle}
                        onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                        onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                    />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label style={{
                        display: 'block',
                        marginBottom: '0.5rem',
                        fontSize: '0.9rem',
                        fontWeight: '500',
                        color: 'var(--text-secondary)'
                    }}>
                        Telefone / WhatsApp
                    </label>
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="(11) 99999-9999"
                        style={inputStyle}
                        onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                        onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                    />
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button
                        type="button"
                        onClick={onBack}
                        style={{
                            backgroundColor: 'transparent',
                            color: 'var(--text-secondary)',
                            border: '1px solid var(--border-color)',
                            flex: 1
                        }}
                    >
                        Voltar
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        style={{ flex: 1 }}
                    >
                        {isSubmitting ? 'Enviando...' : 'Confirmar Agendamento'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default FormStep;
