# DESIGN.md — Website Resmi Desa Dirgahayu

> **Project:** Website Resmi Desa Dirgahayu  
> **Location:** Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat, Indonesia  
> **Project Type:** Government Village Information Portal  
> **Version:** 1.0  
> **Status:** Initial Development Specification

---

# 1. Project Overview

## 1.1 Project Description

Develop a modern, professional, responsive, and accessible official website for Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat.

The website will serve as a centralized information platform for residents, visitors, local businesses, farmers, and government institutions.

The primary objective is to digitize village information and introduce the administrative structure, geographical areas, agricultural potential, local businesses (UMKM), and public announcements of Desa Dirgahayu.

This is a custom-developed website, not a generic template.

## 1.2 Main Objectives

1. Provide official information about Desa Dirgahayu.
2. Introduce the village government and its administrative structure.
3. Provide information about the six village dusun.
4. Document farmer groups and their agricultural commodities.
5. Promote local businesses and UMKM.
6. Provide public news, announcements, and village activities.
7. Present verified village information through a statically generated website.
8. Ensure the website remains maintainable after the KKN program ends.

## 1.3 Target Audience

- Desa Dirgahayu residents.
- Visitors and people interested in the village.
- Local business owners.
- Farmer groups.
- Village government officials.
- Government institutions and other stakeholders.

---

# 2. Technology Stack

The website is a static export. Use the following frontend stack:

| Technology | Purpose |
|---|---|
| Next.js App Router static export | Static HTML generation |
| TypeScript | Application code and content types |
| Tailwind CSS | Styling |
| Local project files | Public images, documents, and verified content |
| Lucide React | Icons |
| GitHub | Version control |

## 2.1 Development Principles

- Use Next.js App Router.
- Use TypeScript with strict mode.
- Prefer React Server Components for public-facing pages.
- Use Client Components only when interactivity requires them.
- Use reusable components.
- Keep business logic separate from presentation.
- Keep public content in typed source files and public assets in `public/`.
- Do not add a database, authentication system, CMS, API, or secret environment variables.
- Avoid unnecessary dependencies.
- Follow consistent naming conventions.

---

# 3. Brand Identity & Visual Direction

## 3.1 Design Concept

The website must follow a:

**Modern Government with an editorial, nature-led visual style.** Keep the official, trustworthy character, while using the confident typography, immersive landscape photography, deep forest greens, warm off-white surfaces, and generous editorial spacing seen in the Fairventures reference. Treat that site as visual inspiration only; do not copy its brand, text, imagery, or partner marks.

The visual identity should communicate:

- Government credibility.
- Community development.
- Local identity.
- Agricultural potential.
- Transparency and accessibility.

Avoid generic tourism templates, decorative filler, fabricated village information, and unapproved third-party imagery. Use real village assets supplied for this project and keep public information factual.

The website should feel like a legitimate Indonesian village government portal.

## 3.2 Color Palette

Use a natural green-based color system.

| Token | Hex | Usage |
|---|---|---|
| Primary | #153F2D | Primary brand color |
| Primary Hover | #0E3022 | Hover and active states |
| Secondary | #35694B | Secondary actions |
| Sage | #E8EDE4 | Soft backgrounds |
| Background | #F1F2EC | Warm neutral page background |
| Surface | #FFFFFF | Cards and containers |
| Text Primary | #202923 | Main text |
| Text Secondary | #68756C | Supporting text |
| Border | #E2E8E2 | Dividers and borders |
| Accent | #C6A45B | Subtle highlights |

### Color Usage Rules

- Primary green should dominate navigation, primary buttons, and important visual elements.
- White should be the main surface color.
- Sage should be used for subtle section backgrounds.
- Alternate warm neutral, sage, and deep forest-green sections to create clear visual rhythm; avoid an all-white page background.
- Gold should be used sparingly.
- Maintain sufficient contrast between text and background.
- Avoid excessive gradients and saturated colors.

## 3.3 Typography

Use:

- **Plus Jakarta Sans:** Headings and prominent titles.
- **Inter:** Body text, descriptions, forms, and tables.

Typography hierarchy:

| Element | Recommended Size |
|---|---|
| Hero Heading | 40–56px desktop |
| H1 | 32–40px |
| H2 | 26–32px |
| H3 | 20–24px |
| Body | 15–17px |
| Small Text | 12–14px |

Use responsive typography for mobile devices.

Headings should be clear and readable. Avoid excessive font weights.

## 3.4 Iconography

Use Lucide React.

Icon requirements:

- Consistent icon sizes.
- Prefer simple outline icons.
- Avoid mixing icon libraries.
- Icons must support their associated meaning.
- Never use emoji as primary interface icons.

---

# 4. Layout & Design System

## 4.1 General Layout

Use a centered content container.

Recommended maximum width: 1200–1280px.

Recommended spacing:

- Section spacing: 64–88px desktop.
- Section spacing: 40–56px mobile.
- Card padding: 20–28px.
- Card border radius: 10–16px.
- Button height: 42–48px.
- Form input height: 44–48px.

## 4.2 Design Components

Create reusable components for:

- Navbar.
- Footer.
- Breadcrumb.
- Page header.
- Section heading.
- Primary button.
- Secondary button.
- Information card.
- Dusun card.
- UMKM card.
- Farmer group card.
- News card.
- Profile card.
- Statistics card.
- Search input.
- Filter dropdown.
- Pagination.
- Empty state.
- Loading state.
- Error state.
- Confirmation dialog.

Components should be consistent throughout the website.

## 4.3 Navigation

### Desktop Navigation

The header consists of:

1. Village logo.
2. Village name and administrative location.
3. Main navigation.
4. Optional contact or search action.

Navigation items:

- Beranda
- Profil Desa
- Pemerintahan
- Wilayah
- Potensi Desa
- Informasi
- Kontak

Use dropdown navigation for nested pages when appropriate.

### Mobile Navigation

- Use a hamburger menu.
- Keep the village identity visible.
- Provide sufficient touch targets.
- Ensure menus can be opened and closed easily.
- Prevent horizontal overflow.

## 4.4 Footer

Footer must contain:

- Village logo.
- Official village name.
- Administrative location.
- Village office address.
- Official contact information.
- Quick navigation.
- Social media links if available.
- Copyright information.

Do not invent contact information or social media accounts.

---

# 5. Sitemap & Public Pages

## 5.1 Main Sitemap

```text
/
├── profil/
│   ├── sejarah/
│   ├── visi-misi/
│   ├── geografis/
│   └── demografi/
│
├── pemerintahan/
│   └── [detail-jabatan]
│
├── wilayah/
│   └── [slug-dusun]/
│
├── pertanian/
│   ├── kelompok-tani/
│   │   └── [slug-kelompok]/
│   └── komoditas/
│
├── umkm/
│   └── [slug-umkm]/
│
├── berita/
│   └── [slug-berita]/
│
├── galeri/
│
└── kontak/
```

## 5.2 Beranda (/)

The homepage is the main entry point.

### Required Sections

1. Header and navigation.
2. Hero section.
3. Village introduction.
4. Village statistics.
5. Village government introduction.
6. Six dusun directory.
7. Agricultural potential.
8. UMKM directory preview.
9. Latest news and announcements.
10. Photo gallery preview.
11. Google Maps location.
12. Footer.

### Hero Section

Display:

- A high-quality photograph of Desa Dirgahayu.
- Official village identity.
- A welcoming headline.
- A short description.
- Primary CTA: "Jelajahi Desa".
- Secondary CTA: "Profil Desa".

Suggested headline:

"Selamat Datang di Desa Dirgahayu"

Suggested supporting text:

"Mengenal lebih dekat pemerintahan, masyarakat, dan potensi Desa Dirgahayu."

Use a real photograph of the village when available.

Do not use unrelated stock images as if they represent the actual village.

### Village Statistics

Display statistics such as:

- Total population.
- Total households.
- Total dusun.
- Total farmer groups.
- Total UMKM.

All statistics must come from verified data.

If data is unavailable, hide the statistic or display an appropriate unavailable state. Never fabricate numbers.

## 5.3 Profil Desa (/profil)

Required information:

- Village history.
- Origin of the village name.
- Village vision and mission.
- Geographical conditions.
- Total area.
- Administrative boundaries.
- Demographic information.
- Google Maps location.

Use clear section headings, readable paragraphs, and supporting photographs.

### Subpages

- `/profil/sejarah`
- `/profil/visi-misi`
- `/profil/geografis`
- `/profil/demografi`

## 5.4 Pemerintahan Desa (/pemerintahan)

Display the village administrative structure.

Required information:

- Kepala Desa.
- Sekretaris Desa.
- Kaur.
- Kasi.
- Other official administrative positions.
- Kepala Dusun.

Each official profile should contain:

- Photograph.
- Full name.
- Official position.
- Relevant administrative responsibilities.
- Term of office, if available.

Use a clean organizational structure.

Do not invent government officials or official positions.

## 5.5 Wilayah & Dusun (/wilayah)

This section introduces the six dusun of Desa Dirgahayu.

Display six dusun cards in a responsive grid.

Each card contains:

- Dusun name.
- Representative photograph.
- Short description.
- Punduh or dusun head name.
- View details button.

Each dusun has a dedicated detail page:

`/wilayah/[slug]`

### Dusun Detail Page

Required sections:

1. Dusun introduction.
2. Geographical information.
3. Dusun photographs.
4. Punduh profile.
5. Farmer groups.
6. Agricultural commodities.
7. UMKM located in the dusun.
8. Location map, if verified coordinates are available.

The six dusun names must be populated using verified village records.

Do not permanently hardcode placeholder dusun names.

## 5.6 Pertanian (/pertanian)

This section introduces the agricultural potential of Desa Dirgahayu.

Required subsections:

- Agricultural overview.
- Farmer group directory.
- Agricultural commodities.

### Farmer Groups

Route:

`/pertanian/kelompok-tani`

Each farmer group card should display:

- Group name.
- Dusun.
- Group leader.
- Main agricultural commodities.
- Contact information, if approved for publication.
- Detail link.

Detail route:

`/pertanian/kelompok-tani/[slug]`

### Agricultural Commodities

Each commodity record should support:

- Commodity name.
- Category.
- Description.
- Associated farmer groups.
- Dusun.
- Production information, if available.
- Photographs.

A farmer group may produce multiple commodities.

Production data must only be published when verified.

## 5.7 UMKM (/umkm)

Create a public directory of local businesses.

### UMKM Directory

Required features:

- Search businesses.
- Filter by category.
- Filter by dusun.
- Responsive card layout.
- Pagination when needed.

Each card should display:

- Product or business photograph.
- Business name.
- Category.
- Dusun.
- Short description.
- View details action.

### UMKM Detail Page

Route:

`/umkm/[slug]`

Required information:

- Business name.
- Owner name, when approved.
- Business category.
- Business description.
- Product photographs.
- Address or dusun.
- WhatsApp contact.
- Optional Google Maps location.

Provide a WhatsApp contact action.

Only publish contact numbers with the owner's permission.

Do not expose private contact information.

## 5.8 Berita & Informasi (/berita)

The website must support regular information publishing.

Content categories:

- Berita Desa.
- Pengumuman.
- Kegiatan Pemerintahan.
- Kegiatan Masyarakat.
- Informasi Pertanian.
- Informasi UMKM.

Each article should include:

- Title.
- Slug.
- Featured image.
- Category.
- Author.
- Publication date.
- Content.
- Publication status.

Use a readable article layout with proper content width.

## 5.9 Galeri (/galeri)

Display village photographs and documentation.

Features:

- Responsive image grid.
- Image preview or lightbox.
- Optional gallery categories.
- Image descriptions.

Only use photographs that are approved for public display.

## 5.10 Kontak (/kontak)

Display:

- Official village office address.
- Village telephone number, if available.
- Official WhatsApp number, if available.
- Office operating hours, if verified.
- Google Maps embed.
- Administrative location.

Location:

Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat, Indonesia.

Use verified map coordinates or an official Google Maps location.

---

# 6. Static Content & Assets

The website is static and has no database, CMS, login, API, or runtime content service. Store verified content in typed source files under `src/services/` and images/documents in `public/`. Update content by editing those files, reviewing the change, and rebuilding/redeploying the site.

Use only verified village information. Keep unpublished or unverified information out of public source files. Do not add credentials or private resident data. When information has not been supplied or verified, show an empty state rather than inventing a record.

# 7. Static Site Architecture

Use Next.js App Router with `output: "export"`. Dynamic route pages must declare `generateStaticParams` from local content. Build output is written to `out/` and can be hosted on any static web host. Do not use runtime server features, database clients, authentication, Server Actions, or Route Handlers.

# 8. Responsive Design Requirements

The website must be mobile-first.

Supported layouts:

| Device | Width |
|---|---|
| Small mobile | 320–374px |
| Mobile | 375–767px |
| Tablet | 768–1023px |
| Desktop | 1024px and above |

### Mobile

- Collapsible navigation.
- Single-column content when appropriate.
- Readable text.
- Large touch targets.
- No horizontal overflow.
- Optimized images.

### Tablet

- Two-column card layouts when appropriate.
- Adapted navigation.
- Balanced spacing.

### Desktop

- Centered content container.
- Multi-column grids.
- Full navigation.
- Comfortable reading width.

All pages must be tested on mobile, tablet, and desktop.

---

# 9. Accessibility & UX Standards

Follow WCAG 2.2 AA principles where practical.

Requirements:

- Semantic HTML.
- Proper heading hierarchy.
- Accessible navigation.
- Keyboard navigation.
- Visible focus indicators.
- Sufficient color contrast.
- Alternative text for meaningful images.
- Labels for form inputs.
- Clear validation messages.
- Accessible dialogs.
- Loading states.
- Empty states.
- Error states.

Do not rely solely on color to communicate status.

Use descriptive button labels.

Avoid unnecessary animations and distracting effects.

---

# 10. Performance & SEO

## Performance

- Optimize images using Next.js Image.
- Prefer WebP or AVIF where appropriate.
- Use lazy loading for below-the-fold images.
- Avoid unnecessarily large JavaScript bundles.
- Use server rendering for public information pages.
- Generate pages at build time from local source content.

## SEO

Each public page should support:

- Unique page title.
- Meta description.
- Canonical URL.
- Open Graph metadata.
- Descriptive image alt text.
- Semantic content structure.
- Sitemap XML.
- Robots.txt.

Use Indonesian language as the default website language.

Suggested site title:

"Website Resmi Desa Dirgahayu | Kecamatan Kadipaten"

Suggested description:

"Portal informasi resmi Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya. Mengenal pemerintahan desa, wilayah, pertanian, UMKM, dan informasi masyarakat."

---

# 11. Security Requirements

Security is mandatory.

- Do not collect credentials or sensitive personal information.
- Keep only approved public assets in `public/`.
- Use HTTPS in production.
- Avoid exposing personal or sensitive resident information.

Do not build public access to population databases, NIK, KK, or other sensitive personal records.

Only publish personal information with an appropriate legal basis and authorization.

---

# 12. Content & Data Integrity

This project uses real village information.

Important rules:

1. Never fabricate village statistics.
2. Never invent government officials.
3. Never invent the names of the six dusun.
4. Never invent farmer groups.
5. Never invent agricultural production numbers.
6. Never invent UMKM contact numbers.
7. Never use unrelated photographs as real village documentation.
8. Use placeholders only during development.
9. Clearly distinguish sample data from verified data.
10. Replace all placeholders before production deployment.

All village information must be collected from authorized sources and verified with the village government.

Use Indonesian for public-facing content.

Use consistent terminology, especially for official village administrative positions.

---

# 13. Development Guidelines for Codex

1. Read this design specification before changing project code.
2. Inspect the existing repository before making changes.
3. Preserve the current public design system and responsive behavior.
4. Keep public pages and static content modular.
5. Use typed content records in local source files.
6. Do not invent village information or use fake production records.
7. Keep the project free of database, CMS, authentication, and server API dependencies.
8. Provide appropriate loading, empty, and error states.
9. Verify the static build after major changes.
10. Document static build and hosting instructions.
11. Do not deploy without explicit approval.

### Implementation Priority

1. Preserve the public website design and content.
2. Maintain verified local content in typed source files.
3. Generate dynamic paths at build time from local records.
4. Review responsive behavior, accessibility, SEO, and static export output.
5. Document build, deployment, and handover.

# 14. Definition of Done

The project is considered ready for initial production when:

- [ ] Homepage is complete.
- [ ] All main navigation routes work.
- [ ] Village profile information is verified.
- [ ] Government structure is verified.
- [ ] All six dusun are represented.
- [ ] Farmer group information is available.
- [ ] Agricultural commodities are documented.
- [ ] UMKM directory works.
- [ ] Public contact information is verified.
- [ ] Google Maps location is correct.
- [ ] News and announcements are manageable.
- [ ] Admin authentication works.
- [ ] Role permissions work.
- [ ] CRUD functionality works.
- [ ] Image uploads work securely.
- [ ] Server-side role and module permissions are verified.
- [ ] Responsive layouts work.
- [ ] SEO metadata is implemented.
- [ ] No fabricated production data remains.
- [ ] Documentation is complete.
- [ ] Village officials can manage the website.

---

# 15. Final Design Direction

The final website should communicate the identity of Desa Dirgahayu as a village with an organized government, active community, agricultural potential, and developing local economy.

The website should not feel overly complicated.

Prioritize:

1. Trustworthiness.
2. Readability.
3. Accessibility.
4. Consistency.
5. Performance.
6. Maintainability.

**Build a professional government information portal that can become a long-term digital asset for Desa Dirgahayu.**

---

**END OF DESIGN SPECIFICATION**
