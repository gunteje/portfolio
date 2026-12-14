
export interface Project {
    id: number;
    title: string;
    period: string;
    client: string;
    company: string;
    role: string;
    description: string;
    tech: string[];
    category: 'C#' | 'Web' | 'DB' | 'C++' | 'Products';
    status?: string;
    imageUrl?: string;
    images?: string[];
    features?: string[];
}

export type CategoryKey = 'All' | 'C#' | 'Web' | 'DB' | 'C++' | 'Products';

export const CATEGORY_LABELS: Record<CategoryKey, string> = {
    All: '전체',
    'C#': '앱 · POS',
    Web: '웹 · 서버',
    DB: '데이터',
    'C++': '시스템',
    Products: '제품',
};

export const ALL_PROJECTS: Project[] = [
    {
        id: 26,
        title: "이마트24 모바일 POS MAUI 전환",
        period: "2026.02 ~ 현재",
        client: "(주)이마트",
        company: "(주)다온링크",
        role: "AD, PG",
        tech: ["C#", "Xamarin", "MAUI", "MSSQL", "SQLite", "Web API"],
        category: 'C#',
        status: "진행 중",
        description: "Xamarin 기반 모바일 POS를 MAUI 구조로 옮기고, 화면(VIEW)과 비즈니스 로직을 전환했습니다."
    },
    {
        id: 25,
        title: "TradeVault",
        period: "2025.12 ~ 현재",
        client: "자체 제품",
        company: "Anderson Lab",
        role: "기획 · 개발 · 디자인",
        tech: ["Electron", "React", "TypeScript"],
        category: 'Products',
        status: "출시 준비 중",
        description: "거래소 매매 기록을 모아 정리하고, 포지션과 패턴을 분석해 주는 데스크톱 앱입니다. 출시를 준비하고 있습니다.",
        images: ["/portfolio/tradevault-preview.png", "/portfolio/tradevault-settings.png", "/portfolio/tradevault-ai-report.png", "/portfolio/tradevault-security.png"],
        features: ["바이낸스 90일 심층 동기화", "지능형 포지션 그룹화 로직", "AI 기반 매매 패턴 정밀 진단", "다국어 지원 및 전역 테마 시스템"]
    },
    {
        id: 24,
        title: "신성통상 차세대 POS 개발",
        period: "2025.03 ~ 2025.10",
        client: "(주)신성통상",
        company: "(주)아이와이씨앤씨",
        role: "AD, PG",
        tech: ["C#", "WPF", "MSSQL", "Web API"],
        category: 'C#',
        description: "차세대 POS 시스템을 구축하고 결제·매장 관리 프로세스를 개발했습니다."
    },
    {
        id: 23,
        title: "GS 칼텍스 컴플라이언스 실사 개발",
        period: "2024.11 ~ 2025.02",
        client: "(주)GS 칼텍스",
        company: "(주)GS ITM",
        role: "AD, PG",
        tech: ["ASP.NET", "MSSQL", "Web API"],
        category: 'Web',
        description: "컴플라이언스 대응을 위한 내부 통제 시스템과 리포팅을 개발했습니다."
    },
    {
        id: 22,
        title: "GS 칼텍스 바로주유 개발",
        period: "2024.01 ~ 2024.10",
        client: "(주)GS 칼텍스",
        company: "(주)도시바",
        role: "AD, PG",
        tech: ["ASP.NET Core", "MSSQL", "Web API", "Socket"],
        category: 'Web',
        description: "주유소 O2O 결제 서비스 '바로주유'의 기능을 개선하고 연동 작업을 진행했습니다."
    },
    {
        id: 21,
        title: "이마트 24 모바일 POS 개발",
        period: "2023.06 ~ 2023.12",
        client: "(주)이마트",
        company: "(주)다온링크",
        role: "AD, PG",
        tech: ["C#", "Xamarin", "MSSQL", "SQLite", "Web API"],
        category: 'C#',
        description: "안드로이드·iOS 대응 모바일 POS 앱의 백엔드와 로직을 개발했습니다."
    },
    {
        id: 20,
        title: "롯데 백화점 POS 운영 개발",
        period: "2023.03 ~ 2023.05",
        client: "(주)롯데백화점",
        company: "(주)버텍스 ID",
        role: "PG, SM",
        tech: ["C#", "WPF", "MSSQL", "Window Service", "Socket"],
        category: 'C#',
        description: "백화점 결제 시스템을 운영하고 신규 결제 수단을 연동했습니다."
    },
    {
        id: 19,
        title: "SK 하이닉스 (품질: 베트남 연계 개발)",
        period: "2022.03 ~ 2023.02",
        client: "(주)SK 하이닉스",
        company: "(주)밀리언웨어",
        role: "AD, PG",
        tech: ["C#", "Winform", "Oracle", "Web API"],
        category: 'C#',
        description: "국내·베트남 생산 공장 간 품질 데이터 연동과 분석 시스템을 구축했습니다."
    },
    {
        id: 18,
        title: "SK 이노베이션 (품질: 조립 공정 개발)",
        period: "2021.10 ~ 2022.02",
        client: "(주)SK 이노베이션",
        company: "(주)밀리언웨어",
        role: "PL, PG",
        tech: ["C#", "Winform", "Oracle", "Web API"],
        category: 'C#',
        description: "배터리 조립 공정 품질 관리 시스템(QMS)의 기능을 개발했습니다."
    },
    {
        id: 17,
        title: "CGV 티켓판매기 키오스크",
        period: "2020.07 ~ 2021.09",
        client: "(주)CGV",
        company: "(주)GBSNC",
        role: "PG",
        tech: ["C#", "WPF", "Oracle", "2-tier"],
        category: 'C#',
        description: "무인 티켓 발권기 화면을 리뉴얼하고 예매 시스템과 연동했습니다."
    },
    {
        id: 16,
        title: "벤츠 코리아 CRM",
        period: "2020.02 ~ 2020.06",
        client: "(주)DAIMLER KOREA",
        company: "(주)엔시스템",
        role: "PL, PG",
        tech: ["ASP.NET MVC", "MSSQL", "Web API"],
        category: 'Web',
        description: "고객 관계 관리 시스템 기능을 개선하고 데이터를 이관했습니다."
    },
    {
        id: 15,
        title: "지마켓 어드민",
        period: "2019.09 ~ 2020.01",
        client: "(주)이베이",
        company: "(주)프리즘위버",
        role: "PG",
        tech: ["ASP.NET MVC", "MSSQL", "Web API"],
        category: 'Web',
        description: "이커머스 판매자·운영자용 백오피스 기능을 개발했습니다."
    },
    {
        id: 14,
        title: "이마트 24 POS (하이패스, 페이코 개발)",
        period: "2019.04 ~ 2019.08",
        client: "(주)신세계",
        company: "(주)디와이즈",
        role: "PG",
        tech: ["C#", "WinForm", "Oracle", "Web API"],
        category: 'C#',
        description: "결제 수단을 늘리기 위한 하이패스·페이코 모듈을 개발했습니다."
    },
    {
        id: 13,
        title: "CGV 매점 키오스크",
        period: "2018.12 ~ 2019.03",
        client: "(주)CGV",
        company: "(주)큐보스",
        role: "AD, PL, PG",
        tech: ["C#", "WPF", "MSSQL", "Web API"],
        category: 'C#',
        description: "영화관 매점 주문 키오스크 소프트웨어를 개발했습니다."
    },
    {
        id: 12,
        title: "Atomy 솔루션 (콜센터, 신기능 업무)",
        period: "2018.03 ~ 2018.12",
        client: "(주)애터미",
        company: "(주)다솜에스엔씨",
        role: "AD, PG",
        tech: ["C#", "WPF", "Oracle 11g", "Web API"],
        category: 'C#',
        description: "글로벌 쇼핑몰 콜센터 상담 시스템과 신규 업무 기능을 개발했습니다."
    },
    {
        id: 11,
        title: "TPSS System(EAI)",
        period: "2017.06 ~ 2018.02",
        client: "(주)삼성전자",
        company: "(주)오픈에스지",
        role: "PG, PL",
        tech: ["Tibco Business", "Oracle 11g"],
        category: 'DB',
        description: "반도체 생산 설비 데이터 연계(EAI) 시스템을 구축했습니다."
    },
    {
        id: 10,
        title: "다변량 웨이퍼 불량 분석 시스템",
        period: "2016.11 ~ 2017.05",
        client: "(주)하이닉스",
        company: "(주)오픈에스지",
        role: "PG",
        tech: ["C#", "Winform", "PostgreSQL", "Web API"],
        category: 'C#',
        description: "웨이퍼 불량 원인 분석을 위한 데이터 시각화·분석 툴을 개발했습니다."
    },
    {
        id: 9,
        title: "디지털사이니즈 / KT 판매관리 시스템",
        period: "2015.06 ~ 2016.10",
        client: "(주)KT",
        company: "(주)인텔리안시스템즈",
        role: "PG, SM, OP",
        tech: ["ASP.NET MVC", "Java(Spring)", "MSSQL 2008"],
        category: 'Web',
        description: "전국 매장 디스플레이 광고 관리와 대리점 판매 관리 시스템을 개발·운영했습니다."
    },
    {
        id: 8,
        title: "브링 앱",
        period: "2015.01 ~ 2015.05",
        client: "(주)브링",
        company: "(주)브링",
        role: "PG, AD, DBA",
        tech: ["ASP.NET MVC", "MSSQL 2012", "Web API"],
        category: 'Web',
        description: "신규 모바일 앱 서비스의 백엔드와 데이터베이스를 설계했습니다."
    },
    {
        id: 7,
        title: "롯데 대홍 쿠폰시스템",
        period: "2014.01 ~ 2014.12",
        client: "(주)롯데",
        company: "(주)쿠프마케팅",
        role: "AD, PG",
        tech: ["C#", "Winform", "MSSQL 2012", "Web API"],
        category: 'C#',
        description: "모바일 쿠폰 발송과 정산 관리 시스템을 개발했습니다."
    },
    {
        id: 6,
        title: "스크린도어 관제 시스템",
        period: "2013.11 ~ 2013.12",
        client: "(주)GS 네오텍",
        company: "(주)에스티아이엔지",
        role: "AD, PG",
        tech: ["C++", "File Log", "Socket"],
        category: 'C++',
        description: "지하철 스크린도어 상태를 실시간으로 모니터링하고 제어하는 시스템을 개발했습니다."
    },
    {
        id: 5,
        title: "온나라 부동산 고도화 (모바일웹)",
        period: "2013.10 ~ 2013.12",
        client: "(주)LH 공사",
        company: "(주)에코소프트",
        role: "PG",
        tech: ["JSP", "eGovFrame", "Oracle 9i"],
        category: 'Web',
        description: "부동산 공공 데이터 모바일 웹 서비스를 고도화했습니다."
    },
    {
        id: 4,
        title: "Primus 영화관 웹 접근성 리뉴얼",
        period: "2013.04 ~ 2013.09",
        client: "(주)CJ Systems",
        company: "(주)유나이티드",
        role: "AD, PG",
        tech: ["ASP.NET MVC", "MSSQL 2008", "Web API"],
        category: 'Web',
        description: "장애인 차별 금지법 준수를 위해 영화관 예매 사이트의 접근성을 개선했습니다."
    },
    {
        id: 3,
        title: "인천 아시안게임 통신모듈 개발",
        period: "2012.12 ~ 2013.04",
        client: "인천시청",
        company: "(주)쌍용정보통신",
        role: "AD, PG",
        tech: ["C#", "Winform", "MSSQL 2008", "Socket"],
        category: 'C#',
        description: "대회 운영 시스템과 경기 장비 사이의 데이터 송수신 모듈을 개발했습니다."
    },
    {
        id: 2,
        title: "우리 천주교 ERP",
        period: "2012.07 ~ 2012.11",
        client: "(주)우리 IFS",
        company: "(주)트라이엔소프트",
        role: "PG",
        tech: ["ASP.NET MVC", "MSSQL 2008", "Web API"],
        category: 'Web',
        description: "교구·본당 행정 관리를 위한 ERP 웹 시스템을 개발했습니다."
    },
    {
        id: 1,
        title: "PCB NAVIGATOR (오류검출툴)",
        period: "2011.03 ~ 2011.09",
        client: "(주)삼성전자",
        company: "(주)메리테크",
        role: "AD, PG",
        tech: ["C++", "Excel DB", "Socket"],
        category: 'C++',
        description: "PCB 설계 도면의 오류를 자동으로 검출하는 CAD 보조 툴을 개발했습니다."
    },
    {
        id: 0,
        title: "PMS / U-detect / GS CarPortal 등",
        period: "2006.01 ~ 2011.02",
        client: "대림산업, KT, 암웨이 등",
        company: "엑스퍼넷 등",
        role: "Developer",
        tech: ["PHP", "Delphi", "ASP.NET", "C++", "MSSQL"],
        category: 'C++',
        description: "U-detect 지능형 영상 감지, 대림산업 PMS 리포팅, S-OIL 보너스카드 인터페이스, 미라지웍스 클라우드 컨트롤센터, GS CarPortal 백엔드, 암웨이 모바일 비즈니스 시스템 등을 개발했습니다."
    }
];

/* 전체 경력 아카이브 묶음 (시작 연도 기준) */
export interface Era {
    label: string;
    from: number;
    to: number;
}

export const ERAS: Era[] = [
    { label: "2023 – 현재", from: 2023, to: 9999 },
    { label: "2018 – 2022", from: 2018, to: 2022 },
    { label: "2012 – 2017", from: 2012, to: 2017 },
    { label: "2006 – 2011", from: 2006, to: 2011 },
];

export const startYear = (p: Project) => parseInt(p.period.slice(0, 4), 10);

/* 대표 작업 6선 */
export interface FeaturedWork {
    number: string;
    title: string;
    period: string;
    client: string;
    role: string;
    status?: string;
    problem: string;
    solution: string;
    tech: string[];
    image?: string;
    imageAlt?: string;
    caption?: string;
    link?: string;
}

export const FEATURED_WORK: FeaturedWork[] = [
    {
        number: "01",
        title: "이마트24 모바일 POS MAUI 전환",
        period: "2026.02 – 현재",
        client: "(주)이마트 · (주)다온링크",
        role: "설계 · 개발",
        status: "진행 중",
        problem: "매장에서 쓰던 Xamarin 기반 모바일 POS를 MAUI로 옮기는 작업이었습니다. 화면과 로직이 예전 프레임워크 구조에 맞춰져 있어 그대로는 옮겨지지 않았습니다.",
        solution: "프로젝트 구조와 프레임워크를 MAUI 기준으로 다시 세우고, VIEW와 비즈니스 로직을 순서대로 전환했습니다. 매장에서 쓰던 결제·상품 처리 흐름은 그대로 유지하는 데 초점을 맞췄습니다.",
        tech: ["C#", "Xamarin → MAUI", "MSSQL", "SQLite", "Web API"],
    },
    {
        number: "02",
        title: "TradeVault",
        period: "2025.12 – 현재",
        client: "자체 제품 · Anderson Lab",
        role: "기획 · 개발 · 디자인",
        status: "출시 준비 중",
        problem: "거래 내역은 거래소에 남지만, 그때 왜 그렇게 판단했는지는 남지 않습니다. 기록을 모아 두어도 다시 되짚어 보기 어려웠습니다.",
        solution: "바이낸스 거래를 동기화해 기록을 자동으로 모으고, 포지션을 묶어 매매 패턴을 분석하는 데스크톱 앱으로 만들었습니다. 기획부터 개발·디자인까지 혼자 진행했습니다.",
        tech: ["Electron", "React", "TypeScript"],
        image: "/portfolio/2_1.png",
        imageAlt: "TradeVault 대시보드 화면",
        caption: "TradeVault 대시보드",
        link: "/products/25",
    },
    {
        number: "03",
        title: "신성통상 차세대 POS",
        period: "2025.03 – 2025.10",
        client: "(주)신성통상 · (주)아이와이씨앤씨",
        role: "설계 · 개발",
        problem: "차세대 POS를 새로 세우면서 결제와 매장 관리 프로세스를 함께 정리해야 했습니다.",
        solution: "결제와 매장 관리 기능을 설계하고 개발했습니다. 매장에서 일하던 방식을 크게 바꾸지 않으면서 새 결제 흐름을 붙이는 쪽으로 진행했습니다.",
        tech: ["C#", "WPF", "MSSQL", "Web API"],
    },
    {
        number: "04",
        title: "GS칼텍스 바로주유 · 컴플라이언스",
        period: "2024.01 – 2025.02",
        client: "(주)GS칼텍스",
        role: "설계 · 개발",
        problem: "주유소에서 앱으로 주문하고 바로 주유하는 O2O 결제 흐름을 안정적으로 운영해야 했습니다. 이어서 내부 통제를 점검하는 컴플라이언스 실사 대응도 필요했습니다.",
        solution: "바로주유의 결제 기능을 개선하고 주유·결제 연동부를 손봤습니다. 이어서 컴플라이언스 실사 시스템(2024.11 – 2025.02)의 내부 통제와 리포팅을 개발했습니다.",
        tech: ["ASP.NET Core", "ASP.NET", "MSSQL", "Web API", "Socket"],
    },
    {
        number: "05",
        title: "SK 품질 관리 시스템",
        period: "2021.10 – 2023.02",
        client: "(주)SK이노베이션 · (주)SK하이닉스",
        role: "설계 · 개발",
        problem: "공장마다 다른 품질 데이터를 같은 기준으로 모아 보고, 조립 공정의 품질 상태를 현장에서 바로 확인할 수 있어야 했습니다.",
        solution: "SK이노베이션 조립 공정 QMS를 먼저 개발하고, 이어서 SK하이닉스 국내·베트남 공장 간 품질 데이터 연동과 분석 화면을 만들었습니다.",
        tech: ["C#", "Winform", "Oracle", "Web API"],
    },
    {
        number: "06",
        title: "CGV 키오스크 (티켓 발권 · 매점 주문)",
        period: "2018.12 – 2021.09",
        client: "(주)CGV",
        role: "설계 · 개발",
        problem: "영화관에서 고객이 직접 쓰는 키오스크라 화면 흐름이 단순해야 했고, 예매·결제 시스템과 빈틈없이 맞물려야 했습니다.",
        solution: "매점 주문 키오스크를 개발한 뒤, 무인 티켓 발권기 화면을 리뉴얼하고 예매 시스템과 연동했습니다.",
        tech: ["C#", "WPF", "Oracle", "MSSQL", "2-tier"],
    },
];

export const SKILLS = [
    { category: "Application", list: ["C#", "C++", "WPF", "WinForm", "MAUI", "WCF", "Xamarin", "IOCP"] },
    { category: "Web & Server", list: ["ASP.NET", "ASP.NET Core", "Spring", "JSP", "eGovFrame", "PHP", "CodeIgniter"] },
    { category: "Database & ETC", list: ["MSSQL", "Oracle", "PostgreSQL", "SQLite", "Tibco"] }
];
