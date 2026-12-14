import { useMemo, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    ALL_PROJECTS,
    CATEGORY_LABELS,
    ERAS,
    FEATURED_WORK,
    SKILLS,
    startYear,
    type CategoryKey,
} from '../data';

const CATEGORY_KEYS: CategoryKey[] = ['All', 'C#', 'Web', 'DB', 'C++', 'Products'];

const CONTACT_LINKS = [
    { label: 'GitHub', value: 'github.com/gunteje', href: 'https://github.com/gunteje' },
    { label: '기술 블로그', value: 'devnotes-kr.blogspot.com', href: 'https://devnotes-kr.blogspot.com' },
    { label: '이메일', value: 'airnbsong@gmail.com', href: 'mailto:airnbsong@gmail.com' },
];

function Portfolio() {
    const [category, setCategory] = useState<CategoryKey>('All');
    const [openEras, setOpenEras] = useState<Record<string, boolean>>({ '2023 – 현재': true });
    const [phone, setPhone] = useState("");
    const [inquiryType, setInquiryType] = useState("project");
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const validateField = (name: string, value: string) => {
        let error = "";
        if (name === "email") {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!value.trim()) error = "이메일을 입력해주세요.";
            else if (!emailRegex.test(value)) error = "올바른 이메일 형식이 아닙니다.";
        } else if (name === "phone") {
            const phoneRegex = /^010-\d{3,4}-\d{4}$/;
            if (!value.trim()) error = "연락처를 입력해주세요.";
            else if (!phoneRegex.test(value)) error = "연락처 형식이 올바르지 않습니다 (010-0000-0000).";
        } else if (name === "from_name") {
            if (!value.trim()) error = "성함을 입력해주세요.";
        } else if (name === "message") {
            if (!value.trim()) error = "문의 내용을 입력해주세요.";
            else if (value.trim().length < 20) error = "문의 내용은 최소 20자 이상 입력해주세요.";
        }
        setErrors(prev => ({ ...prev, [name]: error }));
        return error === "";
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value.replace(/[^0-9]/g, "");
        let formatted = "";

        if (input.length <= 3) {
            formatted = input;
        } else if (input.length <= 7) {
            formatted = `${input.slice(0, 3)}-${input.slice(3)}`;
        } else if (input.length <= 11) {
            formatted = `${input.slice(0, 3)}-${input.slice(3, 7)}-${input.slice(7)}`;
        } else {
            formatted = `${input.slice(0, 3)}-${input.slice(3, 7)}-${input.slice(7, 11)}`;
        }

        setPhone(formatted);
        if (errors.phone) validateField("phone", formatted);
    };

    const eraGroups = useMemo(
        () =>
            ERAS.map(era => ({
                era,
                items: ALL_PROJECTS
                    .filter(p => category === 'All' || p.category === category)
                    .filter(p => {
                        const year = startYear(p);
                        return year >= era.from && year <= era.to;
                    }),
            })),
        [category]
    );

    const visibleEras = eraGroups.filter(g => g.items.length > 0);
    const allOpen = visibleEras.length > 0 && visibleEras.every(g => openEras[g.era.label]);

    const handleCategory = (key: CategoryKey) => {
        setCategory(key);
        if (key === 'All') {
            setOpenEras({ '2023 – 현재': true });
        } else {
            const next: Record<string, boolean> = {};
            ERAS.forEach(era => { next[era.label] = true; });
            setOpenEras(next);
        }
    };

    const toggleEra = (label: string) => {
        setOpenEras(prev => ({ ...prev, [label]: !prev[label] }));
    };

    const toggleAll = () => {
        const next: Record<string, boolean> = {};
        visibleEras.forEach(g => { next[g.era.label] = !allOpen; });
        setOpenEras(prev => ({ ...prev, ...next }));
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
        >
            {/* ── Hero ─────────────────────────────── */}
            <section className="hero">
                <div className="container">
                    <div className="hero-inner">
                        <p className="eyebrow">Portfolio</p>
                        <h1>
                            현장의 문제를 차분하게,<br />
                            <em>끝까지 풀어냅니다.</em>
                        </h1>
                        <p className="hero-lead">
                            POS·결제, 품질·데이터 시스템, 데스크톱 애플리케이션을 만들어 왔습니다.
                            요구가 바뀌어도 손이 덜 가는 구조와, 현장에서 바로 쓸 수 있는 화면을 먼저 생각합니다.
                        </p>

                        <div className="hero-actions">
                            <a href="#work" className="btn btn--primary">대표 작업 보기</a>
                            <a href="#contact" className="btn btn--ghost">문의하기</a>
                        </div>

                        <dl className="hero-facts">
                            <div className="hero-fact">
                                <dt>하는 일</dt>
                                <dd>POS · 결제 시스템, 품질 · 데이터 시스템, 데스크톱 애플리케이션</dd>
                            </div>
                            <div className="hero-fact">
                                <dt>쓰는 기술</dt>
                                <dd>C# · .NET, WPF · MAUI, ASP.NET, MSSQL · Oracle, React · TypeScript</dd>
                            </div>
                            <div className="hero-fact">
                                <dt>기록</dt>
                                <dd>2006년부터 지금까지 {ALL_PROJECTS.length}개 프로젝트</dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </section>

            {/* ── 대표 작업 ─────────────────────────── */}
            <section id="work" className="section section--alt">
                <div className="container">
                    <div className="section-head">
                        <p className="eyebrow">Selected Work</p>
                        <h2>대표 작업</h2>
                        <p>
                            오래 쓰이는 시스템을 만들며 정리한 작업들입니다. 무엇이 문제였고,
                            어떻게 풀었는지를 중심으로 골랐습니다.
                        </p>
                    </div>

                    <div className="work-list">
                        {FEATURED_WORK.map(item => (
                            <article className="work-row" key={item.number}>
                                <div className="work-meta">
                                    <span className="work-number">{item.number}</span>
                                    <span className="work-period">{item.period}</span>
                                    <span className="work-client">{item.client}</span>
                                </div>
                                <div className="work-body">
                                    <h3>{item.title}</h3>
                                    <div className="work-sub">
                                        {item.status && <span className="chip">{item.status}</span>}
                                        <span>{item.role}</span>
                                    </div>

                                    <dl className="work-blocks">
                                        <div className="work-block">
                                            <dt>문제</dt>
                                            <dd>{item.problem}</dd>
                                        </div>
                                        <div className="work-block">
                                            <dt>해결</dt>
                                            <dd>{item.solution}</dd>
                                        </div>
                                    </dl>

                                    <div className="work-tags">
                                        {item.tech.map(tech => (
                                            <span className="tag" key={tech}>{tech}</span>
                                        ))}
                                    </div>

                                    {item.image && (
                                        <figure className="work-figure">
                                            <img src={item.image} alt={item.imageAlt ?? item.title} loading="lazy" />
                                            {item.caption && <figcaption>{item.caption}</figcaption>}
                                        </figure>
                                    )}

                                    {item.link && (
                                        <Link to={item.link} className="work-link">
                                            제품 자세히 보기 →
                                        </Link>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 전체 경력 아카이브 ─────────────────── */}
            <section id="career" className="section">
                <div className="container">
                    <div className="section-head">
                        <p className="eyebrow">Career Archive</p>
                        <h2>전체 경력</h2>
                        <p>
                            2006년부터 지금까지 진행한 프로젝트 {ALL_PROJECTS.length}개를 연도별로 정리했습니다.
                            필요한 연도만 펼쳐 보세요.
                        </p>
                    </div>

                    <div className="archive">
                        <div className="archive-controls">
                            <div className="chips">
                                {CATEGORY_KEYS.map(key => (
                                    <button
                                        key={key}
                                        className={`chip-btn ${category === key ? 'active' : ''}`}
                                        onClick={() => handleCategory(key)}
                                    >
                                        {CATEGORY_LABELS[key]}
                                    </button>
                                ))}
                            </div>
                            <button className="text-btn" onClick={toggleAll}>
                                {allOpen ? '모두 접기' : '모두 펼치기'}
                            </button>
                        </div>

                        {visibleEras.length === 0 && (
                            <p className="archive-empty">해당하는 프로젝트가 없습니다.</p>
                        )}

                        <p className="archive-legend">
                            AD 설계 · PL 리더 · PG 개발 · SM 유지보수 · OP 운영 · DBA 데이터베이스
                        </p>

                        {eraGroups.map(({ era, items }) => {
                            if (items.length === 0) return null;
                            const open = !!openEras[era.label];
                            return (
                                <div className={`era ${open ? 'open' : ''}`} key={era.label}>
                                    <button className="era-head" onClick={() => toggleEra(era.label)} aria-expanded={open}>
                                        <span className="era-years">{era.label}</span>
                                        <span className="era-right">
                                            <span className="era-count">{items.length}개</span>
                                            <span className="era-chevron" aria-hidden="true" />
                                        </span>
                                    </button>
                                    <div className="era-body">
                                        {items.map(p => (
                                            <div className="archive-row" key={p.id}>
                                                <span className="archive-period">{p.period}</span>
                                                <div>
                                                    <div className="archive-title">{p.title}</div>
                                                    <p className="archive-desc">{p.description}</p>
                                                </div>
                                                <div className="archive-side">
                                                    <span className="archive-client">{p.client}</span>
                                                    <span>{p.role}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── 소개 ─────────────────────────────── */}
            <section id="about" className="section section--alt">
                <div className="container">
                    <div className="section-head">
                        <p className="eyebrow">About</p>
                        <h2>일하는 방식</h2>
                    </div>

                    <div className="about-grid">
                        <div className="about-text">
                            <p>
                                2006년에 개발을 시작해 <strong>POS·결제, 품질·데이터 시스템, 데스크톱 애플리케이션</strong>을
                                주로 만들어 왔습니다. 매일 수백, 수천 번씩 쓰이는 프로그램이라
                                눈에 보이는 기능보다 오래 버티는 구조를 먼저 봅니다.
                            </p>
                            <p>
                                요구사항은 언제든 바뀝니다. 그래서 화면과 로직을 나눠 두고, 바뀌는 부분만
                                고칠 수 있게 만드는 편입니다. 인수인계와 유지보수를 맡는 사람이 코드를
                                읽고 바로 손댈 수 있어야 한다고 생각합니다.
                            </p>
                            <p>
                                지금은 직접 만든 매매 기록 앱 <strong>TradeVault</strong>를 출시 준비 중입니다.
                                기획부터 화면, 개발, 배포까지 혼자 맡아 진행하고 있습니다.
                            </p>
                        </div>

                        <div className="skills">
                            {SKILLS.map(group => (
                                <div className="skill-group" key={group.category}>
                                    <h3>{group.category}</h3>
                                    <div className="skill-list">
                                        {group.list.map(skill => (
                                            <span className="skill-tag" key={skill}>{skill}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 문의 ─────────────────────────────── */}
            <section id="contact" className="section contact">
                <div className="container">
                    <div className="section-head">
                        <p className="eyebrow">Contact</p>
                        <h2>문의</h2>
                        <p>
                            프로젝트 의뢰나 기술 자문이 필요하시면 아래로 남겨주세요.
                            확인한 뒤 순서대로 답변드리겠습니다.
                        </p>
                    </div>

                    <div className="contact-grid">
                        <div>
                            <div className="contact-links">
                                {CONTACT_LINKS.map(link => (
                                    <a
                                        className="contact-link"
                                        key={link.label}
                                        href={link.href}
                                        target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                                        rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                                    >
                                        <span className="label">{link.label}</span>
                                        <span className="value">{link.value}</span>
                                    </a>
                                ))}
                            </div>
                            <p className="contact-note">
                                작업 기록과 공부한 내용은 기술 블로그 <strong>데브노트</strong>에,
                                코드는 GitHub에 정리해 두고 있습니다.
                            </p>
                        </div>

                        <form
                            className="contact-form"
                            noValidate
                            onSubmit={(e) => {
                                e.preventDefault();

                                const formData = new FormData(e.currentTarget);
                                const nameValue = formData.get('from_name') as string;
                                const emailValue = formData.get('email') as string;
                                const phoneValue = formData.get('phone') as string;
                                const messageValue = formData.get('message') as string;

                                const isNameValid = validateField("from_name", nameValue);
                                const isEmailValid = validateField("email", emailValue);
                                const isPhoneValid = validateField("phone", phoneValue);
                                const isMessageValid = validateField("message", messageValue);

                                if (!isNameValid || !isEmailValid || !isPhoneValid || !isMessageValid) {
                                    return;
                                }

                                // --- 연동 및 보안 정보 ---
                                const SERVICE_ID = "service_r5yaf9g";
                                const TEMPLATE_ID = "template_b261ynr";
                                const PUBLIC_KEY = "iF3zOaoqrIAXxNmyX";
                                // ------------------

                                // Spam Honeypot Check
                                if (formData.get('bot_field')) {
                                    console.log("Spam detected");
                                    return;
                                }

                                const btn = e.currentTarget.querySelector('button');
                                if (btn) {
                                    btn.innerText = "메시지 보내는 중...";
                                    btn.disabled = true;
                                }

                                emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, e.currentTarget, PUBLIC_KEY)
                                    .then(() => {
                                        alert("문의가 성공적으로 전달되었습니다! 조만간 답변 드리겠습니다.");
                                        if (btn) {
                                            btn.innerText = "전송 완료";
                                            btn.style.background = "#4C7A5D";
                                            btn.style.borderColor = "#4C7A5D";
                                            btn.style.color = "#FFFFFF";
                                        }
                                        setPhone("");
                                        setErrors({});
                                        (e.target as HTMLFormElement).reset();
                                    }, (err) => {
                                        alert("전송에 실패했습니다. 이메일(airnbsong@gmail.com)로 직접 연락 부탁드립니다.");
                                        console.error(err);
                                        if (btn) {
                                            btn.innerText = "다시 시도";
                                            btn.disabled = false;
                                        }
                                    });
                            }}
                        >
                            {/* Honeypot field for spam protection (hidden from users) */}
                            <input type="text" name="bot_field" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

                            <div className="form-field">
                                <label className="form-label" htmlFor="inquiry_type">문의 유형</label>
                                <select
                                    id="inquiry_type"
                                    name="inquiry_type"
                                    className="form-input"
                                    value={inquiryType}
                                    onChange={(e) => setInquiryType(e.target.value)}
                                >
                                    <option value="project">프로젝트 의뢰</option>
                                    <option value="consulting">기술 자문 · 마이그레이션 문의</option>
                                    <option value="general">기타 문의</option>
                                </select>
                            </div>

                            <div className="form-row">
                                <div className="form-field">
                                    <label className="form-label" htmlFor="from_name">성함</label>
                                    <input
                                        id="from_name"
                                        name="from_name"
                                        type="text"
                                        className={`form-input ${errors.from_name ? 'invalid' : ''}`}
                                        placeholder="성함을 입력해주세요"
                                        onBlur={(e) => validateField("from_name", e.target.value)}
                                    />
                                    {errors.from_name && <p className="form-error">{errors.from_name}</p>}
                                </div>
                                <div className="form-field">
                                    <label className="form-label" htmlFor="email">이메일</label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        className={`form-input ${errors.email ? 'invalid' : ''}`}
                                        placeholder="답변받으실 이메일"
                                        onBlur={(e) => validateField("email", e.target.value)}
                                    />
                                    {errors.email && <p className="form-error">{errors.email}</p>}
                                </div>
                            </div>

                            <div className="form-field">
                                <label className="form-label" htmlFor="phone">연락처</label>
                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    className={`form-input ${errors.phone ? 'invalid' : ''}`}
                                    value={phone}
                                    onChange={handlePhoneChange}
                                    onBlur={(e) => validateField("phone", e.target.value)}
                                    placeholder="010-0000-0000"
                                    maxLength={13}
                                />
                                {errors.phone && <p className="form-error">{errors.phone}</p>}
                            </div>

                            <div className="form-field">
                                <label className="form-label" htmlFor="message">문의 내용</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    className={`form-input ${errors.message ? 'invalid' : ''}`}
                                    placeholder="프로젝트 규모, 기간, 현재 상황 등을 적어주시면 답변이 빠릅니다."
                                    onBlur={(e) => validateField("message", e.target.value)}
                                ></textarea>
                                {errors.message && <p className="form-error">{errors.message}</p>}
                            </div>

                            <button type="submit" className="btn btn--primary form-submit">
                                문의 보내기
                            </button>
                            <p className="form-note">
                                남겨주신 연락처는 문의 답변에만 사용합니다.
                            </p>
                        </form>
                    </div>
                </div>
            </section>
        </motion.div>
    );
}

export default Portfolio;
