import React from 'react';

// 제목 → 앵커 id. 목차(TOC)와 본문 제목이 반드시 같은 함수를 써야 링크가 맞습니다.
// 한글·영문·일본어 등 모든 문자와 숫자는 남기고, 공백은 '-'로 바꿉니다.
export const slugify = (text) =>
  (text || '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\p{L}\p{N}_-]/gu, '');

// React children에서 순수 텍스트만 추출 (예: **굵게** 처리된 제목)
export const textFromChildren = (children) =>
  React.Children.toArray(children)
    .map((child) =>
      typeof child === 'string'
        ? child
        : child?.props?.children
          ? textFromChildren(child.props.children)
          : ''
    )
    .join('')
    .trim();

// md 원문에서 ## / ### 제목을 뽑아 목차 항목으로 만듭니다.
export const extractHeadings = (markdown) => {
  const headings = [];
  const regex = /^(##|###)\s+(.*)$/gm;
  let match;
  while ((match = regex.exec(markdown || '')) !== null) {
    const title = match[2].trim();
    headings.push({ title, id: slugify(title), depth: match[1].length });
  }
  return headings;
};
