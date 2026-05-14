import React from 'react';
import '../styles/Home.css';

const Main = () => {
    return (
        <main className="main-editorial">
            {/* --- 01. Hero Cover --- */}
            <header className="hero-cover">
                <div className="hero-title-group">
                    {/* 이름을 브라우저 너비에 따라 유동적으로 키움 */}
                    <h1 className="hero-name">HYUNSANG</h1>
                    <div className="hero-meta">
                        <div className="meta-left">
                            <span className="issue-label">ISSUE NO.</span>
                            <span className="issue-value">2026</span>
                        </div>
                        <div className="meta-right">
                            <span className="discipline-tag">VISUAL COMMUNICATION DESIGN</span>
                        </div>
                    </div>
                </div>

                <div className="hero-footer-group">
                    <p className="hero-slogan">
                        Designing
                        <strong>Systems</strong>,<br/>
                        Not Just Interfaces.
                    </p>
                </div>
            </header>


        </main>
    );
};

export default Main;