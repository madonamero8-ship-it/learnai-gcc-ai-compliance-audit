/**
 * Cloudflare Worker entrypoint for Learn AI Academy —
 * GCC & Egypt Sovereign AI Compliance & Private Local RAG Readiness Audit (2026).
 *
 * Serves zero-cold-start bilingual web app via ASSETS binding plus live Edge JSON APIs:
 * - GET  /health, /api/health
 * - GET  /api/catalog
 * - POST /api/audit
 */

const CONTROLS = [
  { id: "data_residency_vpc", weight: 16, critical: true },
  { id: "pre_retrieval_rbac", weight: 15, critical: true },
  { id: "mena_pii_vault", weight: 14, critical: true },
  { id: "citation_refusal_guard", weight: 13, critical: false },
  { id: "tax_erp_math_validation", weight: 12, critical: false },
  { id: "n8n_audit_hitl", weight: 12, critical: true },
  { id: "vendor_code_ownership", weight: 9, critical: false },
  { id: "executive_team_readiness", weight: 9, critical: false }
];

const JURISDICTIONS = {
  uae: {
    name: "UAE (Dubai DIFC / Abu Dhabi ADGM / Hub71)",
    laws: [
      "UAE PDPL (Federal Decree-Law No. 45/2021)",
      "DIFC Data Protection Law No. 5/2020 & Regulation 10 (AI Systems)",
      "ADGM Data Protection Regulations 2021",
      "UAE FTA 5% VAT & Electronic Invoicing Framework"
    ]
  },
  qatar: {
    name: "Qatar (Doha / Lusail / QFC / QSTP)",
    laws: [
      "Qatar QDPPL (Personal Data Privacy Protection Law No. 13/2016)",
      "QFC Data Protection Regulations & QFC Data Governance",
      "NCSA Cloud Security Guidelines & QCB AI Risk Controls"
    ]
  },
  saudi: {
    name: "Saudi Arabia (Riyadh KAFD / Jeddah / Al Khobar)",
    laws: [
      "SDAIA PDPL & Cross-Border Personal Data Transfer Regulation",
      "NCA Essential Cybersecurity Controls (ECC-2) & Cloud Controls (CCC)",
      "ZATCA Phase 2 (Fatoora 15% VAT UBL 2.1 XML & Cryptographic Stamp)"
    ]
  },
  egypt: {
    name: "Egypt (New Cairo / Fifth Settlement / Sheikh Zayed)",
    laws: [
      "Egypt PDPL (Law No. 151/2020)",
      "Egyptian Tax Authority (ETA) 14% VAT E-Invoicing & E-Receipt Mandate",
      "Central Bank of Egypt (CBE) Data Localization & Cybersecurity Controls"
    ]
  }
};

const STATUS_MULTIPLIERS = {
  implemented: 1.0,
  partial: 0.45,
  missing: 0.0
};

const RECOMMENDED_STACK = "Qdrant/pgvector + Ollama/vLLM + FastAPI + Self-Hosted n8n + MCP";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const requestId = crypto.randomUUID();

    if (request.method === "OPTIONS" && url.pathname.startsWith("/api/")) {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "GET, POST, OPTIONS",
          "access-control-allow-headers": "content-type",
          "x-request-id": requestId
        }
      });
    }

    if (url.pathname === "/health" || url.pathname === "/api/health") {
      const payload = {
        status: "ok",
        service: "Learn AI Academy — GCC & Egypt Sovereign AI Compliance & Private Local RAG Readiness Audit (2026)",
        worker: "gcc-ai-compliance-audit",
        version: "1.0.0",
        edge_region: request.cf?.colo || "global",
        timestamp: new Date().toISOString(),
        request_id: requestId,
        jurisdictions: Object.keys(JURISDICTIONS),
        controls_count: CONTROLS.length,
        recommended_stack: RECOMMENDED_STACK,
        repository: "https://github.com/madonamero8-ship-it/learnai-gcc-ai-compliance-audit",
        academy: "https://tantajobs.com",
        links: {
          private_rag: "https://tantajobs.com/en/private-local-rag-gcc-enterprise",
          executive_coaching: "https://tantajobs.com/en/executive-ai-coaching-gcc",
          roi_advisor: "https://gcc-executive-ai-roi.madonamero8.workers.dev",
          proposal_en_pdf: "https://tantajobs.com/LearnAI_Executive_Proposal_EN_GCC_2026.pdf",
          proposal_gcc_egypt_pdf: "https://tantajobs.com/LearnAI_Executive_Proposal_GCC_Egypt_2026.pdf"
        },
        whatsapp: "+20 109 803 0332"
      };

      console.log(
        JSON.stringify({
          level: "info",
          event: "compliance_audit_health_check",
          request_id: requestId,
          colo: payload.edge_region,
          path: url.pathname
        })
      );

      return jsonResponse(payload, 200, requestId);
    }

    if (url.pathname === "/api/catalog" && request.method === "GET") {
      return jsonResponse(
        {
          jurisdictions: JURISDICTIONS,
          controls: CONTROLS,
          recommended_stack: RECOMMENDED_STACK,
          academy: "https://tantajobs.com",
          whatsapp: "+20 109 803 0332"
        },
        200,
        requestId
      );
    }

    if (url.pathname === "/api/audit" && request.method === "POST") {
      try {
        const body = await request.json();
        const jurisdiction = String(body?.jurisdiction || "uae").toLowerCase();
        if (!JURISDICTIONS[jurisdiction]) {
          return jsonResponse(
            {
              error: `Unsupported jurisdiction '${jurisdiction}'. Expected one of: uae, qatar, saudi, egypt.`
            },
            422,
            requestId
          );
        }

        const inputControls = body?.controls && typeof body.controls === "object" ? body.controls : {};
        let rawScore = 0;
        let implementedCount = 0;
        let partialCount = 0;
        let missingCount = 0;
        const missingCritical = [];
        const normalized = {};

        for (const ctrl of CONTROLS) {
          const st = inputControls[ctrl.id] ?? "missing";
          if (!(st in STATUS_MULTIPLIERS)) {
            return jsonResponse(
              {
                error: `Invalid status '${st}' for control '${ctrl.id}'. Expected implemented, partial, or missing.`
              },
              422,
              requestId
            );
          }
          normalized[ctrl.id] = st;
          rawScore += ctrl.weight * STATUS_MULTIPLIERS[st];
          if (st === "implemented") implementedCount += 1;
          else if (st === "partial") partialCount += 1;
          else {
            missingCount += 1;
            if (ctrl.critical) missingCritical.push(ctrl.id);
          }
        }

        const score = Math.round(Math.max(0, Math.min(100, rawScore)));
        const severeGate =
          (normalized.data_residency_vpc === "missing" && normalized.pre_retrieval_rbac === "missing") ||
          (missingCritical.length >= 2 && score < 65);

        let riskTier = "Conditional — Gaps Detected";
        let riskCode = "conditional";
        if (score >= 85 && missingCritical.length === 0) {
          riskTier = "Board-Ready";
          riskCode = "board_ready";
        } else if (score < 55 || severeGate) {
          riskTier = "High Regulatory Exposure";
          riskCode = "high_exposure";
        }

        console.log(
          JSON.stringify({
            level: "info",
            event: "compliance_audit_evaluated",
            request_id: requestId,
            jurisdiction,
            score,
            risk_tier: riskTier
          })
        );

        return jsonResponse(
          {
            jurisdiction,
            jurisdiction_name: JURISDICTIONS[jurisdiction].name,
            primary_laws: JURISDICTIONS[jurisdiction].laws,
            readiness_score: score,
            risk_tier: riskTier,
            risk_code: riskCode,
            implemented_count: implementedCount,
            partial_count: partialCount,
            missing_count: missingCount,
            missing_critical_controls: missingCritical,
            recommended_stack: RECOMMENDED_STACK,
            request_id: requestId
          },
          200,
          requestId
        );
      } catch {
        return jsonResponse({ error: "Invalid JSON request body." }, 400, requestId);
      }
    }

    const assetResponse = await env.ASSETS.fetch(request);
    if (assetResponse.status === 404 && !url.pathname.startsWith("/api/")) {
      const fallbackUrl = new URL("/index.html", url.origin);
      const fallback = await env.ASSETS.fetch(new Request(fallbackUrl, request));
      return withSecurityHeaders(fallback, requestId);
    }

    return withSecurityHeaders(assetResponse, requestId);
  }
};

function jsonResponse(payload, status, requestId) {
  return new Response(JSON.stringify(payload, null, 2), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-request-id": requestId,
      "access-control-allow-origin": "*"
    }
  });
}

function withSecurityHeaders(response, requestId) {
  const headers = new Headers(response.headers);
  headers.set("x-content-type-options", "nosniff");
  headers.set("x-frame-options", "SAMEORIGIN");
  headers.set("referrer-policy", "strict-origin-when-cross-origin");
  headers.set("x-request-id", requestId);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}
