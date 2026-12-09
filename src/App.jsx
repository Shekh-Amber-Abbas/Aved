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


const directoryItems = [
  { id: 'upsc-civil', type: 'jobs', organization: 'UPSC', title: 'Civil Services, NDA & national examinations', description: 'Understand the application flow, eligibility notes and document checklist for national-level examinations.', location: 'All India', tag: 'Recruitment guide', department: 'UPSC' },
  { id: 'rbi-careers', type: 'jobs', organization: 'RBI', title: 'Banking and Grade A career pathways', description: 'Explore recruitment information and prepare the documents commonly requested during applications.', location: 'All India', tag: 'Career information', department: 'RBI' },
  { id: 'bhel-jobs', type: 'jobs', organization: 'BHEL', title: 'Engineering and technical opportunities', description: 'A starting point for technical recruitment information, application steps and supporting documents.', location: 'All India', tag: 'Technical roles', department: 'BHEL' },
  { id: 'rrb-jobs', type: 'jobs', organization: 'RRB', title: 'Railway recruitment and exam notices', description: 'Find guidance for railway recruitment applications, registration details and exam-related tasks.', location: 'All India', tag: 'Railway careers', department: 'RRB' },
  { id: 'state-psc', type: 'jobs', organization: 'STATE PSC', title: 'State public service examinations', description: 'Get help understanding state-level application requirements and preparing the required documents.', location: 'State-wise', tag: 'State recruitment', department: 'State PSC' },
  { id: 'assam-rifles', type: 'jobs', organization: 'ASSAM RIFLES', title: 'Assam Rifles recruitment information', description: 'Explore recruitment pathways and prepare the documents commonly requested during defence applications.', location: 'Assam / All India', tag: 'Defence careers', department: 'Assam Rifles' },
  { id: 'aiims-guwahati', type: 'jobs', organization: 'AIIMS GUWAHATI', title: 'Institute recruitment and career information', description: 'A starting point for institute recruitment information, role requirements and application preparation.', location: 'Guwahati, Assam', tag: 'Institute careers', department: 'AIIMS Guwahati' },
  { id: 'bank-of-baroda', type: 'jobs', organization: 'BANK OF BARODA', title: 'Banking recruitment information', description: 'Explore banking career information and organise the documents needed for recruitment applications.', location: 'All India', tag: 'Banking careers', department: 'Bank of Baroda' },
  { id: 'btc-tet', type: 'jobs', organization: 'BTC', title: 'Bodoland Territorial Council TET information', description: 'Find a starting point for teacher eligibility and regional recruitment application preparation.', location: 'Bodoland Territorial Region', tag: 'Teacher eligibility', department: 'BTC' },

  { id: 'jee-main', type: 'college', organization: 'NTA', title: 'JEE Main application support', description: 'Get help with candidate details, document preparation and the examination application process.', location: 'All India', tag: 'Entrance exam', department: 'NTA' },
  { id: 'cuet-admission', type: 'college', organization: 'NTA', title: 'CUET UG and PG admissions', description: 'Understand registration steps, programme selection and the documents needed for applications.', location: 'All India', tag: 'University entrance', department: 'NTA' },
  { id: 'cmat-admission', type: 'college', organization: 'NTA', title: 'CMAT management admissions', description: 'Prepare for management entrance registration with a clear document and information checklist.', location: 'All India', tag: 'Management entrance', department: 'NTA' },
  { id: 'ugc-scholarship', type: 'college', organization: 'UGC', title: 'Scholarships and fellowship information', description: 'Find guidance on scholarship forms, supporting records and application preparation.', location: 'All India', tag: 'Scholarships', department: 'UGC' },
  { id: 'asseb-hslc', type: 'college', organization: 'ASSEB', title: 'HSLC and board examination forms', description: 'Get assistance with examination registrations, corrections and document uploads for the state board process.', location: 'Assam', tag: 'Board examinations', department: 'ASSEB' },
  { id: 'university-forms', type: 'college', organization: 'ASSAM UNIVERSITY', title: 'UG and PG admission applications', description: 'Explore admission form assistance for universities, colleges and higher-education programmes.', location: 'Assam', tag: 'Admissions', department: 'Assam University' },
  { id: 'assam-agri-university', type: 'college', organization: 'ASSAM AGRICULTURAL UNIVERSITY', title: 'Agricultural university admissions', description: 'Find guidance for programme applications, candidate details and supporting documents.', location: 'Assam', tag: 'Higher education', department: 'Assam Agricultural University' },
  { id: 'ishan-uday', type: 'college', organization: 'UGC', title: 'Ishan Uday scholarship information', description: 'Explore scholarship information and prepare the documents required by the official application process.', location: 'North Eastern Region', tag: 'Scholarship', department: 'UGC' },
  { id: 'nijut-moina', type: 'college', organization: 'GOVT. OF ASSAM', title: 'Nijut Moina student scheme information', description: 'A guide-style starting point for understanding scheme requirements and application documents.', location: 'Assam', tag: 'Student scheme', department: 'Assam Government' },
  { id: 'nijut-babua', type: 'college', organization: 'GOVT. OF ASSAM', title: 'Nijut Babua scheme information', description: 'Explore scheme-related information and the documents that may be required by the official process.', location: 'Assam', tag: 'Student scheme', department: 'Assam Government' },

  { id: 'fssai', type: 'services', organization: 'FSSAI', title: 'Food business registration and licensing', description: 'Get help understanding the application steps and preparing business information and documents.', location: 'Service availability varies', tag: 'Business service', department: 'FSSAI' },
  { id: 'udyam', type: 'services', organization: 'MSME', title: 'Udyam registration assistance', description: 'Prepare the information needed for an MSME registration process and review details before submission.', location: 'Online service', tag: 'Business service', department: 'MSME' },
  { id: 'voter-id', type: 'services', organization: 'ELECTION COMMISSION', title: 'Voter ID application and correction', description: 'Find assistance for voter registration, details correction and related document preparation.', location: 'Location and eligibility vary', tag: 'Citizen service', department: 'Election Commission' },
  { id: 'police-verification', type: 'services', organization: 'ASSAM POLICE', title: 'Police verification support', description: 'Get help understanding the online request flow and the documents required by the relevant authority.', location: 'Assam', tag: 'Public service', department: 'Assam Police' },
  { id: 'ayushman-bharat', type: 'services', organization: 'AYUSHMAN BHARAT', title: 'Health scheme information and assistance', description: 'Find help understanding relevant scheme information and the official eligibility and document requirements.', location: 'Availability varies', tag: 'Health scheme', department: 'Ayushman Bharat' },
  { id: 'car-insurance', type: 'services', organization: 'VEHICLE SERVICES', title: 'Car insurance and policy renewal assistance', description: 'Get help reviewing policy details and navigating insurer or official service channels.', location: 'Provider-dependent', tag: 'Insurance support', department: 'Vehicle Services' },
  { id: 'bike-insurance', type: 'services', organization: 'VEHICLE SERVICES', title: 'Bike and scooter insurance support', description: 'Find assistance for policy renewal information and document preparation through a service provider.', location: 'Provider-dependent', tag: 'Insurance support', department: 'Vehicle Services' },
  { id: 'parivahan', type: 'services', organization: 'PARIVAHAN', title: 'Driving licence and vehicle services', description: 'Find assistance for selected transport-related online services and document preparation.', location: 'Service availability varies', tag: 'Transport service', department: 'Parivahan' },
  { id: 'digital-desk', type: 'services', organization: 'LOCAL DIGITAL DESK', title: 'Print, scan and document upload', description: 'Connect with a local cyber cafe for practical help with scanning, printing and uploading files.', location: 'Local service', tag: 'Everyday assistance', department: 'Local Digital Desk' },

  { id: 'resume-builder', type: 'tools', organization: 'FILEIT TOOLS', title: 'Resume builder', description: 'Create a clean, professional resume with structured sections for education, experience and skills.', location: 'Digital tool concept', tag: 'Career tool', department: 'FileIt' },
  { id: 'document-locker', type: 'tools', organization: 'FILEIT TOOLS', title: 'Document locker', description: 'A planned personal space to organise important digital documents and keep them easy to find.', location: 'Digital tool concept', tag: 'Document tool', department: 'FileIt' },
  { id: 'image-scanner', type: 'tools', organization: 'FILEIT TOOLS', title: 'Image scanner', description: 'A planned scan-and-crop workflow to help prepare clearer document images for online forms.', location: 'Digital tool concept', tag: 'Document tool', department: 'FileIt' },
  { id: 'pdf-tools', type: 'tools', organization: 'FILEIT TOOLS', title: 'PDF preparation tools', description: 'A planned toolkit for common file-preparation tasks such as organising and resizing documents.', location: 'Digital tool concept', tag: 'Productivity tool', department: 'FileIt' },
];

const directoryCategories = [
  { id: 'jobs', icon: BriefcaseBusiness, title: 'Government jobs', detail: 'Recruitment and career applications', count: '01' },
  { id: 'college', icon: GraduationCap, title: 'College & exams', detail: 'Admissions, entrance tests and scholarships', count: '02' },
  { id: 'services', icon: Landmark, title: 'Official work', detail: 'Documents and citizen services', count: '03' },
  { id: 'tools', icon: ScanLine, title: 'Career & document tools', detail: 'Resume, scan and document utilities', count: '04' },
];

const departments = ['AIIMS Guwahati', 'Assam Agricultural University', 'Assam Rifles', 'Assam University', 'ASSEB', 'Ayushman Bharat', 'Bank of Baroda', 'BTC', 'UPSC', 'RBI', 'BHEL', 'RRB', 'NTA', 'UGC', 'FSSAI', 'MSME', 'Parivahan', 'Vehicle Services', 'Assam Police'];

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
      <img className="preloader-globe" src="/fileit-network-globe.webp" alt="" fetchPriority="high" decoding="async" />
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
        <a href="#directory" onClick={close}>Explore directory</a>
        <a href="#app-preview" onClick={close}>App preview</a>
        <a href="#how-it-works" onClick={close}>How it works</a>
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


function FileItAppPreview() {
  const [activeScreen, setActiveScreen] = useState(0);
  const screens = [
    { label: 'Job Desk', eyebrow: 'APPLICATION OVERVIEW', title: 'Civil Services application', status: 'DRAFT CHECKLIST', rows: [['Application type', 'Recruitment form'], ['Documents', '4 items to review'], ['Candidate details', 'Ready to check']], note: 'Review the official notification before submitting.' },
    { label: 'Documents', eyebrow: 'MY DOCUMENTS', title: 'Your document locker', status: 'ORGANISED VIEW', rows: [['Identity proof', 'Added to preview'], ['Education records', '2 files listed'], ['Photograph', 'Review image quality']], note: 'A planned document workspace. Secure storage needs backend integration.' },
    { label: 'Resume', eyebrow: 'CAREER TOOLKIT', title: 'Build your resume', status: 'PROFILE PREVIEW', rows: [['Education', 'Add qualifications'], ['Experience', 'Add your work'], ['Skills', 'Highlight strengths']], note: 'A concept preview of the FileIt resume experience.' },
    { label: 'Profile', eyebrow: 'YOUR FILEIT PROFILE', title: 'One place to start', status: 'PROFILE SETUP', rows: [['Personal details', 'Review information'], ['Preferred location', 'Add your area'], ['Saved services', 'Explore directory']], note: 'Keep your details accurate and share only what a service needs.' },
  ];
  const screen = screens[activeScreen];
  return (
    <section className="app-preview-section" id="app-preview">
      <div className="app-preview-gridline" />
      <div className="app-preview-inner">
        <div className="app-preview-copy" data-reveal>
          <span className="app-preview-kicker"><i /> THE FILEIT EXPERIENCE / 01</span>
          <h2>Your digital desk.<br /><em>One clearer view.</em></h2>
          <p>Explore a product concept designed to make job applications, document preparation and everyday online tasks easier to organise.</p>
          <div className="app-screen-tabs" role="tablist" aria-label="FileIt app preview screens">
            {screens.map((item, index) => (
              <button key={item.label} className={activeScreen === index ? 'app-screen-tab active' : 'app-screen-tab'} onClick={() => setActiveScreen(index)} role="tab" aria-selected={activeScreen === index}>
                <span>0{index + 1}</span>{item.label}<ArrowUpRight size={13} />
              </button>
            ))}
          </div>
          <div className="app-preview-note"><ShieldCheck size={16} /><span>Interactive UI concept — product tools and personal accounts require live app services.</span></div>
          <a className="app-preview-link" href="#directory">Explore what you can do <ArrowRight size={15} /></a>
        </div>

        <div className="app-device-stage" data-app-device>
          <div className="app-device-orbit orbit-first" /><div className="app-device-orbit orbit-second" />
          <span className="app-device-spark spark-one" /><span className="app-device-spark spark-two" /><span className="app-device-spark spark-three" />
          <div className="app-phone-shell" aria-label="Interactive FileIt mobile app preview">
            <div className="app-phone-side side-left" /><div className="app-phone-side side-right" />
            <div className="app-phone-screen">
              <div className="app-phone-status"><span>9:41</span><span>●●●  ▰</span></div>
              <div className="app-phone-header"><span className="app-mini-logo"><FileCheck2 size={14} /></span><b>File<span>It</span></b><span className="app-avatar">F</span></div>
              <div className="app-phone-greeting"><small>YOUR DIGITAL WORKSPACE</small><b>Hello, there.</b><span>What would you like to work on?</span></div>
              <div className="app-phone-feature">
                <div className="app-phone-feature-top"><span>{screen.eyebrow}</span><span className="app-demo-pill">DEMO</span></div>
                <h3>{screen.title}</h3>
                <div className="app-phone-progress"><i /></div>
                <span className="app-phone-status-label">{screen.status}</span>
              </div>
              <div className="app-phone-list-title">QUICK OVERVIEW <span>VIEW ALL</span></div>
              <div className="app-phone-rows">
                {screen.rows.map(([label, value]) => <div className="app-phone-row" key={label}><span><i />{label}</span><b>{value}</b></div>)}
              </div>
              <div className="app-phone-tip"><ShieldCheck size={12} />{screen.note}</div>
              <div className="app-phone-nav"><span className="selected"><Globe2 size={13} />Home</span><span><Files size={13} />Files</span><span><UserRound size={13} />Profile</span></div>
            </div>
          </div>
          <div className="app-float-card app-float-card-top"><span><FileText size={16} /></span><div><b>Application desk</b><small>Organise your next step</small></div></div>
          <div className="app-float-card app-float-card-bottom"><span><ScanLine size={16} /></span><div><b>Document tools</b><small>Scan · Prepare · Review</small></div></div>
          <div className="app-device-caption">FILEIT / PRODUCT PREVIEW <i /> 0{activeScreen + 1} — 04</div>
        </div>
      </div>
    </section>
  );
}

function DirectoryCard({ item }) {
  const typeLabel = item.type === 'jobs' ? 'GOVERNMENT JOBS' : item.type === 'college' ? 'COLLEGE & EXAMS' : item.type === 'services' ? 'OFFICIAL WORK' : 'FILEIT TOOLS';
  const Icon = item.type === 'jobs' ? BriefcaseBusiness : item.type === 'college' ? GraduationCap : item.type === 'services' ? Landmark : ScanLine;
  const linkTarget = item.type === 'tools' ? '#app-preview' : '#quick-start';
  return (
    <article className={`directory-card directory-card-${item.type}`} data-catalog-card>
      <div className="directory-card-top">
        <span className="directory-org-mark"><Icon size={17} /></span>
        <span className="directory-org-name">{item.organization}</span>
        <span className="directory-demo-label">EXAMPLE</span>
      </div>
      <span className="directory-type-label">{typeLabel}</span>
      <h4>{item.title}</h4>
      <p>{item.description}</p>
      <div className="directory-card-meta"><span><MapPin size={12} />{item.location}</span><span><ShieldCheck size={12} />Check official source</span></div>
      <a href={linkTarget} className="directory-card-link">{item.type === 'tools' ? 'View product concept' : 'Explore assistance'} <ArrowUpRight size={14} /></a>
    </article>
  );
}

function DirectoryExplorer() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [department, setDepartment] = useState('All');
  const departmentRail = useRef(null);
  const cleanQuery = query.trim().toLowerCase();
  const filtered = directoryItems.filter((item) => {
    const matchesCategory = category === 'all' || item.type === category;
    const matchesDepartment = department === 'All' || item.department === department;
    const haystack = `${item.organization} ${item.title} ${item.description} ${item.location} ${item.department} ${item.tag}`.toLowerCase();
    return matchesCategory && matchesDepartment && (!cleanQuery || haystack.includes(cleanQuery));
  });
  const groupMeta = [
    { id: 'jobs', number: '01', title: 'Government jobs', subtitle: 'Recruitment pathways and career information', icon: BriefcaseBusiness },
    { id: 'college', number: '02', title: 'College & exams', subtitle: 'Admissions, examinations and scholarships', icon: GraduationCap },
    { id: 'services', number: '03', title: 'Official work', subtitle: 'Documents and everyday citizen services', icon: Landmark },
    { id: 'tools', number: '04', title: 'Career & document tools', subtitle: 'A look at the FileIt product toolkit', icon: ScanLine },
  ];
  const visibleGroups = groupMeta.map((group) => ({ ...group, items: filtered.filter((item) => item.type === group.id) })).filter((group) => group.items.length > 0);
  const scrollDepartments = (direction) => {
    if (departmentRail.current) departmentRail.current.scrollBy({ left: direction * 250, behavior: 'smooth' });
  };
  const clearFilters = () => { setQuery(''); setCategory('all'); setDepartment('All'); };

  return (
    <section className="directory-section" id="directory">
      <div className="directory-shell">
        <div className="directory-heading-row">
          <div>
            <span className="directory-kicker"><i /> THE FILEIT DIRECTORY / 02</span>
            <h2>Find your next<br /><em>digital step.</em></h2>
            <p>Explore recruitment, education, official services and practical digital tools — all from one starting point.</p>
          </div>
          <div className="directory-side-note"><span>01 — DISCOVER</span><b>One starting point.<br />More ways forward.</b></div>
        </div>

        <form className="directory-search" onSubmit={(event) => { event.preventDefault(); document.querySelector('.directory-results-head')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} role="search">
          <Search size={19} />
          <input value={query} onChange={(event) => { setQuery(event.target.value); setDepartment('All'); }} placeholder="Search jobs, departments, colleges or services..." aria-label="Search jobs, departments, colleges or services" />
          {query && <button className="directory-clear" type="button" onClick={() => setQuery('')}>Clear</button>}
          <button className="directory-search-button" type="submit">Search <ArrowRight size={15} /></button>
        </form>

        <div className="directory-category-grid" aria-label="Explore by category">
          <button className={category === 'jobs' ? 'directory-category active' : 'directory-category'} onClick={() => { setCategory(category === 'jobs' ? 'all' : 'jobs'); setDepartment('All'); }}>
            <span className="directory-category-icon"><BriefcaseBusiness size={20} /></span><span><b>Government jobs</b><small>Recruitment · Career updates</small></span><ArrowUpRight size={16} />
          </button>
          <button className={category === 'college' ? 'directory-category active' : 'directory-category'} onClick={() => { setCategory(category === 'college' ? 'all' : 'college'); setDepartment('All'); }}>
            <span className="directory-category-icon"><GraduationCap size={20} /></span><span><b>Colleges & exams</b><small>Admissions · Scholarships</small></span><ArrowUpRight size={16} />
          </button>
          <button className={category === 'services' ? 'directory-category active' : 'directory-category'} onClick={() => { setCategory(category === 'services' ? 'all' : 'services'); setDepartment('All'); }}>
            <span className="directory-category-icon"><FileText size={20} /></span><span><b>Official work</b><small>Documents · Citizen services</small></span><ArrowUpRight size={16} />
          </button>
          <button className={category === 'tools' ? 'directory-category active' : 'directory-category'} onClick={() => { setCategory(category === 'tools' ? 'all' : 'tools'); setDepartment('All'); }}>
            <span className="directory-category-icon"><ScanLine size={20} /></span><span><b>Resume & tools</b><small>Resume · Scan · Document tools</small></span><ArrowUpRight size={16} />
          </button>
        </div>

        <div className="department-browser">
          <div className="department-browser-head"><div><span className="department-eyebrow">BROWSE BY DEPARTMENT</span><h3>Explore trusted starting points.</h3></div><div className="department-arrows"><button type="button" onClick={() => scrollDepartments(-1)} aria-label="Scroll departments left"><ArrowRight className="arrow-reverse" size={15} /></button><button type="button" onClick={() => scrollDepartments(1)} aria-label="Scroll departments right"><ArrowRight size={15} /></button></div></div>
          <div className="department-rail" ref={departmentRail}>
            <button className={department === 'All' ? 'department-chip active' : 'department-chip'} onClick={() => setDepartment('All')}><span className="department-monogram">ALL</span><b>All areas</b></button>
            {departments.map((name, index) => <button key={name} className={department === name ? 'department-chip active' : 'department-chip'} onClick={() => { setDepartment(department === name ? 'All' : name); setCategory('all'); }}><span className={`department-monogram monogram-${index % 5}`}>{name.split(' ').map((word) => word[0]).join('').slice(0,3)}</span><b>{name}</b></button>)}
          </div>
        </div>

        <div className="directory-results-head">
          <span>{filtered.length} EXAMPLE {filtered.length === 1 ? 'ENTRY' : 'ENTRIES'}</span>
          <button type="button" onClick={clearFilters}>Reset filters <X size={13} /></button>
        </div>
        {visibleGroups.length ? visibleGroups.map((group) => {
          const GroupIcon = group.icon;
          return <section className="directory-group" key={group.id}>
            <div className="directory-group-heading"><span className="directory-group-icon"><GroupIcon size={17} /></span><div><h3>{group.title}</h3><p>{group.subtitle}</p></div><span className="directory-group-count">{String(group.items.length).padStart(2,'0')} / 0{groupMeta.findIndex((item) => item.id === group.id) + 1}</span></div>
            <div className="directory-card-grid">{group.items.map((item) => <DirectoryCard key={item.id} item={item} />)}</div>
          </section>;
        }) : <div className="directory-empty"><Search size={23} /><b>No matching examples found.</b><span>Try another keyword or reset the filters.</span><button type="button" onClick={clearFilters}>Clear filters</button></div>}
        <div className="directory-disclaimer"><ShieldCheck size={15} /><span>These are illustrative examples, not live vacancies or confirmed open applications. Always verify dates, eligibility, fees and requirements on the relevant official website before applying.</span></div>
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
      <span className="final-cta-kicker"><Sparkles size={14} /> READY FOR YOUR NEXT STEP?</span>
      <h2>Get your digital work<br /><em>in a clearer place.</em></h2>
      <p>Explore the FileIt experience and preview a toolkit designed around applications, documents and career preparation.</p>
      <div className="final-cta-tools">
        <span><LockKeyhole size={13} /> Document locker</span>
        <span><ScanLine size={13} /> Image scanner</span>
        <span><FileText size={13} /> Resume builder</span>
      </div>
      <div className="final-cta-actions-row">
        <a className="button button-primary" href="#app-preview">View app preview <ArrowRight size={17} /></a>
        <a className="final-cta-secondary" href="#directory">Browse services <ArrowUpRight size={15} /></a>
      </div>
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


function ScrollFrameProgress() {
  const progressRef = useRef(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    const requestUpdate = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  return <div className="scroll-frame-progress" aria-hidden="true"><span ref={progressRef} /></div>;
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
      gsap.fromTo('[data-catalog-card]',
        { opacity: 0, y: 34, rotateY: 3, transformPerspective: 1100 },
        { opacity: 1, y: 0, rotateY: 0, duration: 0.72, stagger: 0.055, ease: 'power3.out', scrollTrigger: { trigger: '.directory-results-head', start: 'top 85%', once: true } },
      );
      gsap.fromTo('.app-phone-shell',
        { y: 65, rotateY: -18, rotateZ: -5 },
        { y: -12, rotateY: -8, rotateZ: -2, ease: 'none', scrollTrigger: { trigger: '.app-preview-section', start: 'top bottom', end: 'bottom top', scrub: 1.2 } },
      );
      gsap.to('.app-device-stage', { y: -18, ease: 'none', scrollTrigger: { trigger: '.app-preview-section', start: 'top bottom', end: 'bottom top', scrub: 1.3 } });
      gsap.to('.directory-heading-row h2', { y: -22, ease: 'none', scrollTrigger: { trigger: '.directory-section', start: 'top bottom', end: 'top top', scrub: 1 } });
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
    leaveRef.current = window.setTimeout(() => setLoaderPhase('leaving'), reduceMotion ? 80 : 760);
    removeRef.current = window.setTimeout(() => {
      setLoaderPhase('done');
      document.body.classList.remove('intro-active');
    }, reduceMotion ? 260 : 1160);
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
      <ScrollFrameProgress />
      <Header />
      <main>
        <Hero />
        <TrustMarquee />
        <FileItAppPreview />
        <Services />
        <DirectoryExplorer />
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
