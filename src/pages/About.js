import React from 'react';

const About = () => {
    return (
        <main
            className="layout-container"
            style={{
                paddingTop: 'var(--s-4)',
                paddingBottom: 'var(--s-8)',
                display: 'grid'
            }}>
            <section className="about-intro">
                <h1>
                    Designing
                    <span
                        style={{
                            fontWeight: 700
                        }}>Systems</span>,<br/>
                    Not Just Interfaces.
                </h1>
            </section>

            <section className="about-section about-philosophy">
                <h2
                    className="caption"
                    style={{
                        fontWeight: 700,
                        marginBottom: 'var(--s-5)',
                        fontSize: '10px',
                        letterSpacing: '0.1em'
                    }}>PHILOSOPHY</h2>
                <p
                    className="nav-text"
                    style={{
                        lineHeight: 1.7,
                        color: 'var(--clr-text-main)',
                        fontSize: '15px',
                        wordBreak: 'keep-all'
                    }}>
                    독일과 일본에서의 경험은 저에게 '질서'와 '본질'에 대한 깊은 영감을 주었습니다. 단순한 그래픽을 넘어, 그리드 위에서 설계된 시스템이 주는
                    명확한 가치를 탐구합니다.
                </p>
            </section>

            <section className="about-section about-experience">
                <h2
                    className="caption"
                    style={{
                        fontWeight: 700,
                        marginBottom: 'var(--s-6)',
                        fontSize: '10px',
                        letterSpacing: '0.1em'
                    }}>
                    EXPERIENCE
                </h2>

                <div className="experience-list">
                    {
                        [
                            {
                                date: '2026—Pres.',
                                title: 'Visual Designer & Front-end Developer',
                                desc: 'Personal Branding & Interaction Lab.'
                            }, {
                                date: '2025—2026',
                                title: 'German Exchange Program',
                                desc: 'Bavaria-based AI Reading Project for Children.'
                            }, {
                                date: '2024—2025',
                                title: 'Three.js Coding Club',
                                desc: 'Interactive 3D Web Exhibition Member.'
                            }
                        ].map((exp, i) => (
                            <div key={i} className="experience-item">
                                <span className="experience-date">
                                    {exp.date}
                                </span>

                                <div className="experience-content">
                                    <h3>{exp.title}</h3>
                                    <p>{exp.desc}</p>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </section>
        </main>
    );
};

export default About;