export const nav=(active='')=>`<header class="plugin-header"><div class="plugin-top"><a class="plugin-logo" href="/" aria-label="PLUGIN 홈">PLUGIN</a><nav aria-label="주 메뉴">${[['/','서비스'],['/video','영상 제작'],['/digital','디지털'],['/archive','보관함']].map(([url,label])=>`<a href="${url}"${active===url?' aria-current="page"':''}>${label}</a>`).join('')}</nav></div></header>`;
export const footer=`<footer class="plugin-footer"><div><a href="/" class="plugin-logo">PLUGIN</a><p>비즈니스와 일상에 필요한 플러그인을 더해보세요.</p></div><nav aria-label="추가 메뉴"><a href="/tools">도구·자료</a><a href="/archive">보관함</a><a href="mailto:jm_cd@naver.com">문의하기</a></nav></footer>`;
export const sharedCSS='<link rel="stylesheet" href="/portal/shared-20261214.css">';

export const analytics=`<script async src="https://www.googletagmanager.com/gtag/js?id=G-CCSJXLR5FN"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-CCSJXLR5FN');</script>`;
