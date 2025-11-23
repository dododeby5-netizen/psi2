import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CalendarStep from './components/CalendarStep';
import TimeStep from './components/TimeStep';
import FormStep from './components/FormStep';
import PaymentStep from './components/PaymentStep';
import AdminLogin from './components/AdminLogin';
import AdminPanel from './components/AdminPanel';
import { submitBooking } from './services/googleSheets';

const STEPS = [
  { label: 'Data', id: 0 },
  { label: 'Horário', id: 1 },
  { label: 'Seus Dados', id: 2 },
  { label: 'Pagamento', id: 3 }
];

function App() {
  const [step, setStep] = useState(0);
  const [bookingData, setBookingData] = useState({
    date: null,
    time: null,
    name: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Admin State
  const [adminMode, setAdminMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Configuration State (Default values)
  const [config, setConfig] = useState({
    // New structure: map day index (0-6) to array of time slots
    schedules: {
      0: [], // Sunday
      1: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'], // Monday
      2: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'], // Tuesday
      3: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'], // Wednesday
      4: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'], // Thursday
      5: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'], // Friday
      6: []  // Saturday
    },
    blockedDates: []
  });

  // Load config from localStorage on mount
  useEffect(() => {
    const savedConfig = localStorage.getItem('psiSiteConfig');
    if (savedConfig) {
      const parsed = JSON.parse(savedConfig);
      // Migration: if old config has timeSlots but no schedules, convert it
      if (parsed.timeSlots && !parsed.schedules) {
        const newSchedules = {};
        for (let i = 0; i <= 6; i++) {
          newSchedules[i] = parsed.timeSlots;
        }
        parsed.schedules = newSchedules;
        delete parsed.timeSlots;
      }
      setConfig(parsed);
    }
  }, []);

  const handleSaveConfig = (newConfig) => {
    setConfig(newConfig);
    localStorage.setItem('psiSiteConfig', JSON.stringify(newConfig));
  };

  const handleDateSelect = (date) => {
    setBookingData({ ...bookingData, date });
  };

  const handleTimeSelect = (time) => {
    setBookingData({ ...bookingData, time });
  };

  const handleFormSubmit = async (formData) => {
    setIsSubmitting(true);
    const finalData = { ...bookingData, ...formData };
    setBookingData(finalData);

    try {
      await submitBooking(finalData);
      setStep(3); // Go to Payment
    } catch (error) {
      alert("Houve um erro ao enviar o agendamento. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    if (adminMode) {
      if (isAuthenticated) {
        return (
          <AdminPanel
            config={config}
            onSave={handleSaveConfig}
            onLogout={() => {
              setIsAuthenticated(false);
              setAdminMode(false);
            }}
          />
        );
      }
      return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
    }

    switch (step) {
      case 0:
        return (
          <CalendarStep
            selectedDate={bookingData.date}
            onDateSelect={handleDateSelect}
            onNext={() => setStep(1)}
            config={config}
          />
        );
      case 1:
        return (
          <TimeStep
            selectedTime={bookingData.time}
            selectedDate={bookingData.date} // Pass the selected date
            onTimeSelect={handleTimeSelect}
            onNext={() => setStep(2)}
            onBack={() => setStep(0)}
            config={config}
          />
        );
      case 2:
        return (
          <FormStep
            onSubmit={handleFormSubmit}
            onBack={() => setStep(1)}
            isSubmitting={isSubmitting}
          />
        );
      case 3:
        return (
          <PaymentStep
            bookingData={bookingData}
            onBack={() => setStep(0)}
          />
        );
      default:
        return null;
    }
  };

  // Calculate progress percentage
  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="app-container">
      {!adminMode && <Header />}

      {/* Visual Stepper (only show if not in admin mode and not payment step) */}
      {!adminMode && step < 3 && (
        <div className="card fade-in" style={{ marginTop: '2rem', marginBottom: '0' }}>
          <div style={{ marginBottom: '1rem' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '0.5rem',
              color: 'var(--text-secondary)',
              fontSize: '0.85rem',
              fontWeight: '500'
            }}>
              <span>Passo {step + 1} de {STEPS.length}</span>
              <span>{STEPS[step].label}</span>
            </div>
            <div style={{
              height: '6px',
              backgroundColor: 'var(--primary-light)',
              borderRadius: '3px',
              overflow: 'hidden'
            }}>
              <div style={{
                height: '100%',
                width: `${progress}%`,
                backgroundColor: 'var(--primary)',
                transition: 'width 0.3s ease'
              }} />
            </div>
          </div>
        </div>
      )}

      <main className="card" style={{ marginTop: (!adminMode && step < 3) ? '1rem' : '2rem' }}>
        {renderStep()}
      </main>

      <footer style={{
        textAlign: 'center',
        marginTop: '2rem',
        color: 'var(--text-secondary)',
        fontSize: '0.8rem'
      }}>
        <p>&copy; {new Date().getFullYear()} Psi. Maria Vitoria Ribeiro Moura</p>
        <button
          onClick={() => setAdminMode(!adminMode)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-secondary)',
            fontSize: '0.7rem',
            cursor: 'pointer',
            opacity: 0.5,
            marginTop: '1rem'
          }}
        >
          {adminMode ? 'Voltar ao Site' : 'Área Administrativa'}
        </button>
      </footer>
    </div>
  );
}

export default App;
