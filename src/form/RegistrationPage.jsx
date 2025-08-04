import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import StepperHeader from './StepperHeader';
import StepOne from './StepOne';
import StepTwo from './StepTwo';
import StepThree from './StepThree';


const RegistrationPage = () => {
  const [formData, setFormData] = useState({});

  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-xl p-4">
          {/* <StepperHeader /> */}
          <Routes>
            <Route path="/" element={<StepOne formData={formData} setFormData={setFormData} />} />
            <Route path="/documents" element={<StepTwo formData={formData} setFormData={setFormData} />} />
            <Route path="/review" element={<StepThree formData={formData} />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default RegistrationPage;