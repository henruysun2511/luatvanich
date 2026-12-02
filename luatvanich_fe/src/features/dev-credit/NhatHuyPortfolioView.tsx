"use client";

import React, { useEffect, useRef, useState } from "react";
import "./nhat-huy.css";
import { NHAT_HUY_PORTFOLIO } from "./nhat-huy.data";

interface NhatHuyPortfolioViewProps {
  lang?: string;
}

export function NhatHuyPortfolioView({ lang = "vi" }: NhatHuyPortfolioViewProps) {
  const isZh = lang === "zh-CN" || lang === "zh";
  const [activeProject, setActiveProject] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const nodes = Array.from(root.querySelectorAll(".rv"));
    if (typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.classList.add("in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const D = NHAT_HUY_PORTFOLIO;
  const project = D.projects.items[activeProject] ?? D.projects.items[0];
  const tickerItems = [...D.ticker, ...D.ticker];

  return (
    <div ref={rootRef} className="nh-page">
      {/* Dải chữ chạy */}
      <div className="tick" aria-hidden="true">
        <div>
          {tickerItems.map((item, idx) => (
            <span key={idx}>
              {item.label}
              <b>{item.zh}</b>
            </span>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="hero" id="top">
        <div className="big" aria-hidden="true">
          码
        </div>
        <div className="w">
          <div>
            <span className="tag">{isZh ? D.hero.tag.zh : D.hero.tag.vi}</span>
            <h1>
              {D.hero.name}
              <i>{D.hero.subName}</i>
            </h1>
            <p>{isZh ? D.hero.description.zh : D.hero.description.vi}</p>
            <div className="cta">
              <a className="btn" href="#duan">
                {isZh ? D.hero.ctaProjects.zh : D.hero.ctaProjects.vi}
              </a>
              <a className="lk" href="#lienhe" style={{ color: "#fff" }}>
                {isZh ? D.hero.ctaContact.zh : D.hero.ctaContact.vi}
              </a>
            </div>
          </div>

          <div className="ph">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={D.hero.portraitSrc}
              alt={isZh ? D.hero.portraitAlt.zh : D.hero.portraitAlt.vi}
            />
            <div className="code" aria-hidden="true">
              <i>const</i> <b>yichen</b> = &#123;
              <br />
              &nbsp;&nbsp;role: <u>&quot;Fullstack Intern&quot;</u>,
              <br />
              &nbsp;&nbsp;stack: <u>[&quot;Next.js&quot;,&quot;NestJS&quot;]</u>,
              <br />
              &nbsp;&nbsp;open: <u>&quot;Frontend / Backend&quot;</u>
              <br />
              &#125;
            </div>
          </div>
        </div>
      </section>

      {/* 4 con số */}
      <div className="nums">
        {D.stats.map((st, idx) => (
          <div key={idx}>
            <i>{st.hanzi}</i>
            <b>{st.value}</b>
            <span>{isZh ? st.label.zh : st.label.vi}</span>
          </div>
        ))}
      </div>

      {/* 01. Giới thiệu */}
      <section className="sec g" id="gioithieu">
        <div className="w">
          <div className="ab">
            <div className="rv">
              <div className="ey">
                <b>{D.intro.eyebrowNum}</b>
                {isZh ? D.intro.eyebrow.zh : D.intro.eyebrow.vi}
              </div>
              <h2 className="lead" style={{ marginTop: 16, fontSize: 38 }}>
                {isZh ? D.intro.lead.zhBefore : D.intro.lead.viBefore}
                <em>{isZh ? D.intro.lead.zhEm : D.intro.lead.viEm}</em>
                {isZh ? D.intro.lead.zhAfter : D.intro.lead.viAfter}
              </h2>
              <p style={{ marginTop: 22 }}>
                {isZh ? D.intro.p1.zh : D.intro.p1.vi}
              </p>
              <p>{isZh ? D.intro.p2.zh : D.intro.p2.vi}</p>
            </div>

            <div className="nm rv">
              <dl>
                {D.intro.profileCard.map((row, idx) => (
                  <React.Fragment key={idx}>
                    <dt>{isZh ? row.label.zh : row.label.vi}</dt>
                    <dd>
                      {typeof row.value === "string" ? (
                        row.type === "bold" ? (
                          <b>{row.value}</b>
                        ) : (
                          <i>{row.value}</i>
                        )
                      ) : isZh ? (
                        row.value.zh
                      ) : (
                        row.value.vi
                      )}
                    </dd>
                  </React.Fragment>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Kỹ năng */}
      <section className="sec" id="kynang">
        <div className="w">
          <div className="hd rv">
            <div className="ey">
              <b>{D.skills.eyebrowNum}</b>
              {isZh ? D.skills.eyebrow.zh : D.skills.eyebrow.vi}
            </div>
            <h2>{isZh ? D.skills.title.zh : D.skills.title.vi}</h2>
            <p>{isZh ? D.skills.subtitle.zh : D.skills.subtitle.vi}</p>
          </div>
          <div className="bd rv">
            {D.skills.groups.map((grp, idx) => (
              <div className="sk" key={idx}>
                <div className="l">
                  <span className="z">{grp.hanzi}</span>
                  <div>
                    <small>{grp.sub}</small>
                    <h3>{isZh ? grp.title.zh : grp.title.vi}</h3>
                  </div>
                </div>
                <div className="chips">
                  {grp.chips.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Kinh nghiệm */}
      <section className="sec dk" id="kinhnghiem">
        <div className="w">
          <div className="hd rv">
            <div className="ey">
              <b>{D.experience.eyebrowNum}</b>
              {isZh ? D.experience.eyebrow.zh : D.experience.eyebrow.vi}
            </div>
            <h2>{isZh ? D.experience.title.zh : D.experience.title.vi}</h2>
            <p>{isZh ? D.experience.subtitle.zh : D.experience.subtitle.vi}</p>
          </div>

          <div className="xp">
            <aside className="co rv">
              <time>{D.experience.company.period}</time>
              <h3>{D.experience.company.name}</h3>
              <div className="rl">
                {isZh ? D.experience.company.role.zh : D.experience.company.role.vi}
              </div>
              <div className="chips">
                {D.experience.company.chips.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
              <ul>
                {(isZh
                  ? D.experience.company.notes.zh
                  : D.experience.company.notes.vi
                ).map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </aside>

            <div>
              {D.experience.projects.map((pj, idx) => (
                <article className="pj rv" key={idx}>
                  <em>{pj.badge}</em>
                  <h3>{pj.title}</h3>
                  <div className="tm">{isZh ? pj.team.zh : pj.team.vi}</div>
                  <ol>
                    {(isZh ? pj.items.zh : pj.items.vi).map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04. Dự án */}
      <section className="sec g" id="duan">
        <div className="w">
          <div className="hd rv">
            <div className="ey">
              <b>{D.projects.eyebrowNum}</b>
              {isZh ? D.projects.eyebrow.zh : D.projects.eyebrow.vi}
            </div>
            <h2>{isZh ? D.projects.title.zh : D.projects.title.vi}</h2>
            <p>{isZh ? D.projects.subtitle.zh : D.projects.subtitle.vi}</p>
          </div>

          <div className="pr rv">
            <div className="pl" role="tablist">
              {D.projects.items.map((p, idx) => (
                <button
                  key={p.name}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeProject}
                  onClick={() => setActiveProject(idx)}
                >
                  <span>{p.zhChar}</span>
                  <b>{p.name}</b>
                  <small>{isZh ? p.type.zh : p.type.vi}</small>
                </button>
              ))}
            </div>

            <div role="tabpanel">
              <div className="pn" key={project.name}>
                <div className="no" aria-hidden="true">
                  0{activeProject + 1}
                </div>
                <div className="ty">
                  {isZh ? project.type.zh : project.type.vi}
                </div>
                <h3>{project.name}</h3>
                <div className="ro">
                  <b>{isZh ? project.subtitle.zh : project.subtitle.vi}</b> ·{" "}
                  {isZh ? project.role.zh : project.role.vi}
                </div>
                <div className="chips">
                  {project.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <div className="mt">
                  {project.metrics.map((m, i) => (
                    <div key={i}>
                      <b>{m.value}</b>
                      <span>{isZh ? m.label.zh : m.label.vi}</span>
                    </div>
                  ))}
                </div>
                <ul>
                  {(isZh ? project.bullets.zh : project.bullets.vi).map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <div className="lks">
                  <a
                    className="btn s"
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {isZh ? "在线演示 ↗" : "Live demo ↗"}
                  </a>
                  <a
                    className="btn s o"
                    href={`${D.projects.githubBase}${project.feRepo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {isZh ? "前端仓库" : "Frontend repo"}
                  </a>
                  <a
                    className="btn s o"
                    href={`${D.projects.githubBase}${project.beRepo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {isZh ? "后端仓库" : "Backend repo"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Học vấn */}
      <section className="sec" id="hocvan">
        <div className="w">
          <div className="hd rv">
            <div className="ey">
              <b>{D.education.eyebrowNum}</b>
              {isZh ? D.education.eyebrow.zh : D.education.eyebrow.vi}
            </div>
            <h2>{isZh ? D.education.title.zh : D.education.title.vi}</h2>
          </div>

          <div className="ed">
            <article className="cd rv">
              <div className="z">{D.education.school.badge}</div>
              <h3>
                {isZh ? D.education.school.name.zh : D.education.school.name.vi}
              </h3>
              <p>
                {isZh ? D.education.school.desc.zh : D.education.school.desc.vi}
              </p>
              <div
                className="ring"
                style={{ ["--p" as string]: 93.25 } as React.CSSProperties}
              >
                <div>
                  <span>
                    {D.education.school.gpa}
                    <small>{D.education.school.gpaSub}</small>
                  </span>
                </div>
              </div>
            </article>

            <article className="cd rv">
              <div className="z">{D.education.toeic.badge}</div>
              <h3>{D.education.toeic.name}</h3>
              <p>
                {isZh ? D.education.toeic.desc.zh : D.education.toeic.desc.vi}
              </p>
              <div
                className="bar"
                style={
                  {
                    ["--v" as string]: D.education.toeic.lrPercent,
                  } as React.CSSProperties
                }
              >
                <div>
                  <span>{D.education.toeic.lrLabel}</span>
                  <b>{D.education.toeic.lrScore}</b>
                </div>
                <i />
              </div>
              <div
                className="bar"
                style={
                  {
                    ["--v" as string]: D.education.toeic.swPercent,
                  } as React.CSSProperties
                }
              >
                <div>
                  <span>{D.education.toeic.swLabel}</span>
                  <b>{D.education.toeic.swScore}</b>
                </div>
                <i />
              </div>
            </article>

            <article className="cd rv">
              <div className="z">{D.education.scholarship.badge}</div>
              <h3>
                {isZh
                  ? D.education.scholarship.name.zh
                  : D.education.scholarship.name.vi}
              </h3>
              <p>
                {isZh
                  ? D.education.scholarship.desc.zh
                  : D.education.scholarship.desc.vi}
              </p>
              <div className="sm">
                {D.education.scholarship.items.map((item) => (
                  <div key={item.no}>
                    <b>{item.no}</b>
                    {isZh ? item.text.zh : item.text.vi}
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 06. Liên hệ */}
      <section className="sec dk ct" id="lienhe">
        <div className="w">
          <div className="rv">
            <div className="ey">
              <b>{D.contact.eyebrowNum}</b>
              {isZh ? D.contact.eyebrow.zh : D.contact.eyebrow.vi}
            </div>
            <h2>
              {isZh ? D.contact.titleBefore.zh : D.contact.titleBefore.vi}
              <i>{isZh ? D.contact.titleEm.zh : D.contact.titleEm.vi}</i>
            </h2>
            <p className="zh">{D.contact.sub}</p>
            <p>{isZh ? D.contact.desc.zh : D.contact.desc.vi}</p>
            <a className="ml" href={`mailto:${D.contact.email}`}>
              {D.contact.email}
            </a>
            <a
              className="btn"
              href={`mailto:${D.contact.email}`}
              style={{ marginTop: 20 }}
            >
              {isZh ? D.contact.sendEmail.zh : D.contact.sendEmail.vi}
            </a>
          </div>

          <nav className="lt rv" aria-label={isZh ? "联系方式" : "Liên hệ"}>
            {D.contact.links.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                {...(item.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <small>{isZh ? item.label.zh : item.label.vi}</small>
                <span>
                  {typeof item.value === "string"
                    ? item.value
                    : isZh
                      ? item.value.zh
                      : item.value.vi}
                </span>
                <i>{item.arrow}</i>
              </a>
            ))}
          </nav>
        </div>
      </section>
    </div>
  );
}
