import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line, RoundedBox, Stars, Text } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, MapPin, ShieldCheck,
  FileText, GraduationCap, BriefcaseBusiness, CreditCard, CheckCircle2,
  Clock3, Headphones, Smartphone, ChevronDown, Sparkles, UserRound,
  Building2, Zap, Globe2, MessageCircle, Instagram, Linkedin, Facebook,
  BadgeCheck, ClipboardList, ScanLine, Files, Landmark, Search, CircleHelp,
  LockKeyhole, MapPinned, Route, Laptop, Send, Check, ChevronRight,
  BookOpenCheck, WalletCards, FileCheck2, UserCheck, Handshake, MoveUpRight
} from 'lucide-react';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const serviceCategories = [
  {
    icon: GraduationCap,
    title: 'Education & admissions',
    description: 'Admission forms, scholarships, entrance applications and education-related registrations.',
    examples: 'Admissions · Scholarships · Student services',
    tone: 'blue',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Jobs & recruitment',
    description: 'Get help preparing online applications, uploading documents and checking application requirements.',
    examples: 'Recruitment · Job applications · Results',
    tone: 'violet',
  },
  {
    icon: Landmark,
    title: 'Government services',
    description: 'Find local assistance for eligible public-service applications and common online processes.',
    examples: 'Citizen services · Online applications',
    tone: 'cyan',
  },
  {
    icon: FileCheck2,
    title: 'Certificates & documents',
    description: 'Support with document preparation, application details, scanning and digital copies.',
    examples: 'Certificates · Document support · Scanning',
    tone: 'orange',
  },
  {
    icon: BookOpenCheck,
    title: 'Exams & admit cards',
    description: 'Assistance with exam registrations, admit-card access and result-related online tasks.',
    examples: 'Exam forms · Admit cards · Results',
    tone: 'pink',
  },
  {
    icon: WalletCards,
    title: 'Everyday digital tasks',
    description: 'Connect with a nearby provider for printing, photocopying, form uploads and other local help.',
    examples: 'Print · Scan · Upload · Other assistance',
    tone: 'green',
  },
];

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Choose what you need',
    description: 'Start with a service category so you know what kind of assistance to look for.',
    detail: 'A clearer starting point',
  },
  {
    number: '02',
    icon: MapPin,
    title: 'Find help around you',
    description: 'Use your city or PIN code to discover cyber cafe partners serving your area.',
    detail: 'Local support, closer by',
  },
  {
    number: '03',
    icon: MessageCircle,
    title: 'Discuss your requirements',
    description: 'Confirm documents, fees, timelines and the process directly with the service provider.',
    detail: 'Know what to prepare',
  },
  {
    number: '04',
    icon: FileCheck2,
    title: 'Review before submission',
    description: 'Check every detail and keep your acknowledgement or reference information safely.',
    detail: 'You stay in control',
  },
];

const faqs = [
  {
    question: 'What exactly is FileIt?',
    answer: 'FileIt is a digital platform concept designed to connect people who need help with online forms and registrations to local cyber cafes that provide those services. It is a connection layer, not a government department or the authority that approves applications.',
  },
  {
    question: 'Does FileIt fill or submit forms for me?',
    answer: 'FileIt helps you find local assistance. A participating cyber cafe may help prepare an application, but you should review every field and approve the final submission yourself. The actual service workflow will depend on the partner and the relevant portal.',
  },
  {
    question: 'Are all services available in every location?',
    answer: 'No. Availability can vary by location, cyber cafe, eligibility rules and the requirements of the relevant portal or authority. Confirm the service, documents, fees and timeline with the provider before proceeding.',
  },
  {
    question: 'Does FileIt guarantee approval of an application?',
    answer: 'No. Application decisions are made by the relevant department, institution or authority. FileIt and local service providers cannot guarantee approval, selection, certificate issuance or a particular result.',
  },
  {
    question: 'How should I protect my personal information?',
    answer: 'Share only the documents needed for the service, use a trusted channel, and never disclose your OTP, password, UPI PIN or account PIN to anyone. Check the privacy and data-handling terms of the platform and provider before sharing sensitive documents.',
  },
];

function makeSpherePoints(count = 420, radius = 1.16) {
  const values = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2;
    const ring = Math.sqrt(1 - y * y);
    const angle = goldenAngle * i;
    values[i * 3] = Math.cos(angle) * ring * radius;
    values[i * 3 + 1] = y * radius;
    values[i * 3 + 2] = Math.sin(angle) * ring * radius;
  }
  return values;
}

function NetworkGlobe() {
  const group = useRef(null);
  const points = useMemo(() => makeSpherePoints(), []);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.105;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -state.pointer.y * 0.075 + Math.sin(state.clock.elapsedTime * 0.2) * 0.025,
      0.025,
    );
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.16, 5]} />
        <meshPhysicalMaterial
          color="#082747"
          metalness={0.58}
          roughness={0.24}
          clearcoat={1}
          clearcoatRoughness={0.16}
          emissive="#063c66"
          emissiveIntensity={0.52}
          transparent
          opacity={0.9}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.19, 2]} />
        <meshBasicMaterial color="#47d9f4" wireframe transparent opacity={0.22} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#a9f5ff" size={0.018} transparent opacity={0.82} sizeAttenuation />
      </points>
      <mesh rotation={[0.8, 0.15, 0.4]}>
        <torusGeometry args={[1.55, 0.009, 8, 180]} />
        <meshBasicMaterial color="#8d67ff" transparent opacity={0.88} />
      </mesh>
      <mesh rotation={[1.18, -0.65, -0.2]}>
        <torusGeometry args={[1.7, 0.008, 8, 180]} />
        <meshBasicMaterial color="#39d9f1" transparent opacity={0.75} />
      </mesh>
      {[[0.76, 0.64, 0.52], [-0.86, 0.2, -0.37], [0.18, -0.94, 0.5]].map((position, i) => (
        <Float key={i} speed={1.4 + i * 0.2} floatIntensity={0.4} rotationIntensity={0.25}>
          <mesh position={position}>
            <sphereGeometry args={[0.038, 16, 16]} />
            <meshBasicMaterial color={i === 1 ? '#b998ff' : '#b1f8ff'} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function HologramDocument({ position, rotation, scale = 1, label, accent = '#42d7ef', badge = 'READY' }) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.22}>
        <RoundedBox args={[1.52, 2.02, 0.1]} radius={0.11} smoothness={5}>
          <meshPhysicalMaterial color="#102b49" metalness={0.38} roughness={0.23} clearcoat={1} />
        </RoundedBox>
        <mesh position={[0, 0, 0.055]}>
          <planeGeometry args={[1.34, 1.83]} />
          <meshBasicMaterial color="#0a1b30" />
        </mesh>
        <mesh position={[0, 0.67, 0.07]}>
          <planeGeometry args={[1.34, 0.34]} />
          <meshBasicMaterial color={accent} />
        </mesh>
        <Text position={[-0.55, 0.67, 0.085]} fontSize={0.105} color="#061426" anchorX="left" fontWeight={700}>
          FILEIT
        </Text>
        <Text position={[-0.55, 0.34, 0.085]} fontSize={0.092} color="#e7f7ff" anchorX="left" maxWidth={1.1}>
          {label}
        </Text>
        {[0.08, -0.12, -0.32, -0.52].map((y, i) => (
          <mesh key={i} position={[-0.16, y, 0.082]}>
            <planeGeometry args={[i === 0 ? 0.78 : 0.92 - (i % 2) * 0.17, 0.026]} />
            <meshBasicMaterial color={i === 0 ? accent : '#42647f'} transparent opacity={i === 0 ? 0.9 : 0.6} />
          </mesh>
        ))}
        <RoundedBox args={[0.58, 0.2, 0.024]} radius={0.06} smoothness={4} position={[-0.36, -0.76, 0.09]}>
          <meshBasicMaterial color={accent} />
        </RoundedBox>
        <Text position={[-0.58, -0.76, 0.11]} fontSize={0.062} color="#07182b" anchorX="left" fontWeight={700}>
          {badge}
        </Text>
      </Float>
    </group>
  );
}

function LocationBeacon() {
  const beacon = useRef(null);
  useFrame((state) => {
    if (beacon.current) {
      beacon.current.rotation.y = state.clock.elapsedTime * 0.25;
      beacon.current.position.y = 0.35 + Math.sin(state.clock.elapsedTime * 1.1) * 0.07;
    }
  });
  return (
    <group ref={beacon} position={[0.1, 0.35, 0.8]}>
      <mesh rotation={[Math.PI, 0, 0]} position={[0, -0.22, 0]}>
        <coneGeometry args={[0.18, 0.42, 32]} />
        <meshStandardMaterial color="#32c9ed" emissive="#0874ba" emissiveIntensity={1.2} metalness={0.3} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshPhysicalMaterial color="#62e4f5" emissive="#149bc4" emissiveIntensity={0.6} metalness={0.25} roughness={0.16} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0.02, 0.17]}>
        <sphereGeometry args={[0.065, 20, 20]} />
        <meshBasicMaterial color="#06192c" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.45, 0]}>
        <ringGeometry args={[0.24, 0.28, 48]} />
        <meshBasicMaterial color="#54dbef" transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function HeroScene() {
  const scene = useRef(null);
  useFrame((state) => {
    if (!scene.current) return;
    scene.current.rotation.y = THREE.MathUtils.lerp(scene.current.rotation.y, state.pointer.x * 0.11, 0.025);
    scene.current.rotation.x = THREE.MathUtils.lerp(scene.current.rotation.x, -state.pointer.y * 0.06, 0.025);
  });
  return (
    <group ref={scene}>
      <Stars radius={70} depth={42} count={520} factor={2.8} saturation={0.55} fade speed={0.22} />
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 3, 4]} intensity={2.5} color="#36ccef" />
      <pointLight position={[-3, -2, -2]} intensity={1.8} color="#8c64ff" />
      <NetworkGlobe />
      <HologramDocument position={[-1.88, -0.12, 0.28]} rotation={[0.06, 0.3, 0.12]} scale={0.82} label="APPLICATION FORM" accent="#47d9f1" badge="IN REVIEW" />
      <HologramDocument position={[1.76, 0.05, -0.42]} rotation={[-0.08, -0.38, -0.12]} scale={0.72} label="DOCUMENT CHECKLIST" accent="#a18aff" badge="CHECK LIST" />
      <LocationBeacon />
      <Line points={[[-1.2, -1.35, 0.2], [-0.5, -1.65, 0.3], [0.5, -1.5, 0.28], [1.38, -1.13, 0.12]]} color="#36d7ef" lineWidth={1.2} transparent opacity={0.4} />
    </group>
  );
}

function Preloader({ leaving, onSkip }) {
  return (
    <div className={`preloader ${leaving ? 'preloader-leaving' : ''}`} role="status" aria-label="Loading FileIt">
      <div className="preloader-vignette" />
      <img className="preloader-globe" src="/fileit-network-globe.webp" alt="" />
      <div className="preloader-content">
        <div className="preloader-brand">
          <span className="preloader-symbol"><FileCheck2 size={34} strokeWidth={2.4} /></span>
          <span>File<span className="preloader-word-accent">It</span></span>
        </div>
        <p className="preloader-tagline">CONNECT <i /> APPLY <i /> SIMPLIFY</p>
        <div className="preloader-progress"><span /></div>
        <small>PREPARING YOUR DIGITAL EXPERIENCE</small>
      </div>
      <button className="preloader-skip" onClick={onSkip}>Skip intro <ArrowUpRight size={13} /></button>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 22);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const close = () => setOpen(false);
  return (
    <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
      <a className="brand fileit-brand" href="#home" aria-label="FileIt home" onClick={close}>
        <span className="fileit-brand-mark" aria-hidden="true"><FileCheck2 size={19} strokeWidth={2.25} /></span>
        <span className="fileit-brand-name">File<span>It</span></span>
      </a>
      <nav className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
        <a href="#discover" onClick={close}>Explore services</a>
        <a href="#how-it-works" onClick={close}>How it works</a>
        <a href="#why-fileit" onClick={close}>Why FileIt</a>
        <a href="#partners" onClick={close}>For cyber cafes</a>
      </nav>
      <div className="header-actions">
        <a className="header-text-link" href="#faq">FAQs</a>
        <a className="button button-small button-primary" href="#quick-start">Find local help <ArrowUpRight size={15} /></a>
      </div>
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    </header>
  );
}

function Hero() {
  const titleRef = useRef(null);
  const copyRef = useRef(null);
  const visualRef = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.12 });
      intro
        .fromTo('.hero-eyebrow', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7 })
        .fromTo(titleRef.current, { opacity: 0, y: 62, rotateX: -18, transformOrigin: '50% 100%', filter: 'blur(8px)' }, { opacity: 1, y: 0, rotateX: 0, filter: 'blur(0)', duration: 1.05 }, '-=0.3')
        .fromTo(copyRef.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.45')
        .fromTo('.hero-action', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.65, stagger: 0.12 }, '-=0.42')
        .fromTo('.hero-meta', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.22');
      gsap.to(visualRef.current, {
        y: 125,
        rotateZ: -2.5,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.1 },
      });
      // Keep the hero headline fully readable while the visual scene moves.
      // Only apply a restrained vertical parallax; never fade the copy during scroll.
      gsap.to('.hero-copy', {
        y: 24,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.5 },
      });
    });
    return () => ctx.revert();
  }, []);
  return (
    <section className="hero" id="home">
      <div className="hero-grid" />
      <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
      <div className="hero-copy" ref={copyRef}>
        <div className="hero-eyebrow"><span className="live-dot" /> A LOCAL-FIRST DIGITAL SERVICE NETWORK <span className="kicker-line" /></div>
        <div className="hero-title-wrap">
          <h1 ref={titleRef} className="hero-title">Your online work.<br /><em>Made simpler.</em></h1>
        </div>
        <p className="hero-description">Find local cyber cafe assistance for forms, registrations and everyday digital tasks — with a clearer path from what you need to what comes next.</p>
        <div className="hero-buttons">
          <a href="#quick-start" className="button button-primary hero-action">Find local assistance <ArrowRight size={17} /></a>
          <a href="#how-it-works" className="button button-ghost hero-action">See how it works <ArrowDown size={16} /></a>
        </div>
        <div className="hero-meta"><span className="meta-icon"><ShieldCheck size={15} /></span><span>Know the process. Review your details. Stay in control.</span></div>
      </div>
      <div className="hero-visual" ref={visualRef}>
        <div className="scene-label"><span className="scene-pulse" /> THE FILEIT CONNECTION</div>
        <div className="scene-canvas">
          <Canvas camera={{ position: [0, 0, 7.2], fov: 38 }} dpr={[1, 1.35]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
            <Suspense fallback={null}><HeroScene /></Suspense>
          </Canvas>
        </div>
        <div className="floating-card card-top"><span className="mini-icon"><FileText size={16} /></span><div><b>Application support</b><small>Forms · Registrations · Documents</small></div></div>
        <div className="floating-card card-bottom"><span className="mini-icon cyan"><MapPinned size={16} /></span><div><b>Local service partners</b><small>Help closer to where you are</small></div></div>
        <div className="scene-coordinate">PEOPLE <span>•</span> LOCAL EXPERTS <span>•</span> DIGITAL ACCESS</div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"><i /></div><span>01 / 06</span></div>
    </section>
  );
}

function TrustMarquee() {
  const items = ['LOCAL CYBER CAFE CONNECTIONS', 'CLEARER APPLICATION JOURNEYS', 'HELP WITH EVERYDAY DIGITAL TASKS', 'PEOPLE FIRST. TECHNOLOGY SECOND.'];
  return (
    <section className="marquee-section" id="manifesto" aria-label="FileIt principles">
      <div className="marquee-track">
        {[...items, ...items].map((item, index) => <span key={`${item}-${index}`}><i />{item}</span>)}
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description, light = false, centered = false }) {
  return (
    <div className={`section-heading ${light ? 'section-heading-light' : ''} ${centered ? 'section-heading-centered' : ''}`} data-reveal>
      <div className="eyebrow"><span />{eyebrow}</div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ServiceCard({ item, index }) {
  const Icon = item.icon;
  return (
    <article className={`service-card service-${item.tone}`} data-service-card>
      <div className="service-card-top"><span className="service-icon"><Icon size={22} strokeWidth={1.8} /></span><span className="service-index">0{index + 1}</span></div>
      <div className="service-card-copy">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <span className="service-examples">{item.examples}</span>
      </div>
      <a href="#quick-start" className="service-link" aria-label={`Find assistance for ${item.title}`}>Explore service <ArrowUpRight size={16} /></a>
      <div className="service-card-glow" />
    </article>
  );
}

function Services() {
  return (
    <section className="section services-section" id="discover">
      <div className="section-topline"><span>01 — EXPLORE POSSIBILITIES</span><span>SUPPORT FOR EVERYDAY DIGITAL NEEDS</span></div>
      <SectionHeading
        eyebrow="WHAT CAN WE HELP WITH?"
        title={<>A little help with the<br /><em>important online stuff.</em></>}
        description="From student applications to document services, start with the task you need help with. FileIt is designed to make finding local assistance feel straightforward."
      />
      <div className="service-grid">
        {serviceCategories.map((item, index) => <ServiceCard item={item} index={index} key={item.title} />)}
      </div>
      <div className="services-disclaimer"><ShieldCheck size={16} /><span>Service availability depends on your location, provider capabilities and the requirements of the relevant portal or authority.</span></div>
    </section>
  );
}

function JourneyGraphic() {
  return (
    <div className="journey-graphic" aria-hidden="true">
      <div className="journey-orbit orbit-one" /><div className="journey-orbit orbit-two" />
      <div className="journey-center"><div className="journey-center-glow" /><Globe2 size={54} strokeWidth={1.25} /><span>FILEIT</span></div>
      <div className="journey-node node-search"><Search size={20} /><small>DISCOVER</small></div>
      <div className="journey-node node-location"><MapPin size={20} /><small>CONNECT</small></div>
      <div className="journey-node node-doc"><FileCheck2 size={20} /><small>COMPLETE</small></div>
      <svg className="journey-path" viewBox="0 0 500 420" fill="none"><path d="M90 123 C 165 12, 340 28, 392 152 S 310 355, 135 300" stroke="url(#journey-gradient)" strokeWidth="1.5" strokeDasharray="4 7"/><defs><linearGradient id="journey-gradient" x1="90" y1="123" x2="392" y2="152"><stop stopColor="#38d4ef"/><stop offset="1" stopColor="#9871ff"/></linearGradient></defs></svg>
      <div className="journey-caption">ONE CONNECTED JOURNEY</div>
    </div>
  );
}

function HowItWorks() {
  return (
    <section className="section process-section" id="how-it-works">
      <div className="process-visual-wrap"><JourneyGraphic /></div>
      <div className="process-content">
        <div className="section-topline"><span>02 — HOW IT WORKS</span><span>FROM NEED TO NEXT STEP</span></div>
        <SectionHeading
          light
          eyebrow="SIMPLE BY DESIGN"
          title={<>Four steps to a<br /><em>clearer way forward.</em></>}
          description="FileIt is being shaped around one simple idea: make it easier to find the right local assistance without losing sight of your own application."
        />
        <div className="steps-list">
          {steps.map((step) => {
            const Icon = step.icon;
            return <article className="step" key={step.number} data-step>
              <span className="step-num">{step.number}</span>
              <span className="step-icon"><Icon size={19} /></span>
              <div className="step-copy"><h3>{step.title}</h3><p>{step.description}</p><small>{step.detail}</small></div>
              <ChevronRight className="step-arrow" size={18} />
            </article>;
          })}
        </div>
      </div>
    </section>
  );
}

function WhyFileIt() {
  const principles = [
    { icon: Route, title: 'A clearer starting point', text: 'Understand the kind of support you need before you approach a service provider.' },
    { icon: Handshake, title: 'Local expertise', text: 'Connect with nearby cyber cafe professionals for practical, in-person digital assistance.' },
    { icon: UserCheck, title: 'You stay in control', text: 'Ask questions, confirm charges and check every detail before an application is submitted.' },
  ];
  return (
    <section className="why-section" id="why-fileit">
      <div className="why-bg-grid" />
      <div className="why-inner">
        <SectionHeading
          light
          centered
          eyebrow="THE FILEIT DIFFERENCE"
          title={<>Digital access should feel<br /><em>within reach.</em></>}
          description="FileIt brings the convenience of a digital discovery experience together with the practical support of local cyber cafes."
        />
        <div className="principle-grid">
          {principles.map((item, index) => {
            const Icon = item.icon;
            return <article className="principle-card" data-principle key={item.title}>
              <span className="principle-number">0{index + 1}</span>
              <span className="principle-icon"><Icon size={23} /></span>
              <h3>{item.title}</h3><p>{item.text}</p>
              <span className="principle-line" />
            </article>;
          })}
        </div>
        <div className="safety-note"><span className="safety-note-icon"><LockKeyhole size={18} /></span><div><b>Your information deserves care.</b><p>Never share your OTP, password, UPI PIN or account PIN with anyone. Review the service provider's process before sharing personal documents.</p></div></div>
      </div>
    </section>
  );
}

function QuickStart() {
  const [city, setCity] = useState('');
  const [service, setService] = useState('Choose a service');
  const [message, setMessage] = useState('');
  const submit = (event) => {
    event.preventDefault();
    setMessage('Your search details are ready. Connect this form to the FileIt cafe directory API to show matching local partners.');
  };
  return (
    <section className="quickstart-section" id="quick-start">
      <div className="quickstart-pattern" />
      <div className="quickstart-orb quickstart-orb-one" /><div className="quickstart-orb quickstart-orb-two" />
      <div className="quickstart-inner">
        <div className="quickstart-copy">
          <div className="eyebrow"><span /> START WITH WHAT YOU NEED</div>
          <h2>One small step.<br /><em>A more confident start.</em></h2>
          <p>Tell us your area and the kind of help you're looking for. The next step is finding a local service partner who can guide you.</p>
          <div className="quickstart-points"><span><Check size={15} /> Start with a service</span><span><Check size={15} /> Confirm details locally</span><span><Check size={15} /> Stay in control</span></div>
        </div>
        <form className="finder-form" onSubmit={submit}>
          <div className="finder-form-head"><span className="finder-form-icon"><MapPinned size={20} /></span><div><b>Find local assistance</b><small>Start your search</small></div><span className="form-step">STEP 01</span></div>
          <label className="finder-field"><span className="field-icon"><MapPin size={17} /></span><span className="field-control"><small>YOUR CITY OR PIN CODE</small><input required value={city} onChange={(event) => { setCity(event.target.value); setMessage(''); }} placeholder="e.g. Lucknow or 226001" /></span></label>
          <label className="finder-field"><span className="field-icon"><ClipboardList size={17} /></span><span className="field-control"><small>WHAT DO YOU NEED HELP WITH?</small><select value={service} onChange={(event) => { setService(event.target.value); setMessage(''); }} required><option value="Choose a service" disabled>Choose a service</option>{serviceCategories.map((item) => <option key={item.title}>{item.title}</option>)}<option>Not sure yet</option></select></span><ChevronDown className="select-chevron" size={16} /></label>
          <button className="button button-primary finder-submit" type="submit">Continue <ArrowRight size={17} /></button>
          {message && <div className="form-feedback"><CheckCircle2 size={17} /><span>{message}</span></div>}
          <div className="finder-form-foot"><ShieldCheck size={14} /> This is a frontend preview; live partner search needs backend integration.</div>
        </form>
      </div>
    </section>
  );
}

function Partners() {
  const [form, setForm] = useState({ cafe: '', city: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);
  const update = (field) => (event) => { setForm((current) => ({ ...current, [field]: event.target.value })); setSubmitted(false); };
  const submit = (event) => { event.preventDefault(); setSubmitted(true); };
  return (
    <section className="section partner-section" id="partners">
      <div className="partner-main">
        <div className="eyebrow"><span /> FOR CYBER CAFE OWNERS</div>
        <h2>Your local expertise<br />can make a <em>difference.</em></h2>
        <p>Bring your cyber cafe into a more connected digital journey. FileIt is being designed to help local service providers become easier to discover and easier to approach.</p>
        <div className="partner-benefits">
          <span><Building2 size={17} /> Give your cafe a digital presence</span>
          <span><UsersIcon /> Connect with people seeking local support</span>
          <span><ClipboardList size={17} /> Build a more organised request workflow</span>
        </div>
        <div className="partner-visual" aria-hidden="true">
          <div className="partner-halo halo-a" /><div className="partner-halo halo-b" />
          <div className="partner-glass-card partner-card-main"><span className="partner-card-icon"><Building2 size={26} /></span><b>Your cyber cafe</b><small>Local service partner</small><div className="partner-card-lines"><i /><i /><i /></div></div>
          <div className="partner-glass-card partner-card-float"><span><UserRound size={17} /></span><b>Local connection</b></div>
          <div className="partner-glass-card partner-card-float partner-card-float-two"><span><Zap size={17} /></span><b>New opportunities</b></div>
          <div className="partner-visual-cross">+</div>
        </div>
      </div>
      <div className="partner-form-wrap">
        <div className="partner-form-top"><span className="partner-form-icon"><Handshake size={21} /></span><div><small>PARTNER ENQUIRY</small><h3>Let's get connected.</h3></div></div>
        <p>Share a few details about your cyber cafe to register your interest.</p>
        <form className="partner-form" onSubmit={submit}>
          <label><span>CYBER CAFE / BUSINESS NAME</span><input required value={form.cafe} onChange={update('cafe')} placeholder="Enter business name" /></label>
          <label><span>CITY / AREA</span><input required value={form.city} onChange={update('city')} placeholder="Where is your cafe located?" /></label>
          <label><span>CONTACT NUMBER</span><input required type="tel" inputMode="numeric" pattern="[0-9+() -]{8,18}" value={form.phone} onChange={update('phone')} placeholder="Business contact number" /></label>
          <button className="button button-dark partner-submit" type="submit">Send partner interest <Send size={15} /></button>
          {submitted && <div className="partner-success"><CheckCircle2 size={16} /> Interest captured in this frontend preview. Connect a backend to store and review partner enquiries.</div>}
        </form>
        <div className="partner-form-note"><LockKeyhole size={14} /> Demo form only — no data is sent or stored.</div>
      </div>
    </section>
  );
}

function FAQ() {
  const [active, setActive] = useState(0);
  return (
    <section className="section faq-section" id="faq">
      <div className="faq-intro">
        <div className="eyebrow"><span /> GOOD TO KNOW</div>
        <h2>Questions, meet<br /><em>clear answers.</em></h2>
        <p>Know what FileIt does, what it doesn't, and how to approach digital services with confidence.</p>
        <a href="#quick-start" className="faq-cta">Ready to get started? <ArrowUpRight size={16} /></a>
      </div>
      <div className="faq-list">
        {faqs.map((faq, index) => {
          const isOpen = active === index;
          return <article className={`faq-item ${isOpen ? 'faq-open' : ''}`} key={faq.question}>
            <button className="faq-question" onClick={() => setActive(isOpen ? -1 : index)} aria-expanded={isOpen}>
              <span><i>0{index + 1}</i>{faq.question}</span><span className="faq-toggle">{isOpen ? <X size={16} /> : <ChevronDown size={17} />}</span>
            </button>
            <div className="faq-answer" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}><div><p>{faq.answer}</p></div></div>
          </article>;
        })}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="final-cta-glow" />
      <span className="final-cta-kicker"><Sparkles size={14} /> A BETTER WAY TO GET STARTED</span>
      <h2>Make your next online task<br /><em>a little easier.</em></h2>
      <p>Find local assistance for the digital work that matters to you.</p>
      <a className="button button-primary" href="#quick-start">Explore FileIt <ArrowRight size={17} /></a>
      <div className="final-cta-orbit" />
    </section>
  );
}

function UsersIcon() {
  return <UserRound size={17} />;
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="fileit-footer" id="contact">
      <div className="footer-ambient footer-ambient-one" />
      <div className="footer-ambient footer-ambient-two" />

      <div className="footer-cta-panel" data-footer-reveal>
        <div className="footer-cta-copy">
          <span className="footer-eyebrow"><i /> YOUR NEXT STEP STARTS HERE</span>
          <h2>Make digital work<br /><em>feel less complicated.</em></h2>
          <p>Find local assistance for forms, registrations and everyday digital tasks — with more clarity at every step.</p>
          <div className="footer-cta-actions">
            <a className="button button-primary" href="#quick-start">Find local assistance <ArrowRight size={17} /></a>
            <a className="footer-partner-link" href="#partners">Become a service partner <ArrowUpRight size={16} /></a>
          </div>
        </div>

        <div className="footer-cta-art" aria-hidden="true">
          <div className="footer-art-orbit footer-art-orbit-a" />
          <div className="footer-art-orbit footer-art-orbit-b" />
          <div className="footer-art-glow" />
          <div className="footer-art-file">
            <div className="footer-art-file-top"><FileCheck2 size={23} /><span>FILEIT / DIGITAL</span></div>
            <div className="footer-art-file-title">Application<br />checklist</div>
            <div className="footer-art-file-line line-wide" />
            <div className="footer-art-file-line" />
            <div className="footer-art-file-line line-short" />
            <div className="footer-art-file-status"><CheckCircle2 size={13} /> READY FOR REVIEW</div>
          </div>
          <span className="footer-art-node node-a" />
          <span className="footer-art-node node-b" />
          <span className="footer-art-node node-c" />
        </div>
      </div>

      <div className="footer-main-pro">
        <div className="footer-brand-pro" data-footer-item>
          <a className="brand fileit-brand footer-brand-link" href="#home" aria-label="FileIt home">
            <span className="fileit-brand-mark" aria-hidden="true"><FileCheck2 size={20} strokeWidth={2.25} /></span>
            <span className="fileit-brand-name">File<span>It</span></span>
          </a>
          <p className="footer-brand-description">A clearer connection between people who need digital help and local cyber cafe professionals.</p>
          <div className="footer-brand-pills"><span><i /> PEOPLE FIRST</span><span>LOCAL BY DESIGN</span></div>
        </div>

        <nav className="footer-link-column" aria-label="Explore FileIt" data-footer-item>
          <h3>EXPLORE</h3>
          <a href="#discover">Services <ArrowUpRight size={12} /></a>
          <a href="#how-it-works">How it works <ArrowUpRight size={12} /></a>
          <a href="#why-fileit">Why FileIt <ArrowUpRight size={12} /></a>
          <a href="#faq">FAQs <ArrowUpRight size={12} /></a>
        </nav>

        <nav className="footer-link-column" aria-label="FileIt partners" data-footer-item>
          <h3>FOR PARTNERS</h3>
          <a href="#partners">Cyber cafe partners <ArrowUpRight size={12} /></a>
          <a href="#partners">Partner enquiry <ArrowUpRight size={12} /></a>
          <a href="#quick-start">Find local assistance <ArrowUpRight size={12} /></a>
        </nav>

        <div className="footer-promise" data-footer-item>
          <span className="footer-promise-icon"><ShieldCheck size={20} /></span>
          <span className="footer-promise-label">A NOTE ON TRUST</span>
          <b>Your details.<br />Your decision.</b>
          <p>Review the process, confirm charges and never share OTPs, passwords or payment PINs.</p>
          <a href="#why-fileit">Our approach <ArrowRight size={14} /></a>
        </div>
      </div>

      <div className="footer-bottom-pro">
        <span>© {year} FileIt. All rights reserved.</span>
        <span className="footer-bottom-note">A simpler connection to local digital assistance.</span>
        <a className="footer-back-top" href="#home">BACK TO TOP <MoveUpRight size={14} /></a>
      </div>
    </footer>
  );
}

function MotionSystem() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis;
    let ticker;
    if (!reduceMotion) {
      lenis = new Lenis({
        duration: 1.18,
        smoothWheel: true,
        wheelMultiplier: 0.88,
        touchMultiplier: 1.05,
        syncTouch: false,
        anchors: true,
      });
      lenis.on('scroll', ScrollTrigger.update);
      ticker = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = reduceMotion ? null : gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(element,
          { opacity: 0, y: 42, filter: 'blur(5px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 86%', once: true } },
        );
      });
      gsap.fromTo('[data-service-card]',
        { opacity: 0, y: 55, rotateY: 7, transformPerspective: 900 },
        { opacity: 1, y: 0, rotateY: 0, duration: 0.85, stagger: 0.11, ease: 'power3.out', scrollTrigger: { trigger: '.service-grid', start: 'top 82%', once: true } },
      );
      gsap.fromTo('[data-step]',
        { opacity: 0.28, x: 28 },
        { opacity: 1, x: 0, duration: 0.75, stagger: 0.16, ease: 'power2.out', scrollTrigger: { trigger: '.steps-list', start: 'top 82%', once: true } },
      );
      gsap.fromTo('[data-principle]',
        { opacity: 0, y: 50, rotateX: -7 },
        { opacity: 1, y: 0, rotateX: 0, duration: 0.9, stagger: 0.16, ease: 'power3.out', scrollTrigger: { trigger: '.principle-grid', start: 'top 83%', once: true } },
      );
      gsap.to('.journey-graphic', { y: -45, rotateZ: 3, ease: 'none', scrollTrigger: { trigger: '.process-section', start: 'top bottom', end: 'bottom top', scrub: 1.2 } });
      gsap.to('.quickstart-orb-one', { y: 90, x: -35, ease: 'none', scrollTrigger: { trigger: '.quickstart-section', start: 'top bottom', end: 'bottom top', scrub: 1 } });
      gsap.to('.partner-visual', { y: -22, ease: 'none', scrollTrigger: { trigger: '.partner-section', start: 'top bottom', end: 'bottom top', scrub: 1 } });
      gsap.fromTo('.final-cta h2',
        { opacity: 0, y: 35, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.final-cta', start: 'top 78%', once: true } },
      );
      gsap.fromTo('.footer-cta-panel',
        { opacity: 0, y: 38, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.fileit-footer', start: 'top 88%', once: true } },
      );
      gsap.fromTo('[data-footer-item]',
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: '.footer-main-pro', start: 'top 88%', once: true } },
      );
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh, { once: true });
    const refreshTimer = window.setTimeout(refresh, 700);

    return () => {
      window.removeEventListener('load', refresh);
      window.clearTimeout(refreshTimer);
      if (ctx) ctx.revert();
      if (lenis) {
        if (ticker) gsap.ticker.remove(ticker);
        lenis.destroy();
      }
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);
  return null;
}

export default function App() {
  const [loaderPhase, setLoaderPhase] = useState('visible');
  const leaveRef = useRef(null);
  const removeRef = useRef(null);

  const finishIntro = () => {
    window.clearTimeout(leaveRef.current);
    window.clearTimeout(removeRef.current);
    setLoaderPhase('leaving');
    removeRef.current = window.setTimeout(() => setLoaderPhase('done'), 540);
  };

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.classList.add('intro-active');
    leaveRef.current = window.setTimeout(() => setLoaderPhase('leaving'), reduceMotion ? 100 : 1120);
    removeRef.current = window.setTimeout(() => {
      setLoaderPhase('done');
      document.body.classList.remove('intro-active');
    }, reduceMotion ? 360 : 1620);
    return () => {
      window.clearTimeout(leaveRef.current);
      window.clearTimeout(removeRef.current);
      document.body.classList.remove('intro-active');
    };
  }, []);

  useEffect(() => {
    if (loaderPhase === 'done') document.body.classList.remove('intro-active');
  }, [loaderPhase]);

  return <>
    {loaderPhase !== 'done' && <Preloader leaving={loaderPhase === 'leaving'} onSkip={finishIntro} />}
    <div className={`site-shell ${loaderPhase === 'done' ? 'site-shell-ready' : ''}`}>
      <MotionSystem />
      <Header />
      <main>
        <Hero />
        <TrustMarquee />
        <Services />
        <HowItWorks />
        <WhyFileIt />
        <QuickStart />
        <Partners />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <a className="floating-help" href="#faq"><CircleHelp size={18} /><span>Need help?</span></a>
    </div>
  </>;
}
