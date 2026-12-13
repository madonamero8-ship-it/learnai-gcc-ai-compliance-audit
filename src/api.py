"""FastAPI REST & OpenAPI Server for GCC & Egypt Sovereign AI Compliance Audit (2026).

Endpoints:
- GET  /health               — Service health & supported jurisdictions/controls
- GET  /api/health           — Edge-parity JSON health endpoint
- GET  /api/catalog          — Complete jurisdictions, 8 controls, stack & cross-link catalog
- POST /api/audit            — Run 8-check Sovereignty Readiness Audit (0-100 + law-mapped gaps)
- POST /api/boardroom-memo   — Generate bilingual EN/AR Boardroom Compliance Memo
"""

from __future__ import annotations

from datetime import UTC, datetime
from typing import Literal

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from src import __version__
from src.compliance_engine import (
    ACADEMY_URL,
    CONTROLS,
    EXECUTIVE_COACHING_URL,
    JURISDICTIONS,
    LIVE_WORKER_URL,
    PRIVATE_RAG_URL,
    PROPOSAL_EN_PDF_URL,
    PROPOSAL_GCC_EGYPT_PDF_URL,
    REPO_URL,
    ROI_ADVISOR_URL,
    WHATSAPP_DISPLAY,
    ControlId,
    ControlStatus,
    JurisdictionCode,
    build_boardroom_compliance_memo,
    evaluate_sovereign_audit,
    get_catalog_metadata,
)

app = FastAPI(
    title="Learn AI Academy — GCC & Egypt Sovereign AI Compliance & Private Local RAG Audit API",
    description=(
        "Interactive 8-check executive diagnostic scoring Sovereignty Readiness (0–100) across "
        "UAE (PDPL / DIFC Reg 10 / ADGM / FTA 5% VAT), Qatar (QDPPL Law 13/2016 / QFC), "
        "Saudi Arabia (SDAIA PDPL / NCA ECC & CCC / ZATCA Phase 2 15% VAT), and "
        "Egypt (PDPL Law 151/2020 / ETA 14% VAT E-Invoicing).\n\n"
        "Built by **Learn AI Academy — Eng. Ibrahim Elghazaly** "
        "(AI Solutions Lead @ ELARABY Group | Founder @ Learn AI Academy)."
    ),
    version=__version__,
    contact={
        "name": "Learn AI Academy — Sovereign AI Advisory",
        "url": ACADEMY_URL,
    },
    license_info={"name": "MIT License"},
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class AuditRequest(BaseModel):
    jurisdiction: JurisdictionCode = Field(
        ...,
        description="Target regional jurisdiction: uae, qatar, saudi, or egypt",
    )
    controls: dict[ControlId, ControlStatus] = Field(
        default_factory=dict,
        description=(
            "Mapping of the 8 engineering control IDs to maturity status "
            "('implemented', 'partial', or 'missing'). Omitted controls default to 'missing'."
        ),
    )


class BoardroomMemoRequest(BaseModel):
    organization_name: str = Field(
        default="Enterprise AI Governance Committee",
        min_length=2,
        max_length=120,
        description="Organization or holding group name",
    )
    executive_sponsor: str = Field(
        default="CEO, CISO & General Counsel",
        min_length=2,
        max_length=120,
        description="Executive sponsor title or name",
    )
    jurisdiction: JurisdictionCode = Field(
        ...,
        description="Target jurisdiction: uae, qatar, saudi, or egypt",
    )
    controls: dict[ControlId, ControlStatus] = Field(
        default_factory=dict,
        description="Maturity status per engineering control",
    )
    preferred_language: Literal["bilingual", "en", "ar"] = Field(
        default="bilingual",
        description="Memo language output: bilingual (EN + AR), en, or ar",
    )


def _health_payload() -> dict[str, object]:
    return {
        "status": "ok",
        "service": "Learn AI Academy — GCC & Egypt Sovereign AI Compliance & Private Local RAG Audit",
        "version": __version__,
        "jurisdictions": list(JURISDICTIONS.keys()),
        "controls_count": len(CONTROLS),
        "live_worker": LIVE_WORKER_URL,
        "repository": REPO_URL,
        "academy": ACADEMY_URL,
        "links": {
            "private_rag": PRIVATE_RAG_URL,
            "executive_coaching": EXECUTIVE_COACHING_URL,
            "roi_advisor": ROI_ADVISOR_URL,
            "proposal_en_pdf": PROPOSAL_EN_PDF_URL,
            "proposal_gcc_egypt_pdf": PROPOSAL_GCC_EGYPT_PDF_URL,
        },
        "whatsapp": WHATSAPP_DISPLAY,
    }


@app.get("/health", tags=["System"])
def health() -> dict[str, object]:
    """Return service status and supported jurisdictions."""
    return _health_payload()


@app.get("/api/health", tags=["System"])
def api_health() -> dict[str, object]:
    """Edge-parity JSON health endpoint."""
    return _health_payload()


@app.get("/api/catalog", tags=["Catalog"])
def catalog() -> dict[str, object]:
    """Return complete metadata for all 4 jurisdictions, 8 controls, and reference stack."""
    return get_catalog_metadata()


@app.post("/api/audit", tags=["Sovereign AI Audit"])
def run_audit(payload: AuditRequest) -> dict[str, object]:
    """Evaluate the 8 engineering controls for the chosen jurisdiction."""
    result = evaluate_sovereign_audit(
        jurisdiction=payload.jurisdiction,
        controls=payload.controls,
    )
    return result.to_dict()


@app.post("/api/boardroom-memo", tags=["Boardroom Memo"])
def generate_boardroom_memo(payload: BoardroomMemoRequest) -> dict[str, object]:
    """Generate a ready-to-copy EN/AR Boardroom Compliance Memo from the 8-check diagnostic."""
    audit = evaluate_sovereign_audit(
        jurisdiction=payload.jurisdiction,
        controls=payload.controls,
    )
    memos = build_boardroom_compliance_memo(
        organization_name=payload.organization_name,
        executive_sponsor=payload.executive_sponsor,
        audit=audit,
    )

    if payload.preferred_language == "en":
        selected_memos = {"en": memos["en"]}
    elif payload.preferred_language == "ar":
        selected_memos = {"ar": memos["ar"]}
    else:
        selected_memos = memos

    return {
        "organization_name": payload.organization_name,
        "executive_sponsor": payload.executive_sponsor,
        "generated_at_utc": datetime.now(UTC).isoformat(),
        "preferred_language": payload.preferred_language,
        "audit": audit.to_dict(),
        "memos": selected_memos,
    }
