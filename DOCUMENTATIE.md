# DOCUMENTAȚIE – Proiect Eloquence Security

## 1. Subiectul abordat

Site-ul **Eloquence Security** este o platformă enterprise de management cybersecurity, în limbile **română și engleză** (cu diacritice în română). Platforma centralizează operațiunile de securitate ale unei organizații sau ale unui furnizor MSSP.

Modulele platformei acoperă:
- Security Operations Center (SOC) – dashboard, KPI-uri, alerte, incidente
- Threat Intelligence – IOC database, IP, domain, URL, hash, threat actors, campaigns
- Vulnerability Management – CVE, CVSS, CWE, CISA KEV, prioritizare, remediere
- Malware Intelligence – hash intelligence, familii malware, analiză statică, YARA
- Phishing & Email Security – analiză URL, headere email, SPF/DKIM/DMARC, scoring
- Attack Surface Management – inventar active, servere, stații, aplicații
- Incident Response – incident tickets, severity, evidence, timeline, workflows
- SIEM & Log Management – log ingestion, normalizare, corelare, detection rules
- MITRE ATT&CK Explorer – tactici, tehnici, subtehnici, grupuri, software
- Risk Management – risk register, probabilitate, impact, scoring, mitigare
- GRC & Compliance – ISO 27001, NIS2, GDPR, controale, dovezi, gap analysis
- Security Assessments – evaluări autorizate, constatări, recomandări
- Security Awareness – cursuri, quiz-uri, simulări phishing, statistici
- Analytics & Reporting – rapoarte PDF/CSV, KPI-uri, trenduri, executive reports
- Enterprise Administration – multi-tenancy, RBAC, utilizatori, API keys, audit logs

## 2. Structura de fișiere a site-ului

```
eloquence-security/
├── package.json              → Dependințe (Next.js, Tailwind, Prisma, etc.)
├── next.config.js            → Configurație Next.js (static export pentru GitHub Pages)
├── tailwind.config.js        → Stiluri Tailwind (tema dark-first, culori enterprise)
├── postcss.config.js         → Postcss cu Tailwind
├── tsconfig.json             → Configurație TypeScript (strict mode)
├── .env.example              → Variabile de mediu (DATABASE_URL, GA_ID)
├── .gitignore                → Fișiere ignorate de Git
├── validare.php              → Validare pe server (PHP) pentru formular
├── db.php                    → Exemplu conexiune MySQL (opțional)
├── prisma/
│   └── schema.prisma         → Schema bază de date (18 modele)
├── sample-csv/               → 15 fișiere CSV de probă
├── .github/workflows/
│   └── deploy.yml            → CI/CD GitHub Pages
├── DOCUMENTATIE.md           → Acest fișier
├── src/
│   ├── app/
│   │   ├── layout.tsx        → Layout rădăcină: antet, subsol, SEO, Google Analytics, ThemeProvider, LocaleProvider, UploadProvider, Chatbot
│   │   ├── page.tsx          → Pagina principală (Index) – landing page cu hero, KPI-uri, 15 carduri module, i18n, figură, linkuri externe
│   │   ├── dashboard/        → Dashboard SOC (KPI-uri, incidente recente, grafic)
│   │   ├── assets/           → Asset Management (inventar, criticitate)
│   │   ├── incidents/        → Incident Response (severity, status, timeline)
│   │   ├── vulnerabilities/  → Vulnerability Management (CVE, CVSS, CISA KEV)
│   │   ├── threat-intel/     → Threat Intelligence (IOC, threat actors, campaigns)
│   │   ├── malware/          → Malware Intelligence (familii, YARA, verdict)
│   │   ├── phishing/         → Phishing & Email Security (SPF/DKIM/DMARC, scoring)
│   │   ├── siem/             → SIEM & Log Management (events, alerte, reguli)
│   │   ├── mitre/            → MITRE ATT&CK Explorer (matrix, tactici, tehnici)
│   │   ├── risks/            → Risk Management (risk register, scoring)
│   │   ├── compliance/       → GRC & Compliance (ISO 27001, NIS2, GDPR)
│   │   ├── assessments/      → Security Assessments (findings, recommendations)
│   │   ├── awareness/        → Security Awareness (training, quizzes, simulations)
│   │   ├── reports/          → Analytics & Reporting (PDF/CSV, KPIs, trends)
│   │   ├── admin/            → Enterprise Administration (users, audit logs, API keys)
│   │   ├── (auth)/           → Login, Register (redirect către /)
│   │   └── globals.css       → Stiluri globale (CSS variables pentru light/dark theme)
│   ├── components/
│   │   ├── ui.tsx            → Componente UI (Button, Input, Card, Badge, Modal, Alert, etc.)
│   │   ├── client-layout.tsx → Layout enterprise (sidebar + topbar)
│   │   ├── topbar.tsx        → Topbar cu search, notificări, settings, theme toggle
│   │   ├── data-table.tsx    → Componentă tabel reutilizabilă
│   │   ├── kpi-card.tsx      → Card KPI (server-safe)
│   │   ├── ActionButton.tsx  → Buton cu modal și formular
│   │   ├── DataGuard.tsx     → Guard pentru upload CSV/PDF
│   │   ├── FileUpload.tsx    → Componentă upload drag & drop
│   │   ├── LanguageSwitcher.tsx → Comutator RO/EN
│   │   └── Chatbot.tsx       → Chatbot bazat pe reguli (RO)
│   ├── contexts/
│   │   ├── ThemeContext.tsx  → Context tema (light/dark)
│   │   ├── LocaleContext.tsx → Context limbă (RO/EN)
│   │   └── UploadContext.tsx → Context upload fișiere
│   ├── hooks/
│   │   └── useTranslation.ts → Hook traduceri (legacy)
│   └── lib/
│       ├── i18n.ts           → Dicționare de traduceri (ro / en)
│       ├── securitate.js     → SCRIPT JS 1: analiză URL-uri suspecte
│       ├── interfata.js      → SCRIPT JS 2: meniu mobil, animații scroll, buton sus
│       ├── prisma.ts         → Client Prisma (MySQL)
│       ├── api.ts            → Helper API client-side
│       └── utils.ts          → Utilitar cn() (clsx + tailwind-merge)
```

## 3. Meniu

Sidebar-ul (`client-layout.tsx`) conține:
- Logo „Eloquence Security"
- Linkuri: Index, Dashboard, Assets, Incidents, Vulnerabilities, Threat Intel, Malware, Phishing, SIEM, MITRE ATT&CK, Risks, Compliance, Assessments, Awareness, Reports, Administration
- Topbar: search global, notificări, settings, theme toggle (light/dark)

## 4. Funcționalitatea scripturilor JavaScript

### Script 1 – `src/lib/securitate.js`
Verifică dacă un URL este suspect (phishing) pe baza unor pattern-uri: protocol nesigur, domenii de scurtare, TLD-uri suspecte, cuvinte periculoase, adrese IP directe. Returnează scor 0-100 și nivel de risc.

### Script 2 – `src/lib/interfata.js`
Gestionează componentele interactivale: meniu mobil (hamburger), animații la scroll (Intersection Observer), buton „Înapoi la sus".

## 5. Structura fiecărei pagini

| Pagina | Elemente principale |
|--------|---------------------|
| **Index** | Hero section, KPI-uri, 15 carduri de module cu linkuri, figură `<figure>`, linkuri externe (CERT-RO, MITRE, NVD), footer, i18n RO/EN, theme toggle |
| **Dashboard** | KPI cards, incidente recente, grafic criticitate asset-uri, DataGuard (upload CSV/PDF) |
| **Assets** | Inventar active, KPI-uri, tabel cu tip, criticitate, IP, owner, status, DataGuard |
| **Incidents** | Incidente cu severity, status, assignment, timeline, DataGuard |
| **Vulnerabilities** | CVE, CVSS, severity, status, asset mapping, DataGuard |
| **Threat Intel** | IOC database (IP, domain, URL, hash, email), confidence, feeds, DataGuard |
| **Malware** | Hash intelligence, familii, verdict, YARA, DataGuard |
| **Phishing** | Analiză email, SPF/DKIM/DMARC, risk scoring, DataGuard |
| **SIEM** | Log sources, events, alerte, detection rules, DataGuard |
| **MITRE** | ATT&CK matrix, tactici, tehnici, coverage, DataGuard |
| **Risks** | Risk register, probabilitate, impact, scoring, mitigare, DataGuard |
| **Compliance** | ISO 27001, NIS2, GDPR, controale, dovezi, gap analysis, DataGuard |
| **Assessments** | Evaluări autorizate, findings, recommendations, DataGuard |
| **Awareness** | Training, quizzes, simulări phishing, statistici, DataGuard |
| **Reports** | Rapoarte PDF/CSV, KPI-uri, trenduri, export, DataGuard |
| **Admin** | Multi-tenancy, RBAC, users, API keys, audit logs, DataGuard |

## 6. Elemente opționale incluse

| Cerință | Status | Detalii |
|---------|--------|---------|
| SEO | ✅ | Metadata, OpenGraph în `layout.tsx` |
| Google Analytics | ✅ | gtag în `layout.tsx` (setați `NEXT_PUBLIC_GA_ID` în `.env`) |
| MySQL | ✅ | Prisma schema (18 modele) + `db.php` (PDO) |
| Multilingv | ✅ | i18n RO/EN (LocaleContext, LanguageSwitcher) |
| Chatbot | ✅ | `Chatbot.tsx` (bazat pe reguli, RO) |
| CI/CD GitHub Pages | ✅ | `.github/workflows/deploy.yml` |
| Upload CSV/PDF | ✅ | `FileUpload.tsx` + `DataGuard.tsx` |
| Light/Dark theme | ✅ | ThemeContext cu toggle |

## 7. Cum să rulați

```cmd
cd "C:\Users\Stefanut\Desktop\pw\code"
npm install
npm run dev
```
Deschideți `http://localhost:3000`.

Build producție:
```cmd
npm run build
```

## 8. Salvarea ca Word (.docx)

Deschideți `DOCUMENTATIE.md` într-un editor de text, copiați conținutul, adăugați-l în Microsoft Word și salvați ca `DOCUMENTATIE.docx`.

*Toate textele relevante sunt în limba română (cu diacritice) și engleză, bilingv prin i18n.*