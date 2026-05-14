import React from 'react';
import '../styles/Home.css';

const Main = () => {
    return (
        <main className="main-editorial">
            {/* --- 01. Hero Cover --- */}
            <header className="hero-cover">
                {/* 상단: 이름 */}
                <h1 className="hero-name">HYUNSANG</h1>

                {/* 하단: 메타 정보와 슬로건 그룹 */}
                <div className="hero-bottom-group">
                    <div className="hero-meta">
                        <div className="meta-item">
                            <span className="discipline-tag">ISSUED NO.</span>
                            <span className="discipline-tag num-font">2026</span>
                        </div>
                        <div className="meta-item">
                            <span className="discipline-tag">VISUAL COMMUNICATION DESIGN</span>
                        </div>
                    </div>

                    <div className="hero-footer-group">
                        <p className="hero-slogan">
                            Designing
                            <strong>Systems</strong>,<br/>
                            Not Just Interfaces.
                        </p>
                    </div>
                </div>
            </header>
        </main>
    );
};

export default Main;