// src/components/ServiceCard.jsx
import React from 'react';

const ServiceCard = ({ title, subtitle, Icon, gradient, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="group relative rounded-2xl p-4 md:p-6 text-center text-white cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl"
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
        e.currentTarget.style.transform = 'translateY(-10px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div className={`w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r ${gradient} rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4 transition-transform duration-300 group-hover:scale-110`}>
        <Icon size={20} className="text-white md:w-6 md:h-6" />
      </div>
      <h3 className="text-sm md:text-lg font-semibold mb-1 md:mb-2">{title}</h3>
      <p className="text-white text-xs md:text-sm" style={{ opacity: 0.8 }}>
        {subtitle}
      </p>
    </div>
  );
};

export default ServiceCard;
