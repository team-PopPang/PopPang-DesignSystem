// page tree(meta.json 순서)를 머리 메뉴의 절과 사이드바 묶음으로 나누는 순수 함수예요.
// SEED처럼 머리 메뉴가 절을 고르고, 사이드바는 지금 절만 보여요. 절 이름은 meta.json의 구분선 이름과 같아야 해요.
import type { Node, Root } from 'fumadocs-core/page-tree';

export const SECTION_TITLES = ['시작하기', '기초', '컴포넌트'];

export interface NavPage {
  name: string;
  url: string;
}
export interface NavGroup {
  /** 절 바로 아래 쪽이면 null이에요. */
  title: string | null;
  pages: NavPage[];
}
export interface NavSection {
  title: string;
  groups: NavGroup[];
}
export interface Nav {
  /** 절보다 앞에 있는 쪽(홈)이에요. */
  top: NavPage[];
  sections: NavSection[];
}

const trim = (url: string) => url.replace(/\/$/, '');
export const sameUrl = (a: string, b: string) => trim(a) === trim(b);

export function buildNav(tree: Pick<Root, 'children'>): Nav {
  const nav: Nav = { top: [], sections: [] };
  const visit = (nodes: Node[]) => {
    for (const node of nodes) {
      const section = nav.sections.at(-1);
      if (node.type === 'separator') {
        const title = String(node.name ?? '');
        if (SECTION_TITLES.includes(title)) nav.sections.push({ title, groups: [{ title: null, pages: [] }] });
        else if (section) section.groups.push({ title, pages: [] });
        else throw new Error(`사이드바: "${title}" 묶음이 절(${SECTION_TITLES.join(' · ')})보다 앞에 있어요(meta.json).`);
      } else if (node.type === 'page') {
        (section ? section.groups.at(-1)!.pages : nav.top).push({ name: String(node.name), url: node.url });
      } else {
        visit([...(node.index ? [node.index] : []), ...node.children]);
      }
    }
  };
  visit(tree.children);
  return nav;
}

export const sectionPages = (section: NavSection) => section.groups.flatMap((g) => g.pages);
export const sectionOf = (nav: Nav, url: string) => nav.sections.find((s) => sectionPages(s).some((p) => sameUrl(p.url, url)));

/** 읽는 순서(meta.json)에서 앞뒤 쪽이에요. 홈은 순서에 넣지 않아요. */
export function neighbours(nav: Nav, url: string): { prev?: NavPage; next?: NavPage } {
  const pages = nav.sections.flatMap(sectionPages);
  const i = pages.findIndex((p) => sameUrl(p.url, url));
  return i < 0 ? {} : { prev: pages[i - 1], next: pages[i + 1] };
}
