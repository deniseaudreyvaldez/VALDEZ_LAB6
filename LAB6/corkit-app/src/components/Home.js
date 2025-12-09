import React from 'react';

const Home = () => {
    return (
        <main>
            <div className="background-burst"></div>
            
            <section id="hero" className="visible"> 
                <h1>CorkIt - Share What Sticks</h1>
                <p>Yohoo! There's a new way to share notes, moments, and pictures with your friends, right on your home screens :P.</p>
                <div className="hero-image-overlay"></div>
            </section>

            <article className="content-box visible">
                <h2>Welcome to the Pitch!</h2>
                <p>The website outlines the project idea for "CorkIt," a new mobile widget app designed for close friends to share moments, notes, and memories in a simple, safe space.</p>
                <p>This project is being developed for the final lab activity, demonstrating a full-stack application.</p>
                <hr />
                <section>
                    <h3>App Concept</h3>
                    <p>Transform your phone's home screen into a dynamic, shared corkboard. Instead of just photos, "CorkIt" allows you and your friends to pin quick notes and images, creating a living collage of your friendship.</p>
                </section>
            </article>
        </main>
    );
};

export default Home;