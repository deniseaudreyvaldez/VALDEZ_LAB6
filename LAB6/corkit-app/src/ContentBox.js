import React, { useState, useEffect, useRef } from 'react';

const ContentBox = ({ children, title }) => {
    const [isVisible, setIsVisible] = useState(false);
    const boxRef = useRef(null);

    // Logic to detect when the box scrolls into view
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
            {/* Only show title if one is passed */}
            {title && <h2>{title}</h2>}
            {children}
        </article>
    );
};

export default ContentBox;