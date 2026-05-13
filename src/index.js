import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter 
    /* v7 버전의 경로 계산 방식을 미리 적용하여 경고를 제거합니다 */
    future={{ 
      v7_startTransition: true,
      v7_relativeSplatPath: true 
    }}
  >
    <App />
  </BrowserRouter>
);