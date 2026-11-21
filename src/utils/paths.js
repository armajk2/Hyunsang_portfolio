// 콘텐츠(md)와 미디어 경로 규칙을 한 곳에서 관리합니다.
// 폴더 이름은 모두 소문자이며, 데이터의 `folder` 값과 정확히 일치해야 합니다.
// (macOS는 대소문자를 구분하지 않지만 Netlify 서버는 구분합니다.)

export const workAssetBase = (work) => `/assets/works/${work.folder}`;
export const workThumbnail = (work) => `${workAssetBase(work)}/thumbnail.webp`;
export const workPostPath = (work, file) => `/posts/works/${work.folder}/${file}`;

export const blogPostBase = (post) => `/posts/blog/${post.folder}`;
export const blogPostPath = (post, file) => `${blogPostBase(post)}/${file}`;

const MEDIA_EXT = /\.(jpe?g|png|gif|webp|svg|mp4|webm|pdf)$/i;

// 마크다운 안의 이미지·영상·PDF 경로를 실제 URL로 변환합니다.
// - 외부 URL(http, https, data:)과 `/`로 시작하는 절대경로는 그대로 사용
// - 그 외 상대경로는 basePath 기준으로 연결하고, 확장자가 없으면 `.webp`를 붙임
export const resolveMediaPath = (src, basePath) => {
  if (!src) return '';
  if (/^(https?:|data:)/i.test(src) || src.startsWith('/')) return src;

  const file = src.replace(/^\.\//, '');
  const fileName = MEDIA_EXT.test(file) ? file : `${file}.webp`;
  return basePath ? `${basePath}/${fileName}` : fileName;
};
