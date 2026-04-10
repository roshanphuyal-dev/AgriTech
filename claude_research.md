# Nepal Agri E-Commerce Platform — Deep Research Report
**Project:** B2B Farmer-to-Wholesaler Marketplace (Web + Mobile App)
**Research Date:** April 2026
**Prepared by:** Claude (Anthropic) — Plan Mode Research

---

## Table of Contents
1. [Market Overview](#1-market-overview)
2. [The Core Problem: Middlemen & Price Exploitation](#2-the-core-problem-middlemen--price-exploitation)
3. [Infrastructure Landscape](#3-infrastructure-landscape)
4. [Digital & Payment Ecosystem](#4-digital--payment-ecosystem)
5. [Government Policies & Initiatives](#5-government-policies--initiatives)
6. [Private Sector & NGO Initiatives — What Worked, What Didn't](#6-private-sector--ngo-initiatives--what-worked-what-didnt)
7. [Competitive Landscape](#7-competitive-landscape)
8. [How Your Platform Covers the Gaps](#8-how-your-platform-covers-the-gaps)
9. [Feasibility Assessment](#9-feasibility-assessment)
10. [Revenue Model & Financial Projections](#10-revenue-model--financial-projections)
11. [Funding & Grant Opportunities](#11-funding--grant-opportunities)
12. [Key Risks & Mitigation Strategies](#12-key-risks--mitigation-strategies)
13. [Strategic Recommendations](#13-strategic-recommendations)

---

## 1. Market Overview

### Agriculture's Weight in Nepal's Economy
Nepal's agricultural sector is the backbone of the national economy. Agriculture contributes approximately **25% of GDP** (NPR 728,442 crore in 2024, up from NPR 701,396 crore in 2023) and provides the primary livelihood for **62% of households**. About **67% of the total population** lives within agricultural families.

Despite this dominance, the sector is severely underperforming. The contribution has been declining — from 36.64% of GDP historically to ~23% by 2022 — not because farming is shrinking, but because other sectors are growing faster while agriculture stagnates. The government has allocated only **3.36% of its total budget** (~NPR 58.98 billion) to agriculture, far below what is needed.

### The Scale of Opportunity
- Nepal's GDP is projected at Rs 6.107 trillion (2024-25)
- Agricultural value added: Rs 728,442 million (~USD 5.5 billion)
- Vegetable and fruit market in Kathmandu alone runs into billions of NPR annually
- Kalimati Fruits & Vegetable Market (Nepal's largest) handles thousands of tonnes daily
- Nepal imports NPR 9.5 billion worth of tea and coffee it could produce domestically — a clear signal of structural inefficiency
- Only ~44.7% of agricultural entities are commercialized; 55.3% remain subsistence

### Produce Zones by Region
| Region | Key Produce |
|--------|------------|
| Terai (grain basket) | Rice, wheat, maize, oilseeds, sugarcane, vegetables |
| Mid-Hills | Maize, millet, pulses, fruits, vegetables, cardamom |
| High Hills / Mountains | Potatoes, apples, barley, medicinal herbs, cardamom |
| Kathmandu Valley | High-value vegetables, dairy, poultry |

---

## 2. The Core Problem: Middlemen & Price Exploitation

This is the fundamental market failure your platform aims to fix. The evidence is overwhelming and well-documented.

### The 7-Layer Supply Chain
Nepal's Department of Commerce, Supply and Consumer Protection has documented that goods and services typically pass through **up to 7 layers of middlemen** before reaching consumers. Each layer adds markup with no value addition:

```
FARMER → Local Trader → Regional Collector → Distributor → 
Wholesale Agent → Wholesaler → Retailer → CONSUMER
```

The result: **A product with a farm gate price of Rs 10 ends up at Rs 70 by the time it reaches the consumer.** Farmers receive only 1/4 of what consumers eventually pay.

### Documented Cases of Farmer Exploitation
- **Kapilvastu District:** Farmers left tomatoes and cabbages to rot in fields — no buyers at fair prices despite strong consumer demand
- **Nawalpur:** Paddy farmers not receiving government floor prices despite Minimum Support Price policy
- **Dhading / Dhunibesi:** Vegetable farmers have never seen the Kalimati market where their produce is sold. A farmer growing 3-4 tonnes per season sells to a local trader who makes Rs 10/kg profit on green onions alone — often more than the farmer
- **Chitwan:** Dairy farmers unable to get fair prices despite a functioning floor price policy
- **Dharan-Dhankuta:** Oranges worth Rs 600 million in market value — most wasted or sold cheaply due to no cold storage or direct market access

### Monopoly/Monopsony Dynamics
Middlemen in Nepal's agricultural markets operate as **both monopsonists** (sole buyers from farmers) **and monopolists** (sole sellers to wholesalers). They erect barriers to entry, manipulate supply artificially, and control price-setting at Kalimati and other wholesale markets. Even the Kalimati wholesale prices are determined "according to the interest of the middlemen," not supply-demand fundamentals.

This has real consequences:
- Standard monetary and agricultural policies (like Minimum Support Price) are **ineffective** because price transmission is blocked by middlemen
- Price rises in India pass through to Nepal instantly; price drops in India do not — pointing to deliberate manipulation, not market forces
- World Bank's own investigation found that a development project (PACT, funded at NPR 5.1 billion) was largely captured by middlemen and fake farmers

### Post-Harvest Loss Compound the Problem
Even when farmers survive the middleman problem, physical losses destroy value:
- **20–50% of fruits and vegetables** are lost between farm and market
- Under adverse conditions, losses **exceed 50%**
- Nepal has almost no cold chain: very few cold storage facilities, no refrigerated trucks, minimal pack houses
- The largest cold storage (Kohinoor, KL Dugar) has only 18,000 MT capacity for the entire country
- Several cold stores have shut down due to underutilization and high operating costs
- Estimated **35% of fruits and vegetables are wasted** in the existing supply chain (Freshktm reduced this to <5% within their closed supply chain — a proof of concept)

---

## 3. Infrastructure Landscape

### Road & Physical Infrastructure
- Nepal's rugged terrain is a fundamental constraint — particularly in hill and mountain regions
- Damage to perishables during transportation due to poor roads and jerking
- Production farms are **small and scattered**, making aggregation costly
- Rural road connectivity is improving but remains inadequate for time-sensitive perishables
- Terai (flatlands) is far better connected and is the most viable early market

### Cold Chain (Near-Absent)
| Facility Type | Status in Nepal |
|--------------|----------------|
| Cold storage units | Extremely few; mostly in Kathmandu/Terai |
| Refrigerated trucks | Not used even for highly perishable goods |
| Pack houses | Minimal; basic operations only |
| Ripening chambers | Very few, limited areas |

**Implication for your platform:** You cannot assume cold chain exists. Your MVP must route around this constraint — focus on reducing the time between farm and wholesale buyer rather than trying to store produce. Speed of matching = reduced spoilage.

### Logistics Providers
Nepal's third-party logistics ecosystem is nascent. Key providers:
- **Pathao** (motorbike delivery, urban focused)
- **Daraz Logistics**
- Nepal Postal Corporation (slow, unreliable for perishables)
- Regional trucking companies (informal, route-based)

Your strategy of partnering with 3PL providers while allowing direct arrangement is sound — but you'll need to vet and onboard logistics partners in each region, which is operational work.

### Electricity
A critical improvement: Nepal became a **net electricity exporter in 2024** with 900+ MW added to the grid. Power reliability is improving, which matters for cold chain development and rural connectivity.

---

## 4. Digital & Payment Ecosystem

### Internet & Mobile Penetration
- **16.5 million internet users** as of January 2025 (55.8% penetration)
- **96% access the internet via mobile** — Nepal is a mobile-first nation
- **80.5% of mobile connections are broadband** (3G/4G/5G)
- NTC 4G now covers **749 of 753 local levels**; Ncell 4G covers 95%+ of the country

### The Rural Digital Divide
Despite high numbers nationally, there is a severe urban-rural gap:
| Area | Internet Access |
|------|----------------|
| Kathmandu Valley | 79.3% of households |
| Bagmati Province | 59.8% |
| Rural municipalities | 17.4% |
| Karnali Province | 14% |

**Critical implication:** Farmers in remote areas may have limited connectivity. Your mobile app MUST:
- Work on **low-bandwidth / 2G connections**
- Support **offline mode** with sync when connected
- Have **Nepali language** interface (not just English)
- Use **minimal data** for key transactions
- Offer **SMS fallback** for critical alerts (price notifications, order confirmations)

### Smartphone Penetration
- **73% of Nepali households** have at least some form of smartphone (Census 2021)
- Smartphone penetration projected to reach ~70% by 2025 (up from 60% in 2022)
- Android dominates the market due to affordable devices

### Digital Payments
Nepal has a functioning digital payment ecosystem that is actively growing:

| Provider | Type | Notes |
|----------|------|-------|
| eSewa | Digital wallet | Largest; launched 2009; 13,800+ payout locations |
| Khalti | Digital wallet | Very popular among youth |
| FonePay | QR-based | Widely accepted at merchants |
| IME Pay | Wallet + remittance | Strong rural reach via agent network |
| ConnectIPS | Bank transfers | Interbank system |
| Mobile banking | All major banks | Most commercial banks have apps |

**Post-COVID acceleration:** Digital payment adoption surged after 2020 lockdowns, with a 30% increase in mobile banking users in FY2019/20 alone.

**Remaining challenges for rural users:**
- Low digital literacy among older/less educated farmers
- English-only interfaces on most apps
- Poor connectivity makes real-time transactions unreliable
- Cultural resistance to digital transactions
- Age and distance to banking facilities negatively affect adoption

**Your payment strategy should include:**
1. eSewa integration (largest user base)
2. Khalti integration (popular, developer-friendly API)
3. FonePay QR (easy for wholesalers)
4. Cash on delivery / agent collection as fallback
5. Potentially: escrow-based trust payment (pay into platform, release on delivery confirmation)

---

## 5. Government Policies & Initiatives

### Agriculture Development Strategy (ADS) 2015–2035
Nepal's flagship 20-year agricultural plan. Its four strategic pillars:
1. **Governance:** Institutional reform and decentralization
2. **Productivity:** Technology adoption, mechanization
3. **Commercialization:** Market linkages, value chains, agribusiness
4. **Competitiveness:** Export-oriented growth

The ADS **explicitly calls for digital market platforms** and recognizes removing middlemen as a core goal. The strategy supports:
- B2B linkages at domestic and international levels
- Cooperative-based market organization
- Commodity pricing transparency
- Investment in rural infrastructure

**What went wrong with ADS implementation:**
- Policy fragmentation: over 25 active sectoral policies with poor coordination
- Low institutional capacity for monitoring and evaluation
- Budget allocations don't match stated priorities
- Weak inter-agency coordination between Ministry of Agriculture (MoALD), Department of Commerce, and local governments
- Political interference protecting middlemen networks

### Minimum Support Price (MSP) Policy
The government has reinstated MSP for key crops (paddy at NPR 3,580.62/quintal for 2024/25). However:
- MSP has historically been ineffective due to poor implementation
- Middlemen control the actual price-setting at Kalimati and regional markets
- Government lacks the procurement infrastructure to enforce floor prices
- **Your platform directly solves the MSP problem** by enabling price transparency and direct negotiation — if farmers can see Kalimati wholesale rates and connect directly to wholesalers, the fair-price floor becomes self-enforcing through market competition

### Digital Nepal Framework (DNF)
Nepal's national digital transformation strategy explicitly includes:
- Getting commodity markets online so farmers can track prices in real time
- Community digital centers with market connectivity
- Common platforms for selling yield to reduce distribution costs
- Alignment with global models from Africa, India, Bangladesh

Your platform aligns directly with the DNF agenda, which is **strategically important for grant applications and government partnerships.**

### Nepal Startup Policy (2080/2023)
The government introduced a dedicated Startup Policy in 2023. Key provisions:
- IT startup loan program (saw **10,244 applications in 2025** — a 10x oversubscription)
- Enterprise Enhancement Service Operation and Management Work Procedure, 2025
- Government loan programs via IEDI (Industrial Enterprise Development Institute)
- Provincial and local government incentives for startups
- Simplified registration for tech startups

**Apply for the IT Startup Loan** via [application.startupnepal.gov.np](https://application.startupnepal.gov.np/)

---

## 6. Private Sector & NGO Initiatives — What Worked, What Didn't

### What Worked

#### Freshktm (Founded 2020)
Nepal's first end-to-end fresh supply chain.
- Works with **~10,000 farmers**
- Pays farmers instantly in cash (eliminates middlemen)
- Uses refrigerated vehicles for transport
- Reduced post-harvest loss from 35% → **under 5%**
- Supplies ~20 tonnes of vegetables daily
- **Why it works:** They control the entire supply chain — farm to consumer. They eliminated middlemen by owning the logistics layer.
- **Limitation:** It's a B2C model (farm-to-consumer), not B2B. And they own operations, which makes it capital-intensive and hard to scale.

#### CASA Nepal (COVID-era E-commerce Pivot)
CASA Nepal (Commercial Agriculture for Smallholders and Agribusiness) worked with 8 agribusinesses and 1 cooperative to launch e-commerce platforms during COVID.
- **Key finding:** E-commerce was viable but required intensive digital literacy support
- Staff had poor digital literacy; external technical support was essential
- The move online was costly during a period of low business
- WhatsApp groups and SMS were the most effective communication tools for farmers
- **Lesson for you:** Onboarding will need hand-holding; budget for field agents or cooperative liaisons

#### DESIS (Seed Digital Platform, 2024)
A digital platform for seed demand-supply management. Recognized by Nepal's Digital Nepal Framework.
- Built by a local tech company with APIs linking to AgriTech, FinTech, GovTech
- Integrated with NARC, PQPMC, FCGO, and Department of IT
- Passed government cybersecurity testing
- **Why it matters:** Proof that agri-digital platforms can achieve government recognition and integration. A template for how to operate officially.

#### Aadhyanta DIAL Accelerator (2025)
Funded by SDC (Swiss Agency for Development and Cooperation). Onboarded 7 agritech/agrilogistics startups including:
- Dailo Krishi
- Thoplo Machines
- Dr. Fish
- R&D Innovative Solutions
- Pick & Drop (logistics)
**This is an active accelerator you should apply to.**

### What Didn't Work (and Why)

#### Metrotarkari.com (Agro E-Commerce Portal)
An early attempt at online vegetable/fruit marketplace in Kathmandu.
- **Failed because:** Low digital literacy among farmers, computer unpopularity as a business tool, poor trust in online transactions, lack of community-level adoption
- **Lesson:** Pure online models without offline onboarding fail in Nepal's market

#### Multiple Government-Led Digital Agriculture Portals
Several government initiatives to digitize agricultural marketing have stalled.
- **Failed because:** Poor UX, English-only interfaces, no mobile app, no actual market connection (just information, no transactions), no logistics backbone
- **Lesson:** Information alone is insufficient — platforms need to enable actual transactions

#### Many NGO/INGO Pilots
Dozens of pilot programs by USAID, SDC, World Bank and others have tested digital tools with farmers.
- **Pattern of failure:** Pilots succeed in controlled conditions but fail to scale when NGO support withdraws
- **Reason:** Platforms weren't designed for self-sustainability; farmers abandoned them when no one was paying to support them
- **Lesson:** Your platform must generate enough value that both farmers AND wholesalers have commercial incentive to keep using it without external support

#### Cooperative Movement Limitations
Nepal has thousands of cooperatives but most are financially fragile and poorly managed.
- Cooperative funds have been mismanaged at scale (NRB has flagged multiple cooperative failures)
- Political interference is common
- **Lesson:** Don't build your core business model on cooperatives as primary intermediaries — partner with them for onboarding but don't depend on them for operations

---

## 7. Competitive Landscape

### Direct Competitors (Nepal)
| Platform | Model | Status | Gap |
|----------|-------|--------|-----|
| Freshktm | B2C, own supply chain | Active, ~10,000 farmers | B2B gap; capital-intensive model |
| Smart Krishi | Info platform, market data | Active | No actual transactions |
| IFA Krishi | Input supply | Active | Doesn't connect to wholesalers |
| Krishakraprabidhi | Content platform | Active | Monetizes via ads, no marketplace |
| Metrotarkari.com | Agro e-commerce | Largely failed | Poor UX, no trust layer |
| Daraz | General e-commerce | Active | Not agriculture-specific; no farmer tools |

**Key gap:** There is NO functioning B2B digital marketplace in Nepal that directly connects farmers to wholesalers at scale. This is your lane.

### Regional Comparables (India, Bangladesh)
| Platform | Country | Model | Learnings |
|----------|---------|-------|-----------|
| DeHaat | India | Full-stack farmer platform | App-based, vernacular, agent model works |
| AgriBazaar | India | B2B commodity trading | Price transparency + trade = traction |
| eFarm (IFIC) | Bangladesh | Digital agri market | SMS + mobile combo critical for rural reach |
| BigHaat | India | Input marketplace + advisory | Bundled services increase retention |

**Key lesson from India:** B2B agri platforms that combine price transparency + direct trade + agronomy advice retain users far better than pure marketplaces.

---

## 8. How Your Platform Covers the Gaps

### Problem-to-Feature Mapping

| Problem | Platform Feature |
|---------|-----------------|
| Farmers don't know market prices | Real-time Kalimati wholesale price feed (public API exists: github.com/adityathebe/kalimati-rate) |
| Farmers can't find wholesalers | Discovery marketplace: farmer profile, product listing, seasonal availability |
| Wholesalers can't find reliable farmers | Verified farmer profiles with crop calendar, track record, reviews |
| 7-layer middlemen markup | Direct B2B negotiation with no intermediary commission layers |
| No trust between strangers | Escrow payment, ratings/reviews, verified identity system |
| No price reference | Live price board showing current Kalimati rates as a pricing anchor |
| Produce rots before sale | Speed of matching reduces time-to-market; logistics partner integration |
| Language/literacy barrier | Nepali UI first; voice-based listings; image-based produce posting |
| Payment risk | Digital wallet integration + optional COD with escrow |
| No contract/commitment | In-app order confirmation + optional advance booking (contract farming feature) |

### Unique Value Propositions
1. **Price Transparency Engine:** Live Kalimati rate feed integrated into the app. Farmers see the market rate BEFORE they negotiate. This single feature could shift power dynamics immediately.
2. **Trust Layer:** Escrow-based payment: wholesaler deposits into platform wallet; funds released to farmer on delivery confirmation. Neither party can cheat.
3. **Verified Identity:** NID/citizenship card-based verification for both farmers and wholesalers. Builds credibility and reduces fraud.
4. **Bilingual by Design:** Full Nepali + English interface. Voice-to-text listing for low-literacy farmers (post-MVP).
5. **Logistics Bridge:** Integrated logistics partner listings by route — farmers can see available transporters by destination.
6. **Seasonal Planning:** Advance order feature allowing wholesalers to book supply 2-4 weeks ahead. Reduces uncertainty for both sides.

---

## 9. Feasibility Assessment

### Technical Feasibility: HIGH
- Stack: Next.js (web) + React Native or Flutter (mobile) + Node.js/Python backend + PostgreSQL
- Well-established stack with strong developer ecosystem
- Kalimati price API publicly available (open source on GitHub)
- eSewa and Khalti both have developer APIs and sandbox environments
- Payment gateway integration is well-documented (Next.js 15 + eSewa/Khalti examples exist)
- Cloud infrastructure: Vercel + AWS or DigitalOcean (affordable for small teams)

### Market Feasibility: HIGH
- Proven demand: 62% of Nepal's population is in agriculture; wholesalers exist and are actively looking for reliable supply
- No direct B2B competitor with functioning product
- Problem is severe and well-documented; motivation to switch is high
- Government policy aligned with your goals (ADS, DNF)
- Comparable models have worked in India and Bangladesh

### Operational Feasibility: MEDIUM (with caveats)
- **Easy:** Wholesaler onboarding (urban, digitally literate, high motivation)
- **Hard:** Farmer onboarding (rural, mixed literacy, trust barriers, infrastructure constraints)
- **Solution:** Start with peri-urban farmers (Dhading, Nuwakot, Kavrepalanchowk, Chitwan) who are closer to Kathmandu, have better connectivity, and already participate in the cash economy
- **Logistics:** Partnering with existing trucking networks is achievable; you don't need your own fleet

### Financial Feasibility: MEDIUM
- Low upfront infrastructure cost (cloud-native)
- Main cost is team salaries and field operations (farmer onboarding agents)
- Revenue model (commission per transaction) is proven in agri marketplaces globally
- Nepal's startup ecosystem is maturing; early-stage funding is available
- Multiple international grants specifically targeting Nepal agritech

### Risk-Adjusted Feasibility Score: **7/10** — Viable with disciplined execution

---

## 10. Revenue Model & Financial Projections

### Primary Revenue: Transaction Commission
- **Recommended rate:** 2–4% commission on transaction value
- Industry benchmarks: India's AgriBazaar charges 1-3%; DeHaat charges 2-4%
- At 3%: a Rs 100,000 transaction yields Rs 3,000 in revenue
- Keep it low early to drive adoption; increase after network effects lock in users

### Secondary Revenue Streams (Phase 2+)
| Stream | Description | Potential |
|--------|-------------|-----------|
| Premium listings | Verified/featured farmer profiles | Medium |
| Logistics partnership fee | Revenue share from logistics partners you refer | Medium |
| Data analytics | Seasonal price trend reports to wholesalers | Medium |
| Input procurement | Reverse: connect wholesalers who supply seeds/fertilizer to farmers | High |
| Insurance referral | Partner with MFIs/insurers for agricultural insurance | Medium |
| Cold storage booking | Once cold chain partners are onboarded | High (Phase 3) |
| Advance order premium | Wholesalers pay small fee for advance booking certainty | Low-medium |

### Rough Financial Model (Conservative)

**Assumptions:**
- Year 1: 500 active farmers, 100 wholesalers, avg. transaction Rs 50,000, 2 transactions/farmer/month
- Year 2: 3,000 farmers, 500 wholesalers, avg. Rs 60,000, 2.5 tx/month
- Year 3: 10,000 farmers, 2,000 wholesalers, avg Rs 70,000, 3 tx/month
- Commission: 3%

| Year | Transactions/month | GMV (Rs)/month | Revenue (Rs)/month | Annual Revenue (Rs) |
|------|-------------------|----------------|-------------------|---------------------|
| Y1 | 1,000 | 50,000,000 | 1,500,000 | 18,000,000 (~$135K) |
| Y2 | 7,500 | 450,000,000 | 13,500,000 | 162,000,000 (~$1.2M) |
| Y3 | 30,000 | 2,100,000,000 | 63,000,000 | 756,000,000 (~$5.7M) |

**These are aspirational targets. Year 1 will likely be below these figures given onboarding challenges.**

### Estimated Operating Costs (Year 1)

| Item | Monthly (NPR) | Annual (NPR) |
|------|--------------|--------------|
| Team salaries (3-4 people) | 400,000 | 4,800,000 |
| Cloud infrastructure | 20,000 | 240,000 |
| Field operations (agents) | 100,000 | 1,200,000 |
| Marketing / onboarding | 80,000 | 960,000 |
| Legal / registration | — | 200,000 |
| Miscellaneous | 50,000 | 600,000 |
| **Total** | **650,000** | **~8,000,000** |

**Break-even point:** At 3% commission, you need ~Rs 267 million/month GMV (~Rs 3.2 billion/year) to cover Rs 8M annual costs. This is achievable by Year 2 at modest scale.

**Initial capital requirement:** ~Rs 8–12 million (USD 60–90K) to run 12-18 months of operations while building to revenue sustainability.

---

## 11. Funding & Grant Opportunities

### Tier 1: Government (Nepal)

#### Nepal IT Startup Loan Program
- **Provider:** Government of Nepal / IEDI (Industrial Enterprise Development Institute)
- **Amount:** Subsidized loans for tech startups
- **Status:** Active — 10,244 applications in 2025, showing strong interest
- **Apply at:** [application.startupnepal.gov.np](https://application.startupnepal.gov.np/)
- **Note:** Agritech explicitly encouraged; Chitwan region actively supports agritech

#### Prime Minister's Agricultural Modernization Project (PMAMP)
- Government investment in commercial agriculture zones
- Potential for co-branding or pilot partnerships

---

### Tier 2: International Development Organizations

#### UNCDF Nepal — AgriTECH Innovation Challenge
- **Amount:** Up to **USD 30,000 grant** + 1 year technical assistance
- **Type:** Grant + mentorship; no equity taken
- **Focus:** Digital innovations for smallholder farmers
- **Previous winners:** Mizani (farm credit scoring), Aria Technologies
- **Contact:** UNCDF Nepal office; monitor uncdf.org for next cohort
- **Alignment:** Perfect — your B2B marketplace directly addresses their mandate

#### Swiss Agency for Development & Cooperation (SDC)
- **Active in Nepal** via Swisscontact and CEAPRED
- Funds the DIAL Accelerator (Aadhyanta) for agritech
- Also funded NAMDP Phase II (Sahaj) — agricultural market development
- **Apply to:** Aadhyanta DIAL Accelerator Program
- **Contact:** Sneha Bhattarai, National Programme Officer, SDC Nepal

#### USAID Feed the Future Nepal
- **Feed the Future Nepal Agricultural Inputs Activity** — 5-year activity to increase agricultural technology adoption, benefits 200,000 farmers
- **Development Innovation Ventures (DIV)** — tiered grants from seed to scale; open globally including Nepal agritech
- **Contact:** USAID Mission Nepal; CEAPRED (implementing partner)
- **Amount:** DIV seed grants start at USD 25,000–50,000; scale grants up to USD 1.5M+

#### World Bank / GAFSP
- **Global Agriculture and Food Security Program (GAFSP):** Recently approved USD 20M for Nepal agriculture and nutrition
- **Focus:** Climate-smart and nutrition-smart technology
- **Approach:** Partner with World Bank implementing agencies (e.g., MoALD) rather than applying directly

#### FAO Nepal
- Actively involved in Nepal supply chain development
- FAO Achievement Award (deadline Feb 2026 for 2026 cycle)
- Potential for technical partnerships and joint programming

#### Asian Development Bank (ADB)
- ADB has committed USD 56 billion globally in 2024; Nepal is a key partner
- Private Sector Assessment for Nepal (2025-2029 Country Partnership Strategy) is underway
- Watch for calls for proposals related to agricultural commercialization and digital platforms

---

### Tier 3: Accelerators & Venture Capital

#### Aadhyanta Fund Management (DIAL Accelerator)
- Funded by SDC; specifically for agritech and agrilogistics
- Provides mentorship, training, and business development support
- Currently running its first cohort (2025)

#### NEXT Venture Corp
- Nepal-based accelerator with multiple programs
- Past partner of UNCDF on AgriTECH challenge
- Hosts incubation for women-led, agriculture, technology ventures

#### The Startup Network Nepal (TSN)
- Annual Startup Summit with pitch competitions
- Cash prizes for best startups (Taximandu won in 2024)
- Good networking, investor introductions, media exposure

#### Nepal Venture Capital Landscape
- Early-stage VC: USD 50,000–500,000 typical deal size
- Growth-stage: USD 1M+
- Sectors getting investment: fintech, agritech, healthcare, logistics
- Timeline: 6–12 months from first contact to funding
- Local VCs and angel investors increasingly active

#### FasterCapital (International)
- Online incubator with Nepal presence
- Tech co-founder program: provides 50% of development funding in exchange for equity
- Capital raise support: pitch deck, investor introductions

---

### Funding Strategy Recommendation (Sequenced)

```
Phase 0 (Now):        Bootstrapping + Government IT Startup Loan 
Phase 1 (0-6 months): UNCDF AgriTECH Grant + SDC/Aadhyanta Accelerator
Phase 2 (6-18 months): USAID DIV seed grant + TSN pitch competition
Phase 3 (18-36 months): Series A from regional VC (India/Nepal) or USAID scale grant
```

---

## 12. Key Risks & Mitigation Strategies

### Risk 1: Farmer Adoption Failure
**Likelihood:** HIGH  **Impact:** CRITICAL

Farmers may not adopt digital tools due to:
- Low digital literacy
- Language barrier (English-only interfaces)
- No smartphone or poor connectivity
- Deep distrust of new systems (middlemen have established trust over decades)

**Mitigation:**
- Build Nepali as the primary language, not an afterthought
- Design for low-literacy users: images, icons, voice notes for listings
- Offline-first mobile app that syncs when connected
- Work with existing cooperatives and agricultural extension workers as onboarding agents (pay them a small fee per verified farmer registration)
- Start with peri-urban farmers who already sell to Kalimati — they are the most market-integrated

---

### Risk 2: Middlemen Retaliation
**Likelihood:** HIGH  **Impact:** HIGH

Middlemen have political connections, financial resources, and established relationships. They may:
- Offer better short-term prices to farmers you're trying to onboard
- Spread misinformation about your platform
- Apply political pressure to local governments
- Threaten or intimidate farmers

**Mitigation:**
- Do NOT publicly position yourself as "fighting middlemen" — position as enabling farmers to "access more buyers" (same outcome, less threatening framing)
- Build scale quickly so network effects make you hard to displace
- Work with government and NGO partners for legitimacy and protection
- Document and publish impact stories (income increase data) to build public support
- Focus on farmers who already want to sell directly — don't try to convert loyal middlemen-dependent farmers initially

---

### Risk 3: Trust & Payment Fraud
**Likelihood:** MEDIUM  **Impact:** HIGH

In any new marketplace, trust is fragile:
- Wholesalers may not pay after receiving produce
- Farmers may send substandard produce not matching listing
- Payment gateway failures or disputes

**Mitigation:**
- Escrow-based payment: mandatory for high-value transactions
- Photo-based produce verification: farmer uploads photos + weight at dispatch; buyer confirms on receipt
- Ratings system: both parties rate each transaction
- Graduated trust: new users have lower limits; trusted users get more flexibility
- Dispute resolution process: clear, fast, with human review for high-stakes disputes

---

### Risk 4: Logistics Failure
**Likelihood:** MEDIUM  **Impact:** HIGH

Even a successful match is worthless if produce doesn't arrive fresh and on time.

**Mitigation:**
- Start with short-haul routes (peri-Kathmandu farmers selling to Kathmandu wholesalers) to minimize logistics complexity
- Partner with established trucking companies and route-based transporters
- Show estimated transport time and cost at listing creation
- Do NOT take ownership of logistics in Phase 1 — facilitate, don't own
- Build in a GPS tracking integration with partner logistics providers over time

---

### Risk 5: Regulatory & Policy Risk
**Likelihood:** LOW-MEDIUM  **Impact:** MEDIUM

Nepal's regulatory environment for digital platforms is evolving:
- E-commerce Bill has been slow to pass; requirements unclear
- VAT on digital transactions (13% added in July 2024 on clearing services)
- NRB regulation of payment flows may affect escrow model

**Mitigation:**
- Register early as a technology company AND as a marketplace under applicable laws
- Consult with a Nepal-based lawyer on payment escrow structure (NRB compliance)
- Stay engaged with the startup policy ecosystem to anticipate regulatory changes
- Position as a market information and facilitation platform (lower regulatory exposure than full financial services)

---

### Risk 6: Technology Execution Risk
**Likelihood:** MEDIUM  **Impact:** MEDIUM

Small teams building complex marketplaces often fail due to over-engineering or under-delivering.

**Mitigation:**
- Build a minimal MVP first: farmer listing + wholesaler browse + basic contact/enquiry. No payment, no logistics in v1.
- Add escrow payment in v2 after validating demand
- Use existing APIs: Kalimati price (open source), eSewa/Khalti (documented), Google Maps (logistics routing)
- Prioritize mobile-first (Android): that is where your users are
- Validate with 20 farmer + 10 wholesaler pilot before building at scale

---

### Risk 7: Seasonal and Weather Dependency
**Likelihood:** HIGH  **Impact:** MEDIUM

Agricultural volumes are deeply seasonal and dependent on monsoon performance. Revenue will be highly lumpy.

**Mitigation:**
- Build for multiple crop categories from day one to distribute seasonal risk
- Add value during off-season: price tracking, advance booking tools, input procurement
- Diversify toward cash crops (cardamom, ginger, spices) which are less seasonal than vegetables

---

## 13. Strategic Recommendations

### Immediate Actions (0–3 months)

1. **Register the company** under Nepal's Companies Act and apply for the IT Startup Loan via the government portal
2. **Apply to Aadhyanta DIAL Accelerator** — it's specifically for agritech, funded by SDC, and actively running
3. **Build a landing page** in Nepali + English capturing farmer and wholesaler email/phone waitlist — this is your proof of demand for grant applications
4. **Prototype the price transparency tool** using the Kalimati API (open source, freely available) — this can be shipped in 1–2 weeks as a standalone feature and will immediately demonstrate value
5. **Conduct 30 field interviews**: 15 farmers (peri-Kathmandu: Dhading, Nuwakot, Kavre), 15 wholesalers (Kalimati area) — validate pain points and willingness to use an app

### MVP Feature Set (3–6 months)

**Version 1 (Validate Supply + Demand):**
- Farmer profile creation (name, district, crops, phone)
- Produce listing (photo, weight, price, availability date)
- Wholesaler browse + filter (by product, region, quantity)
- Live Kalimati price board
- Direct contact: share phone number or WhatsApp on match
- Nepali + English UI
- Android mobile app + web app (same codebase via React Native Web or PWA)

**Version 2 (Add Trust + Transactions):**
- User verification (citizenship number or NID)
- eSewa + Khalti payment integration
- Escrow payment for orders above Rs 10,000
- Order confirmation + delivery tracking (basic)
- Ratings and reviews for both parties
- SMS notifications for new matches, price alerts

### Geographic Rollout Strategy

```
Phase 1: Kathmandu + peri-Kathmandu ring
  (Dhading, Nuwakot, Kavre, Lalitpur, Bhaktapur)
  → Best connectivity, highest market concentration

Phase 2: Terai corridor
  (Chitwan, Nawalpur, Rupandehi, Kapilvastu)
  → Grain basket; high volume commodity trade; better roads

Phase 3: Eastern Hills
  (Dhankuta, Ilam, Taplejung)
  → High-value crops: cardamom, tea, oranges
  
Phase 4: Full Nepal (mountains last)
  → Requires offline-first features fully mature
```

### Positioning Statement
**Do NOT say:** "We eliminate middlemen" (threatens powerful interests, creates enemies)

**DO say:** "We connect farmers directly with wholesalers, so both sides get a fair deal" (positive framing, inclusive, hard to argue against)

### Key Partnerships to Pursue
- **Kalimati Fruits & Vegetable Market Development Committee** — official data partnership; legitimizes your price feed
- **Nepal Cooperative Federation** — onboarding channel to thousands of farmers
- **FNCCI (Federation of Nepalese Chambers of Commerce)** — wholesaler association access
- **USAID Feed the Future / CEAPRED** — technical assistance and farmer network access
- **eSewa / Khalti** — payment integration + potential co-marketing
- **Pick & Drop (DIAL Accelerator startup)** — logistics integration partner
- **Agricultural extension offices (DADO)** — government farmer network access

---

## Summary: Your Platform's Strategic Position

| Dimension | Assessment |
|-----------|-----------|
| Problem severity | Extreme — farmers earn 1/4 of consumer price |
| Market size | ~USD 5.5B agricultural sector; massive |
| Competitive gap | No functioning B2B agri marketplace exists in Nepal |
| Technical feasibility | High — proven stack, open APIs available |
| User adoption challenge | High for farmers; medium for wholesalers |
| Funding availability | Good — multiple grants specifically for Nepal agritech |
| Policy alignment | Strong — ADS, DNF, Startup Policy all support this |
| Team risk | Manageable — 2-3 co-founders is typical for MVP stage |
| 3-year commercial viability | High — if network effects established by Y2 |

**Overall verdict: This is a high-impact, commercially viable, and fundable project with the right execution strategy. The critical path is farmer onboarding — solve that, and the rest follows.**

---

*Research compiled using publicly available data from World Bank, Nepal Economic Forum, Kathmandu Post, PMC/ScienceDirect academic papers, UNCDF, SDC, USAID, Nepal Telecommunications Authority, DataReportal, and GitHub open-source repositories. All figures in NPR unless otherwise stated. Exchange rate used: 1 USD ≈ NPR 133.*
