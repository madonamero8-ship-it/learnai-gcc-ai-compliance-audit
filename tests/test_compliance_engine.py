"""Comprehensive Pytest suite for the GCC & Egypt Sovereign AI Compliance Audit Engine & FastAPI API."""

from __future__ import annotations

import base64
import json
import re
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from src.api import app
from src.compliance_engine import (
    CONTROLS,
    EXECUTIVE_COACHING_URL,
    JURISDICTIONS,
    LAW_CLAUSE_MATRIX,
    PRIVATE_RAG_URL,
    PROPOSAL_EN_PDF_URL,
    PROPOSAL_GCC_EGYPT_PDF_URL,
    ROI_ADVISOR_URL,
    WHATSAPP_DISPLAY,
    build_boardroom_compliance_memo,
    evaluate_sovereign_audit,
)

client = TestClient(app)
REPO_ROOT = Path(__file__).resolve().parent.parent


def _all_controls(status: str) -> dict[str, str]:
    return {ctrl.id: status for ctrl in CONTROLS}


# ---------------------------------------------------------------------------
# 1. Structural Integrity: Weights, Jurisdictions & Statutory Clause Coverage
# ---------------------------------------------------------------------------


def test_eight_controls_weights_sum_to_exact_100() -> None:
    assert len(CONTROLS) == 8
    assert sum(ctrl.weight for ctrl in CONTROLS) == 100


def test_all_four_jurisdictions_have_clause_mapping_for_every_control() -> None:
    assert set(JURISDICTIONS.keys()) == {"uae", "qatar", "saudi", "egypt"}
    expected_ids = {ctrl.id for ctrl in CONTROLS}
    for jur_code in JURISDICTIONS:
        assert set(LAW_CLAUSE_MATRIX[jur_code].keys()) == expected_ids
        for cid, mapping in LAW_CLAUSE_MATRIX[jur_code].items():
            assert mapping.clause_en.strip(), f"Missing EN clause for {jur_code}/{cid}"
            assert mapping.clause_ar.strip(), f"Missing AR clause for {jur_code}/{cid}"


@pytest.mark.parametrize(
    ("jurisdiction", "expected_tokens"),
    [
        ("uae", ("PDPL", "DIFC", "Regulation 10", "ADGM", "5%")),
        ("qatar", ("QDPPL", "13", "QFC", "NCSA")),
        ("saudi", ("SDAIA", "PDPL", "NCA", "ECC", "ZATCA", "15%")),
        ("egypt", ("151", "2020", "ETA", "14%")),
    ],
)
def test_jurisdiction_laws_and_vat_coverage(
    jurisdiction: str, expected_tokens: tuple[str, ...]
) -> None:
    res = evaluate_sovereign_audit(jurisdiction=jurisdiction, controls=_all_controls("missing"))  # type: ignore[arg-type]
    combined = " ".join(res.primary_laws_en) + " " + res.vat_regime_en + " " + res.authorities_en
    for token in expected_tokens:
        assert token in combined, f"Expected '{token}' in {jurisdiction} laws"


# ---------------------------------------------------------------------------
# 2. Scoring Determinism, Monotonicity & Risk Tier Classification
# ---------------------------------------------------------------------------


@pytest.mark.parametrize("jurisdiction", ["uae", "qatar", "saudi", "egypt"])
def test_all_implemented_yields_100_board_ready_and_zero_gaps(jurisdiction: str) -> None:
    res = evaluate_sovereign_audit(jurisdiction=jurisdiction, controls=_all_controls("implemented"))  # type: ignore[arg-type]
    assert res.readiness_score == 100
    assert res.risk_tier == "Board-Ready"
    assert res.risk_code == "board_ready"
    assert res.implemented_count == 8
    assert res.partial_count == 0
    assert res.missing_count == 0
    assert res.missing_critical_controls == []
    assert res.remediation_gaps == []


def test_all_missing_yields_zero_high_regulatory_exposure() -> None:
    res = evaluate_sovereign_audit(jurisdiction="saudi", controls=_all_controls("missing"))
    assert res.readiness_score == 0
    assert res.risk_tier == "High Regulatory Exposure"
    assert res.risk_code == "high_exposure"
    assert res.missing_count == 8
    assert len(res.missing_critical_controls) == 4
    assert len(res.remediation_gaps) == 8


def test_all_partial_yields_exact_45_high_exposure() -> None:
    res = evaluate_sovereign_audit(jurisdiction="qatar", controls=_all_controls("partial"))
    assert res.readiness_score == 45
    assert res.risk_tier == "High Regulatory Exposure"
    assert res.partial_count == 8
    assert len(res.remediation_gaps) == 8


def test_score_monotonicity_missing_lt_partial_lt_implemented() -> None:
    for ctrl in CONTROLS:
        base = _all_controls("partial")
        base[ctrl.id] = "missing"
        r_miss = evaluate_sovereign_audit("uae", base)

        base[ctrl.id] = "partial"
        r_part = evaluate_sovereign_audit("uae", base)

        base[ctrl.id] = "implemented"
        r_impl = evaluate_sovereign_audit("uae", base)

        assert r_miss.readiness_score < r_part.readiness_score < r_impl.readiness_score


def test_critical_gate_blocks_board_ready_even_at_score_85() -> None:
    # Missing pre_retrieval_rbac (weight 15, critical=True) -> score = 85, still Conditional!
    controls = _all_controls("implemented")
    controls["pre_retrieval_rbac"] = "missing"
    res = evaluate_sovereign_audit("uae", controls)
    assert res.readiness_score == 85
    assert res.missing_critical_controls == ["pre_retrieval_rbac"]
    assert res.risk_tier == "Conditional — Gaps Detected"
    assert res.risk_code == "conditional"


def test_non_critical_missing_at_score_91_remains_board_ready() -> None:
    # Missing vendor_code_ownership (weight 9, critical=False) -> score = 91 -> Board-Ready
    controls = _all_controls("implemented")
    controls["vendor_code_ownership"] = "missing"
    res = evaluate_sovereign_audit("egypt", controls)
    assert res.readiness_score == 91
    assert res.missing_critical_controls == []
    assert res.risk_tier == "Board-Ready"
    assert len(res.remediation_gaps) == 1
    assert res.remediation_gaps[0]["priority"] == "P1 HIGH"


def test_severe_gate_forces_high_exposure_when_residency_and_rbac_both_missing() -> None:
    # Even if other 6 controls are implemented (score = 69), missing BOTH residency + RBAC triggers High Exposure
    controls = _all_controls("implemented")
    controls["data_residency_vpc"] = "missing"
    controls["pre_retrieval_rbac"] = "missing"
    res = evaluate_sovereign_audit("saudi", controls)
    assert res.readiness_score == 69
    assert res.risk_tier == "High Regulatory Exposure"
    assert res.risk_code == "high_exposure"


def test_remediation_gaps_strictly_prioritized_p0_then_p1_then_p2() -> None:
    controls = {
        "data_residency_vpc": "missing",  # P0 CRITICAL (16 pts)
        "pre_retrieval_rbac": "partial",  # P1 HIGH (8.25 pts)
        "mena_pii_vault": "missing",  # P0 CRITICAL (14 pts)
        "citation_refusal_guard": "partial",  # P2 STRATEGIC (7.15 pts)
        "tax_erp_math_validation": "missing",  # P1 HIGH (12 pts)
        "n8n_audit_hitl": "implemented",
        "vendor_code_ownership": "partial",  # P2 STRATEGIC (4.95 pts)
        "executive_team_readiness": "implemented",
    }
    res = evaluate_sovereign_audit("uae", controls)
    priorities = [g["priority"] for g in res.remediation_gaps]
    assert priorities == [
        "P0 CRITICAL",
        "P0 CRITICAL",
        "P1 HIGH",
        "P1 HIGH",
        "P2 STRATEGIC",
        "P2 STRATEGIC",
    ]
    # Within P0, higher lost points (16) comes before (14)
    assert res.remediation_gaps[0]["control_id"] == "data_residency_vpc"
    assert res.remediation_gaps[1]["control_id"] == "mena_pii_vault"


def test_omitted_controls_default_to_missing() -> None:
    res = evaluate_sovereign_audit("qatar", {"data_residency_vpc": "implemented"})
    assert res.readiness_score == 16
    assert res.implemented_count == 1
    assert res.missing_count == 7


def test_recommended_reference_stack_contains_all_sovereign_layers() -> None:
    res = evaluate_sovereign_audit("uae", _all_controls("partial"))
    for token in ("Qdrant/pgvector", "Ollama/vLLM", "FastAPI", "Self-Hosted n8n", "MCP"):
        assert token in res.recommended_stack_summary
    assert len(res.reference_stack) == 5


# ---------------------------------------------------------------------------
# 3. Validation & Error Handling
# ---------------------------------------------------------------------------


def test_invalid_jurisdiction_raises_value_error() -> None:
    with pytest.raises(ValueError, match="Unsupported jurisdiction"):
        evaluate_sovereign_audit("unknown_country", {})  # type: ignore[arg-type]


def test_unknown_control_id_raises_value_error() -> None:
    with pytest.raises(ValueError, match="Unknown control IDs"):
        evaluate_sovereign_audit("uae", {"nonexistent_control": "implemented"})


def test_invalid_control_status_raises_value_error() -> None:
    with pytest.raises(ValueError, match="Invalid status"):
        evaluate_sovereign_audit("uae", {"data_residency_vpc": "maybe"})


# ---------------------------------------------------------------------------
# 4. Bilingual Boardroom Compliance Memo Generation
# ---------------------------------------------------------------------------


def test_boardroom_memo_includes_all_required_cross_links_and_clauses() -> None:
    controls = _all_controls("implemented")
    controls["n8n_audit_hitl"] = "missing"
    audit = evaluate_sovereign_audit("uae", controls)
    memos = build_boardroom_compliance_memo(
        organization_name="DIFC Sovereign Holdings",
        executive_sponsor="Group CISO",
        audit=audit,
    )
    assert "en" in memos and "ar" in memos
    en_memo = memos["en"]
    ar_memo = memos["ar"]

    for expected in (
        "DIFC Sovereign Holdings",
        "Group CISO",
        "88/100",
        "DIFC Regulation 10",
        PRIVATE_RAG_URL,
        EXECUTIVE_COACHING_URL,
        ROI_ADVISOR_URL,
        PROPOSAL_EN_PDF_URL,
        PROPOSAL_GCC_EGYPT_PDF_URL,
        WHATSAPP_DISPLAY,
    ):
        assert expected in en_memo

    assert "مذكرة مجلس الإدارة" in ar_memo
    assert "DIFC Sovereign Holdings" in ar_memo
    assert WHATSAPP_DISPLAY in ar_memo


# ---------------------------------------------------------------------------
# 5. FastAPI Endpoints & Schema Validation Tests
# ---------------------------------------------------------------------------


def test_fastapi_health_and_api_health_endpoints() -> None:
    for path in ("/health", "/api/health"):
        resp = client.get(path)
        assert resp.status_code == 200
        body = resp.json()
        assert body["status"] == "ok"
        assert set(body["jurisdictions"]) == {"uae", "qatar", "saudi", "egypt"}
        assert body["controls_count"] == 8
        assert body["whatsapp"] == WHATSAPP_DISPLAY


def test_fastapi_catalog_endpoint() -> None:
    resp = client.get("/api/catalog")
    assert resp.status_code == 200
    body = resp.json()
    assert len(body["controls"]) == 8
    assert set(body["jurisdictions"].keys()) == {"uae", "qatar", "saudi", "egypt"}
    assert body["advisory"]["private_rag_url"] == PRIVATE_RAG_URL
    assert body["advisory"]["executive_coaching_url"] == EXECUTIVE_COACHING_URL
    assert body["advisory"]["roi_advisor_url"] == ROI_ADVISOR_URL


def test_fastapi_audit_endpoint_saudi_sdaia() -> None:
    resp = client.post(
        "/api/audit",
        json={
            "jurisdiction": "saudi",
            "controls": {
                "data_residency_vpc": "implemented",
                "pre_retrieval_rbac": "implemented",
                "mena_pii_vault": "implemented",
                "citation_refusal_guard": "implemented",
                "tax_erp_math_validation": "partial",
                "n8n_audit_hitl": "implemented",
                "vendor_code_ownership": "implemented",
                "executive_team_readiness": "implemented",
            },
        },
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["readiness_score"] == 93
    assert data["risk_tier"] == "Board-Ready"
    assert any("ZATCA" in g["law_clause_en"] for g in data["remediation_gaps"])


def test_fastapi_boardroom_memo_endpoint_en_ar_and_bilingual() -> None:
    for pref, expected_keys in (
        ("en", {"en"}),
        ("ar", {"ar"}),
        ("bilingual", {"en", "ar"}),
    ):
        resp = client.post(
            "/api/boardroom-memo",
            json={
                "organization_name": "Lusail Capital Group",
                "executive_sponsor": "Chief Information Security Officer",
                "jurisdiction": "qatar",
                "preferred_language": pref,
                "controls": _all_controls("implemented"),
            },
        )
        assert resp.status_code == 200
        body = resp.json()
        assert set(body["memos"].keys()) == expected_keys
        assert body["audit"]["readiness_score"] == 100
        assert body["audit"]["risk_tier"] == "Board-Ready"


def test_fastapi_rejects_invalid_jurisdiction_with_422() -> None:
    resp = client.post(
        "/api/audit",
        json={"jurisdiction": "atlantis", "controls": {}},
    )
    assert resp.status_code == 422


def test_fastapi_rejects_invalid_control_status_with_422() -> None:
    resp = client.post(
        "/api/audit",
        json={
            "jurisdiction": "egypt",
            "controls": {"data_residency_vpc": "unknown_status"},
        },
    )
    assert resp.status_code == 422


# ---------------------------------------------------------------------------
# 6. Strict Brand & Copy Compliance Guard Across Entire Repository
# ---------------------------------------------------------------------------


def test_strict_brand_and_copy_guard_across_repo_files() -> None:
    """Verify zero forbidden consumer/non-executive strings appear in production assets."""
    # Encoded forbidden terms so the test file itself stays free of restricted copy
    encoded_terms = (
        "MTYr",
        "MTYg2LPZhtip",
        "2YTZhNmG2KfYsyDYp9mE2LnYp9iv2YrYqQ==",
        "2KPYt9mB2KfZhA==",
        "OS0xNw==",
        "a2lkcw==",
        "2YjYuNin2KbZgSDYt9mG2LfYpw==",
    )
    forbidden_terms = tuple(base64.b64decode(t).decode("utf-8") for t in encoded_terms)
    files_to_scan = [
        REPO_ROOT / "README.md",
        REPO_ROOT / "src" / "compliance_engine.py",
        REPO_ROOT / "src" / "api.py",
        REPO_ROOT / "worker" / "src" / "index.js",
        REPO_ROOT / "worker" / "public" / "index.html",
        REPO_ROOT / "worker" / "public" / "app.js",
        REPO_ROOT / "worker" / "public" / "styles.css",
    ]
    for file_path in files_to_scan:
        content = file_path.read_text(encoding="utf-8").lower()
        for term in forbidden_terms:
            assert term.lower() not in content, f"Restricted copy found in {file_path}"


def test_worker_index_html_contains_valid_jsonld_and_required_crosslinks() -> None:
    """Validate structured JSON-LD (SoftwareApplication + Organization + FAQPage) and cross-links."""
    html = (REPO_ROOT / "worker" / "public" / "index.html").read_text(encoding="utf-8")
    match = re.search(
        r'<script type="application/ld\+json">\s*(\{.*?\})\s*</script>',
        html,
        flags=re.DOTALL,
    )
    assert match is not None, "Missing JSON-LD script block in worker/public/index.html"
    schema = json.loads(match.group(1))
    graph_types = {node["@type"] for node in schema["@graph"]}
    assert {"SoftwareApplication", "Organization", "FAQPage"} <= graph_types

    for required_link in (
        PRIVATE_RAG_URL,
        EXECUTIVE_COACHING_URL,
        ROI_ADVISOR_URL,
        PROPOSAL_EN_PDF_URL,
        PROPOSAL_GCC_EGYPT_PDF_URL,
        WHATSAPP_DISPLAY,
    ):
        assert required_link in html, f"Missing required cross-link {required_link} in index.html"
