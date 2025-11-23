import React, { useState, useEffect } from 'react';

const AdminPanel = ({ config, onSave, onLogout }) => {
    const [localConfig, setLocalConfig] = useState(config);
    const [newBlockedDate, setNewBlockedDate] = useState('');
    const [selectedDay, setSelectedDay] = useState(1); // Default to Monday

    useEffect(() => {
        setLocalConfig(config);
    }, [config]);

    // Helper to get slots for current day safely
    const getCurrentSlots = () => {
        if (!localConfig.schedules) return [];
        return localConfig.schedules[selectedDay] || [];
    };

    const handleTimeSlotsChange = (e) => {
        // Split by comma or newline and clean up
        const slots = e.target.value.split(/[\n,]/).map(s => s.trim()).filter(s => s);

        setLocalConfig({
            ...localConfig,
            schedules: {
                ...localConfig.schedules,
                [selectedDay]: slots
            }
        });
    };

    const handleAddBlockedDate = () => {
        if (!newBlockedDate) return;
        const currentBlocked = localConfig.blockedDates || [];
        if (!currentBlocked.includes(newBlockedDate)) {
            setLocalConfig({
                ...localConfig,
                blockedDates: [...currentBlocked, newBlockedDate].sort()
            });
        }
        setNewBlockedDate('');
    };

    const handleRemoveBlockedDate = (dateToRemove) => {
        setLocalConfig({
            ...localConfig,
            blockedDates: localConfig.blockedDates.filter(d => d !== dateToRemove)
        });
    };

    const handleSave = () => {
        onSave(localConfig);
        alert('Configurações salvas com sucesso!');
    };

    const weekDays = [
        { id: 0, label: 'Domingo' },
        { id: 1, label: 'Segunda' },
        { id: 2, label: 'Terça' },
        { id: 3, label: 'Quarta' },
        { id: 4, label: 'Quinta' },
        { id: 5, label: 'Sexta' },
        { id: 6, label: 'Sábado' },
    ];

    return (
        <div className="step-container fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Configurações</h2>
                <button
                    onClick={onLogout}
                    style={{
                        backgroundColor: 'transparent',
                        color: 'var(--text-secondary)',
                        padding: '0.5rem',
                        fontSize: '0.9rem'
                    }}
                >
                    Sair
                </button>
            </div>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Horários por Dia da Semana</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    Selecione um dia para editar os horários disponíveis.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    {weekDays.map(day => (
                        <button
                            key={day.id}
                            onClick={() => setSelectedDay(day.id)}
                            style={{
                                backgroundColor: selectedDay === day.id ? 'var(--primary)' : 'transparent',
                                color: selectedDay === day.id ? 'white' : 'var(--text-main)',
                                border: '1px solid var(--border-color)',
                                padding: '0.5rem 1rem',
                                fontSize: '0.9rem'
                            }}
                        >
                            {day.label}
                        </button>
                    ))}
                </div>

                <div style={{
                    backgroundColor: 'var(--primary-light)',
                    padding: '1rem',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '0.5rem'
                }}>
                    <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>
                        Editando: {weekDays.find(d => d.id === selectedDay)?.label}
                    </h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                        Separe os horários por vírgula ou nova linha (ex: 09:00, 10:00).
                        Deixe em branco para não atender neste dia.
                    </p>
                    <textarea
                        value={getCurrentSlots().join('\n')}
                        onChange={handleTimeSlotsChange}
                        style={{
                            width: '100%',
                            height: '150px',
                            padding: '0.8rem',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-color)',
                            fontFamily: 'monospace',
                            backgroundColor: 'white'
                        }}
                    />
                </div>
            </div>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Integração Google Sheets</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    Cole aqui o URL do seu Web App do Google Apps Script para receber os agendamentos.
                </p>
                <input
                    type="text"
                    value={localConfig.scriptUrl || ''}
                    onChange={(e) => setLocalConfig({ ...localConfig, scriptUrl: e.target.value })}
                    placeholder="https://script.google.com/macros/s/..."
                    style={{
                        width: '100%',
                        padding: '0.8rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-color)',
                        fontSize: '0.9rem'
                    }}
                />
            </div>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Bloquear Datas (Feriados/Folgas)</h3>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                    <input
                        type="date"
                        value={newBlockedDate}
                        onChange={(e) => setNewBlockedDate(e.target.value)}
                        style={{
                            padding: '0.5rem',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-color)'
                        }}
                    />
                    <button onClick={handleAddBlockedDate}>Bloquear</button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {localConfig.blockedDates?.map(date => (
                        <div
                            key={date}
                            style={{
                                backgroundColor: '#fee2e2',
                                color: '#991b1b',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '20px',
                                fontSize: '0.9rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            {new Date(date + 'T12:00:00').toLocaleDateString('pt-BR')}
                            <span
                                onClick={() => handleRemoveBlockedDate(date)}
                                style={{ cursor: 'pointer', fontWeight: 'bold' }}
                            >
                                ×
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ textAlign: 'center' }}>
                <button
                    onClick={handleSave}
                    style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
                >
                    Salvar Alterações
                </button>
                <button
                    onClick={() => window.location.reload()}
                    style={{
                        marginTop: '1rem',
                        backgroundColor: 'transparent',
                        color: 'var(--text-main)',
                        textDecoration: 'underline'
                    }}
                >
                    Voltar ao Site
                </button>
            </div>
        </div>
    );
};

export default AdminPanel;
