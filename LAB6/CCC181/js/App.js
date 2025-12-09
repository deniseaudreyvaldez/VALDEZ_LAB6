import React, { useState, useEffect } from 'react';
import { Music, FileText, Users, Home } from 'lucide-react';

const Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Luckiest+Guy&family=Inter:wght@300;400;700&display=swap');

    :root {
        --primary-color: #E30C1C; 
        --secondary-color: #FDFDFD;
        --background-color: #E30C1C;
        --text-color: #202020; 
        --light-text-color: #FDFDFD;
        --dark-grey: #202020;
        --border-color: #A03D3D;
    }

    html { scroll-behavior: smooth; }
    
    body {
        font-family: 'Inter', sans-serif;
        line-height: 1.6;
        margin: 0;
        padding: 0;
        background-color: var(--background-color);
        color: var(--text-color);
        overflow-x: hidden;
    }

    /* Container Layout */
    .container {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        background-color: var(--secondary-color);
        max-width: 1200px;
        margin: 0 auto;
        box-shadow: 0 0 20px rgba(0,0,0,0.3);
    }

    /* Header & Nav */
    header {
        background-color: var(--primary-color);
        color: var(--secondary-color);
        padding: 1rem 0;
        border-bottom: 5px solid var(--dark-grey);
        position: sticky;
        top: 0;
        z-index: 100;
    }

    .container-inner {
        display: flex;
        justify-content: space-between;
        align-items: center;
        max-width: 90%;
        margin: 0 auto;
    }

    .logo-area {
        display: flex;
        align-items: center;
        gap: 15px;
        transition: transform 0.2s ease;
    }
    
    .logo-area:hover { transform: rotate(-2deg) scale(1.05); }

    .logo-image {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: 3px solid var(--secondary-color);
        object-fit: cover;
    }

    #site-logo {
        font-family: 'Luckiest Guy', cursive;
        font-size: 1.8rem;
        margin: 0;
        letter-spacing: 1px;
        text-transform: uppercase;
        text-shadow: 2px 2px 0px var(--dark-grey);
    }

    nav ul {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
    }

    nav ul li { margin-left: 20px; }

    nav ul li button {
        text-decoration: none;
        color: var(--secondary-color);
        font-weight: 700;
        font-size: 1.1rem;
        transition: color 0.3s;
        background: none;
        border: none;
        cursor: pointer;
        padding: 5px 10px;
    }

    nav ul li button:hover, nav ul li button.active {
        color: var(--dark-grey);
        background-color: var(--secondary-color);
        transform: skew(-10deg);
        box-shadow: 3px 3px 0px rgba(0,0,0,0.2);
    }

    /* Hero Section */
    #hero {
        background-color: var(--dark-grey);
        color: var(--light-text-color);
        padding: 4rem 2rem;
        text-align: center;
        position: relative;
        overflow: hidden;
        border-bottom: 5px solid var(--primary-color);
    }

    #hero h1 {
        font-family: 'Luckiest Guy', cursive;
        font-size: 3.5rem;
        margin-bottom: 0.5rem;
        letter-spacing: 2px;
        color: var(--primary-color);
        text-shadow: 3px 3px 0px #fff;
    }

    .hero-image-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-image: radial-gradient(circle, transparent 20%, var(--dark-grey) 20%, var(--dark-grey) 80%, transparent 80%, transparent), radial-gradient(circle, transparent 20%, var(--dark-grey) 20%, var(--dark-grey) 80%, transparent 80%, transparent);
        background-size: 30px 30px;
        opacity: 0.1;
        pointer-events: none;
    }

    /* Content Box */
    .content-box {
        background: #fff;
        margin: 2rem auto;
        padding: 2rem;
        border: 3px solid var(--dark-grey);
        max-width: 800px;
        box-shadow: 10px 10px 0px var(--border-color);
        position: relative;
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    
    .content-box.visible {
        opacity: 1;
        transform: translateY(0);
    }

    .content-box h2, .content-box h3 {
        font-family: 'Luckiest Guy', cursive;
        color: var(--primary-color);
    }

    /* Developer Profile */
    .developer-profile {
        display: flex;
        gap: 2rem;
        align-items: flex-start;
        transition: transform 0.3s ease;
    }

    .profile-pic {
        width: 150px;
        height: 150px;
        border-radius: 50%;
        border: 5px solid var(--primary-color);
        object-fit: cover;
        box-shadow: 5px 5px 0px var(--dark-grey);
    }

    /* Footer */
    footer {
        text-align: center;
        padding: 1.5rem;
        background-color: var(--dark-grey);
        color: var(--light-text-color);
        margin-top: auto;
        border-top: 5px solid var(--primary-color);
        font-size: 0.9rem;
    }

    /* Responsive */
    @media (max-width: 768px) {
        .container-inner { flex-direction: column; gap: 1rem; }
        .developer-profile { flex-direction: column; align-items: center; }
    }
  `}</style>
);

const Header = ({ title, activePage, onNavigate }) => {
  return (
    <header>
      <div className="container-inner">
        <div className="logo-area">
          <img 
            src="https://i.pinimg.com/736x/a5/41/b0/a541b058230b72148b835295a0cda0b8.jpg" 
            alt="Lego Spider-Man" 
            className="logo-image"
            onError={(e) => {
                e.target.src='https://placehold.co/50x50/E30C1C/FDFDFD?text=C'; 
                e.target.onerror=null;
            }} 
          />
          {}
          <h1 id="site-logo">{title}</h1>
        </div>
        <nav>
          <ul>
            <li>
                <button 
                    className={activePage === 'home' ? 'active' : ''} 
                    onClick={() => onNavigate('home')}
                >
                    Home
                </button>
            </li>
            <li>
                <button 
                    className={activePage === 'idea' ? 'active' : ''} 
                    onClick={() => onNavigate('idea')}
                >
                    The Idea
                </button>
            </li>
            <li>
                <button 
                    className={activePage === 'team' ? 'active' : ''} 
                    onClick={() => onNavigate('team')}
                >
                    The Team
                </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};


const Footer = () => {
  return (
    <footer>
      <p>&copy; 2025 by Denise Audrey E. Valdez - CCC181</p>
    </footer>
  );
};


const HeroSection = ({ title, subtitle }) => {
    return (
        <section id="hero">
            <h1>{title}</h1>
            <p>{subtitle}</p>
            <div className="hero-image-overlay"></div>
        </section>
    );
}


const ContentBox = ({ children, title }) => {
    const [isVisible, setIsVisible] = useState(false);
    const boxRef = React.useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (boxRef.current) {
            observer.observe(boxRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <article 
            ref={boxRef} 
            className={`content-box ${isVisible ? 'visible' : ''}`}
        >
            {title && <h2>{title}</h2>}
            {children}
        </article>
    );
};


const HomePage = () => (
    <>
        <HeroSection title="Stick to What Sticks" subtitle="Yohoo! There's a new way to share notes, moments, and pictures with your friends, right on your home screens :P." />
        <ContentBox title="Welcome to the Pitch!">
            <p>The website outlines the project idea for "CorkIt," a new mobile widget app designed for close friends to share moments, notes, and memories in a simple, safe space.</p>
            <p>This project is being developed for the final lab activity, demonstrating a full-stack application. Navigate using the links above to learn more about the app's features and the developer.</p>
            <hr />
            <section>
                <h3>App Concept</h3>
                <p>Transform your phone's home screen into a dynamic, shared corkboard. Instead of just photos, "CorkIt" allows you and your friends to pin quick notes and images, creating a living collage of your friendship.</p>
            </section>
        </ContentBox>
    </>
);

const IdeaPage = () => (
    <>
        <HeroSection title="The Big Idea" subtitle="A virtual corkboard for your closest connections." />
        <ContentBox>
            <section>
                <h3>The Problem</h3>
                <p>Modern social media is loud, performative, and cluttered. We lose track of the small, meaningful messages from our real friends amidst the noise of algorithms and ads.</p>
            </section>
            <hr />
            <section>
                <h3>The Solution: "CorkIt"</h3>
                <p>CorkIt is a mobile application that provides a shared widget, acting as a virtual corkboard for close friends. Users can instantly share notes and images directly to their friends' home screens, creating a constant, passive, and personal connection.</p>
            </section>
            <hr />
            <section>
                <h3>Key Features</h3>
                <ul>
                    <li><strong>Home Screen Widget:</strong> A live, shared space right on your home screen.</li>
                    <li><strong>Mixed Media Support:</strong> Pin text notes, hand-drawn doodles, and photos all to the same board.</li>
                    <li><strong>Private Groups:</strong> Share your board only with your closest friends or a partner.</li>
                    <li><strong>Quick Capture:</strong> Easily add notes or photos without opening the main app.</li>
                    <li><strong>Customizable Pins:</strong> Different pin colors, note styles, and the ability to add icons to pins.</li>
                </ul>
            </section>
        </ContentBox>
    </>
);

const TeamPage = () => (
    <>
        <HeroSection title="The Developer" subtitle="The creative mind behind CorkIt." />
        <ContentBox title="Meet the Team">
            <section className="developer-profile">
                <img 
                    src="img/me.jfif" 
                    alt="Denise Audrey E. Valdez" 
                    className="profile-pic" 
                    onError={(e) => {
                        e.target.src='https://placehold.co/150x150/0A2D69/FDFDFD?text=DV'; 
                        e.target.onerror=null;
                    }}
                />
                
                <div className="profile-info">
                    <h3>Hello I'm Denise Audrey E. Valdez :D</h3>
                    <p>I am a student in CCC181. My goal with this project is to build a complete full-stack application, handling the front-end (mobile app), back-end (server logic), and database (to store the notes and images).</p>
                    
                    <h4>Primary Responsibilities:</h4>
                    <ul>
                        <li>Front-End Development</li>
                        <li>Back-End Development</li>
                        <li>Database Management</li>
                        <li>://</li>
                    </ul>
                </div>
            </section>
        </ContentBox>
    </>
);


export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleClick = (e) => {
        if (e.target.closest('button') || e.target.closest('a')) return;

        const comicWords = ['POW!', 'BAM!', 'ZAP!', 'CRASH!', 'BANG!'];
        const word = comicWords[Math.floor(Math.random() * comicWords.length)];
        
        const pow = document.createElement('span');
        pow.textContent = word;
        pow.style.position = 'absolute';
        pow.style.left = `${e.pageX}px`;
        pow.style.top = `${e.pageY}px`;
        pow.style.color = '#000';
        pow.style.background = '#fff';
        pow.style.border = '2px solid #000';
        pow.style.padding = '5px 10px';
        pow.style.fontWeight = 'bold';
        pow.style.zIndex = '9999';
        pow.style.pointerEvents = 'none';
        pow.style.transform = 'rotate(' + (Math.random() * 40 - 20) + 'deg)';
        pow.style.boxShadow = '3px 3px 0px rgba(0,0,0,0.2)';
        
        document.body.appendChild(pow);

        const animation = pow.animate([
            { transform: 'scale(0) rotate(0deg)', opacity: 1 },
            { transform: 'scale(1.5) rotate(20deg)', opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out'
        });

        animation.onfinish = () => pow.remove();
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const renderContent = () => {
      switch(currentPage) {
          case 'home': return <HomePage />;
          case 'idea': return <IdeaPage />;
          case 'team': return <TeamPage />;
          default: return <HomePage />;
      }
  };

  return (
    <div className="container">
      <Styles />
      
      {}
      <Header 
        title="Project Pitch" 
        activePage={currentPage} 
        onNavigate={setCurrentPage} 
      />

      <main>
        {renderContent()}
      </main>

      <Footer />
    </div>
  );
}