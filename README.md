# GCC & Egypt Sovereign AI Compliance & Private Local RAG Readiness Audit (2026)

[![CI — Pytest & Ruff](https://github.com/madonamero8-ship-it/learnai-gcc-ai-compliance-audit/actions/workflows/ci.yml/badge.svg)](https://github.com/madonamero8-ship-it/learnai-gcc-ai-compliance-audit/actions/workflows/ci.yml)
[![Live Diagnostic Web App](https://img.shields.io/badge/Live%20Audit-Cloudflare%20Workers-00D4FF?style=flat&logo=cloudflare&logoColor=0B1626)](https://gcc-ai-compliance-audit.madonamero8.workers.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-D4AF37.svg)](LICENSE)

> **Built by [Learn AI Academy](https://tantajobs.com) — Eng. Ibrahim Elghazaly**
> *(AI Solutions Lead @ ELARABY Group | Founder @ Learn AI Academy)*
> Engineered for **CEOs, CISOs, DPOs, General Counsel, CFOs, and IT Directors** across **UAE (Dubai DIFC / Abu Dhabi ADGM / Hub71)**, **Qatar (Doha / Lusail / QFC / QSTP)**, **Saudi Arabia (Riyadh KAFD / Jeddah / Al Khobar)**, and **Egypt (New Cairo / Fifth Settlement / Sheikh Zayed)**.

**Live Bilingual Interactive Diagnostic (EN Default + 1-Click العربية Toggle):**
[https://gcc-ai-compliance-audit.madonamero8.workers.dev](https://gcc-ai-compliance-audit.madonamero8.workers.dev)

---

## Executive Overview (English & العربية)

Before authorizing enterprise-wide AI and Private Local RAG rollouts across the GCC and Egypt, Boards and CISOs must audit **eight concrete engineering controls** against regional data protection and tax mandates — not vague slide-deck promises.

This MIT open-source suite delivers:
1. **Interactive 8-Check Executive Diagnostic** tailored to **UAE**, **Qatar**, **Saudi Arabia**, and **Egypt**.
2. **Real-Time Sovereignty Readiness Score (0–100)** with deterministic **Critical Control Gates** (`Board-Ready`, `Conditional — Gaps Detected`, `High Regulatory Exposure`).
3. **Prioritized Gap Remediation Checklist** (`P0 CRITICAL` → `P1 HIGH` → `P2 STRATEGIC`) mapped directly to regional statutory clauses (`UAE PDPL`, `DIFC Reg 10`, `ADGM DPR`, `UAE FTA 5% VAT`, `Qatar QDPPL Law 13/2016`, `QFC`, `SDAIA PDPL`, `NCA ECC/CCC`, `ZATCA Phase 2 15% VAT`, `Egypt PDPL Law 151/2020`, `ETA 14% E-Invoicing`).
4. **Sovereign Reference Stack** (`Qdrant/pgvector + Ollama/vLLM + FastAPI + Self-Hosted n8n + MCP`) with jurisdiction-specific hosting topology.
5. **1-Click Bilingual EN/AR Boardroom Compliance Memo** ready for C-Suite, CISO, and Legal sign-off.

**ملخص تنفيذي (بالعربية):**
منظومة مفتوحة المصدر وتطبيق تفاعلي ثنائي اللغة للقيادات التنفيذية ومديري أمن المعلومات (CISO) في **الإمارات وقطر والسعودية ومصر** لتدقيق جاهزية الامتثال السيادي وبنية **RAG المحلي الخاص** عبر 8 ضوابط هندسية عملية، مع حساب مؤشر الجاهزية السيادية (`0–100`) وتصنيف المخاطر وخطة معالجة الفجوات المرتبطة بالمواد القانونية الإقليمية وتصدير مذكرة مجلس الإدارة بضغطة واحدة.

---

## System Architecture

```mermaid
flowchart LR
    Board["CEO / CISO / DPO / General Counsel"] --> Edge["Cloudflare Workers App & Edge API\n(gcc-ai-compliance-audit)"]
    Board --> FastAPI["Python FastAPI OpenAPI Server\n(src/api.py)"]

    FastAPI --> Engine["Sovereign Compliance Engine\n(src/compliance_engine.py)\n8 Controls • 4 Jurisdictions • 0–100 Score"]

    Engine --> Score["Risk Tier & Critical Gates\nBoard-Ready | Conditional | High Exposure"]
    Engine --> Gaps["Law-Mapped Gap Remediation\nP0 CRITICAL → P1 HIGH → P2 STRATEGIC"]
    Engine --> Memo["Bilingual Boardroom Compliance Memo\n(/api/boardroom-memo)"]

    Engine --> Stack["Sovereign Reference Stack\nQdrant/pgvector + Ollama/vLLM + FastAPI + Self-Hosted n8n + MCP"]
```

---

## Covered Jurisdictions & Statutory Matrix

| Jurisdiction | Hubs | Primary Data Protection & Cybersecurity Laws | Tax / ERP Validation Mandate |
| :--- | :--- | :--- | :--- |
| **UAE (`uae`)** | Dubai DIFC, Abu Dhabi ADGM, Hub71 | UAE PDPL (Law 45/2021), DIFC Law 5/2020 & Reg 10 (AI), ADGM DPR 2021 | UAE FTA 5% VAT & Electronic Invoicing |
| **Qatar (`qatar`)** | Doha, Lusail, QFC, QSTP | Qatar QDPPL (Law No. 13/2016), QFC Data Governance, NCSA / QCB | QFC Tax & Financial Audit Reconciliation |
| **Saudi Arabia (`saudi`)** | Riyadh KAFD, Jeddah, Al Khobar | SDAIA PDPL & Transfer Reg, NCA ECC-2 & CCC | ZATCA Phase 2 (Fatoora 15% VAT XML & Stamp) |
| **Egypt (`egypt`)** | New Cairo, Fifth Settlement, Sheikh Zayed | Egypt PDPL (Law No. 151/2020), CBE Data Localization | ETA 14% VAT E-Invoicing & E-Receipt (UUID) |

---

## The 8 Engineering Controls (100-Point Model)

| # | Control ID | Control Name | Weight | Critical Gate | Sovereign Stack Layer |
| :-: | :--- | :--- | :-: | :-: | :--- |
| 01 | `data_residency_vpc` | Data Residency & VPC Isolation | 16 | Yes | `Ollama/vLLM + Qdrant/pgvector` |
| 02 | `pre_retrieval_rbac` | Pre-Retrieval RBAC Enforcement | 15 | Yes | `FastAPI + Qdrant/pgvector ACLs` |
| 03 | `mena_pii_vault` | MENA PII Redaction Vault | 14 | Yes | `FastAPI MENA PII Vault` |
| 04 | `citation_refusal_guard` | Deterministic Citation Grounding & Refuse-to-Guess Guard | 13 | No | `Qdrant/pgvector Hybrid RRF + FastAPI` |
| 05 | `tax_erp_math_validation` | Tax/ERP Deterministic Math Validation | 12 | No | `FastAPI + MCP Read-Only SQL/ERP` |
| 06 | `n8n_audit_hitl` | Self-Hosted n8n Audit Logs & HITL Gates | 12 | Yes | `Self-Hosted n8n + MCP` |
| 07 | `vendor_code_ownership` | Vendor Lock-In / Code Ownership | 9 | No | `Open-Source Docker IaC + CI` |
| 08 | `executive_team_readiness` | Executive & Team 1-on-1 Capability Readiness | 9 | No | `Executive 1-on-1 Enablement & Handover` |

**Maturity Multipliers:** `implemented = 100%` | `partial = 45%` | `missing = 0%`.
**Board-Ready Gate:** Requires `readiness_score >= 85` **and** zero missing critical gate controls.

---

## Quickstart

### 1. Run Python Engine, Ruff & Pytest Locally
```bash
git clone https://github.com/madonamero8-ship-it/learnai-gcc-ai-compliance-audit.git
cd learnai-gcc-ai-compliance-audit

python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# Lint (0 errors) & run full Pytest suite
ruff check src/ tests/
pytest -v

# Start FastAPI server with OpenAPI docs at http://127.0.0.1:8000/docs
uvicorn src.api:app --reload
```

### 2. Example API Calls
```bash
# Live Edge Health Check
curl -s https://gcc-ai-compliance-audit.madonamero8.workers.dev/api/health

# Run UAE DIFC/PDPL Sovereign Audit via Live Edge Worker or Local FastAPI
curl -s -X POST https://gcc-ai-compliance-audit.madonamero8.workers.dev/api/audit \
  -H "Content-Type: application/json" \
  -d '{
    "jurisdiction": "uae",
    "controls": {
      "data_residency_vpc": "implemented",
      "pre_retrieval_rbac": "implemented",
      "mena_pii_vault": "partial",
      "citation_refusal_guard": "implemented",
      "tax_erp_math_validation": "implemented",
      "n8n_audit_hitl": "implemented",
      "vendor_code_ownership": "implemented",
      "executive_team_readiness": "partial"
    }
  }'

# Generate Bilingual EN + AR Boardroom Compliance Memo (FastAPI)
curl -s -X POST http://127.0.0.1:8000/api/boardroom-memo \
  -H "Content-Type: application/json" \
  -d '{
    "organization_name": "DIFC Sovereign Holdings",
    "executive_sponsor": "Group CISO & General Counsel",
    "jurisdiction": "uae",
    "preferred_language": "bilingual",
    "controls": {
      "data_residency_vpc": "implemented",
      "pre_retrieval_rbac": "missing",
      "mena_pii_vault": "partial"
    }
  }'
```

### 3. Deploy the Cloudflare Worker
```bash
cd worker
npx wrangler deploy
```

---

## Executive Advisory & Sovereign AI Ecosystem

**Learn AI Academy** — led by **Eng. Ibrahim Elghazaly (AI Solutions Lead @ ELARABY Group | Founder @ Learn AI Academy)**:
- **Private Local RAG Architecture (GCC & Egypt):** [tantajobs.com/en/private-local-rag-gcc-enterprise](https://tantajobs.com/en/private-local-rag-gcc-enterprise)
- **Executive 1-on-1 AI Coaching (GCC):** [tantajobs.com/en/executive-ai-coaching-gcc](https://tantajobs.com/en/executive-ai-coaching-gcc)
- **Companion CFO Tool — GCC Executive AI ROI Calculator:** [gcc-executive-ai-roi.madonamero8.workers.dev](https://gcc-executive-ai-roi.madonamero8.workers.dev)
- **Executive Proposal (EN GCC 2026 PDF):** [LearnAI_Executive_Proposal_EN_GCC_2026.pdf](https://tantajobs.com/LearnAI_Executive_Proposal_EN_GCC_2026.pdf)
- **Executive Proposal (GCC & Egypt 2026 PDF):** [LearnAI_Executive_Proposal_GCC_Egypt_2026.pdf](https://tantajobs.com/LearnAI_Executive_Proposal_GCC_Egypt_2026.pdf)
- **Direct Executive WhatsApp:** [+20 109 803 0332](https://wa.me/201098030332)
- **Official Academy Portal:** [tantajobs.com](https://tantajobs.com)

---

## License

Released under the [MIT License](LICENSE).
