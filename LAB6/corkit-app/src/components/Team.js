import React from 'react';

const Team = () => {
    return (
        <main>
            <div className="background-burst"></div>
            <article className="content-box visible">
                <h2>About the Developer</h2>
                <p>This project is being created by a solo developer (Me :P) for the CCC181 final project.</p>
                <hr />
                <section className="developer-profile">
                    {/* Make sure me.jfif is in your public/img folder */}
                    <img src="/img/me.jfif" alt="Denise Audrey E. Valdez" className="profile-pic" />
                    
                    <div className="profile-info">
                        <h3>Hello I'm Denise Audrey E. Valdez :D</h3>
                        <p>I am a student in CCC181. My goal with this project is to build a complete full-stack application.</p>
                        <h4>Primary Responsibilities:</h4>
                        <ul>
                            <li>Front-End Development</li>
                            <li>Back-End Development</li>
                            <li>Database Management</li>
                            <li>://</li>
                        </ul>
                    </div>
                </section>
            </article>
        </main>
    );
};

export default Team;