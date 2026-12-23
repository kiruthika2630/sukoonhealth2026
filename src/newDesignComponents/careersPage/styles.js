import styled from "styled-components";

export const dsTokens = {
  fonts: {
    base: "\"Figtree\", sans-serif",
  },
  colors: {
    brandPrimary: "#3F7268",
    brandDark: "#293F3B",
    textPrimary: "#212121",
    textInverse: "#FFFFFF",
    surfacePrimary: "var(--color-surface)",
    surfaceSubtle: "#EFEFEF",
    surfaceCream: "var(--color-surface-warm)",
    surfaceMint: "#F0F7F6",
    accentSage: "#628E7A",
    borderNeutral: "#B5B5B5",
  },
  grid: {
    maxContentWidth: "1280px",
    desktopSideMargin: "32px",
    tabletSideMargin: "32px",
    mobileSideMargin: "20px",
  },
  spacing: {
    sectionDesktop: "96px",
    sectionTablet: "80px",
    sectionMobile: "64px",
    cardPad: "24px",
  }
};

export const colors = {
  primary: dsTokens.colors.brandPrimary,
  primaryDeep: dsTokens.colors.brandDark,
  cream: dsTokens.colors.surfaceSubtle,
  creamSoft: dsTokens.colors.surfacePrimary,
  creamMuted: dsTokens.colors.surfaceSubtle,
  gold: dsTokens.colors.accentSage,
  goldSoft: dsTokens.colors.accentSage,
  white: dsTokens.colors.surfacePrimary,
  text: dsTokens.colors.textPrimary,
  textMuted: dsTokens.colors.textPrimary,
  border: dsTokens.colors.borderNeutral,
};

export const PrimaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0 28px;
  height: 52px;
  border-radius: 8px;
  background: ${(p) => p.$bg || dsTokens.colors.brandPrimary};
  color: ${(p) => p.$color || dsTokens.colors.textInverse};
  font-family: "Figtree", sans-serif !important;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid ${(p) => p.$border || "transparent"};
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(63, 114, 104, 0.2);
    background: ${(p) => p.$hoverBg || dsTokens.colors.brandDark};
    color: ${(p) => p.$color || dsTokens.colors.textInverse};
  }
`;


export const CareersSiteFrame = styled.div`
  &&, && *, && *::before, && *::after {
    font-family: "Figtree", sans-serif !important;
  }
`;

export const CareersRoot = styled.div.attrs({ className: "sk-careers" })`

  color: ${colors.text};
  && .careers-heading,
  && .careers-heading + p,
  && .careers-section-intro { text-align: center; }
  & * { box-sizing: border-box; }
  & :is(a, button, summary):focus-visible { outline: 3px solid ${colors.primary}; outline-offset: 5px; }
  section[id] { scroll-margin-top: 110px; }
  @media (prefers-reduced-motion: reduce) {
    &, & * { animation: none !important; transition: none !important; }
  }
`;

/** Shared left/right inset for every careers page section. */
export const CareersPageInner = styled.div.attrs({ className: "careers-container sukoon-page-container" })``;

export const CareersHeroSection = styled.section.attrs({ className: "careers-section sukoon-page-section" })`
  background:
    radial-gradient(ellipse 440px 420px at 0% 32%, rgba(212, 234, 221, 0.65), transparent 75%),
    radial-gradient(ellipse 440px 440px at 100% 60%, rgba(253, 249, 240, 0.85), transparent 75%),
    var(--color-surface);
`;
export const CareersHeroInner = styled(CareersPageInner)`
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 64px;
  align-items: center;


  @media (max-width: 1199px) { gap: 36px;  }
  @media (max-width: 768px) { grid-template-columns: 1fr; gap: 48px;  }
`;
export const CareersCopy = styled.div`min-width: 0;`;
export const CareersBadge = styled.span.attrs({ className: "careers-label" })`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #b5b5b5;
  border-radius: 999px;
  padding: 6px 14px;
  color: ${colors.primary};
  letter-spacing: .18em;
  text-transform: uppercase;
  &::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
`;
export const CareersTitle = styled.h1.attrs({ className: "careers-title" })`
  margin: 24px 0;
  letter-spacing: -.035em;
  color: ${colors.text};
  em { font-weight: 400; color: ${colors.primary}; }
`;
export const CareersLead = styled.p.attrs({ className: "careers-body" })`
  margin: 0 0 32px;
`;
export const CareersCtas = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  a { border-radius: 999px; padding: 13px 22px; }
`;
export const OutlineBtn = styled(PrimaryBtn)`
  background: white;
  color: ${colors.primaryDeep};
  border: 1px solid #b5b5b5;
  &:hover { background: #f0f7f6; color: ${colors.primaryDeep}; }
`;
export const HeroArtwork = styled.div`
  position: relative;
  min-width: 0;
  width: 100%;
  justify-self: center;
  padding: 24px;
  border-radius: 32px;
  background: linear-gradient(130deg, #e1eee5, #f6f5ec);
  box-shadow: 0 16px 40px rgba(63, 114, 104, 0.08);
  img { width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; display: block; border-radius: 24px; }
  @media (min-width: 769px) {
    max-width: min(520px, max(320px, calc(100svh - 280px)));
  }
  @media (max-width: 768px) { padding: 16px; }
`;
export const HeroStat = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  position: absolute;
  top: ${p => p.$campus ? 'auto' : '40px'};
  bottom: ${p => p.$campus ? '40px' : 'auto'};
  left: ${p => p.$campus ? 'auto' : '-20px'};
  right: ${p => p.$campus ? '-16px' : 'auto'};
  padding: 18px 24px;
  border: 1px solid #dce4df;
  border-radius: 16px;
  background: #fffffff2;
  box-shadow: 0 10px 30px #293f3b15;
  span, strong { display: block; }
  span { color: #58645f; margin-bottom: 4px; }
  strong { font-weight: 600; }
  .hero-stat-icon {
    display: grid; place-items: center; flex: 0 0 36px; height: 36px;
    border-radius: 50%; background: ${dsTokens.colors.surfaceMint}; color: ${colors.primary}; margin: 0;
  }
  .hero-stat-icon svg { width: 20px; height: 20px; }
  @media (max-width: 768px) {
    left: ${p => p.$campus ? 'auto' : '0'};
    right: ${p => p.$campus ? '0' : 'auto'};
    padding: 12px 16px;
  }
`;
export const OpenRolesAnchor = styled.div`
  scroll-margin-top: 7rem;
`;

export const CareersStatsSection = styled.section.attrs({ className: "careers-section careers-stats-section sukoon-page-section" })`
  background: var(--color-surface-warm);
  border-top: 1px solid rgba(19, 68, 62, 0.08);
  border-bottom: 1px solid rgba(19, 68, 62, 0.08);
`;

export const CareersStatsHeader = styled.div`
  text-align: center;
  margin-bottom: 2.25rem;
`;

export const CareersStatsEyebrow = styled.p.attrs({ className: "careers-label" })`
  margin: 0 0 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${colors.textMuted};
`;

export const CareersStatsTitle = styled.h2.attrs({ className: "careers-heading" })`
  margin: 0;
  font-style: normal;
  white-space: normal;

  @media (max-width: 900px) {
    white-space: normal;
  }

  @media (max-width: 768px) {
    }
`;

export const CareersStatsInner = styled(CareersPageInner)``;

export const CareersStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 2rem 3rem;

  @media (max-width: 991px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2rem 1.75rem;
  }

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 16px;
  }
`;

export const CareersStatItem = styled.div`
  text-align: left;
`;

export const CareersStatValue = styled.div.attrs({ className: "careers-metric" })`
  font-style: normal;
  letter-spacing: -0.02em;
  color: ${colors.primary};
  margin-bottom: 0.55rem;
  font-variant-numeric: tabular-nums;
`;

export const CareersStatLabel = styled.div.attrs({ className: "careers-body" })`
  font-weight: 500;
`;

export const CareersStatMeta = styled.div.attrs({ className: "careers-small" })`
  margin-top: 0.35rem;
  color: #525b58;
`;

export const OpenRolesSection = styled.section.attrs({ className: "careers-section sukoon-page-section" })`
  background: ${colors.white};
  scroll-margin-top: 7rem;
`;

export const OpenRolesInner = styled(CareersPageInner)``;

export const OpenRolesHeader = styled.div`
  margin-inline: auto;
  text-align: center;
  max-width: 768px;
  margin-bottom: 2.25rem;
`;

export const OpenRolesEyebrow = styled.p.attrs({ className: "careers-label" })`
  margin: 0 0 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${colors.primary};
`;

export const OpenRolesTitle = styled.h2.attrs({ className: "careers-heading" })`
  margin: 0 0 0.75rem;
  font-style: normal;
  letter-spacing: -0.01em;
  white-space: normal;

  @media (max-width: 900px) {
    white-space: normal;
  }
`;

export const OpenRolesSub = styled.p.attrs({ className: "careers-body" })`
  margin: 0;
`;

export const FilterBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 40px 0 60px;
`;

export const FilterRow = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.65rem;
  }
`;

export const FilterRowLabel = styled.span.attrs({ className: "careers-label" })`
  flex: 0 0 136px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${colors.textMuted};

  @media (max-width: 768px) {
    flex: none;
  
  }
`;

export const FilterPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
`;

export const FilterPill = styled.button.attrs({ className: "careers-button" })`
  appearance: none;
  border: 1px solid ${(p) => p.$active ? colors.primary : "rgba(41, 63, 59, 0.14)"};
  background: ${(p) => (p.$active ? colors.primary : colors.white)};
  color: ${(p) => (p.$active ? colors.white : colors.text)};
  min-height: 42px;
  padding: 10px 18px;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${colors.primary};
    color: ${(p) => (p.$active ? colors.white : colors.primary)};
    transform: translateY(-1px);
  }
`;

export const RolesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const RoleCard = styled.a`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  min-width: 0;
  min-height: 180px;
  gap: 0;
  padding: 30px 96px 30px 30px;
  border: 1px solid rgba(41, 63, 59, 0.14);
  border-radius: 28px;
  background: ${colors.white};
  text-decoration: none;
  color: inherit;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;

  &:hover, &:focus-visible {
    border-color: rgba(63, 114, 104, 0.4);
    box-shadow: 0 16px 36px rgba(41, 63, 59, 0.14);
    transform: translateY(-4px);
  }
  @media (max-width: 1024px) { padding: 24px 80px 24px 24px; }
  @media (max-width: 480px) { border-radius: 22px; min-height: 170px; padding: 24px 68px 24px 20px; }
`;

export const RoleCardArrow = styled.span`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  right: 30px;
  width: 50px;
  height: 50px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid rgba(41, 63, 59, 0.14);
  color: ${colors.primaryDeep};
  transition: background .2s ease, color .2s ease, border-color .2s ease;

  svg {
    width: 20px;
    height: 20px;
    display: block;
  }

  ${RoleCard}:hover &, ${RoleCard}:focus-visible & {
    color: ${colors.white};
    background: ${colors.primary};
    border-color: ${colors.primary};
  }
  @media (max-width: 1024px) { right: 24px; width: 44px; height: 44px; }
  @media (max-width: 480px) { right: 16px; width: 36px; height: 36px; }
`;

export const RoleDept = styled.span.attrs({ className: "careers-label" })`
  display: inline-flex;
  align-self: flex-start;
  padding: 6px 12px;
  border-radius: 999px;
  background: ${dsTokens.colors.surfaceMint};
  color: ${colors.primary};
  font-weight: 500;
  letter-spacing: 0.02em;
`;

export const RoleTitle = styled.h3.attrs({ className: "careers-card-title" })`
  margin: 18px 0 12px;
  overflow-wrap: anywhere;
  font-style: normal;
  color: ${colors.text};
`;

export const RoleMeta = styled.div.attrs({ className: "careers-small" })`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: ${colors.textMuted};
  span { overflow-wrap: anywhere; }

  svg {
    width: 0.95rem;
    height: 0.95rem;
    flex-shrink: 0;
    color: ${colors.primary};
  }
`;

export const RolesEmpty = styled.p.attrs({ className: "careers-body" })`
  margin: 0;
  padding: 2rem 0;
  text-align: center;
`;

export const RolesLoading = styled.div`
  display: flex;
  justify-content: center;
  padding: 3rem 0;
`;

export const WhySukoonSection = styled.section.attrs({ className: "careers-section sukoon-page-section" })`
  background: ${dsTokens.colors.surfaceCream};
  scroll-margin-top: 7rem;
`;

export const WhySukoonInner = styled(CareersPageInner)``;

export const WhySukoonHeader = styled.div`
  margin-inline: auto;
  text-align: center;
  max-width: 768px;
  margin-bottom: 56px;
`;

export const WhySukoonEyebrow = styled.p.attrs({ className: "careers-label" })`
  margin: 0 0 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${colors.primary};
`;

export const WhySukoonTitle = styled.h2.attrs({ className: "careers-heading" })`
  margin: 0 0 0.85rem;
  font-style: normal;
  letter-spacing: -0.01em;
  `;

export const WhySukoonLead = styled.p.attrs({ className: "careers-body" })`
  margin: 0;
`;

export const WhySukoonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 991px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

export const WhyCard = styled.article`
  background: ${colors.white};
  border-radius: 16px;
  padding: 28px;
  border: 1px solid rgba(41, 63, 59, 0.1);
  transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease;
  &:hover {
    transform: translateY(-4px);
    border-color: rgba(63, 114, 104, 0.3);
    box-shadow: 0 12px 28px rgba(41, 63, 59, 0.1);
  }
`;

export const WhyCardIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 16px;
  background: ${dsTokens.colors.surfaceMint};
  color: ${colors.primary};
  margin-bottom: 20px;

  svg {
    width: 20px;
    height: 20px;
  }
`;

export const WhyCardTitle = styled.h3.attrs({ className: "careers-card-title" })`
  margin: 0 0 0.55rem;
  font-style: normal;
  color: ${colors.text};
`;

export const WhyCardBody = styled.p.attrs({ className: "careers-body" })`
  margin: 0;
`;

export const WhoThrivesSection = styled.section.attrs({ className: "careers-section sukoon-page-section" })`
  background: ${colors.white};
`;

export const WhoThrivesInner = styled(CareersPageInner)``;

export const WhoThrivesHeader = styled.div`
  margin-inline: auto;
  text-align: center;
  margin-bottom: 56px;
`;

export const WhoThrivesEyebrow = styled.p.attrs({ className: "careers-label" })`
  margin: 0 0 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${colors.primary};
`;

export const WhoThrivesTitle = styled.h2.attrs({ className: "careers-heading" })`
  margin: 0;
  font-style: normal;
  letter-spacing: -0.01em;
  white-space: normal;

  @media (min-width: 769px) {
    && { font-size: clamp(28px, 2.65vw, 40px) !important; }
  }
`;

export const WhoThrivesCard = styled.article`
  background: ${colors.white};
  border: 1px solid rgba(19, 68, 62, 0.1);
  border-radius: 32px;
  padding: 40px;
  @media (max-width: 768px) { padding: 28px; }
  @media (max-width: 375px) { padding: 24px; }
`;

export const WhoThrivesCardLabel = styled.div.attrs({ className: "careers-label" })`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #525b58;

  .icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: ${dsTokens.colors.surfaceCream};
    color: ${colors.primary};
    flex-shrink: 0;

    svg {
      width: 24px;
      height: 24px;
    }
  }
  .clinical { background: transparent; }
`;

export const WhoThrivesCardTitle = styled.h3.attrs({ className: "careers-feature-title" })`
  margin: 0 0 24px;
  font-style: normal;
  color: ${colors.text};
`;

export const WhoThrivesList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const WhoThrivesItem = styled.li.attrs({ className: "careers-body" })`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  .check {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    margin-top: 5px;
    border-radius: 50%;
    background: ${colors.primary};
    color: ${colors.white};
    flex-shrink: 0;

    svg {
      width: 12px;
      height: 12px;
    }
  }
`;

export const LearningSection = styled.section.attrs({ className: "careers-section sukoon-page-section" })`
  background: ${colors.white};
  border-top: 1px solid rgba(41, 63, 59, 0.1);
`;

export const LearningInner = styled(CareersPageInner)``;

export const LearningHeader = WhoThrivesHeader;

export const LearningEyebrow = styled.p.attrs({ className: "careers-label" })`
  margin: 0 0 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${colors.primary};
`;

export const LearningTitle = WhoThrivesTitle;

export const LearningCard = styled.article`
  background: ${colors.white};
  border: 1px solid rgba(19, 68, 62, 0.1);
  border-radius: 24px;
  padding: 24px;
  transition: transform .2s ease, box-shadow .2s ease;
  &:hover { transform: translateY(-4px); box-shadow: 0 12px 28px rgba(41, 63, 59, 0.1); }
`;

export const LearningIconWrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 128px;
  margin-bottom: 24px;
  border-radius: 12px;
  background: linear-gradient(
    105deg,
    rgba(19, 68, 62, 0.1) 0%,
    rgba(249, 245, 235, 0.95) 55%,
    rgba(243, 238, 227, 0.9) 100%
  );
  color: ${colors.primary};

  svg {
    width: 40px;
    height: 40px;
  }
`;

export const LearningCardTitle = styled.h3.attrs({ className: "careers-card-title" })`
  margin: 0 0 0.45rem;
  font-style: normal;
  color: ${colors.text};
`;

export const LearningCardBody = styled.p.attrs({ className: "careers-body" })`
  margin: 0;
`;
