import React, { useState } from 'react';

const PaymentStep = ({ bookingData, onBack }) => {
    const [copied, setCopied] = useState(false);
    const pixKey = "54330305000190";

    const handleCopyPix = () => {
        navigator.clipboard.writeText(pixKey);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleWhatsApp = () => {
        const message = `Olá! Realizei o agendamento para ${bookingData.date} às ${bookingData.time}. Segue o comprovante de pagamento.`;
        const url = `https://wa.me/5585999999999?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    return (
        <div className="step-container fade-in">
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{
                    fontSize: '3rem',
                    marginBottom: '1rem',
                    color: 'var(--primary)'
                }}>
                    🎉
                </div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Agendamento Recebido!</h2>
                <p style={{ color: 'var(--text-secondary)' }}>
                    Para confirmar, realize o pagamento da sessão.
                </p>
            </div>

            <div style={{
                backgroundColor: 'var(--primary-light)',
                padding: '1.5rem',
                borderRadius: 'var(--radius-md)',
                marginBottom: '2rem',
                textAlign: 'center',
                border: '1px solid var(--secondary)'
            }}>
                <p style={{ fontWeight: 'bold', color: 'var(--primary-dark)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                    Valor da primeira consulta: R$ 50,00
                </p>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-main)' }}>
                    Pode ser pago metade antes e metade depois da sessão com pix.
                </p>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Opção 1: PIX (Mais rápido)</h3>
                <div style={{
                    border: '1px solid var(--border-color)',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1rem'
                }}>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Chave PIX (CNPJ):</p>
                    <div style={{
                        backgroundColor: '#f1f5f9',
                        padding: '0.75rem 1rem',
                        borderRadius: '8px',
                        fontFamily: 'monospace',
                        fontSize: '1.1rem',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        width: '100%',
                        justifyContent: 'center',
                        wordBreak: 'break-all'
                    }}>
                        {pixKey}
                    </div>
                    <button
                        onClick={handleCopyPix}
                        style={{
                            fontSize: '0.9rem',
                            padding: '0.5rem 1rem',
                            backgroundColor: copied ? 'var(--primary-dark)' : 'var(--primary)'
                        }}
                    >
                        {copied ? 'Copiado!' : 'Copiar Chave PIX'}
                    </button>
                </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Opção 2: Cartão de Crédito</h3>
                <a
                    href="https://link-do-pagamento.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
                >
                    <button style={{
                        width: '100%',
                        backgroundColor: 'var(--text-main)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        Pagar com Cartão
                        <span style={{ fontSize: '1.2rem' }}>💳</span>
                    </button>
                </a>
            </div>

            <div style={{
                textAlign: 'center',
                fontSize: '0.9rem',
                marginTop: '2rem'
            }}>
                <p style={{
                    marginBottom: '1rem',
                    color: '#EF4444', /* Red color as requested */
                    fontWeight: 'bold',
                    fontSize: '1rem'
                }}>
                    Após o pagamento, envie o comprovante pelo WhatsApp.
                </p>

                <button
                    onClick={() => window.location.reload()}
                    style={{
                        marginTop: '1rem',
                        backgroundColor: 'transparent',
                        color: 'var(--text-main)',
                        textDecoration: 'underline',
                        padding: 0
                    }}
                >
                    Voltar ao início
                </button>
            </div>
        </div>
    );
};

export default PaymentStep;
