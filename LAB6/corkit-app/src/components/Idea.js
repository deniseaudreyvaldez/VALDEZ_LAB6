import React from 'react';

const Idea = () => {
    return (
        <main>
            <div className="background-burst"></div>
            <article className="content-box visible">
                <h2>The Project Idea</h2>
                <p>This page details the core concept for the "CorkIt" widget application.</p>
                <hr />
                
                <section>
                    <h3>The Problem Statement</h3>
                    <p>Bwelo! Friends want to cherish the memorable moments in their lives and bring laughter to one another, even during tough times...</p>
                </section>
                <hr />
                
                <section>
                    <h3>The Solution: "CorkIt"</h3>
                    <p>CorkIt is a mobile application that provides a shared widget, acting as a virtual corkboard for close friends.</p>
                </section>
                <hr />

                <section>
                    <h3>Key Features</h3>
                    <ul>
                        <li><strong>Home Screen Widget:</strong> A live, shared space right on your home screen.</li>
                        <li><strong>Mixed Media Support:</strong> Pin text notes, hand-drawn doodles, and photos.</li>
                        <li><strong>Private Groups:</strong> Share your board only with your closest friends.</li>
                    </ul>
                </section>
            </article>
        </main>
    );
};

export default Idea;