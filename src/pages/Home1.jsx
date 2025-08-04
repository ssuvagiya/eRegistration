import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  FileText, 
  CheckCircle, 
  MessageCircle, 
  Phone,
  Menu,
  X,
  Users,
  Clock,
  CheckSquare
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EGovernanceHomepage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [animatedStats, setAnimatedStats] = useState({
    received: 0,
    resolved: 0,
    pending: 0
  });
  const Navigate = useNavigate()

  const services = [
    {
      id: 1,
      title: 'ई-लोकशाही?',
      subtitle: 'विभागाची माहिती',
      icon: Building2,
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      id: 2,
      title: 'तक्रार नोंद',
      subtitle: 'ऑनलाइन तक्रार',
      icon: FileText,
      gradient: 'from-green-500 to-teal-600'
    },
    {
      id: 3,
      title: 'स्थिती तपासा',
      subtitle: 'अर्जाची स्थिती',
      icon: CheckCircle,
      gradient: 'from-orange-500 to-red-600'
    },
    {
      id: 4,
      title: 'अभिप्राय',
      subtitle: 'तुमचे मत',
      icon: MessageCircle,
      gradient: 'from-purple-500 to-pink-600'
    },
    {
      id: 5,
      title: 'संपर्क',
      subtitle: 'कार्यालयीन माहिती',
      icon: Phone,
      gradient: 'from-indigo-500 to-blue-600'
    }
  ];

  const stats = [
    {
      label: 'प्राप्त तक्रारी',
      value: 45,
      key: 'received',
      icon: Users,
      color: 'text-blue-400'
    },
    {
      label: 'निवारण झालेल्या तक्रारी',
      value: 8,
      key: 'resolved',
      icon: CheckSquare,
      color: 'text-green-400'
    },
    {
      label: 'प्रतिबंधित तक्रारी',
      value: 37,
      key: 'pending',
      icon: Clock,
      color: 'text-orange-400'
    }
  ];

  useEffect(() => {
    const animateStats = () => {
      stats.forEach(stat => {
        let current = 0;
        const increment = Math.ceil(stat.value / 50);
        const timer = setInterval(() => {
          current += increment;
          if (current >= stat.value) {
            current = stat.value;
            clearInterval(timer);
          }
          setAnimatedStats(prev => ({ ...prev, [stat.key]: current }));
        }, 50);
      });
    };

    const timeout = setTimeout(animateStats, 500);
    return () => clearTimeout(timeout);
  }, []);

  const handleServiceClick = (service) => {
    // alert(`${service.title} सेवा लवकरच उपलब्ध होईल!`);
    Navigate("/form")
  };

  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      {/* Floating Background Elements
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-1/4 left-1/6 w-32 h-32 rounded-full animate-pulse"
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
        ></div>
        <div 
          className="absolute top-3/4 right-1/6 w-24 h-24 rounded-full animate-pulse"
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', animationDelay: '1s' }}
        ></div>
        <div 
          className="absolute bottom-1/4 left-1/4 w-16 h-16 rounded-full animate-pulse"
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', animationDelay: '2s' }}
        ></div>
      </div> */}

      {/* Header */}
      <header 
        className="relative z-10 border-b"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderBottomColor: 'rgba(255, 255, 255, 0.2)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl"
                style={{ background: 'linear-gradient(45deg, #ff6b6b, #ee5a24)' }}
              >
                ई
              </div>
              <div>
                <h1 className="text-white text-xl font-bold">ई-लोकशाही</h1>
                <p className="text-white text-sm" style={{ opacity: 0.8 }}> जिल्हाधिकारी अहिल्यानगर</p>
              </div>
            </div>
            
            {/* Desktop Login Button */}
            <div className="hidden md:block">
              <button 
                className="text-white px-6 py-2 rounded-full border transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  backdropFilter: 'blur(5px)'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.3)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
                onClick={()=> {Navigate("/login")}}
              >
                लॉगिन
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div 
            className="md:hidden border-t"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              borderTopColor: 'rgba(255, 255, 255, 0.2)'
            }}
          >
            <div className="px-4 py-2">
              <button 
                className="w-full text-white px-6 py-2 rounded-full border transition-all duration-300"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  borderColor: 'rgba(255, 255, 255, 0.3)'
                }}
              >
                लॉगिन
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* <div className="text-center mb-16">
          <h4 
            className="text-xl md:text-l font-bold text-white mb-4"
            style={{
              background: 'linear-gradient(45deg, #fff, #f8f9fa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
            }}
          >
           
          </h4> */}
          {/* <p className="text-xl text-white mb-12" style={{ opacity: 0.9 }}>
            आधुनिक प्रशासनाचे डिजिटल मार्ग
          </p> */}
        {/* </div> */}

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 mb-16">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                onClick={() => handleServiceClick(service)}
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
                <div 
                  className={`relative z-10 w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r ${service.gradient} rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4 transition-transform duration-300 group-hover:scale-110`}
                >
                  <IconComponent size={20} className="text-white md:w-6 md:h-6" />
                </div>
                
                <h3 className="text-sm md:text-lg font-semibold mb-1 md:mb-2">{service.title}</h3>
                <p className="text-white text-xs md:text-sm" style={{ opacity: 0.8 }}>
                  {service.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* Statistics Section */}
        <div 
          className="rounded-2xl p-6 md:p-8 border"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.1)',
            backdropFilter: 'blur(5px)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <div className="grid grid-cols-3 gap-4 md:gap-8">
            {stats.map((stat) => {
              const IconComponent = stat.icon;
              return (
                <div key={stat.key} className="text-center">
                  <div className="flex items-center justify-center mb-2 md:mb-4">
                    <div 
                      className="w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center mr-2 md:mr-3"
                      style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                    >
                      <IconComponent size={16} className={`${stat.color} md:w-6 md:h-6`} />
                    </div>
                  </div>
                  <div 
                    className="text-2xl md:text-4xl font-bold mb-1 md:mb-2"
                    style={{
                      background: 'linear-gradient(45deg, #ff6b6b, #ee5a24)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text'
                    }}
                  >
                    {animatedStats[stat.key]}
                  </div>
                  <div className="text-white text-sm md:text-lg" style={{ opacity: 0.9 }}>
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer 
        className="relative z-10 border-t mt-16"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.2)',
          backdropFilter: 'blur(10px)',
          borderTopColor: 'rgba(255, 255, 255, 0.1)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-white" style={{ opacity: 0.8 }}>
            <p className="mb-2">सदर प्रणाली जिल्हाधिकारी कार्यालय अहिल्यानगर यांनी पुरविलेल्या माहिती व निर्देशानुसार व्हीसा आयनेट यांनी विकसित केले आहे..</p>
            <p className="mb-4">अहिल्यानगर जिल्हाधिकारी कार्यालय अहिल्यानगर द्वारा संचालित | ©2025 | सर्वाधिकार सुरक्षित</p>
            <div className="text-sm text-white" style={{ opacity: 0.6 }}>
              <p>Developed by Inside Infotech Solutions |  वर्जन 2.1</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EGovernanceHomepage;