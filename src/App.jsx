import React, { useState } from 'react';
import './App.css';

const Navbar = () => (
  <nav className="navbar">
    <div className="container nav-content">
      <div className="logo">VITAL<span>FIT</span></div>
      <div className="nav-links">
        <a href="#programs">Programs</a>
        <a href="#trainers">Trainers</a>
        <a href="#pricing">Membership</a>
        <a href="#faq">FAQ</a>
        <button className="btn-primary">Join Now</button>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="hero-section">
    <div className="hero-overlay"></div>
    <div className="container hero-content">
      <h1 className="animate-fade-up">UNLEASH YOUR <br /><span className="text-gradient">ULTIMATE POTENTIAL</span></h1>
      <p className="animate-fade-up delay-1">Experience the future of fitness with elite coaching, state-of-the-art equipment, and a community that drives results.</p>
      <div className="hero-btns animate-fade-up delay-2">
        <button className="btn-primary">Start Free Trial</button>
        <button className="btn-outline">View Programs</button>
      </div>
    </div>
  </section>
);

const Stats = () => (
  <section className="stats-section container">
    <div className="stats-grid">
      <div className="stat-card glass-card animate-fade-up">
        <h3>500+</h3>
        <p>Active Members</p>
      </div>
      <div className="stat-card glass-card animate-fade-up delay-1">
        <h3>50+</h3>
        <p>Expert Trainers</p>
      </div>
      <div className="stat-card glass-card animate-fade-up delay-2">
        <h3>15+</h3>
        <p>Years Experience</p>
      </div>
    </div>
  </section>
);

const ProgramCard = ({ title, desc, icon }) => (
  <div className="program-card glass-card animate-fade-up">
    <div className="program-icon">{icon}</div>
    <h3>{title}</h3>
    <p>{desc}</p>
    <a href="#" className="learn-more">Learn More →</a>
  </div>
);

const Programs = () => (
  <section id="programs" className="programs-section container">
    <div className="section-header">
      <h2>OUR PROGRAMS</h2>
      <p>Tailored solutions for every fitness level</p>
    </div>
    <div className="programs-grid">
      <ProgramCard 
        title="Strength Training" 
        desc="Build raw power and lean muscle with our specialized weightlifting programs."
        icon="🏋️‍♂️"
      />
      <ProgramCard 
        title="HIIT & Cardio" 
        desc="Burn fat and improve endurance with high-intensity interval training."
        icon="⚡"
      />
      <ProgramCard 
        title="Yoga & Flow" 
        desc="Enhance flexibility, balance, and mental clarity through guided practice."
        icon="🧘‍♀️"
      />
    </div>
  </section>
);

const TrainerCard = ({ name, role, image }) => (
  <div className="trainer-card animate-fade-up">
    <div className="trainer-img-wrapper">
      <img src={image} alt={name} />
      <div className="trainer-socials">
        <span>Instagram</span> • <span>Twitter</span>
      </div>
    </div>
    <div className="trainer-info">
      <h4>{name}</h4>
      <p>{role}</p>
    </div>
  </div>
);

const Trainers = () => (
  <section id="trainers" className="trainers-section container">
    <div className="section-header">
      <h2>MEET THE EXPERTS</h2>
      <p>Guided by professionals who live and breathe fitness</p>
    </div>
    <div className="trainers-grid">
      <TrainerCard 
        name="Alex Rivera" 
        role="Strength Specialist" 
        image="https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=500&fit=crop"
      />
      <TrainerCard 
        name="Sarah Chen" 
        role="Yoga & Wellness" 
        image="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=500&fit=crop"
      />
      <TrainerCard 
        name="Marcus Thorne" 
        role="HIIT Expert" 
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=500&fit=crop"
      />
    </div>
  </section>
);

const PricingCard = ({ plan, price, features, featured }) => (
  <div className={`pricing-card glass-card ${featured ? 'featured' : ''} animate-fade-up`}>
    {featured && <div className="badge">Best Value</div>}
    <h3>{plan}</h3>
    <div className="price"><span>$</span>{price}<span>/mo</span></div>
    <ul>
      {features.map((f, i) => <li key={i}>{f}</li>)}
    </ul>
    <button className={featured ? 'btn-primary' : 'btn-outline'}>Get Started</button>
  </div>
);

const Pricing = () => (
  <section id="pricing" className="pricing-section container">
    <div className="section-header">
      <h2>MEMBERSHIP PLANS</h2>
      <p>Choose the path that fits your goals</p>
    </div>
    <div className="pricing-grid">
      <PricingCard 
        plan="Starter" 
        price="29" 
        features={['Standard Gym Access', '2 Group Classes/mo', 'Free WiFi', 'Locker Room']}
      />
      <PricingCard 
        plan="Pro" 
        price="59" 
        featured={true}
        features={['All Gym Access', 'Unlimited Group Classes', '1 Personal Training/mo', 'Nutrition Plan']}
      />
      <PricingCard 
        plan="Elite" 
        price="99" 
        features={['All Pro Features', '24/7 Access', 'Unlimited PT Sessions', 'Spa & Sauna Access']}
      />
    </div>
  </section>
);

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`faq-item glass-card ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
      <div className="faq-question">
        <h4>{question}</h4>
        <span>{isOpen ? '−' : '+'}</span>
      </div>
      {isOpen && <div className="faq-answer"><p>{answer}</p></div>}
    </div>
  );
};

const FAQ = () => (
  <section id="faq" className="faq-section container">
    <div className="section-header">
      <h2>FREQUENTLY ASKED</h2>
      <p>Everything you need to know before joining</p>
    </div>
    <div className="faq-list">
      <FAQItem 
        question="What are your opening hours?" 
        answer="We are open from 5:00 AM to 11:00 PM on weekdays, and 7:00 AM to 9:00 PM on weekends. Elite members enjoy 24/7 access."
      />
      <FAQItem 
        question="Can I cancel my membership at any time?" 
        answer="Yes, we offer flexible month-to-month plans with no long-term contracts. Cancellations require a 30-day notice."
      />
      <FAQItem 
        question="Do you offer personal training for beginners?" 
        answer="Absolutely! Our trainers specialize in all levels, from complete beginners to competitive athletes."
      />
    </div>
  </section>
);

const Footer = () => (
  <footer className="footer">
    <div className="container footer-content">
      <div className="footer-info">
        <div className="logo">VITAL<span>FIT</span></div>
        <p>Empowering your journey towards a healthier, stronger version of yourself. Join the movement today.</p>
      </div>
      <div className="footer-links">
        <div className="link-group">
          <h4>Explore</h4>
          <a href="#programs">Programs</a>
          <a href="#trainers">Coaches</a>
          <a href="#pricing">Pricing</a>
        </div>
        <div className="link-group">
          <h4>Company</h4>
          <a href="#">About Us</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </div>
    <div className="footer-bottom">
      <p>&copy; 2024 VitalFit. All rights reserved.</p>
    </div>
  </footer>
);

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <Hero />
      <Stats />
      <Programs />
      <Trainers />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
