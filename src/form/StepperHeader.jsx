// StepperHeader.jsx (Plain Style Only - No Tailwind or Bootstrap)
import React from 'react';
import { useLocation } from 'react-router-dom';

const steps = [
  { label: 'टप्पा 1', path: '/registration' },
  { label: 'टप्पा 2', path: '/registration/documents' },
  { label: 'टप्पा 3', path: '/registration/review' },
];

const StepperHeader = () => {
  const { pathname } = useLocation();
  const currentIndex = steps.findIndex((step) => pathname.startsWith(step.path));

  return (
    <div style={{ textAlign: 'center', marginBottom: '24px' }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
        {steps.map((step, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                padding: '6px 16px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: 'bold',
                border: '1px solid',
                backgroundColor: index === currentIndex ? '#2563eb' : '#e5e7eb',
                color: index === currentIndex ? 'white' : '#1f2937',
                borderColor: index === currentIndex ? '#2563eb' : '#d1d5db',
              }}
            >
              {step.label}
            </div>
            {index < steps.length - 1 && <span style={{ color: '#9ca3af' }}>→</span>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepperHeader;