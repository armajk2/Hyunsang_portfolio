import React from 'react';
import { Link } from 'react-router-dom';
import { worksData } from '../data/worksData';

import LinkedInIcon from '../assets/icons/LinkedIn.png';
import InstaIcon from '../assets/icons/Insta.png';
import BehanceIcon from '../assets/icons/Behance.webp';
import EmailIcon from '../assets/icons/gmail.png';

const Footer = () => {
    const socialLinks = [
        {
            name: 'LinkedIn',
            icon: LinkedInIcon,
            url: 'https://www.linkedin.com/in/hyunsang-jeong-90ba16298'
        }, 
        {
            name: 'Insta',
            icon: InstaIcon,
            url: 'https://www.instagram.com/hyunsang_jeong?igsh=ZHV0OXo4OHlnZGhv&utm_source=qr'
        }, 
        {
            name: 'Behance',
            icon: BehanceIcon,
            url: 'https://www.behance.net/hyunsang_p'
        }, 
        {
            name: 'Email',
            icon: EmailIcon,
            url: 'mailto:hyunsang.design@gmail.com'
        }
    ];

    const categories = ['IDENTITY', 'GRAPHIC', 'DIGITAL', 'MOTION'];

    const projectIndex = categories
        .map(cat => ({
            category: cat,
            items: worksData
                .filter(work => {
                    if (!work.category) return false;
                    const workCats = work.category.split(',').map(c => c.trim().toUpperCase());
                    return workCats.includes(cat);
                })
                .map(work => ({ name: work.title, id: work.id }))
        }))
        .filter(group => group.items.length > 0);

    return (
        <footer className="layout-container-footer">
            <div className="footer-info">
                <h3 className="footer-name">Hyunsang Jeong</h3>
                <p className="caption footer-role">
                    Designer based in Seoul, Korea<br/>
                    Branding, UX/UI, Graphic, and Web Design
                </p>

                <div className="footer-social-group">
                    {
                        socialLinks.map((social) => (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-icon-link"
                            >
                                <img src={social.icon} alt={social.name} className="social-icon-img"/>
                            </a>
                        ))
                    }
                </div>
            </div>

            <div className="footer-spacer pc-only"></div>

            <div className="footer-projects">
                {
                    projectIndex.map((group) => (
                        <div key={group.category} className="footer-project-group">
                            <h4 className="caption footer-cat-title">{group.category}</h4>
                            <ul className="footer-project-list">
                                {
                                    group.items.map((item) => (
                                        <li key={item.id}>
                                            <Link to={`/work/${item.id}`} className="footer-link">
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))
                                }
                            </ul>
                        </div>
                    ))
                }
            </div>

            <div className="footer-bottom">
                <p className="caption copyright">
                    © 2026 Hyunsang Jeong. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;