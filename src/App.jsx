import React, { Suspense, useEffect, useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight, ArrowUpRight, Menu, X, Search, MapPin, ShieldCheck,
  FileText, GraduationCap, BriefcaseBusiness, CreditCard, CheckCircle2,
  Clock3, Headphones, Smartphone, ChevronDown, Sparkles, UserRound,
  Building2, Zap, Globe2, MessageCircle, Instagram, Linkedin, Facebook
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { icon: GraduationCap, title: 'Education & exams', desc: 'Admissions, scholarships, exam forms and admit cards.', tag: 'STUDENTS' },
  { icon: BriefcaseBusiness, title: 'Jobs & careers', desc: 'Government job applications, results and recruitment forms.', tag: 'CAREER' },
  { icon: FileText, title: 'Certificates & documents', desc: 'Apply for essential certificates and document services.', tag: 'DOCUMENTS' },
  { icon: CreditCard, title: 'Government services', desc: 'Access everyday digital and public utility services.', tag: 'E-SERVICES' },
];

const steps = [
  ['01', 'Find a nearby cafe', 'Discover a verified cyber cafe near your home, college or workplace.'],
  ['02', 'Choose your service', 'Select the form or registration you need help completing.'],
  ['03', 'Connect & get it done', 'Share your requirements and coordinate with the cafe partner.'],
];

function Orb() {
  const globe = useRef();
  const nodePositions = useMemo(() => {
    const positions = [];
    const count = 260;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const angle = goldenAngle * i;
      positions.push(Math.cos(angle) * radius * 1.47, y * 1.47, Math.sin(angle) * radius * 1.47);
    }
    return new Float32Array(positions);
  }, []);

  useFrame((state, delta) => {
    if (globe.current) {
      globe.current.rotation.y += delta * 0.12;
      globe.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.045;
    }
  });

  return (
    <Float speed={0.85} rotationIntensity={0.08} floatIntensity={0.18}>
      <group ref={globe}>
        <mesh>
          <sphereGeometry args={[1.4, 48, 48]} />
          <meshPhysicalMaterial
            color="#082744"
            metalness={0.58}
            roughness={0.25}
            clearcoat={1}
            clearcoatRoughness={0.16}
            emissive="#073b67"
            emissiveIntensity={0.5}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.435, 3]} />
          <meshBasicMaterial color="#62e6f7" wireframe transparent opacity={0.42} />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial color="#a0f4ff" size={0.027} transparent opacity={0.92} sizeAttenuation />
        </points>
        <mesh rotation={[Math.PI * 0.42, 0.25, 0.28]}>
          <torusGeometry args={[1.96, 0.009, 10, 220]} />
          <meshBasicMaterial color="#a06cff" transparent opacity={0.9} />
        </mesh>
        <mesh rotation={[1.08, -0.52, -0.4]}>
          <torusGeometry args={[2.12, 0.008, 10, 220]} />
          <meshBasicMaterial color="#37cfff" transparent opacity={0.68} />
        </mesh>
        <mesh position={[1.95, 0.04, 0.12]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color="#d9a4ff" />
        </mesh>
      </group>
    </Float>
  );
}

function HeroScene() {
  const group = useRef();
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.13, 0.035);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -state.pointer.y * 0.08, 0.035);
    }
  });
  return (
    <group ref={group}>
      <Stars radius={80} depth={45} count={1250} factor={3} saturation={0.65} fade speed={0.28} />
      <ambientLight intensity={0.65} />
      <pointLight position={[3, 2, 4]} intensity={2.2} color="#38cfff" />
      <pointLight position={[-3, -1, -2]} intensity={1.6} color="#8b65ff" />
      <Orb />
    </group>
  );
}

function Preloader({ leaving }) {
  return (
    <div className={`preloader ${leaving ? 'preloader-leaving' : ''}`} role="status" aria-label="Loading Avedan">
      <div className="preloader-vignette" />
      <img className="preloader-globe" src="/avedan-network-globe.webp" alt="" />
      <div className="preloader-content">
        <div className="preloader-brand"><span className="preloader-symbol">A</span><span>avedan<span className="preloader-dot">.</span></span></div>
        <p className="preloader-tagline">CONNECT <i /> APPLY <i /> SIMPLIFY</p>
        <div className="preloader-progress"><span /></div>
        <small>PREPARING YOUR DIGITAL EXPERIENCE</small>
      </div>
      <div className="preloader-corner">A V E D A N <span> / </span> DIGITAL ACCESS</div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Avedan home">
        <span className="brand-mark"><span /></span><span>avedan<span className="brand-dot">.</span></span>
      </a>
      <nav className={open ? 'nav-links nav-open' : 'nav-links'}>
        <a href="#services" onClick={() => setOpen(false)}>Services</a>
        <a href="#how-it-works" onClick={() => setOpen(false)}>How it works</a>
        <a href="#partners" onClick={() => setOpen(false)}>For cyber cafes</a>
        <a href="#about" onClick={() => setOpen(false)}>About</a>
      </nav>
      <div className="header-actions">
        <a className="login-link" href="#contact">Sign in</a>
        <a className="button button-small button-primary" href="#find-cafe">Find a cafe <ArrowUpRight size={15}/></a>
      </div>
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    </header>
  );
}

function Hero() {
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const sceneRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-kicker', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .8, delay: .2 });
      gsap.fromTo(titleRef.current, { opacity: 0, y: 70, rotateX: -22, transformOrigin: '50% 100%' }, { opacity: 1, y: 0, rotateX: 0, duration: 1.25, ease: 'power4.out', delay: .3 });
      gsap.fromTo(subRef.current, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .9, delay: .8 });
      gsap.fromTo('.hero-cta', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .8, stagger: .12, delay: 1 });
      gsap.to('.hero-title-wrap', { yPercent: 24, opacity: .18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to(sceneRef.current, { y: 110, scale: 1.15, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    });
    return () => ctx.revert();
  }, []);
  return (
    <section className="hero" id="home">
      <div className="hero-grid" />
      <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
      <div className="hero-copy">
        <div className="hero-kicker"><span className="live-dot"/> YOUR DIGITAL WORK, SIMPLIFIED <span className="kicker-line"/></div>
        <div className="hero-title-wrap">
          <h1 ref={titleRef} className="hero-title">Avedan<span className="hero-period">.</span></h1>
          <div className="hero-subtitle">A simpler way to get<br/><em>things done online.</em></div>
        </div>
        <p ref={subRef} className="hero-description">From application forms to registrations, connect with a trusted cyber cafe and move forward — without the confusion.</p>
        <div className="hero-buttons">
          <a href="#find-cafe" className="button button-primary hero-cta">Find a cyber cafe <ArrowRight size={17}/></a>
          <a href="#how-it-works" className="button button-ghost hero-cta">See how it works <span className="play-icon">↘</span></a>
        </div>
        <div className="hero-proof"><div className="proof-avatars"><span>A</span><span>R</span><span>S</span><b>+</b></div><span>Bringing people and digital services closer.</span></div>
      </div>
      <div className="hero-visual" ref={sceneRef}>
        <div className="scene-label label-top"><span className="scene-pulse"/> DIGITAL ACCESS, REIMAGINED</div>
        <div className="scene-canvas"><Canvas camera={{ position: [0, 0, 6.5], fov: 42 }} dpr={[1, 1.8]}><Suspense fallback={null}><HeroScene/></Suspense></Canvas></div>
        <div className="floating-card card-top"><span className="mini-icon"><ShieldCheck size={16}/></span><div><b>Trusted connections</b><small>Local help, made easy</small></div></div>
        <div className="floating-card card-bottom"><span className="mini-icon cyan"><Zap size={16}/></span><div><b>One simple start</b><small>Your next step is closer</small></div></div>
        <div className="scene-coordinate">26° 50' N &nbsp; 80° 56' E <span>•</span> INDIA</div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"><i/></div><span>01 / 04</span></div>
    </section>
  );
}

function SectionIntro({ eyebrow, title, copy, align = 'left' }) {
  return <div className={`section-intro ${align === 'center' ? 'center' : ''}`}><div className="eyebrow"><span/>{eyebrow}</div><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="section-topline"><span>WHAT YOU CAN DO</span><span>02 — SERVICES</span></div>
      <SectionIntro eyebrow="A WORLD OF SERVICES" title={<>Everyday tasks.<br/><em>Made effortless.</em></>} copy="The digital world has a lot to offer. Avedan helps you find the right local assistance to get started."/>
      <div className="service-grid">
        {services.map((item, i) => { const Icon = item.icon; return <article className="service-card" key={item.title}>
          <div className="service-card-top"><span className="service-icon"><Icon size={22}/></span><span className="service-tag">{item.tag}</span></div>
          <div><h3>{item.title}</h3><p>{item.desc}</p></div>
          <a href="#find-cafe" className="round-arrow" aria-label={`Explore ${item.title}`}><ArrowUpRight size={18}/></a>
          <span className="service-index">0{i + 1}</span>
        </article>})}
      </div>
      <div className="services-foot"><span>AND MUCH MORE TO COME</span><a href="#contact">Have a service in mind? <ArrowUpRight size={15}/></a></div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section process-section" id="how-it-works">
      <div className="process-orb"><div className="process-orb-inner"><Globe2 size={44}/><span>AV</span></div><div className="orbit orbit-a"/><div className="orbit orbit-b"/></div>
      <div className="process-content">
        <div className="section-topline"><span>THREE STEPS. THAT'S IT.</span><span>03 — THE PROCESS</span></div>
        <SectionIntro eyebrow="SIMPLE BY DESIGN" title={<>From “I need help”<br/>to <em>“It's done.”</em></>} copy="No complicated process. No unnecessary back and forth. Just a clearer path to getting your online work done."/>
        <div className="steps-list">{steps.map(([num, title, desc]) => <div className="step" key={num}><span className="step-num">{num}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight className="step-arrow" size={18}/></div>)}</div>
      </div>
    </section>
  );
}

function Finder() {
  const [location, setLocation] = useState('');
  const [service, setService] = useState('Any service');
  const [submitted, setSubmitted] = useState(false);
  function submit(e) { e.preventDefault(); setSubmitted(true); }
  return (
    <section className="finder-section" id="find-cafe">
      <div className="finder-glow"/>
      <div className="finder-content">
        <div className="eyebrow"><span/> START RIGHT HERE</div>
        <h2>Your next step<br/>is <em>closer than you think.</em></h2>
        <p>Tell us where you are and what you need. We'll help you take the next step.</p>
        <form className="finder-form" onSubmit={submit}>
          <label className="finder-field"><MapPin size={19}/><span><small>YOUR LOCATION</small><input required value={location} onChange={e => setLocation(e.target.value)} placeholder="Enter city or PIN code"/></span></label>
          <label className="finder-field select-field"><FileText size={19}/><span><small>WHAT DO YOU NEED?</small><select value={service} onChange={e => setService(e.target.value)}><option>Any service</option><option>Education & exams</option><option>Jobs & careers</option><option>Certificates & documents</option><option>Government services</option></select></span><ChevronDown size={15}/></label>
          <button className="button button-primary finder-submit" type="submit">Find a cafe <ArrowRight size={17}/></button>
        </form>
        {submitted && <div className="form-feedback"><CheckCircle2 size={17}/> Search details saved in this demo. Connect a backend to show nearby cyber cafes.</div>}
        <div className="finder-note"><ShieldCheck size={15}/> Built around trusted local connections</div>
      </div>
      <div className="finder-side-note">LOCAL EXPERTISE. DIGITAL CONVENIENCE.</div>
    </section>
  );
}

function Partners() {
  return (
    <section className="section partner-section" id="partners">
      <div className="partner-copy"><div className="eyebrow"><span/> FOR CYBER CAFE OWNERS</div><h2>Good at helping people?<br/><em>Grow with Avedan.</em></h2><p>Bring your cyber cafe online, meet people who need your services and build stronger local connections.</p><a href="#contact" className="button button-dark">Become a partner <ArrowUpRight size={17}/></a></div>
      <div className="partner-art"><div className="partner-ring ring-one"/><div className="partner-ring ring-two"/><div className="partner-tile tile-main"><Building2 size={35}/><b>Your cafe</b><small>One local partner</small></div><div className="partner-tile tile-mini"><UserRound size={19}/><span>More customers</span></div><div className="partner-tile tile-mini tile-mini-two"><Zap size={19}/><span>More opportunities</span></div><div className="partner-cross">+</div></div>
    </section>
  );
}

function About() {
  return <section className="about-strip" id="about"><div className="about-mark">a<span>.</span></div><div><div className="eyebrow"><span/> THE AVEDAN IDEA</div><h2>Technology should open doors.<br/><em>Not create more hurdles.</em></h2></div><p>We believe access to digital services should feel simple, welcoming and within reach — wherever you are.</p></section>;
}

function Footer() {
  return <footer className="footer" id="contact"><div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><span/></span><span>avedan<span className="brand-dot">.</span></span></a><p>Your digital work,<br/>made simple.</p><a className="footer-email" href="mailto:hello@avedan.in">hello@avedan.in <ArrowUpRight size={16}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Avedan. All rights reserved.</span><div><a href="#about">About</a><a href="#services">Services</a><a href="#contact">Contact</a></div><div className="socials"><a href="#contact" aria-label="Instagram"><Instagram size={16}/></a><a href="#contact" aria-label="LinkedIn"><Linkedin size={16}/></a><a href="#contact" aria-label="Facebook"><Facebook size={16}/></a></div></div></footer>;
}

export default function App() {
  const [loaderPhase, setLoaderPhase] = useState('visible');

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const leaveDelay = reduceMotion ? 450 : 2700;
    const removeDelay = reduceMotion ? 650 : 3650;
    const leaveTimer = window.setTimeout(() => setLoaderPhase('leaving'), leaveDelay);
    const removeTimer = window.setTimeout(() => setLoaderPhase('done'), removeDelay);
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  useEffect(() => {
    const reveal = gsap.utils.toArray('.service-card, .step, .partner-copy, .about-strip > *');
    reveal.forEach((el) => gsap.fromTo(el, { opacity: 0, y: 35 }, { opacity: 1, y: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return <>
    {loaderPhase !== 'done' && <Preloader leaving={loaderPhase === 'leaving'} />}
    <div className={`site-shell ${loaderPhase === 'done' ? 'site-shell-ready' : ''}`}>
      <Header/><main><Hero/><Services/><HowItWorks/><Finder/><Partners/><About/></main><Footer/>
      <a className="floating-help" href="mailto:hello@avedan.in"><MessageCircle size={18}/><span>Need help?</span></a>
    </div>
  </>;
}
