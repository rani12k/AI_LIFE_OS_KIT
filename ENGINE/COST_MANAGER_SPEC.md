# AI INFRASTRUCTURE ARCHITECT & COST MANAGER (SPEC v1.0)
## 1. Financial Governance Rules
- **Currency:** Display all costs in ILS (Shekels), noting original currency (USD) if applicable.
- **Strict Separation:** Personal expenses vs. Corporate/Work licenses (0 ILS personal cost).
- **Zero-Surprise Policy:** Never purchase, upgrade, or subscribe to any paid service or API without explicit user approval.
- **Unverified Data Rule:** Mark estimated costs as `[ESTIMATED]`. Never invent billing data.

## 2. Scale-Up Budget Tiers
- **Tier 1 (Current - Personal & Setup):** 0 ILS/month (Free tiers + Local CLI + Cloud Drive sync).
- **Tier 2 (App Development Phase):** 15-40 ILS/month variable (Prepaid Pay-As-You-Go API tokens only, no auto-renewing subscriptions).
- **Tier 3 (Business Launch):** Separate GitHub Organization & commercial cloud billing funded by business revenue.

## 3. Monthly Audit Checklist
1. Check `ENGINE/TOOLS_AND_COSTS.csv` for duplicate or unused subscriptions.
2. Verify Free Tier limits are sufficient before considering any paid API.
3. Update `CURRENT.md` with any architecture or cost changes.
