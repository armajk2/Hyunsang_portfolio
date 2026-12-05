// 작업물 카테고리: 필터(Works), 카드 태그 색상(WorkCard), 푸터 인덱스(Footer)가 함께 사용합니다.
export const CATEGORIES = ['IDENTITY', 'GRAPHIC', 'DIGITAL', 'MOTION'];

export const CATEGORY_COLORS = {
  IDENTITY: '#FF6B6B',
  GRAPHIC: '#F5A623',
  DIGITAL: '#4A90E2',
  MOTION: '#01886b',
  DEFAULT: '#000000',
};

// WorkCard 태그 색상: 필터 없음 / 다른 카테고리가 선택되어 흐리게 표시될 때
export const TAG_COLORS = {
  DEFAULT: '#818181',
  INACTIVE: '#D1D1D1',
};

// 'ALL'처럼 목록에 없는 값은 DEFAULT(검정)
export const getCategoryColor = (category) =>
  CATEGORY_COLORS[category] || CATEGORY_COLORS.DEFAULT;

// worksData의 category는 'DIGITAL' 또는 'DIGITAL, MOTION'처럼 쉼표로 여러 개를 적을 수 있습니다.
export const getWorkCategories = (work) =>
  (work?.category || '')
    .split(',')
    .map((c) => c.trim().toUpperCase())
    .filter(Boolean);

export const workHasCategory = (work, category) =>
  getWorkCategories(work).includes(category);
