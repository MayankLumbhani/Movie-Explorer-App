import React from 'react';

const About = () => {
    return (
        <div className="page about-page">
            <h1>About Movie Explorer</h1>
            <p>
                Movie Explorer is a modern web application built with React that allows users to browse through a collection of movies, view detailed information, and save their favorites.
            </p>
            <div className="tech-stack">
                <h3>Built With:</h3>
                <ul>
                    <li>React (Functional Components)</li>
                    <li>React Router DOM</li>
                    <li>Plain CSS</li>
                    <li>IMDb API (Coming Soon)</li>
                </ul>
            </div>
        </div>
    );
};

export default About;
