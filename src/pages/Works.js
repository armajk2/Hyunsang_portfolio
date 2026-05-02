import React from 'react';
import { worksData } from '../data/worksData';
import WorkCard from '../components/WorkCard';

const Works = () => {
  return (
    <main className="layout-container" style={{ marginTop: 'var(--s-4)' }}>
      <div className="works-wrapper">
        {worksData.map((work) => (
          <WorkCard key={work.id} work={work} />
        ))}
      </div>
    </main>
  );
};

export default Works;