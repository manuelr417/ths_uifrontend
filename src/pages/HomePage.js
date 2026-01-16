import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';
import arrow from './arrow.png';
import design from './LOGO.png';

const HomePage = () => {
    return (
        <div className="home-container">
            <div className="content">
                <h1 className="title">Twitter Health Surveillance (THS)</h1>
                <p className="description">THS helps you filter through tweets, determining if the content is
                    health-related and rebut the ones that contain misinformation using official medical papers.
                    Save time and make room for more impactful work by staying focused on what matters most.</p>
                <Link className="home-button" to="/tweets">
                    <button className="home-button-text">Start <img src={arrow} className="app-arrow" alt="arrow"/>
                    </button>
                </Link>
            </div>
            <img src={design} className="app-design" alt="design"/>
        </div>
    );
}

export default HomePage;