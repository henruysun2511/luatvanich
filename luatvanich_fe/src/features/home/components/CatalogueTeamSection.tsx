"use client";

import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useSiteSetting, useSiteLang } from "@/features/site-settings";
import { scrollToAnchor } from "@/lib/utils";

export function CatalogueTeamSection() {
  const { isZh } = useSiteLang();
  const TEAM_SECTION = useSiteSetting("home_team");

  const leaderParagraphs = isZh
    ? TEAM_SECTION.leader.paragraphsZh
    : TEAM_SECTION.leader.paragraphsVi;

  return (
    <section
      className="sec bg-vanich-paper-warm"
      id="doingu"
    >
      <div className="w">
        <ScrollReveal className="hd" style={{ marginBottom: "170px" }}>
          <div className="ey">
            <b>{TEAM_SECTION.eyebrowNum}</b>
            {isZh ? TEAM_SECTION.eyebrowText.zh : TEAM_SECTION.eyebrowText.vi}
          </div>
          <h2>{isZh ? TEAM_SECTION.title.zh : TEAM_SECTION.title.vi}</h2>
        </ScrollReveal>
      </div>

      {/* Leader card prominence (.lcp) */}
      <div className="dk lcp">
        <ScrollReveal className="pt" variant="fadeLeft">
          <img
            src={TEAM_SECTION.leader.portrait}
            alt={TEAM_SECTION.leader.name}
          />
          <b>
            {isZh
              ? TEAM_SECTION.leader.badge.zh
              : TEAM_SECTION.leader.badge.vi}
          </b>
        </ScrollReveal>
        <ScrollReveal variant="fadeRight" delay={0.1}>
          <h3>
            <span>{TEAM_SECTION.leader.zhTitle}</span>
            {TEAM_SECTION.leader.name}
          </h3>
          <div className="rl">
            {isZh
              ? TEAM_SECTION.leader.role.zh
              : TEAM_SECTION.leader.role.vi}
          </div>
          <div className="chips">
            {TEAM_SECTION.leader.chips.map((chip, idx) => (
              <span key={idx}>{isZh ? chip.zh : chip.vi}</span>
            ))}
          </div>
          <div className="cols">
            {leaderParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </ScrollReveal>
      </div>

      <div className="w team-navigation">
        <nav className="team-group-nav" aria-label={isZh ? "团队分类" : "Các nhóm trong đội ngũ"}>
          <ul>
            {TEAM_SECTION.groups.map((group, index) => {
              const headingId = `team-group-${index}`;
              return (
                <li key={headingId}>
                  <a href={`#${headingId}`} onClick={(event) => scrollToAnchor(event, headingId)}>
                    <strong>{isZh ? group.labelZh : group.labelVi}</strong>
                    <span lang={isZh ? "vi" : "zh-CN"}>{isZh ? group.labelVi : group.labelZh}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="w team-groups" id="tgrid">
        {TEAM_SECTION.groups.map((group, index) => {
          const headingId = `team-group-${index}`;
          return (
            <section key={headingId} aria-labelledby={headingId}>
              <div className="team-group-heading">
                <h3 id={headingId}>{isZh ? group.labelZh : group.labelVi}</h3>
                <span lang={isZh ? "vi" : "zh-CN"}>{isZh ? group.labelVi : group.labelZh}</span>
              </div>
              <div className={group.gridClass}>
                {group.members.map((member) => (
                  <article key={member.id} className="pc">
                    <div className="ph">
                      <img src={member.portrait} alt="" loading="lazy" />
                      <div>
                        <h4>{isZh && member.zhName ? member.zhName : member.name}</h4>
                        <em>{isZh && member.zhName ? member.name : member.zhName}</em>
                      </div>
                    </div>
                    <div className="bd">
                      <small>{isZh ? member.role.zh : member.role.vi}</small>
                      <p>{isZh ? member.bio.zh : member.bio.vi}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
