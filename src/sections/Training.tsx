import { useEffect, useRef, useState } from 'react';
import { Check, Users, GraduationCap, Flame } from 'lucide-react';

const trainingPrograms = [
  {
    id: 1,
    title: "Adult Fire Safety Training",
    description: "Comprehensive fire safety training for adults including fire prevention, evacuation procedures, and hands-on extinguisher practice.",
    features: [
      "Fire prevention strategies",
      "Emergency evacuation planning",
      "Hands-on extinguisher training",
      "Fire warden certification",
      "First aid basics"
    ],
    audience: "Corporate teams, facility managers, security staff",
    duration: "4-6 hours",
    image: "/images/training.jpeg"
  },
  {
    id: 2,
    title: "Kids Fire Safety Education",
    description: "Engaging and interactive fire safety education designed specifically for children in schools and community centers.",
    features: [
      "Stop, Drop & Roll technique",
      "Recognizing fire hazards",
      "Emergency number training",
      "Evacuation drills",
      "Fun learning activities"
    ],
    audience: "Schools, children's homes, community groups",
    duration: "2-3 hours",
    image: "/images/training-kids.jpeg"
  }
];

const Training = () => {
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
      id="training"
      ref={sectionRef}
      className="py-24 md:py-32 bg-[#fafafa]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-[60px]">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className={`inline-block mb-4 text-sm tracking-[0.2em] text-[#8b1538] font-medium uppercase transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            FIRE SAFETY TRAINING
          </span>
          <h2
            className={`font-serif text-4xl md:text-5xl text-black mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            Empowering Through Education
          </h2>
          <p
            className={`max-w-2xl mx-auto text-[#696969] text-lg transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            We offer comprehensive fire safety training programs for both adults and children. 
            Our certified instructors provide hands-on training that saves lives.
          </p>
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          <div className="text-center">
            <div className="flex justify-center mb-3">
              <Users className="text-[#8b1538]" size={32} />
            </div>
            <div className="font-serif text-3xl text-black">10,000+</div>
            <div className="text-[#696969] text-sm mt-1">People Trained</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-3">
              <GraduationCap className="text-[#8b1538]" size={32} />
            </div>
            <div className="font-serif text-3xl text-black">500+</div>
            <div className="text-[#696969] text-sm mt-1">Training Sessions</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-3">
              <Flame className="text-[#8b1538]" size={32} />
            </div>
            <div className="font-serif text-3xl text-black">50+</div>
            <div className="text-[#696969] text-sm mt-1">Schools Reached</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-3">
              <Check className="text-[#8b1538]" size={32} />
            </div>
            <div className="font-serif text-3xl text-black">100%</div>
            <div className="text-[#696969] text-sm mt-1">Certified Trainers</div>
          </div>
        </div>

        {/* Training Programs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {trainingPrograms.map((program, index) => (
            <div
              key={program.id}
              className={`bg-white overflow-hidden transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${800 + index * 200}ms` }}
            >
              <div className="h-[300px] overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="font-serif text-2xl text-black mb-3">{program.title}</h3>
                <p className="text-[#696969] mb-6">{program.description}</p>
                
                <div className="mb-6">
                  <div className="text-sm text-[#8b6d4b] font-medium mb-2">What's Included:</div>
                  <ul className="space-y-2">
                    {program.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-[#696969]">
                        <Check size={16} className="text-green-600 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-4 mb-6 text-sm">
                  <div className="bg-[#fafafa] px-4 py-2">
                    <span className="text-[#aea4a4]">Audience:</span>{' '}
                    <span className="text-[#696969]">{program.audience}</span>
                  </div>
                  <div className="bg-[#fafafa] px-4 py-2">
                    <span className="text-[#aea4a4]">Duration:</span>{' '}
                    <span className="text-[#696969]">{program.duration}</span>
                  </div>
                </div>

                <a
                  href="https://wa.link/dfenmt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-3 bg-[#25D366] text-white font-light tracking-wide btn-hover"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  Book Training via WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Training;
