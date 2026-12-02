import {
  SITE_INFO,
  FOOTER_LINKS,
  FLOATING_CONTACT_CONFIG,
  HERO_CONTENT,
  TICKER_WORDS,
  HOME_STATS,
  INTRO_SECTION,
  HONORS_SECTION,
  LICENSES_SECTION,
  TEAM_SECTION,
  ADVANTAGES_SECTION,
  SERVICES_SECTION,
  NETWORK_SECTION,
  WHY_CHOOSE_SECTION,
  CONTACT_SECTION_DATA,
  ABOUT_HERO,
  ABOUT_NAME_MEANING,
  ABOUT_MISSION,
  ABOUT_TIMELINE,
  ABOUT_ORG,
  ABOUT_WORKFLOW,
  ABOUT_PRINCIPLES,
  ABOUT_GALLERY,
  ABOUT_FAQS,
  ABOUT_CTA_BAND,
  type BilingualText,
  type FooterLinkItem,
  type HomeLicensesConfig,
  type HomeWhyChooseConfig,
  type HomeTeamGroup,
  type RegionKey,
  type AboutOrgKey,
} from "@/constants";

export type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer U)[]
        ? Widen<U>[]
        : T extends object
          ? { -readonly [K in keyof T]: Widen<T[K]> }
          : T;

export interface AboutExtraMilestone {
  id: string;
  year: BilingualText;
  title: BilingualText;
  desc: BilingualText;
  image: string;
  caption: BilingualText;
}

export interface SiteSettingsState {
  // Site & Global Footer/Floating Contact
  site_info: Widen<typeof SITE_INFO>;
  layout_footer: {
    servicesColumnTitle: BilingualText;
    servicesLinks: FooterLinkItem[];
    exploreColumnTitle: BilingualText;
    exploreLinks: FooterLinkItem[];
    officesColumnTitle: BilingualText;
  };
  layout_floating_contact: Widen<typeof FLOATING_CONTACT_CONFIG>;

  // Home
  home_hero: Widen<typeof HERO_CONTENT>;
  home_ticker: Widen<typeof TICKER_WORDS>;
  home_stats: Widen<typeof HOME_STATS>;
  home_intro: Widen<typeof INTRO_SECTION>;
  home_honors: Widen<typeof HONORS_SECTION>;
  home_licenses: HomeLicensesConfig;
  home_team: Omit<Widen<typeof TEAM_SECTION>, "leader" | "groups"> & {
    leader: Widen<typeof TEAM_SECTION.leader> & {
      lawyerId?: string;
      slug?: string;
    };
    groups: HomeTeamGroup[];
  };
  home_advantages: Widen<typeof ADVANTAGES_SECTION>;
  home_services: Widen<typeof SERVICES_SECTION>;
  home_network: Omit<Widen<typeof NETWORK_SECTION>, "regions" | "spine"> & {
    regions: Array<{
      key: RegionKey;
      vi: string;
      zh: string;
      hz: string;
      places: string[];
      placesZh: string[];
    }>;
    spine: Array<{
      region: RegionKey;
      name: string;
      nameZh: string;
    }>;
  };
  home_why_choose: HomeWhyChooseConfig;
  home_contact: Widen<typeof CONTACT_SECTION_DATA>;

  // About
  about_hero: Widen<typeof ABOUT_HERO>;
  about_name_meaning: Widen<typeof ABOUT_NAME_MEANING>;
  about_mission: Widen<typeof ABOUT_MISSION>;
  about_timeline: Widen<typeof ABOUT_TIMELINE> & {
    extraMilestones?: AboutExtraMilestone[];
  };
  about_org: Omit<Widen<typeof ABOUT_ORG>, "dataVi" | "dataZh"> & {
    dataVi: Record<AboutOrgKey, [string, string, string, string[]]>;
    dataZh: Record<AboutOrgKey, [string, string, string, string[]]>;
  };
  about_workflow: Widen<typeof ABOUT_WORKFLOW>;
  about_principles: Widen<typeof ABOUT_PRINCIPLES>;
  about_gallery: Widen<typeof ABOUT_GALLERY>;
  about_faqs: Widen<typeof ABOUT_FAQS>;
  about_cta: Widen<typeof ABOUT_CTA_BAND>;
}

export type SiteSettingKey = keyof SiteSettingsState;
export type SiteSettingGroup = "site" | "layout" | "home" | "about";

export interface SiteSettingEntity {
  id: string;
  settingKey: string;
  settingGroup: SiteSettingGroup;
  value: any;
  description?: string;
  updatedAt: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettingsState = {
  site_info: SITE_INFO as unknown as Widen<typeof SITE_INFO>,
  layout_footer: FOOTER_LINKS as unknown as Widen<typeof FOOTER_LINKS>,
  layout_floating_contact: FLOATING_CONTACT_CONFIG as unknown as Widen<typeof FLOATING_CONTACT_CONFIG>,
  home_hero: HERO_CONTENT as unknown as Widen<typeof HERO_CONTENT>,
  home_ticker: TICKER_WORDS as unknown as Widen<typeof TICKER_WORDS>,
  home_stats: HOME_STATS as unknown as Widen<typeof HOME_STATS>,
  home_intro: INTRO_SECTION as unknown as Widen<typeof INTRO_SECTION>,
  home_honors: HONORS_SECTION as unknown as Widen<typeof HONORS_SECTION>,
  home_licenses: LICENSES_SECTION,
  home_team: TEAM_SECTION as unknown as SiteSettingsState["home_team"],
  home_advantages: ADVANTAGES_SECTION as unknown as Widen<typeof ADVANTAGES_SECTION>,
  home_services: SERVICES_SECTION as unknown as Widen<typeof SERVICES_SECTION>,
  home_network: NETWORK_SECTION as unknown as SiteSettingsState["home_network"],
  home_why_choose: WHY_CHOOSE_SECTION,
  home_contact: CONTACT_SECTION_DATA as unknown as Widen<typeof CONTACT_SECTION_DATA>,
  about_hero: ABOUT_HERO as unknown as Widen<typeof ABOUT_HERO>,
  about_name_meaning: ABOUT_NAME_MEANING as unknown as Widen<typeof ABOUT_NAME_MEANING>,
  about_mission: ABOUT_MISSION as unknown as Widen<typeof ABOUT_MISSION>,
  about_timeline: {
    ...(ABOUT_TIMELINE as unknown as Widen<typeof ABOUT_TIMELINE>),
    extraMilestones: [],
  },
  about_org: ABOUT_ORG as unknown as SiteSettingsState["about_org"],
  about_workflow: ABOUT_WORKFLOW as unknown as Widen<typeof ABOUT_WORKFLOW>,
  about_principles: ABOUT_PRINCIPLES as unknown as Widen<typeof ABOUT_PRINCIPLES>,
  about_gallery: ABOUT_GALLERY as unknown as Widen<typeof ABOUT_GALLERY>,
  about_faqs: ABOUT_FAQS as unknown as Widen<typeof ABOUT_FAQS>,
  about_cta: ABOUT_CTA_BAND as unknown as Widen<typeof ABOUT_CTA_BAND>,
};
