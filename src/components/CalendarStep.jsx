import React, { useState } from 'react';

const CalendarStep = ({ selectedDate, onDateSelect, onNext, config }) => {
    const today = new Date();
    // State for the currently displayed month/year
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [currentYear, setCurrentYear] = useState(today.getFullYear());

    // Helper to get month name
    const getMonthName = (monthIndex) => {
        const date = new Date(currentYear, monthIndex, 1);
        return date.toLocaleString('default', { month: 'long' });
    };

    // Helper to get days in month
    const getDaysInMonth = (month, year) => {
        return new Date(year, month + 1, 0).getDate();
    };

    // Helper to get day of week for the 1st of the month (0-6)
    const getFirstDayOfMonth = (month, year) => {
        return new Date(year, month, 1).getDay();
    };

    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);

    // Create array for empty slots before the 1st
    const emptySlots = Array.from({ length: firstDay }, (_, i) => i);
    // Create array for actual days
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    const handlePrevMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    const handleNextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    // Check if we can go back (don't allow going before current month)
    const canGoBack = currentYear > today.getFullYear() ||
        (currentYear === today.getFullYear() && currentMonth > today.getMonth());

    const isDateDisabled = (day) => {
        // Create date object for the day being rendered
        const dateToCheck = new Date(currentYear, currentMonth, day);
        const dayOfWeek = dateToCheck.getDay();

        // Format YYYY-MM-DD for comparison with blockedDates
        const dateString = dateToCheck.toISOString().split('T')[0];

        // Reset hours to compare just dates
        dateToCheck.setHours(0, 0, 0, 0);
        const todayReset = new Date(today);
        todayReset.setHours(0, 0, 0, 0);

        // 1. Block past dates
        if (dateToCheck < todayReset) return true;

        // 2. Check if there are time slots for this day of week
        if (config && config.schedules) {
            const slotsForDay = config.schedules[dayOfWeek] || [];
            if (slotsForDay.length === 0) return true;
        }

        // 3. Block specific dates
        if (config && config.blockedDates && config.blockedDates.includes(dateString)) return true;

        return false;
    };

    const handleDayClick = (day) => {
        const date = new Date(currentYear, currentMonth, day);
        const formattedDate = date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
        onDateSelect(formattedDate);
    };

    return (
        <div className="step-container fade-in">
            <h2 style={{
                textAlign: 'center',
                marginBottom: '1.5rem',
                fontSize: '1.25rem'
            }}>
                Escolha uma data
            </h2>

            <div style={{
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '1.5rem',
                backgroundColor: '#fff',
                marginBottom: '2rem'
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1.5rem'
                }}>
                    <button
                        onClick={handlePrevMonth}
                        disabled={!canGoBack}
                        style={{
                            background: 'transparent',
                            color: canGoBack ? 'var(--primary)' : 'var(--text-secondary)',
                            padding: '0.5rem',
                            cursor: canGoBack ? 'pointer' : 'not-allowed',
                            opacity: canGoBack ? 1 : 0.3
                        }}
                    >
                        ◀
                    </button>

                    <div style={{
                        fontWeight: 'bold',
                        fontSize: '1.1rem',
                        textTransform: 'capitalize',
                        color: 'var(--primary-dark)'
                    }}>
                        {getMonthName(currentMonth)} {currentYear}
                    </div>

                    <button
                        onClick={handleNextMonth}
                        style={{
                            background: 'transparent',
                            color: 'var(--primary)',
                            padding: '0.5rem'
                        }}
                    >
                        ▶
                    </button>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(7, 1fr)',
                    gap: '0.5rem',
                    textAlign: 'center'
                }}>
                    {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(day => (
                        <div key={day} style={{
                            fontSize: '0.8rem',
                            color: 'var(--text-secondary)',
                            fontWeight: '600',
                            marginBottom: '0.5rem'
                        }}>
                            {day}
                        </div>
                    ))}

                    {emptySlots.map(slot => (
                        <div key={`empty-${slot}`} />
                    ))}

                    {days.map(day => {
                        const isDisabled = isDateDisabled(day);
                        const thisDate = new Date(currentYear, currentMonth, day);
                        const thisDateString = thisDate.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
                        const isSelected = selectedDate === thisDateString;

                        return (
                            <button
                                key={day}
                                onClick={() => !isDisabled && handleDayClick(day)}
                                disabled={isDisabled}
                                style={{
                                    padding: '0.5rem',
                                    borderRadius: '50%',
                                    backgroundColor: isSelected ? 'var(--primary)' : 'transparent',
                                    color: isSelected ? 'white' : (isDisabled ? '#ccc' : 'var(--text-main)'),
                                    border: 'none',
                                    cursor: isDisabled ? 'not-allowed' : 'pointer',
                                    width: '40px',
                                    height: '40px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto',
                                    transition: 'all 0.2s',
                                    fontWeight: isSelected ? '600' : '400',
                                    opacity: isDisabled ? 0.5 : 1
                                }}
                                onMouseOver={(e) => {
                                    if (!isSelected && !isDisabled) e.currentTarget.style.backgroundColor = 'var(--primary-light)';
                                }}
                                onMouseOut={(e) => {
                                    if (!isSelected && !isDisabled) e.currentTarget.style.backgroundColor = 'transparent';
                                }}
                            >
                                {day}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div style={{ textAlign: 'center' }}>
                <button
                    onClick={onNext}
                    disabled={!selectedDate}
                    style={{ width: '100%' }}
                >
                    Continuar
                </button>
            </div>
        </div>
    );
};

export default CalendarStep;
