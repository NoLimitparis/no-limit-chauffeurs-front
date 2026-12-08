import { Link } from "@/i18n/nvavigation";

const richTags = {
  strong: (chunks) => <strong>{chunks}</strong>,
  u: (chunks) => <u>{chunks}</u>,
  utahBeach: (chunks) => <Link href="/dday/utah-beach">{chunks}</Link>,
  goldBeach: (chunks) => <Link href="/dday/gold-beach">{chunks}</Link>,
  omahaBeach: (chunks) => <Link href="/dday/omaha-beach">{chunks}</Link>,
  americanCemetery: (chunks) => <Link href="/dday/american-cemetery-normandy">{chunks}</Link>,
  normandyFromParis: (chunks) => <Link href="/dday/normandy-tours-from-paris">{chunks}</Link>,
  privateNormandy: (chunks) => <Link href="/dday/private-normandy-tours">{chunks}</Link>,
  normandyDday: (chunks) => <Link href="/dday/normandy-dday-tours">{chunks}</Link>,
  home: (chunks) => <Link href="/">{chunks}</Link>,
};

function localizeBlock(block, t) {
  return {
    ...block,
    title: t(`${block.messageKey}.title`),
    copy: t.rich(`${block.messageKey}.paragraph`, richTags),
    ...(block.travel ? { travel: localizeBlock(block.travel, t) } : {}),
  };
}

export function localizeDdayTour(tour, t) {
  return {
    hero: localizeBlock(tour.hero, t),
    sections: tour.sections.map((block) => localizeBlock(block, t)),
    complementary: tour.complementary.map((block) => localizeBlock(block, t)),
  };
}
