import React from 'react';
import {Link} from 'react-router-dom';
import {worksData} from '../data/worksData';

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
        }, {
            name: 'Insta',
            icon: InstaIcon,
            url: 'https://www.instagram.com/hyunsang_jeong?igsh=ZHV0OXo4OHlnZGhv&utm_source=qr'
        }, {
            name: 'Behance',
            icon: BehanceIcon,
            url: 'https://www.behance.net/hyunsang_p'
        }, {
            name: 'Email',
            icon: EmailIcon, // 이메일용 아이콘(예: Mail 아이콘)을 임포트해서 사용하세요.
            url: 'mailto:hyunsang.design@gmail.com' // 방금 만드신 이메일 주소를 여기에 넣습니다.
        }

    ];

    const categories = ['Branding', 'UX/UI', 'Graphic', 'Web'];

    const projectIndex = categories
        .map(cat => ({
            category: cat.toUpperCase(),
            items: worksData
                .filter(work => {
                    const firstCat = work
                        .category
                        .split(',')[0]
                        .trim();
                    return firstCat === cat;
                })
                .map(work => ({name: work.title, id: work.id}))
        }))
        .filter(group => group.items.length > 0);

    return (
        <footer className="layout-container-footer">

            {/* 1. 좌측: 프로필 및 소셜 */}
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
                                className="social-icon-link">
                                <img src={social.icon} alt={social.name} className="social-icon-img"/>
                            </a>
                        ))
                    }
                </div>
            </div>

            {/* 2. 중간 여백 (PC 전용) */}
            <div className="footer-spacer pc-only"></div>

            {/* 3. 우측: 프로젝트 인덱스 */}
            <div className="footer-projects">
                {
                    projectIndex.map((group) => (
                        <div key={group.category} className="footer-project-group">
                            <h4 className="caption footer-cat-title">{group.category}</h4>
                            <ul className="footer-project-list">
                                {
                                    group
                                        .items
                                        .map((item) => (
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

            {/* 4. 하단 카피라이트 */}
            <div className="footer-bottom">
                <p className="caption copyright">
                    © 2026 Hyunsang Jeong. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;