import { useEffect, useRef, useState } from 'react';
import { Wrench, Shield, Clock, Phone } from 'lucide-react';

const services = [
  {
    id: 1,
    title: "Fire Extinguisher Installation",
    description: "Professional installation of fire extinguishers in strategic locations throughout your premises.",
    icon: Shield
  },
  {
    id: 2,
    title: "Fire Alarm Systems",
    description: "Installation and configuration of smoke detectors, heat sensors, and alarm systems.",
    icon: Phone
  },
  {
    id: 3,
    title: "Fire Hose Reels",
    description: "Supply and installation of fire hose reels and hydrant systems for commercial buildings.",
    icon: Wrench
  },
  {
    id: 4,
    title: "Emergency Lighting",
    description: "Installation of emergency exit signs and backup lighting systems for safe evacuation.",
    icon: Clock
  }
];

const processSteps = [
  {
    step: "01",
    title: "Site Assessment",
    description: "We visit your premises to assess fire risks and determine optimal equipment placement."
  },
  {
    step: "02",
    title: "Custom Solution",
    description: "We design a tailored fire safety system that meets your specific needs and budget."
  },
  {
    step: "03",
    title: "Professional Installation",
    description: "Our certified technicians install all equipment to the highest standards."
  },
  {
    step: "04",
    title: "Training & Handover",
    description: "We train your staff on equipment use and provide full documentation."
  }
];

const Installation = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="installation"
      ref={sectionRef}
      className="py-24 md:py-32 bg-white"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-[60px]">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className={`inline-block mb-4 text-sm tracking-[0.2em] text-[#1e3a5f] font-medium uppercase transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            INSTALLATION SERVICES
          </span>
          <h2
            className={`font-serif text-4xl md:text-5xl text-black mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            Professional Installation
          </h2>
          <p
            className={`max-w-2xl mx-auto text-[#696969] text-lg transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            From assessment to installation and training, we provide end-to-end fire safety 
            solutions for homes, schools, and businesses across Kenya.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Image */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            <div className="h-[500px] overflow-hidden">
              <img
                src="/images/installation-kenya.jpeg"
                alt="Fire extinguisher installation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Services List */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            <h3 className="font-serif text-2xl text-black mb-6">Our Installation Services</h3>
            <div className="space-y-6">
              {services.map((service) => {
                const IconComponent = service.icon;
                return (
                  <div key={service.id} className="flex gap-4 p-4 bg-[#fafafa] hover:bg-[#f0f0f0] transition-colors">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#1e3a5f] flex items-center justify-center">
                      <IconComponent size={24} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg text-black mb-1">{service.title}</h4>
                      <p className="text-[#696969] text-sm">{service.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 p-6 bg-[#1e3a5f] text-white">
              <div className="flex items-center gap-3 mb-3">
                <Phone size={20} />
                <span className="font-medium">Need Emergency Installation?</span>
              </div>
              <p className="text-white/80 text-sm mb-4">
                We offer 24/7 emergency installation services for urgent fire safety needs.
              </p>
              <a
                href="tel:0720587235"
                className="inline-flex items-center gap-2 text-white font-medium hover:underline"
              >
                Call: 0720 587 235
              </a>
            </div>
          </div>
        </div>

        {/* Process Steps */}
        <div className="mb-16">
          <h3
            className={`font-serif text-2xl text-black text-center mb-12 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '1000ms' }}
          >
            Our Installation Process
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div
                key={step.step}
                className={`relative p-6 bg-[#fafafa] transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${1200 + index * 100}ms` }}
              >
                <div className="font-serif text-5xl text-[#1e3a5f]/20 mb-4">{step.step}</div>
                <h4 className="font-serif text-lg text-black mb-2">{step.title}</h4>
                <p className="text-[#696969] text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          className={`text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '1600ms' }}
        >
          <a
            href="https://wa.link/dfenmt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#25D366] text-white font-light tracking-wide btn-hover"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Request Free Site Assessment
          </a>
        </div>
      </div>
    </section>
  );
};

export default Installation;
