# Product Requirements Document (PRD)

## Project Name
**KhetConnect** *(placeholder — replace with your final name)*
A Fair-Price, Quality-Verified Farm-to-Hotel Marketplace

---

## 1. Problem Statement

Farmers in India routinely lose income to middlemen who buy produce at low rates and resell at a markup, while hotels and bulk buyers struggle to source consistent-quality produce reliably. There is no trusted, transparent platform that:
- Guarantees farmers a fair, market-linked price
- Lets buyers verify quality before and after delivery
- Reduces transport cost through shared logistics instead of individual trips

## 2. Goals

> **Headline differentiator:** Unlike generic marketplaces that let price be negotiated down, this platform enforces a **farmer-first price floor** — no deal ever closes below the live market rate. This is the single sentence that should anchor the problem/solution slide.

1. **Maximize farmer profit** by enforcing a price floor pegged to live market rates.
2. **Build buyer trust** through a two-stage quality check (at listing + at collection).
3. **Reduce logistics cost** via shared, route-based truck collection instead of per-farm pickup.
4. **Create a scalable, asset-light B2B marketplace** connecting farmers to hotels/bulk buyers.
5. Deliver at least one working **agentic AI feature** for the hackathon's AI award track.

## 3. Target Users

| Persona | Description | Core Need |
|---|---|---|
| **Farmer** | Small/medium-scale grower | Fair price, low transport cost, timely payment |
| **Hotel / Bulk Buyer** | Restaurants, hotels, caterers | Consistent quality, reliable supply, fair pricing |
| **Platform Admin / Store Operator** | Runs collection hub & QC | Efficient intake, accurate quality grading |
| **Truck Driver** | Runs collection routes | Clear route, fair payment |

---

## 4. User Stories

**Farmer**
- As a farmer, I want to see the current market price for my crop so I know I'm not being underpaid.
- As a farmer, I want to list my produce with photos/videos so buyers trust its quality before I transport it.
- As a farmer, I want to drop my goods at a nearby fixed collection point instead of arranging my own transport.
- As a farmer, I want to know my exact transport cost share before confirming a sale.
- As a farmer, I want to track my order status in real time — from pickup to delivery to payment — so I always know where my goods and money stand.
- As a farmer, I want to verify my identity once so buyers trust my listings without repeated checks.
- As a farmer, I want to see multiple hotel offers on my listing so I can pick the best one.
- As a farmer, I want to get an alert if bad weather is coming so I can decide whether to sell now.
- As a farmer, I want SMS updates on key events even if I'm not actively using the app.

**Hotel / Buyer**
- As a hotel, I want to post my requirement (item, quantity, target price) and see matching farmer offers.
- As a hotel, I want assurance that goods are quality-checked twice (at listing and at the store) before delivery.
- As a hotel, I want predictable delivery via the platform's own trucks.
- As a hotel, I want to see a farmer's rating history before committing to a purchase.
- As a hotel, I want to bid on high-quality listings if multiple buyers are interested.

**Platform Admin**
- As an admin, I want to see all open demands and matching supply so I can facilitate deals.
- As an admin, I want an AI-assisted quality check at the store to catch mismatches between listed and delivered goods.
- As an admin, I want routes auto-generated for collection trucks based on farmer locations and open orders.

---

## 5. Core Features

### 5.1 Market Price Engine
- Maintains live/mock market price data per commodity per region (source: Agmarknet/eNAM in production; seeded dataset for MVP demo).
- Enforces rule: `farmer_listing_price ≥ market_price`.
- Warns/blocks farmer if they attempt to list below the floor.
- **Edge case rule:** If a hotel's target price is below the current market floor, no deal is auto-matched. The platform displays **"No sellers available at your price"** along with the current market floor, so the hotel can adjust their offer upward. The farmer price floor is never compromised to force a match — this is the platform's core, non-negotiable promise.

### 5.2 Demand–Supply Matching
- Hotels post requirements: item, quantity, target price, delivery window.
- Farmers list produce: item, quantity, price, photos, videos, location.
- Matching engine surfaces compatible offers to both sides (price ± threshold, quantity fit, proximity).

### 5.3 Quality Verification (Two-Stage) & Liability
- **Stage 1 (Listing):** Farmer uploads photos/videos; AI vision check flags obvious quality issues (spoilage, mismatched grading) before it's shown to buyers.
- **Stage 2a (Store Pre-Verification / Intake):** Platform inspects physical goods at the collection store against the original listing; AI-assisted comparison flags mismatches. This is where farmer liability ends.
- **Stage 2b (Store Post-Verification / Pre-Dispatch):** A final check just before goods leave the store for the hotel, confirming condition hasn't degraded during storage/handling.
- **Liability rule:** Once goods pass Store Pre-Verification, responsibility shifts entirely to the platform/store. If the hotel reports a quality issue *after* delivery, the **store bears the cost** (replacement, refund, or credit) — not the farmer. This protects farmers from disputes outside their control and is a core trust promise of the platform.
- Mismatch at intake (Stage 2a) handling: partial rejection, price renegotiation, or farmer rating adjustment — since this is still within the farmer's responsibility window.

### 5.4 Route-Based Logistics
- Fixed collection points assigned per farmer cluster (simple geo-clustering of farmer locations), **located at or near existing bus stops** — leverages already-known, accessible locations and existing road infrastructure, so no new landmarks need to be established and trucks can rely on well-serviced routes.
- Trucks run **fixed daily routes** on a set schedule (e.g., every point serviced once per day at a known time window), so farmers always know when and where to deliver.
- **Minimum threshold rule:** A truck only departs on a route once a minimum quantity of goods (or minimum number of farmers) at that collection point is met. This avoids sending a truck for a trivial load and keeps the per-farmer cost-sharing formula economically viable. If the threshold isn't met, the pickup rolls to the next scheduled route.
- Each route covers multiple bus-stop-adjacent collection points in a single trip.
- Transport cost shared proportionally: `farmer_transport_share = (farmer_quantity / total_route_quantity) × total_route_cost`.
- Store → Hotel delivery handled by platform-owned trucks, cost bundled into commission.

### 5.5 AI Agent Layer *(hackathon differentiator)*
1. **Price Trend Agent** — predicts short-term price movement per commodity; advises farmer "sell now" vs. "wait."
2. **Quality-Check Agent** — vision-based comparison of listing photos/videos vs. store-intake photos/videos; flags discrepancies.
3. **Route Optimization Agent** — clusters open farmer listings by location and batches them into efficient truck routes (simplified vehicle-routing logic).

### 5.6 Verification & Onboarding (KYC)
- **Farmer onboarding:** Phone number OTP verification + basic ID (Aadhaar number field, optionally linked to land records in production). Ensures listings come from real, traceable individuals.
- **Hotel/buyer onboarding:** Business verification via GST number + phone/email OTP. Ensures buyers are legitimate businesses, not anonymous accounts.
- For MVP demo: simulate verification with a simple form + mock "verified" badge; real Aadhaar/GST API integration is future scope.
- Verified badge shown on farmer and hotel profiles — reinforces the platform's trust layer.

### 5.7 Minimum Order Quantity (Listing-Level)
- Each listing must meet a **minimum quantity threshold per commodity** (e.g., minimum 20kg for vegetables) to be eligible for listing at all — distinct from the route-level truck dispatch threshold in 5.4.
- Prevents micro-listings that clutter the matching engine and are uneconomical to transport even before route-batching is considered.
- Threshold can vary by commodity type (perishables vs. grains) and is configurable by platform admin.

### 5.8 Trust & Rating System
- After each completed transaction, **farmer and hotel rate each other** on accuracy (did goods/payment match expectations), timeliness, and communication.
- Ratings feed into the **matching engine** — higher-rated farmers get priority visibility on hotel searches; higher-rated hotels get priority truck scheduling.
- Also feeds the **Quality-Check Agent**: a farmer's historical mismatch rate adjusts how strictly their future listings are auto-flagged.

### 5.9 Multi-Buyer Bidding
- A single farmer listing can receive **offers from multiple hotels simultaneously**, all bound by the price floor rule (5.1).
- Farmer sees all incoming offers and can accept the best one (or the platform can auto-accept the highest bid above the floor after a set window).
- Adds a dynamic, competitive layer to the marketplace — directly reinforces "maximum profit for farmers" beyond just the price floor.

### 5.10 Payments, Order Tracking & Escrow Flow
- **Payment trigger:** Money is released **directly from the hotel/buyer's account to the farmer's account** only after the hotel confirms receipt of quality-approved goods. The platform does not hold farmer funds — it facilitates the transaction and deducts its commission at release.
- **Auto-release safeguard:** If the hotel does not manually confirm receipt within a set window (e.g., 24–48 hours after store-confirmed delivery), payment auto-releases to the farmer. This prevents farmers being held hostage by buyer inaction.
- **Order status tracking (visible to farmer at every stage):**
  `Listed → Matched with Buyer → Picked up at Collection Point → In Transit to Store → Quality Check (Pass/Fail) → Delivered to Hotel → Payment Released`
- Farmer app/dashboard shows real-time status updates so they always know where their goods and payment stand — critical for trust, since payment isn't in hand until the final stage.
- Platform commission is deducted automatically at the payment-release step (simulated for MVP demo; real payment gateway integration is future scope).

### 5.11 Weather-Based Sell/Wait Alerts
- A lightweight agent checks weather forecasts (free API, e.g. OpenWeatherMap) for the farmer's district and cross-references with the Price Trend Agent (5.5).
- If adverse weather (heavy rain, heatwave) is forecast within a few days, the farmer is alerted: sell now to avoid spoilage risk, rather than wait for a better price.
- Extends the Price Trend Agent into a genuinely useful, low-cost second signal for farmer decision-making.

### 5.12 Surplus / Reject-Goods Secondary Market
- If goods fail Stage 2a (store intake) quality check and don't meet the original hotel's requirement, instead of being discarded, they're offered at a discounted price to secondary buyers (local vendors, food processing units, wholesale markets).
- Reduces food waste and gives the farmer partial recovery instead of a total loss on a rejected batch.
- Strong sustainability/ESG talking point for judges alongside the core fair-price story.

### 5.13 Notifications
- SMS/push notifications to farmers and hotels at key events: listing matched, truck arriving today, quality check result, payment released.
- Critical for rural farmers who may not check the app frequently — SMS ensures the process stays trustworthy even with low app engagement.
- Simulated/mocked for MVP demo; real SMS gateway (e.g. Twilio, MSG91) is future scope.


### 5.14 Farmer Trust Score
- Every farmer receives a **Farmer Trust Score** instead of relying only on star ratings.
- **Example:** `Farmer Trust Score = 94/100`
- Calculated using:
  - Delivery Success Rate
  - Quality Consistency (Stage 1 vs Stage 2 match rate)
  - On-Time Delivery to Collection Point
  - Complaint / Rejection Rate
- Higher trust score gives:
  - Priority visibility in hotel searches
  - Better ranking in matching
  - Greater buyer confidence
- Hotels can sort and filter listings by Trust Score.
- MVP implementation uses a weighted average of the above metrics.

### 5.15 Farmer Profit Calculator
Before accepting any deal, the farmer sees the complete earnings breakdown.

Example:

```
Market Price        ₹30/kg
Hotel Offer         ₹34/kg
Transport Cost      ₹2/kg
Platform Fee        ₹1/kg
----------------------------
Net Profit          ₹31/kg
```

- Displays actual take-home earnings.
- Every deduction is transparent.
- Updates live as offers change.

### 5.16 Route Savings Comparison

Example:

**Without KhetConnect**

```
Transport Cost = ₹600
```

**With KhetConnect**

```
Shared Transport = ₹180
```

**Savings**

```
Saved = ₹420
```

- Uses the shared transport-cost formula from Section 5.4.
- Demonstrates the financial benefit of shared logistics.

### 5.17 Supporting Features (Secondary)
- Phone OTP for farmers and GST + OTP for hotels.
- Minimum listing quantity per commodity.
- Escrow-style payment with 24–48 hour auto-release.
- End-to-end order tracking.
- SMS / Push / In-App notifications (mocked for MVP).


---

## 6. Out of Scope (MVP)
- Real-time live market price API integration (mocked for demo).
- Full-scale fleet management / dynamic route re-optimization.
- Real payment gateway integration (simulate transactions for demo).
- Multi-language / vernacular UI.
- Voice-based listing.
- Government scheme integration.
- Carbon tracking.
- FSSAI compliance integration.

---

## 7. Success Metrics

| Metric | Target (Demo/MVP) |
|---|---|
| % of listings priced at or above market floor | 100% (enforced by system) |
| Avg. transport cost reduction vs. individual pickup | Show comparative calculation in demo |
| Quality mismatch catch rate (Stage 2 vs Stage 1) | Demonstrate with sample flagged case |
| Deal closure time (demand posted → matched) | < X minutes in demo scenario |
| Working AI agent(s) demoed live | At least 1 of 3 (ideally all 3) |

---

## 8. Business Model
- **Commission per transaction** (primary revenue).
- **Subscription tier for hotels** (priority access, SLA guarantees).
- Asset-light logistics: platform owns/leases limited trucks and store space, scales via partner operators as volume grows.

---

## 9. Future Roadmap *(mention only — not built for MVP)*
- **FSSAI / food-safety compliance integration** — formal certification pathway for stores and listed goods, for credibility at scale.
- **Vernacular / voice-input support** — regional language UI and voice-based listing creation for low-literacy farmers.
- **Carbon / food-mile tracking** — show buyers how far their food traveled, as a sustainability differentiator.
- **Government scheme integration** — link with PM-KISAN, state mandi boards, or Agmarknet directly for verified pricing and farmer subsidy eligibility.
- **Real payment gateway integration** — replace simulated payment release with actual bank transfer/UPI rails.
- **Dynamic fleet & route re-optimization** — real-time truck routing based on live demand instead of fixed daily schedules.

---

## 10. Competitive Differentiation
- Unlike generic listing marketplaces, this platform **owns the trust layer**: enforced price floor + two-stage quality verification + shared logistics.
- Directly targets **farmer profit protection** as the core mission, not just "connecting" buyers and sellers.
- Genuine agentic AI use across pricing, quality, and logistics — not a single bolt-on feature.
