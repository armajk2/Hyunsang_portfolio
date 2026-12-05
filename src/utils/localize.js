// 데이터 값이 언어별 객체({ ko, en, ja })이면 현재 언어 값을, 단일 값이면 그대로 돌려줍니다.
export const pickLocalized = (value, lang) =>
  value && typeof value === 'object' ? value[lang] : value;
