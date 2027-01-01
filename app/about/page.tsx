"use client"
import { Building2, Users, TrendingUp, HandCoins, ChevronLeft, ChevronRight, Linkedin, Mail, Phone } from "lucide-react"
import { useState, useEffect ,useMemo, useRef} from "react"
import CountUp from "react-countup"
import MagneticCursor from "@/components/MagneticCursor"
import { TimelineCarousel } from "@/components/timeline-carousel"
import JourneySection from "@/components/journey-section"
import Header from "@/components/header"
import Footer from "@/components/footer"
import FinmatesHeader from "@/components/header2"
import { TestimonialSlider } from "@/components/testimonials/slider"
import { testimonials } from "@/components/testimonials/data"
import { useRouter } from "next/navigation"
import AboutFounder from "@/components/about/about-founder"
import PageBreadcrumbs from "@/components/seo/PageBreadcrumbs"

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentTimelineStep, setCurrentTimelineStep] = useState(0)
  const [hoveredStep, setHoveredStep] = useState<number | null>(null)
  const [showProgressCard, setShowProgressCard] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMouseInTimeline, setIsMouseInTimeline] = useState(false)
  const [hoveredJourneyStep, setHoveredJourneyStep] = useState<number | null>(null)
  const [currentTeamSlide, setCurrentTeamSlide] = useState(0)
  const [hoveredTeamMember, setHoveredTeamMember] = useState<number | null>(null)
  const [currentCaseSlide, setCurrentCaseSlide] = useState(0)
  const [hoveredCase, setHoveredCase] = useState<number | null>(null)
  const [isCarouselHovered, setIsCarouselHovered] = useState(false)
  const [currentTeamMobile, setCurrentTeamMobile] = useState(0)
  const [currentCaseMobile, setCurrentCaseMobile] = useState(0)
  const [startStatsCountup, setStartStatsCountup] = useState(false)
  const statsRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const slides = [
    {
      subtitle: "Shaping Financial Landscapes",
      title: "Who We Are: FinMates Leadership Perspective",
      bullets: ["Leadership Excellence", "Industry Inclusivity"],
      buttonText: "Meet Our Leadership",
      image: "/about/slider1.png",
    },
    {
      subtitle: "FinMates: Your Strategic Financial Partner",
      title: "Empowering Financial Futures",
      bullets: ["Seasoned Expertise", "Diverse Indusrty Focus"],
      buttonText: "Discover Our Expertise",
      image: "/about/slider2.png",
    },
    {
      subtitle: "Navigeting Financial Excellence",
      title: "Who We Are: FinMates in a Glance",
      bullets: ["Leadership Insight", "Client-Centric Approach"],
      buttonText: "Explore Our Journey",
      image: "/about/slider1.png",
    },
    {
      subtitle: "Innovative Financial Solutions",
      title: "Meet FinMates: Pionners in Financial Innovation",
      bullets: ["Leadership Insight", "Client-Centric Approach"],
      buttonText: "Read Client Stories",
      image: "/about/slider2.png",
    },
    {
      subtitle: "Navigeting Financial Excellence",
      title: "Who We Are: FinMates in a Glance",
      bullets: ["Leadership Insight", "Client-Centric Approach"],
      buttonText: "Explore Our Journey",
      image: "/about/slider1.png",
    },
  ]

  // Auto-scroll functionality for carousel
  useEffect(() => {
    if (isCarouselHovered) return; // Pause auto-scroll when hovered

    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isCarouselHovered, slides.length]);

  // Smooth transition effect for slide changes
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [progress, setProgress] = useState(0);

  const goToSlide = (index: number) => {
    if (index === currentSlide || isTransitioning) return;
    
    setIsTransitioning(true);
    setCurrentSlide(index);
    
    // Reset the auto-scroll timer by briefly setting hover state
    setIsCarouselHovered(true);
    setTimeout(() => setIsCarouselHovered(false), 100);
    
    // Remove transition class after animation completes
    setTimeout(() => setIsTransitioning(false), 500);
  };

  // Progress bar for auto-scroll
  useEffect(() => {
    if (isCarouselHovered) {
      setProgress(0);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 0;
        }
        return prev + (100 / (5000 / 50)); // Update every 50ms for smooth progress
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isCarouselHovered]);

  // Reset progress when slide changes
  useEffect(() => {
    setProgress(0);
  }, [currentSlide]);

  // Intersection Observer for stats counter
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStartStatsCountup(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, []);

  const storySlides = [
    {
      subtitle: "Our Story",
      title: "Shaping Financial Journeys",
      description:
        "Embark on the FinMates journey, a narrative woven with expertise, innovation, and financial prowess. Founded by Pinkesh Jain, a seasoned professional with over 16 years of corporate experience, our story unfolds as a testament to transforming businesses through strategic financial solutions. Since our inception, FinMates has:",
      stats: [
        {
          icon: "/about/story1.png",
          number: "10 +",
          text: "Served Diverse Industries",
        },
        {
          icon: "/about/story2.png",
          number: "50 +",
          text: "Supported Clients in growth story",
        },
        {
          icon: "/about/story3.png",
          number: "5 +",
          text: "Facilitated 5+ SME IPO Listings",
        },
        {
          icon: "/about/story4.png",
          number: "100 +",
          text: "Raised 100+ cr fund through IPO/Equity/Debt",
        },
      ],
    },
  ]

  const timelineSteps = [
    {
      title: "Inception",
      date: "2018",
      description:
        "The FinMates journey began with a vision to redefine financial solutions, guided by founder Pinkesh Jain's expertise.",
      position: "top",
    },
    {
      title: "Early Growth",
      date: "2021",
      description: "Expanded our client base and established key partnerships in the financial sector.",
      position: "top",
    },
    {
      title: "Milestone Achievements",
      date: "2022",
      description: "Achieved significant milestones in IPO facilitation and equity fundraising.",
      position: "top",
    },
    {
      title: "Global Impact",
      date: "2023",
      description: "Extended our reach globally, impacting diverse industries and markets.",
      position: "top",
    },
  ]

  
  const teamMembers = [
    {
      name: "Pinkesh Jain",
      position: "Founder & CFO Lead",
      image: "/team/pinkesh jain.png?height=200&width=300",
      bio: "Seasoned professional with over 20 years of corporate experience in financial solutions and strategic business development.",
      expertise: ["Financial Strategy", "Corporate Finance", "Business Development", "IPO Management"],
      contact: {
        linkedin: "#",
        email: "pinkesh@finmates.com",
        phone: "+919833943176",
      },
    },
    {
      name: "Sumit Khasgiwala",
      position: "Co Founder & Lead Taxation",
      image: "/team/sumit-khasgiwala.jpeg?height=200&width=300",
      bio: "Expert in taxation and regulatory compliance with extensive experience in helping businesses navigate complex tax landscapes.",
      expertise: ["Tax Planning", "Regulatory Compliance", "GST Advisory", "Corporate Taxation"],
      contact: {
        linkedin: "#",
        email: "sumit@finmates.com",
        phone: "+91-XXXXXXXXXX",
      },
    },
    {
      name: "Rajat Jain",
      position: "Chartered Accountant",
      image: "/team/CA Rajat Jain.png?height=200&width=300",
      bio: "Qualified Chartered Accountant specializing in financial reporting, audit, and strategic financial planning for growing businesses.",
      expertise: ["Financial Reporting", "Audit & Assurance", "Strategic Planning", "Risk Management"],
      contact: {
        linkedin: "#",
        email: "rajat@finmates.com",
        phone: "+91-XXXXXXXXXX",
      },
    },
    {
      name: "Varsha Jain",
      position: "Lead Outsourcing Accountant",
      image: "/team/Varsha Jain.png?height=200&width=300",
      bio: "Experienced Chartered Accountant with a strong background in outsourced accounting services, financial management, and compliance solutions. She helps businesses streamline financial operations and maintain accuracy across multi-client portfolios.",
      expertise: [
        "Outsourced Accounting",
        "Financial Management",
        "Compliance & Reporting",
        "Process Optimization"
      ],
      contact: {
        linkedin: "#",
        email: "rajat@finmates.com",
        phone: "+91-XXXXXXXXXX",
      },
    },
    {
      name: "CS Jaymin",
      position: "Corporate Legal & Governance Advisor",
      image: "/team/jaymin.jpg?height=200&width=300",
      bio: "Company Secretary and corporate legal expert with deep expertise in corporate governance, regulatory compliance, and business structuring. Provides strategic legal advisory to ensure organizations remain compliant and well-governed.",
      expertise: [
        "Corporate Governance",
        "Regulatory Compliance",
        "Legal Advisory",
        "Business Structuring"
      ],
      contact: {
        linkedin: "#",
        email: "rajat@finmates.com",
        phone: "+91-XXXXXXXXXX",
      },
    }
    
  ]
 

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTimelineStep((prev) => (prev + 1) % timelineSteps.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const categories = useMemo(() => {
    const set = new Set<string>()
    testimonials.forEach((t) => t.category && set.add(t.category))
    return ["All", ...Array.from(set)]
  }, [])


  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    if (isMouseInTimeline) {
      window.addEventListener("mousemove", handleMouseMove)
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [isMouseInTimeline])

  const nextTimelineStep = () => {
    setCurrentTimelineStep((prev) => (prev + 1) % timelineSteps.length)
  }

  const prevTimelineStep = () => {
    setCurrentTimelineStep((prev) => (prev - 1 + timelineSteps.length) % timelineSteps.length)
  }

  const nextTeamSlide = () => {
    const lastStart = Math.max(0, teamMembers.length - 3)
    setCurrentTeamSlide((prev) => (prev + 1 > lastStart ? 0 : prev + 1))
  }

  const prevTeamSlide = () => {
    const lastStart = Math.max(0, teamMembers.length - 3)
    setCurrentTeamSlide((prev) => (prev - 1 < 0 ? lastStart : prev - 1))
  }

  const nextTeamMobile = () => {
    setCurrentTeamMobile((prev) => (prev + 1) % teamMembers.length)
  }

  const prevTeamMobile = () => {
    setCurrentTeamMobile((prev) => (prev - 1 + teamMembers.length) % teamMembers.length)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      nextTeamSlide()
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const nextCaseSlide = () => {
    setCurrentCaseSlide((prev) => (prev + 1) % Math.ceil(caseStudies.length / 4))
  }

  const prevCaseSlide = () => {
    setCurrentCaseSlide((prev) => (prev - 1 + Math.ceil(caseStudies.length / 4)) % Math.ceil(caseStudies.length / 4))
  }

  return (
    
    <main className="min-h-screen bg-background">
        <MagneticCursor/>

       <FinmatesHeader/>
     

       <section 
         className="container mx-auto px-4 md:py-20 py-36"
         onMouseEnter={() => setIsCarouselHovered(true)}
         onMouseLeave={() => setIsCarouselHovered(false)}
       >
         <div className="max-w-7xl mx-auto">
           <PageBreadcrumbs
             className="mb-6"
             variant="dark"
             items={[
               { label: "Home", href: "/" },
               { label: "About" },
             ]}
           />
           <div className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-500 ease-in-out ${
             isTransitioning ? 'opacity-90 scale-[0.98]' : 'opacity-100 scale-100'
           }`}>
                         {/* Left Content */}
             <div className="space-y-8">
               <div className="space-y-4">
                 <p className={`text-[#008bd0] font-bold text-base uppercase tracking-wide transition-all duration-500 ease-in-out ${
                   isTransitioning ? 'translate-y-2 opacity-70' : 'translate-y-0 opacity-100'
                 }`}>
                   {slides[currentSlide].subtitle}
                 </p>
                 <h1 className={`text-3xl lg:text-5xl font-bold text-slate-900 leading-tight transition-all duration-500 ease-in-out ${
                   isTransitioning ? 'translate-y-2 opacity-70' : 'translate-y-0 opacity-100'
                 }`}>
                   {slides[currentSlide].title}
                 </h1>
               </div>

                             <div className="space-y-4">
                 {slides[currentSlide].bullets.map((bullet, index) => (
                   <div 
                     key={index} 
                     className={`flex items-center gap-3 transition-all duration-500 ease-in-out ${
                       isTransitioning ? 'translate-x-2 opacity-70' : 'translate-x-0 opacity-100'
                     }`}
                     style={{ transitionDelay: `${index * 100}ms` }}
                   >
                     <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0">
                       <svg className="w-6 h-6 text-[#008bd0]" fill="currentColor" viewBox="0 0 20 20">
                         <path
                           fillRule="evenodd"
                           d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                           clipRule="evenodd"
                         />
                       </svg>
                     </div>
                     <span className="text-slate-700 font-bold">{bullet}</span>
                   </div>
                 ))}
               </div>

                             <button className={`bg-[#003b8d] text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-all duration-500 ease-in-out ${
                 isTransitioning ? 'translate-y-2 opacity-70 scale-95' : 'translate-y-0 opacity-100 scale-100'
               }`}>
                 {slides[currentSlide].buttonText}
               </button>
             </div>

             {/* Right Content - Image */}
             <div className="relative">
               <img
                src={slides[currentSlide].image}
                 alt="Professional collaboration"
                 className={`w-full h-auto rounded-lg shadow-lg transition-all duration-500 ease-in-out ${
                   isTransitioning ? 'scale-105 opacity-70' : 'scale-100 opacity-100'
                 }`}
               />
             </div>
          </div>

                     <div className="flex items-center justify-center mt-12">
             <div className="flex gap-2">
               {slides.map((_, index) => (
                 <button
                   key={index}
                   onClick={() => goToSlide(index)}
                   className={`w-2 h-2 rounded-full transition-all duration-300 ease-in-out hover:scale-125 ${
                     index === currentSlide 
                       ? "bg-[#008bd0] w-6 shadow-lg" 
                       : "bg-gray-300 hover:bg-gray-400"
                   }`}
                 />
               ))}
             </div>
           </div>
        </div>
      </section>

      <section className=" mx-auto px-4 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-[#008bd0] font-medium text-base  tracking-wide">Our story</p>
                <h2 className="text-3xl lg:text-4xl font-semibold text-slate-900 ">
                  Shaping Financial Journeys
                </h2>
              </div>

              <p className="text-slate-600   text-xl">
                Embark on the FinMates journey, a narrative woven with expertise, innovation, and financial prowess.
                Founded by Pinkesh Jain, a seasoned professional with over 16 years of corporate experience, our story
                unfolds as a testament to transforming businesses through strategic financial solutions. Since our
                inception, FinMates has:
              </p>
            </div>

            {/* Right Content - Stats Grid */}
            <div ref={statsRef} className="grid grid-cols-2 gap-4">
              {storySlides[0].stats.map((stat, index) => {
                // Parse number and suffix from stat.number (e.g., "10 +" -> 10 and "+")
                const numberMatch = stat.number.match(/(\d+)\s*(.*)/);
                const number = numberMatch ? parseInt(numberMatch[1], 10) : 0;
                const suffix = numberMatch ? numberMatch[2].trim() : "";
                
                return (
                  <div
                    key={index}
                    className="bg-white/100 rounded-lg rounded-bl-4xl p-6 shadow-lg border border-gray-100 text-center space-y-5"
                  >
                    <div className="flex justify-center">
                        <img src={stat.icon} alt={stat.text} width={45} height={45} />
                     
                    </div>
                    <div className="text-2xl font-bold text-[#003b8d]">
                      {startStatsCountup ? (
                        <>
                          <CountUp end={number} duration={2.5} delay={index * 0.2} />
                          {suffix && ` ${suffix}`}
                        </>
                      ) : (
                        `0${suffix ? ` ${suffix}` : ""}`
                      )}
                    </div>
                    <div className="text-sm text-slate-600 leading-tight">{stat.text}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>


      <JourneySection/>

      <AboutFounder/> 
      
     

       {/* Team Section */}

       <section className=" mx-auto px-4 py-10 md:py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-6 py-3 rounded-full text-sm font-medium mb-8 shadow-sm">
              <Users className="w-4 h-4" />
              Leadership Excellence
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent mb-6">
              Meet Our Team
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Driven by expertise, united by vision - meet the leaders shaping the future of financial solutions
            </p>
          </div>

          {/* Team Carousel Container */}
          <div className="relative overflow-hidden py-4">
            {/* Mobile: 1-card carousel */}
            <div className="md:hidden relative overflow-hidden">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentTeamMobile * 100}%)` }}
              >
                {teamMembers.map((member, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <div
                      className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-500 transform ${
                        hoveredTeamMember === index
                          ? "shadow-2xl scale-105"
                          : "hover:shadow-xl hover:scale-105"
                      }`}
                      onMouseEnter={() => setHoveredTeamMember(index)}
                      onMouseLeave={() => setHoveredTeamMember(null)}
                    >
                      <div className="relative overflow-hidden">
                        <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100">
                          <img src={member.image || "/placeholder.svg"} alt={member.name} className="w-full h-full object-cover object-top" />
                        </div>
                        <div
                          className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-all duration-500 ${
                            hoveredTeamMember === index ? "opacity-100" : "opacity-0"
                          }`}
                        >
                          <div className="absolute bottom-4 left-4 right-4">
                            <div className="flex justify-center gap-3">
                              <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                                <Linkedin className="w-4 h-4" />
                              </button>
                              <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                                <Mail className="w-4 h-4" />
                              </button>
                              {/* <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                                <Phone className="w-4 h-4" />
                              </button> */}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="mb-4">
                          <h3 className={`text-xl font-bold ${hoveredTeamMember === index ? "text-blue-700" : "text-slate-900"}`}>{member.name}</h3>
                          <p className="text-blue-600 font-medium text-sm">{member.position}</p>
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed mb-4 h-16 overflow-hidden text-ellipsis line-clamp-3">{member.bio}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {member.expertise.slice(0, 2).map((skill, skillIndex) => (
                            <span key={skillIndex} className={`px-3 py-1 rounded-full text-xs font-medium ${hoveredTeamMember === index ? "bg-blue-600 text-white" : "bg-blue-100 text-blue-700"}`}>{skill}</span>
                          ))}
                          {member.expertise.length > 2 && (
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">+{member.expertise.length - 2} more</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Mobile arrows */}
              <button onClick={prevTeamMobile} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full shadow flex items-center justify-center text-slate-700">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={nextTeamMobile} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full shadow flex items-center justify-center text-slate-700">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Desktop/Tablet: 3-card-per-slide carousel */}
            <div className="hidden md:block relative overflow-visible py-4">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentTeamSlide * (100 / 3)}%)` }}
              >
                {teamMembers.map((member, globalIndex) => (
                  <div
                    key={globalIndex}
                    className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-4 py-4 box-border"
                    onMouseEnter={() => setHoveredTeamMember(globalIndex)}
                    onMouseLeave={() => setHoveredTeamMember(null)}
                  >
                    <div
                      className={`bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-500 transform ${
                        hoveredTeamMember === globalIndex
                          ? "shadow-2xl scale-105"
                          : "hover:shadow-xl hover:scale-105"
                      }`}
                    >
                      <div className="relative overflow-hidden">
                        <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100">
                          <img src={member.image || "/placeholder.svg"} alt={member.name} className="w-full h-full object-cover object-top" />
                        </div>
                        <div
                          className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-all duration-500 ${
                            hoveredTeamMember === globalIndex ? "opacity-100" : "opacity-0"
                          }`}
                        >
                          <div className="absolute bottom-4 left-4 right-4">
                            <div className="flex justify-center gap-3">
                              <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                                <Linkedin className="w-4 h-4" />
                              </button>
                              <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                                <Mail className="w-4 h-4" />
                              </button>
                              <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                                <Phone className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="mb-4">
                          <h3
                            className={`text-xl font-bold transition-colors duration-300 ${
                              hoveredTeamMember === globalIndex ? "text-blue-700" : "text-slate-900"
                            }`}
                          >
                            {member.name}
                          </h3>
                          <p className="text-blue-600 font-medium text-sm">{member.position}</p>
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed mb-4 h-16 overflow-hidden text-ellipsis line-clamp-3">{member.bio}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {member.expertise.slice(0, 2).map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                                hoveredTeamMember === globalIndex ? "bg-blue-600 text-white" : "bg-blue-100 text-blue-700"
                              }`}
                            >
                              {skill}
                            </span>
                          ))}
                          {member.expertise.length > 2 && (
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">+{member.expertise.length - 2} more</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop/Tablet Arrows */}
              <button
                onClick={prevTeamSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-slate-700 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-110 z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextTeamSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-slate-700 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-110 z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Carousel Indicators */}
          <div className="flex justify-center mt-8 gap-2">
            {/* Mobile dots */}
            <div className="md:hidden flex gap-2">
              {teamMembers.map((_, index) => (
                <button key={index} onClick={() => setCurrentTeamMobile(index)} className={`w-2 h-2 rounded-full ${index === currentTeamMobile ? "bg-blue-600 scale-125 w-5" : "bg-gray-300"}`} />
              ))}
            </div>
            {/* Desktop/Tablet dots */}
            <div className="hidden md:flex gap-2">
              {Array.from({ length: Math.max(1, teamMembers.length - 2) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTeamSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTeamSlide ? "bg-blue-600 scale-125 w-5" : "bg-gray-300 hover:bg-blue-400"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <div className="bg-white rounded-2xl  md:p-12 py-12 shadow-lg border border-gray-100 max-w-7xl mx-auto">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Ready to Work With Us?</h3>
              <p className="text-slate-600 mb-8 text-lg">
                Connect with our expert team to discuss your financial goals and discover how we can help your business
                thrive.
              </p>
              <button onClick={() => router.push("/contact-us")} className="bg-gradient-to-r from-[#003b8d] to-[#008bd0] text-white px-8 py-3 rounded-full font-medium hover:from-[#003b8d] hover:to-[#003b8d] transition-all duration-300 hover:scale-105 shadow-lg">
                Schedule a Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

       {/* Testimonials Section */}
       <section className="mx-auto w-full max-w-7xl px-4 py-10 md:py-16">
             {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#003b8d] mb-4">Our Testimonials</h2>
            <p className="text-xl text-[#45556c]">Your Strategic Financial Partner</p>
          </div>


        <TestimonialSlider
          items={testimonials}
          layout="split" // "split" | "full" | "grid"
          autoplay
          autoplayDelay={5000}
          transition="slide" // "slide" | "fade" | "zoom" | "flip3d"
          showDots
          showArrows
          showProgress
          enableFiltering
          categories={categories}
          tickerColumns={3}
        />
      </section>

            

      <section className="relative h-1/2 flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax Effect */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 transition-transform duration-1000 hover:scale-110"
          style={{
            backgroundImage: `url(/about/about1.jpg)`,
            // backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-tHN8kRxiTnseNhkgYEF2vethEDBRhM.png')`,
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-blue-900/80" />

        {/* Animated Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        {/* Content Container */}
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="max-w-7xl mx-auto">
            <div className=" gap-12 items-center">
              {/* Left Content - Empty for image space */}
              

              {/* Right Content */}
              <div className="space-y-8 text-white">
                <div className="space-y-6">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight animate-fade-in-up">
                    Establish Your New Territory
                    <span className="block text-blue-300">With Us</span>
                  </h2>

                  <p className="text-lg text-gray-40 leading-relaxed max-w-2xl animate-fade-in-up animation-delay-200">
                    Embark on a transformative journey with FinMates, where financial success meets innovation. We guide
                    you through uncharted territories, offering tailored solutions for your unique business landscape.
                    Our commitment includes:
                  </p>

                  <button className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl animate-fade-in-up animation-delay-400">
                    <span className="flex items-center gap-2">
                      Explore Your Potential
                      <svg
                        className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Service Points */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  number: "01.",
                  title: "Strategic Financial Planning",
                  description: "Comprehensive roadmaps for sustainable growth",
                },
                {
                  number: "02.",
                  title: "Global Compliance Assurance",
                  description: "Navigate international regulations with confidence",
                },
                {
                  number: "03.",
                  title: "Tech-Driven Efficiency",
                  description: "Leverage cutting-edge technology for optimal results",
                },
                {
                  number: "04.",
                  title: "Client-Centric Approach",
                  description: "Personalized solutions tailored to your needs",
                },
              ].map((service, index) => (
                <div
                  key={index}
                  className="group relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl animate-fade-in-up"
                  style={{ animationDelay: `${600 + index * 150}ms` }}
                >
                  {/* Glowing Border Effect */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />

                  <div className="relative z-10">
                    <div className="text-4xl font-bold text-blue-300 mb-3 group-hover:text-blue-200 transition-colors">
                      {service.number}
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-100 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-100 text-sm leading-relaxed group-hover:text-gray-200 transition-colors">
                      {service.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="mt-4 h-1 bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full transform -translate-x-full group-hover:translate-x-0 transition-transform duration-1000 ease-out" />
                    </div>
                  </div>

                  {/* Floating Icon */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                    <svg className="w-4 h-4 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      <Footer/>
    </main>
  )
}
