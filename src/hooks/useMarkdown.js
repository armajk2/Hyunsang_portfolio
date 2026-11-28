import { useEffect, useState } from 'react';

// md 파일을 불러옵니다.
// - url이 바뀌면 이전 내용을 비우고, 늦게 도착한 이전 요청 결과는 버립니다 (언어를 빠르게 바꿀 때 덮어쓰기 방지)
// - 파일이 없거나 실패하면 fallback 문자열을 돌려줍니다
export const useMarkdown = (url, fallback = '') => {
  const [text, setText] = useState('');

  useEffect(() => {
    setText('');
    if (!url) return undefined;

    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then((res) => {
        // SPA 리다이렉트(public/_redirects) 때문에 없는 파일도 index.html이 200으로 올 수 있어 HTML 응답은 "없음"으로 처리
        const isHtml = (res.headers.get('content-type') || '').includes('text/html');
        if (!res.ok || isHtml) throw new Error(`Not found: ${url}`);
        return res.text();
      })
      .then((body) => {
        if (/^\s*<!doctype html/i.test(body)) throw new Error(`Not found: ${url}`);
        setText(body);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setText(fallback);
      });

    return () => controller.abort();
  }, [url, fallback]);

  return text;
};

// 데이터의 fileName이 언어별 객체 또는 단일 문자열일 때 모두 처리
export const pickLocalized = (value, lang) =>
  value && typeof value === 'object' ? value[lang] : value;
