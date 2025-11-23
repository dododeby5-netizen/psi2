import React from 'react';

const TimeStep = ({ selectedTime, selectedDate, onTimeSelect, onNext, onBack, config }) => {
    let timeSlots = [];
    let formattedDateDisplay = "";

    if (selectedDate && config?.schedules) {
        try {
            // selectedDate comes as "23 de novembro"
            const currentYear = new Date().getFullYear();
            const [dayStr, , monthStr] = selectedDate.split(' ');

            const months = {
                'janeiro': 0, 'fevereiro': 1, 'março': 2, 'abril': 3, 'maio': 4, 'junho': 5,
                'julho': 6, 'agosto': 7, 'setembro': 8, 'outubro': 9, 'novembro': 10, 'dezembro': 11
            };

            const monthIndex = months[monthStr.toLowerCase()];
            const day = parseInt(dayStr);

            const dateObj = new Date(currentYear, monthIndex, day);
            const dayOfWeek = dateObj.getDay(); // 0-6

            timeSlots = config.schedules[dayOfWeek] || [];
            formattedDateDisplay = selectedDate;

        } catch (e) {
            console.error("Error parsing date:", e);
            timeSlots = [];
            formattedDateDisplay = selectedDate;
        }
    } else {
        timeSlots = [];
    }

    return (
        <div className="step-container fade-in">
            <h2 style={{
                textAlign: 'center',
                marginBottom: '1.5rem',
                fontSize: '1.25rem'
            }}>
                Horários para {formattedDateDisplay}
            </h2>

            {timeSlots.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                    <p>Nenhum horário disponível para este dia.</p>
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))',
                    gap: '1rem',
                    marginBottom: '2rem'
                }}>
                    {timeSlots.map(time => {
                        const isSelected = selectedTime === time;
                        return (
                            <button
                                key={time}
                                onClick={() => onTimeSelect(time)}
                                style={{
                                    padding: '0.75rem',
                                    backgroundColor: isSelected ? 'var(--primary)' : 'white',
                                    color: isSelected ? 'white' : 'var(--text-main)',
                                    border: isSelected ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                                    borderRadius: 'var(--radius-md)',
                                    cursor: 'pointer',
                                    fontWeight: '500',
                                    transition: 'all 0.2s',
                                    boxShadow: isSelected ? 'var(--shadow-md)' : 'none'
                                }}
                                onMouseOver={(e) => {
                                    if (!isSelected) {
                                        e.currentTarget.style.borderColor = 'var(--primary)';
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                    }
                                }}
                                onMouseOut={(e) => {
                                    if (!isSelected) {
                                        e.currentTarget.style.borderColor = 'var(--border-color)';
                                        e.currentTarget.style.transform = 'none';
                                    }
                                }}
                            >
                                {time}
                            </button>
                        );
                    })}
                </div>
            )}

            <div style={{ display: 'flex', gap: '1rem' }}>
                <button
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
                    onClick={onNext}
                    disabled={!selectedTime}
                    style={{ flex: 1 }}
                >
                    Continuar
                </button>
            </div>
        </div>
    );
};

export default TimeStep;
