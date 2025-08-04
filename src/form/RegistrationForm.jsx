// Multi-Step Marathi Registration Form with Toast and File Preview
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Toaster, toast } from 'react-hot-toast';

const steps = ['मूलभूत माहिती', 'पत्ता माहिती', 'दस्तऐवज अपलोड'];

const RegistrationForm = () => {
  const [step, setStep] = useState(0);
  const [filePreview, setFilePreview] = useState(null);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const nextStep = () => setStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 0));

  const onSubmit = (data) => {
    console.log('Final Form Data:', data);
    toast.success('फॉर्म यशस्वीरित्या सबमिट झाला!');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFilePreview(file?.name || null);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-8">
      <Toaster />
      <h1 className="text-2xl font-bold text-center text-blue-700 mb-4">{steps[step]}</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        {step === 0 && (
          <div className="space-y-4">
            <div>
              <label>संस्थेचे नाव *</label>
              <input {...register('entityName', { required: true })} className="input" />
              {errors.entityName && <p className="text-red-500 text-sm">हे आवश्यक आहे</p>}
            </div>
            <div>
              <label>नाव *</label>
              <input {...register('firstName', { required: true })} className="input" />
              {errors.firstName && <p className="text-red-500 text-sm">हे आवश्यक आहे</p>}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label>राज्य *</label>
              <input defaultValue="महाराष्ट्र" {...register('state', { required: true })} className="input" />
            </div>
            <div>
              <label>पत्ता *</label>
              <input {...register('address', { required: true })} className="input" />
              {errors.address && <p className="text-red-500 text-sm">हे आवश्यक आहे</p>}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label>ओळखपत्र अपलोड करा (PDF)</label>
              <input
                type="file"
                {...register('idProof', { required: true })}
                accept=".pdf"
                onChange={handleFileChange}
                className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              {filePreview && <p className="text-sm mt-2 text-green-600">निवडलेले फाइल: {filePreview}</p>}
              {errors.idProof && <p className="text-red-500 text-sm">फाइल आवश्यक आहे</p>}
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-between">
          {step > 0 && (
            <button type="button" onClick={prevStep} className="bg-gray-300 px-4 py-2 rounded">
              मागे
            </button>
          )}
          {step < steps.length - 1 ? (
            <button type="button" onClick={nextStep} className="bg-blue-600 text-white px-4 py-2 rounded">
              पुढे
            </button>
          ) : (
            <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded">
              सबमिट करा
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default RegistrationForm;
