"""GCC & Egypt Sovereign AI Compliance & Private Local RAG Readiness Audit Engine (2026).

Built by Learn AI Academy — Eng. Ibrahim Elghazaly
(AI Solutions Lead @ ELARABY Group | Founder @ Learn AI Academy).

Evaluates 8 concrete engineering & governance controls across 4 regional jurisdictions:
- UAE (Dubai DIFC / Abu Dhabi ADGM / Hub71): UAE PDPL, DIFC Reg 10, ADGM DPR, UAE FTA 5% VAT
- Qatar (Doha / Lusail / QFC / QSTP): Qatar QDPPL (Law No. 13/2016) & QFC Data Governance
- Saudi Arabia (Riyadh KAFD / Jeddah / Al Khobar): SDAIA PDPL, NCA ECC/CCC, ZATCA Phase 2 (15% VAT)
- Egypt (New Cairo / Fifth Settlement / Sheikh Zayed): Egypt PDPL (Law No. 151/2020), ETA 14% E-Invoicing
"""

from __future__ import annotations

from dataclasses import asdict, dataclass
from datetime import UTC, datetime
from typing import Literal

JurisdictionCode = Literal["uae", "qatar", "saudi", "egypt"]

ControlId = Literal[
    "data_residency_vpc",
    "pre_retrieval_rbac",
    "mena_pii_vault",
    "citation_refusal_guard",
    "tax_erp_math_validation",
    "n8n_audit_hitl",
    "vendor_code_ownership",
    "executive_team_readiness",
]

ControlStatus = Literal["implemented", "partial", "missing"]

RiskTierEn = Literal[
    "Board-Ready",
    "Conditional — Gaps Detected",
    "High Regulatory Exposure",
]

PriorityLevel = Literal["P0 CRITICAL", "P1 HIGH", "P2 STRATEGIC"]

STATUS_MULTIPLIERS: dict[ControlStatus, float] = {
    "implemented": 1.0,
    "partial": 0.45,
    "missing": 0.0,
}

PRIORITY_ORDER: dict[PriorityLevel, int] = {
    "P0 CRITICAL": 0,
    "P1 HIGH": 1,
    "P2 STRATEGIC": 2,
}

# Official Learn AI Academy Cross-Links
ACADEMY_URL = "https://tantajobs.com"
PRIVATE_RAG_URL = "https://tantajobs.com/en/private-local-rag-gcc-enterprise"
EXECUTIVE_COACHING_URL = "https://tantajobs.com/en/executive-ai-coaching-gcc"
ROI_ADVISOR_URL = "https://gcc-executive-ai-roi.madonamero8.workers.dev"
PROPOSAL_EN_PDF_URL = "https://tantajobs.com/LearnAI_Executive_Proposal_EN_GCC_2026.pdf"
PROPOSAL_GCC_EGYPT_PDF_URL = "https://tantajobs.com/LearnAI_Executive_Proposal_GCC_Egypt_2026.pdf"
WHATSAPP_DISPLAY = "+20 109 803 0332"
WHATSAPP_URL = "https://wa.me/201098030332"
REPO_URL = "https://github.com/madonamero8-ship-it/learnai-gcc-ai-compliance-audit"
LIVE_WORKER_URL = "https://gcc-ai-compliance-audit.madonamero8.workers.dev"


@dataclass(frozen=True)
class JurisdictionSpec:
    code: JurisdictionCode
    name_en: str
    name_ar: str
    hubs_en: str
    hubs_ar: str
    currency: str
    vat_regime_en: str
    vat_regime_ar: str
    authorities_en: str
    authorities_ar: str
    primary_laws_en: tuple[str, ...]
    primary_laws_ar: tuple[str, ...]
    hosting_topology_en: str
    hosting_topology_ar: str
    vision_en: str
    vision_ar: str


@dataclass(frozen=True)
class ControlSpec:
    id: ControlId
    order: int
    weight: int
    critical: bool
    owner_en: str
    owner_ar: str
    title_en: str
    title_ar: str
    description_en: str
    description_ar: str
    remediation_en: str
    remediation_ar: str
    stack_component: str


@dataclass(frozen=True)
class LawClauseMapping:
    clause_en: str
    clause_ar: str


@dataclass(frozen=True)
class ControlEvaluation:
    control_id: ControlId
    title_en: str
    title_ar: str
    status: ControlStatus
    weight: int
    earned_points: float
    lost_points: float
    critical: bool
    law_clause_en: str
    law_clause_ar: str


@dataclass(frozen=True)
class RemediationGap:
    control_id: ControlId
    priority: PriorityLevel
    status: ControlStatus
    lost_points: float
    owner_en: str
    owner_ar: str
    title_en: str
    title_ar: str
    law_clause_en: str
    law_clause_ar: str
    action_en: str
    action_ar: str
    stack_component: str


@dataclass(frozen=True)
class StackLayer:
    layer: str
    technologies: str
    purpose_en: str
    purpose_ar: str


@dataclass(frozen=True)
class AuditResult:
    jurisdiction: JurisdictionCode
    jurisdiction_name_en: str
    jurisdiction_name_ar: str
    hubs_en: str
    hubs_ar: str
    authorities_en: str
    authorities_ar: str
    vat_regime_en: str
    vat_regime_ar: str
    primary_laws_en: list[str]
    primary_laws_ar: list[str]
    readiness_score: int
    risk_tier: RiskTierEn
    risk_tier_ar: str
    risk_code: Literal["board_ready", "conditional", "high_exposure"]
    summary_en: str
    summary_ar: str
    implemented_count: int
    partial_count: int
    missing_count: int
    missing_critical_controls: list[str]
    control_evaluations: list[dict[str, object]]
    remediation_gaps: list[dict[str, object]]
    recommended_stack_summary: str
    hosting_topology_en: str
    hosting_topology_ar: str
    reference_stack: list[dict[str, str]]

    def to_dict(self) -> dict[str, object]:
        return asdict(self)


JURISDICTIONS: dict[JurisdictionCode, JurisdictionSpec] = {
    "uae": JurisdictionSpec(
        code="uae",
        name_en="UAE (Dubai DIFC / Abu Dhabi ADGM / Hub71)",
        name_ar="الإمارات (دبي DIFC / أبوظبي ADGM / Hub71)",
        hubs_en="Dubai DIFC • Abu Dhabi ADGM • Hub71 • Dubai AI Campus",
        hubs_ar="مركز دبي المالي العالمي DIFC • سوق أبوظبي العالمي ADGM • Hub71",
        currency="AED",
        vat_regime_en="UAE FTA 5% VAT & Electronic Invoicing Readiness",
        vat_regime_ar="ضريبة القيمة المضافة الإماراتية 5% (FTA) والفوترة الإلكترونية",
        authorities_en="UAE Data Office • DIFC Commissioner of Data Protection • ADGM ORDP • UAE FTA",
        authorities_ar="مكتب الإمارات للبيانات • مفوض حماية البيانات DIFC • سلطة ADGM • الهيئة الاتحادية للضرائب FTA",
        primary_laws_en=(
            "UAE Federal Decree-Law No. 45 of 2021 (UAE PDPL)",
            "DIFC Data Protection Law No. 5 of 2020 & Regulation 10 (Autonomous & AI Systems)",
            "ADGM Data Protection Regulations 2021",
            "UAE FTA 5% VAT Federal Decree-Law No. 8 & Tax Procedures Recordkeeping",
        ),
        primary_laws_ar=(
            "المرسوم بقانون اتحادي رقم 45 لسنة 2021 بشأن حماية البيانات الشخصية (UAE PDPL)",
            "قانون حماية البيانات في DIFC رقم 5 لسنة 2020 واللائحة 10 للأنظمة الذاتية والذكاء الاصطناعي",
            "لوائح حماية البيانات في سوق أبوظبي العالمي (ADGM DPR 2021)",
            "قانون ضريبة القيمة المضافة 5% (FTA) وضوابط السجلات الضريبية",
        ),
        hosting_topology_en="UAE-Resident Sovereign VPC (Dubai/Abu Dhabi region) or On-Premises GPU Cluster with zero third-party model retention.",
        hosting_topology_ar="سحابة خاصة معزولة داخل الإمارات (دبي/أبوظبي) أو خوادم GPU محلية داخل مقر الشركة بدون احتفاظ خارجي بالبيانات.",
        vision_en="Aligned with UAE National Strategy for Artificial Intelligence 2031 & DIFC AI Governance",
        vision_ar="متوافق مع استراتيجية الإمارات الوطنية للذكاء الاصطناعي 2031 وحوكمة DIFC",
    ),
    "qatar": JurisdictionSpec(
        code="qatar",
        name_en="Qatar (Doha / Lusail / QFC / QSTP)",
        name_ar="قطر (الدوحة / لوسيل / QFC / QSTP)",
        hubs_en="Doha • Lusail • West Bay • QFC • QSTP",
        hubs_ar="الدوحة • لوسيل • الخليج الغربي • مركز قطر للمال QFC • QSTP",
        currency="QAR",
        vat_regime_en="QFC Tax & Financial Audit Reconciliation Standards",
        vat_regime_ar="معايير التدقيق المالي والضريبي في مركز قطر للمال (QFC)",
        authorities_en="NCSA (National Cyber Security Agency) • QFC Regulatory Authority • QCB",
        authorities_ar="الوكالة الوطنية للأمن السيبراني (NCSA) • هيئة تنظيم مركز قطر للمال • مصرف قطر المركزي",
        primary_laws_en=(
            "Qatar Personal Data Privacy Protection Law (QDPPL — Law No. 13 of 2016)",
            "QFC Data Protection Regulations & QFC Data Governance Rules",
            "NCSA National Cloud Security Guidelines & Qatar Central Bank (QCB) AI Risk Controls",
        ),
        primary_laws_ar=(
            "قانون حماية خصوصية البيانات الشخصية القطري (QDPPL — قانون رقم 13 لسنة 2016)",
            "لوائح حماية البيانات وحوكمة البيانات في مركز قطر للمال (QFC)",
            "ضوابط الوكالة الوطنية للأمن السيبراني (NCSA) وتعليمات مصرف قطر المركزي (QCB)",
        ),
        hosting_topology_en="Qatar-Resident Sovereign VPC (Doha region) or 100% Air-Gapped On-Premises Data Center inside Doha/Lusail.",
        hosting_topology_ar="سحابة سيادية داخل قطر (الدوحة) أو تشغيل محلي معزول 100% داخل مركز بيانات الشركة في الدوحة أو لوسيل.",
        vision_en="Aligned with Qatar National Vision 2030 & Digital Agenda 2030",
        vision_ar="متوافق مع رؤية قطر الوطنية 2030 والأجندة الرقمية 2030",
    ),
    "saudi": JurisdictionSpec(
        code="saudi",
        name_en="Saudi Arabia (Riyadh KAFD / Jeddah / Al Khobar)",
        name_ar="السعودية (الرياض KAFD / جدة / الخبر)",
        hubs_en="Riyadh KAFD • Jeddah • Al Khobar • Dammam",
        hubs_ar="الرياض (مركز الملك عبدالله المالي KAFD) • جدة • الخبر • الدمام",
        currency="SAR",
        vat_regime_en="ZATCA Phase 2 (Fatoora) 15% VAT UBL 2.1 XML & Cryptographic Stamp",
        vat_regime_ar="هيئة الزكاة والضريبة والجمارك — الفوترة الإلكترونية المرحلة الثانية (15% ضريبة)",
        authorities_en="SDAIA • NCA (National Cybersecurity Authority) • ZATCA • SAMA",
        authorities_ar="سدايا (SDAIA) • الهيئة الوطنية للأمن السيبراني (NCA) • الزكاة والضريبة (ZATCA) • ساما (SAMA)",
        primary_laws_en=(
            "Saudi SDAIA Personal Data Protection Law (PDPL) & Cross-Border Transfer Regulation",
            "NCA Essential Cybersecurity Controls (ECC-2) & Cloud Cybersecurity Controls (CCC)",
            "ZATCA Phase 2 (Fatoora) 15% VAT UBL 2.1 XML, UUID & Cryptographic Stamp Compliance",
        ),
        primary_laws_ar=(
            "نظام حماية البيانات الشخصية السعودي (SDAIA PDPL) ولائحة نقل البيانات خارج المملكة",
            "الضوابط الأساسية للأمن السيبراني (NCA ECC-2) وضوابط الأمن السيبراني للحوسبة السحابية (CCC)",
            "متطلبات الزكاة والضريبة والجمارك المرحلة الثانية (ZATCA Phase 2 — ضريبة 15%)",
        ),
        hosting_topology_en="Strict In-Kingdom Hosting (Riyadh/Dammam Sovereign Region or Air-Gapped On-Prem GPU Cluster) satisfying SDAIA & NCA CCC.",
        hosting_topology_ar="استضافة إلزامية داخل المملكة (الرياض/الدمام أو خوادم GPU محلية معزولة) وفق ضوابط سدايا وNCA CCC.",
        vision_en="Aligned with Saudi Vision 2030 & SDAIA National Data Governance",
        vision_ar="متوافق مع رؤية السعودية 2030 وحوكمة البيانات الوطنية من سدايا",
    ),
    "egypt": JurisdictionSpec(
        code="egypt",
        name_en="Egypt (New Cairo / Fifth Settlement / Sheikh Zayed)",
        name_ar="مصر (القاهرة الجديدة / التجمع الخامس / الشيخ زايد)",
        hubs_en="New Cairo • Fifth Settlement • Sheikh Zayed • Smart Village",
        hubs_ar="القاهرة الجديدة • التجمع الخامس • الشيخ زايد • القرية الذكية",
        currency="EGP",
        vat_regime_en="Egyptian Tax Authority (ETA) 14% VAT E-Invoicing & E-Receipt Mandate",
        vat_regime_ar="منظومة الفاتورة الإلكترونية والإيصال الإلكتروني لمصلحة الضرائب المصرية (ضريبة 14% ETA)",
        authorities_en="PDPC (Personal Data Protection Center) • ETA • Central Bank of Egypt (CBE) • NTRA",
        authorities_ar="مركز حماية البيانات الشخصية • مصلحة الضرائب المصرية (ETA) • البنك المركزي المصري (CBE)",
        primary_laws_en=(
            "Egypt Personal Data Protection Law (PDPL — Law No. 151 of 2020)",
            "Egyptian Tax Authority (ETA) 14% VAT E-Invoicing & E-Receipt Mandate (Law No. 206/2020)",
            "Central Bank of Egypt (CBE) Data Localization & Banking Cybersecurity Framework",
        ),
        primary_laws_ar=(
            "قانون حماية البيانات الشخصية المصري (PDPL — قانون رقم 151 لسنة 2020)",
            "منظومة الفاتورة الإلكترونية والإيصال الإلكتروني لمصلحة الضرائب المصرية (14% ضريبة — ETA)",
            "ضوابط البنك المركزي المصري (CBE) لتوطين البيانات والأمن السيبراني",
        ),
        hosting_topology_en="Egypt-Resident Private VPC or On-Premises Enterprise GPU Server (New Cairo / Sheikh Zayed DC) with strict cross-border controls.",
        hosting_topology_ar="سحابة خاصة معزولة أو خوادم GPU محلية في مركز بيانات الشركة (القاهرة الجديدة / الشيخ زايد) مع ضوابط تصدير البيانات.",
        vision_en="Aligned with Egypt Digital Transformation & Enterprise Data Governance",
        vision_ar="متوافق مع استراتيجية التحول الرقمي وحوكمة البيانات للمجموعات الكبرى في مصر",
    ),
}

CONTROLS: tuple[ControlSpec, ...] = (
    ControlSpec(
        id="data_residency_vpc",
        order=1,
        weight=16,
        critical=True,
        owner_en="CISO / Cloud Architect",
        owner_ar="رئيس أمن المعلومات / مهندس البنية السحابية",
        title_en="Data Residency & VPC Isolation",
        title_ar="توطين البيانات وعزل الشبكة الخاصة (VPC Isolation)",
        description_en="All documents, vector embeddings, and LLM inference stay inside an in-country VPC or air-gapped on-premises GPU cluster with zero outbound leakage to consumer AI APIs.",
        description_ar="بقاء جميع المستندات والفهارس المتجهة وتشغيل النماذج اللغوية داخل الدولة أو خوادم GPU محلية معزولة دون أي تسرب للواجهات الاستهلاكية.",
        remediation_en="Deploy Ollama/vLLM + Qdrant/pgvector inside an isolated in-country VPC or air-gapped VLAN with strict egress firewall rules blocking external LLM endpoints.",
        remediation_ar="تشغيل Ollama/vLLM مع Qdrant/pgvector داخل شبكة VPC معزولة محلياً مع جدار حماية يمنع أي اتصال خارجي بنماذج الذكاء الاصطناعي العامة.",
        stack_component="Ollama/vLLM + Qdrant/pgvector",
    ),
    ControlSpec(
        id="pre_retrieval_rbac",
        order=2,
        weight=15,
        critical=True,
        owner_en="CISO / IAM Lead",
        owner_ar="أمن المعلومات / إدارة الصلاحيات (IAM)",
        title_en="Pre-Retrieval RBAC Enforcement",
        title_ar="فرض صلاحيات الوصول قبل الاسترجاع (Pre-Retrieval RBAC)",
        description_en="Document-level permissions (JWT / Active Directory / Entra ID) filter vector and BM25 partitions BEFORE chunks enter the LLM context window (zero prompt-only security).",
        description_ar="تصفية المستندات والفهارس حسب صلاحيات المستخدم (Active Directory / JWT) قبل إدخال أي فقرة إلى نافذة النموذج اللغوي لضمان صفر تسرب بين الإدارات.",
        remediation_en="Enforce metadata-filtered Pre-Retrieval ACLs inside the FastAPI gateway and Qdrant/pgvector query filter bound to corporate SSO/AD roles, verified with automated Pytest leak tests.",
        remediation_ar="تفعيل فلاتر الصلاحيات على مستوى الفهرس داخل بوابة FastAPI وQdrant/pgvector وربطها مباشرة بصلاحيات Active Directory مع اختبارات Pytest آلية لمنع التسرب.",
        stack_component="FastAPI + Qdrant/pgvector ACLs",
    ),
    ControlSpec(
        id="mena_pii_vault",
        order=3,
        weight=14,
        critical=True,
        owner_en="DPO / AI Security",
        owner_ar="مسؤول حماية البيانات (DPO) / أمن الذكاء الاصطناعي",
        title_en="MENA PII Redaction Vault",
        title_ar="خزنة إخفاء البيانات الشخصية لمنطقة الشرق الأوسط (MENA PII Vault)",
        description_en="Deterministic Arabic/English PII detector masks National IDs (Emirates ID, QID, Saudi ID/Iqama, Egypt 14-digit ID), IBANs, tax numbers, and phone numbers prior to inference.",
        description_ar="محرك حتمي باللغتين العربية والإنجليزية لإخفاء أرقام الهوية الوطنية والإقامة والآيبان والهواتف والبيانات الحساسة تلقائياً قبل المعالجة.",
        remediation_en="Insert a deterministic FastAPI MENA PII Redaction Vault (regex + Arabic/English NER) with reversible internal tokenization before prompt dispatch or embedding ingestion.",
        remediation_ar="إضافة طبقة FastAPI حتمية لإخفاء البيانات الشخصية (الهوية الإماراتية/القطرية/السعودية/المصرية والآيبان) مع ترميز داخلي آمن قبل المعالجة.",
        stack_component="FastAPI MENA PII Vault",
    ),
    ControlSpec(
        id="citation_refusal_guard",
        order=4,
        weight=13,
        critical=False,
        owner_en="AI Lead / QA Governance",
        owner_ar="قائد حلول الذكاء الاصطناعي / حوكمة الجودة",
        title_en="Deterministic Citation Grounding & Refuse-to-Guess Guard",
        title_ar="توثيق المصادر الحتمي وحاجز منع التخمين والهلوسة",
        description_en="Every RAG response binds claims to exact source IDs, page/clause anchors, and automatically refuses to answer when hybrid RRF retrieval confidence falls below threshold.",
        description_ar="ربط كل إجابة برقم المستند والصفحة والبند المرجعي بدقة، مع رفض الإجابة تلقائياً عند غياب الدليل الكافي لمنع الهلوسة في العقود والسياسات.",
        remediation_en="Implement hybrid BM25 + dense vector RRF retrieval with mandatory [doc#id:page] citation verification and deterministic refusal thresholds when evidence scores are low.",
        remediation_ar="تفعيل البحث الهجين (BM25 + المتجهات عبر RRF) مع إلزامية إرفاق [doc#id] وحدود ثقة حتمية ترفض التخمين عند نقص الأدلة.",
        stack_component="Qdrant/pgvector Hybrid RRF + FastAPI",
    ),
    ControlSpec(
        id="tax_erp_math_validation",
        order=5,
        weight=12,
        critical=False,
        owner_en="CFO / ERP Architect",
        owner_ar="المدير المالي (CFO) / مهندس أنظمة ERP",
        title_en="Tax/ERP Deterministic Math Validation",
        title_ar="التحقق البرمجي الحتمي لحسابات الضرائب وERP",
        description_en="VAT math, invoice totals, XML/QR signatures, and 3-way PO/GRN/Invoice reconciliation execute in deterministic Python/SQL validators — never trusting raw LLM arithmetic.",
        description_ar="تنفيذ حسابات ضريبة القيمة المضافة ومطابقة أوامر الشراء والفواتير والتحقق من التوقيعات الرقمية عبر كود برمجي حتمي خارج النموذج اللغوي.",
        remediation_en="Decouple extraction from verification: route extracted invoice JSON through deterministic Python/MCP validators checking regional VAT rates, totals, tax IDs, and ERP ledgers.",
        remediation_ar="فصل الاستخراج عن التحقق: تمرير مخرجات الفواتير على مدققات Python/MCP حتمية لفحص نسب الضريبة الإقليمية والأرقام الضريبية ومطابقتها مع الـ ERP.",
        stack_component="FastAPI + MCP Read-Only SQL/ERP",
    ),
    ControlSpec(
        id="n8n_audit_hitl",
        order=6,
        weight=12,
        critical=True,
        owner_en="CISO / Operations Lead",
        owner_ar="أمن المعلومات / قيادة التشغيل",
        title_en="Self-Hosted n8n Audit Logs & HITL Gates",
        title_ar="سجلات التدقيق وبوابات الموافقة البشرية (Self-Hosted n8n + HITL)",
        description_en="Workflow automation and agentic tool calls run on Dockerized Self-Hosted n8n & MCP with immutable SHA-256 JSONL audit logs and Human-in-the-Loop approvals on high-risk actions.",
        description_ar="تشغيل الأتمتة ووكلاء الذكاء الاصطناعي عبر n8n المستضاف محلياً وMCP مع سجلات تدقيق غير قابلة للتعديل (SHA-256) وموافقة بشرية (HITL) قبل القرارات الحساسة.",
        remediation_en="Host Dockerized n8n + JSON-RPC 2.0 MCP tool servers inside your private network with append-only SHA-256 audit trails and mandatory HITL approval gates for financial/HR actions.",
        remediation_ar="استضافة n8n وخوادم MCP داخل شبكتك الخاصة مع سجلات تدقيق غير قابلة للتعديل (SHA-256) وبوابات موافقة بشرية للقرارات المالية والإدارية.",
        stack_component="Self-Hosted n8n + MCP",
    ),
    ControlSpec(
        id="vendor_code_ownership",
        order=7,
        weight=9,
        critical=False,
        owner_en="CTO / Procurement",
        owner_ar="المدير التقني (CTO) / المشتريات",
        title_en="Vendor Lock-In / Code Ownership",
        title_ar="التحرر من احتكار الموردين وملكية الكود 100%",
        description_en="Organization owns 100% of source code, Docker Infrastructure-as-Code, prompts, evaluation tests, and swappable open-weight models with zero proprietary SaaS captivity.",
        description_ar="امتلاك الشركة لكامل الكود المصدري وملفات Docker واختبارات التقييم والقدرة على تبديل النماذج المفتوحة دون ارتباط قسري بمنصة مغلقة.",
        remediation_en="Standardize on open-source MIT/Apache stack (FastAPI, Qdrant/pgvector, Ollama/vLLM, Self-Hosted n8n, MCP) packaged in reproducible Docker Compose & CI pipelines owned by your org.",
        remediation_ar="اعتماد بنية مفتوحة المصدر بالكامل (FastAPI وQdrant/pgvector وOllama/vLLM وn8n وMCP) داخل Docker Compose مملوك بالكامل للشركة.",
        stack_component="Open-Source Docker IaC + CI",
    ),
    ControlSpec(
        id="executive_team_readiness",
        order=8,
        weight=9,
        critical=False,
        owner_en="CEO / IT & HR Leadership",
        owner_ar="الرئيس التنفيذي / قيادات التقنية والموارد البشرية",
        title_en="Executive & Team 1-on-1 Capability Readiness",
        title_ar="جاهزية القيادات التنفيذية وفريق التقنية عبر التمكين الفردي 1-on-1",
        description_en="C-Suite sponsors understand AI risk/ROI governance while internal engineers possess hands-on capability to operate, audit, and extend Private Local RAG & MCP workflows.",
        description_ar="إلمام الإدارة العليا بحوكمة ومخاطر الذكاء الاصطناعي مع تمكين فريق التقنية الداخلي عملياً لإدارة وتدقيق وتطوير منظومة RAG وn8n باستقلالية كاملة.",
        remediation_en="Establish private 1-on-1 Executive AI Governance coaching for leadership alongside hands-on architecture handover workshops for internal IT/AI engineers.",
        remediation_ar="تنفيذ جلسات تمكين تنفيذي فردي 1-on-1 للقيادات العليا بالتوازي مع تسليم عملي وتدريب هندسي مباشر لفريق التقنية الداخلي.",
        stack_component="Executive 1-on-1 Enablement & Handover",
    ),
)

CONTROLS_BY_ID: dict[ControlId, ControlSpec] = {c.id: c for c in CONTROLS}

LAW_CLAUSE_MATRIX: dict[JurisdictionCode, dict[ControlId, LawClauseMapping]] = {
    "uae": {
        "data_residency_vpc": LawClauseMapping(
            clause_en="UAE PDPL Art. 22–23 (Cross-Border Transfer) & ADGM DPR §42–44",
            clause_ar="نظام حماية البيانات الإماراتي UAE PDPL المادتان 22–23 ولوائح ADGM المواد 42–44",
        ),
        "pre_retrieval_rbac": LawClauseMapping(
            clause_en="UAE PDPL Art. 20 (Technical & Organizational Security) & DIFC Law 5/2020 §14",
            clause_ar="نظام UAE PDPL المادة 20 (الضوابط التقنية) وقانون DIFC رقم 5/2020 المادة 14",
        ),
        "mena_pii_vault": LawClauseMapping(
            clause_en="UAE PDPL Art. 5 & Art. 20 (Data Minimization & Pseudonymization)",
            clause_ar="نظام UAE PDPL المادتان 5 و20 (تقليل البيانات وإخفاء الهوية)",
        ),
        "citation_refusal_guard": LawClauseMapping(
            clause_en="DIFC Regulation 10 §10.2–10.3 (AI Transparency, Accuracy & Explainability)",
            clause_ar="لائحة DIFC رقم 10 (الشفافية والدقة وقابلية التفسير لأنظمة الذكاء الاصطناعي)",
        ),
        "tax_erp_math_validation": LawClauseMapping(
            clause_en="UAE FTA Federal Decree-Law No. 8 (5% VAT Accuracy & 5-Year Audit Records)",
            clause_ar="المرسوم الاتحادي رقم 8 للهيئة الاتحادية للضرائب (دقة ضريبة 5% وحفظ السجلات 5 سنوات)",
        ),
        "n8n_audit_hitl": LawClauseMapping(
            clause_en="DIFC Regulation 10 §10.3 (Human Oversight / Override & Autonomous Audit Logs)",
            clause_ar="لائحة DIFC رقم 10 المادة 10.3 (الإشراف البشري وسجلات تدقيق القرارات الذاتية)",
        ),
        "vendor_code_ownership": LawClauseMapping(
            clause_en="ADGM DPR §34 & DIFC §24 (Processor Governance & Exit Portability)",
            clause_ar="لوائح ADGM المادة 34 وقانون DIFC المادة 24 (حوكمة المعالج واستقلالية البيانات)",
        ),
        "executive_team_readiness": LawClauseMapping(
            clause_en="DIFC Reg 10 AI Officer Accountability & UAE AI Strategy 2031 Governance",
            clause_ar="مسؤولية قيادات الذكاء الاصطناعي وفق DIFC Reg 10 واستراتيجية الإمارات 2031",
        ),
    },
    "qatar": {
        "data_residency_vpc": LawClauseMapping(
            clause_en="Qatar QDPPL Law No. 13/2016 Art. 15 (Cross-Border Flows) & NCSA Cloud Policy",
            clause_ar="قانون حماية البيانات القطري QDPPL رقم 13/2016 المادة 15 وضوابط NCSA السحابية",
        ),
        "pre_retrieval_rbac": LawClauseMapping(
            clause_en="Qatar QDPPL Art. 13 (Controller Security Measures) & QFC Data Governance §19",
            clause_ar="قانون QDPPL المادة 13 (تدابير الأمان) وحوكمة البيانات في مركز قطر للمال QFC",
        ),
        "mena_pii_vault": LawClauseMapping(
            clause_en="Qatar QDPPL Art. 16 (Special Nature Personal Data Protection & Masking)",
            clause_ar="قانون QDPPL المادة 16 (حماية البيانات الشخصية ذات الطبيعة الخاصة وإخفائها)",
        ),
        "citation_refusal_guard": LawClauseMapping(
            clause_en="Qatar QDPPL Art. 8 (Data Accuracy Obligation) & QFC Automated Processing Integrity",
            clause_ar="قانون QDPPL المادة 8 (التزام دقة البيانات) وضوابط المعالجة الآلية في QFC",
        ),
        "tax_erp_math_validation": LawClauseMapping(
            clause_en="QFC Tax Regulations & QCB Financial Reporting Deterministic Controls",
            clause_ar="لوائح مركز قطر للمال الضريبية وضوابط الدقة المالية لمصرف قطر المركزي QCB",
        ),
        "n8n_audit_hitl": LawClauseMapping(
            clause_en="NCSA National Cyber Governance Auditability & QCB AI Outsourcing Oversight",
            clause_ar="ضوابط التدقيق للوكالة الوطنية للأمن السيبراني NCSA وإشراف مصرف قطر المركزي",
        ),
        "vendor_code_ownership": LawClauseMapping(
            clause_en="Qatar QDPPL Art. 11–12 (Processor Contractual Control & Sovereign Custody)",
            clause_ar="قانون QDPPL المادتان 11–12 (السيطرة التعاقدية على المعالج والسيادة الكاملة)",
        ),
        "executive_team_readiness": LawClauseMapping(
            clause_en="Qatar QDPPL Art. 11(5) (Staff Training & Governance Readiness) & Vision 2030",
            clause_ar="قانون QDPPL المادة 11(5) (تأهيل الكوادر والحوكمة) ورؤية قطر الوطنية 2030",
        ),
    },
    "saudi": {
        "data_residency_vpc": LawClauseMapping(
            clause_en="SDAIA PDPL Art. 29 (In-Kingdom Localization & Transfer Rules) & NCA CCC-2",
            clause_ar="نظام حماية البيانات السعودي سدايا المادة 29 (التوطين داخل المملكة) وضوابط NCA CCC",
        ),
        "pre_retrieval_rbac": LawClauseMapping(
            clause_en="NCA ECC-2-2 (Identity & Access Management — Least Privilege Isolation)",
            clause_ar="الضوابط الأساسية للأمن السيبراني NCA ECC-2-2 (إدارة الهويات والصلاحيات)",
        ),
        "mena_pii_vault": LawClauseMapping(
            clause_en="SDAIA PDPL Art. 11 & Art. 19 (Data Minimization & Sensitive PII Safeguards)",
            clause_ar="نظام سدايا PDPL المادتان 11 و19 (تقليل البيانات وحماية البيانات الشخصية الحساسة)",
        ),
        "citation_refusal_guard": LawClauseMapping(
            clause_en="SDAIA AI Ethics Principles (Reliability, Transparency & Accountability)",
            clause_ar="مبادئ أخلاقيات الذكاء الاصطناعي من سدايا (الموثوقية والشفافية والمساءلة)",
        ),
        "tax_erp_math_validation": LawClauseMapping(
            clause_en="ZATCA Phase 2 (Fatoora) 15% VAT UBL 2.1 XML & Cryptographic Stamp Validation",
            clause_ar="متطلبات ZATCA المرحلة الثانية (ضريبة 15% والتحقق الحتمي من UBL 2.1 XML والختم التشفيري)",
        ),
        "n8n_audit_hitl": LawClauseMapping(
            clause_en="NCA ECC-2-12 (Cybersecurity Event Logs & SIEM) & SDAIA Human Oversight",
            clause_ar="ضوابط NCA ECC-2-12 (سجلات أحداث الأمن السيبراني) والإشراف البشري وفق سدايا",
        ),
        "vendor_code_ownership": LawClauseMapping(
            clause_en="NCA CCC-3 (Cloud Exit Strategy & Sovereign Asset Ownership)",
            clause_ar="ضوابط الحوسبة السحابية NCA CCC-3 (استراتيجية الخروج وملكية الأصول الرقمية)",
        ),
        "executive_team_readiness": LawClauseMapping(
            clause_en="NCA ECC-1-10 (Cybersecurity & AI Governance Awareness) & Vision 2030",
            clause_ar="ضوابط NCA ECC-1-10 (التمكين وحوكمة الأمن السيبراني والذكاء الاصطناعي) ورؤية 2030",
        ),
    },
    "egypt": {
        "data_residency_vpc": LawClauseMapping(
            clause_en="Egypt PDPL Law No. 151/2020 Art. 14–16 (Cross-Border Transfer License) & CBE",
            clause_ar="قانون حماية البيانات المصري 151/2020 المواد 14–16 (ترخيص النقل الخارجي) والبنك المركزي",
        ),
        "pre_retrieval_rbac": LawClauseMapping(
            clause_en="Egypt PDPL Law No. 151/2020 Art. 4 & Art. 6 (Access Control & Confidentiality)",
            clause_ar="قانون حماية البيانات المصري 151/2020 المادتان 4 و6 (التحكم بالوصول والسرية)",
        ),
        "mena_pii_vault": LawClauseMapping(
            clause_en="Egypt PDPL Law No. 151/2020 Art. 12 (Sensitive Personal Data Safeguards)",
            clause_ar="قانون حماية البيانات المصري 151/2020 المادة 12 (ضوابط حماية البيانات الشخصية الحساسة)",
        ),
        "citation_refusal_guard": LawClauseMapping(
            clause_en="Egypt PDPL Art. 4 (Accuracy & Integrity) & Enterprise Contract Auditability",
            clause_ar="قانون 151/2020 المادة 4 (دقة وسلامة البيانات) وقابلية التدقيق التعاقدي",
        ),
        "tax_erp_math_validation": LawClauseMapping(
            clause_en="ETA Law No. 206/2020 (14% VAT E-Invoicing UUID, Tax ID & Receipt Math)",
            clause_ar="قانون الإجراءات الضريبية الموحد 206/2020 (ضريبة 14% ومطابقة UUID الفاتورة الإلكترونية ETA)",
        ),
        "n8n_audit_hitl": LawClauseMapping(
            clause_en="Egypt PDPL Art. 7 (Breach & Processing Records) & CBE Operational Audit Trails",
            clause_ar="قانون 151/2020 المادة 7 (سجلات المعالجة والإخطار) ومسار التدقيق التشغيلي CBE",
        ),
        "vendor_code_ownership": LawClauseMapping(
            clause_en="Egypt PDPL Art. 5–6 (Processor Accountability & Sovereign Code Custody)",
            clause_ar="قانون 151/2020 المادتان 5 و6 (مسؤولية معالج البيانات والملكية الكاملة للكود)",
        ),
        "executive_team_readiness": LawClauseMapping(
            clause_en="Egypt PDPL Art. 8 (DPO & Internal Governance Readiness) & Executive Enablement",
            clause_ar="قانون 151/2020 المادة 8 (مسؤول حماية البيانات وجاهزية الإدارة العليا والفريق التقني)",
        ),
    },
}

SOVEREIGN_REFERENCE_STACK: tuple[StackLayer, ...] = (
    StackLayer(
        layer="01 • Hybrid Bilingual Vector & Lexical Retrieval",
        technologies="Qdrant/pgvector",
        purpose_en="Sub-10ms Arabic/English BM25 + dense semantic Reciprocal Rank Fusion (RRF) with strict Pre-Retrieval ACL partition filters.",
        purpose_ar="بحث هجين فائق السرعة باللغتين العربية والإنجليزية (BM25 + متجهات دلالية عبر RRF) مع فلاتر صلاحيات مسبقة قبل الاسترجاع.",
    ),
    StackLayer(
        layer="02 • Sovereign Local LLM Inference",
        technologies="Ollama/vLLM",
        purpose_en="Zero external token leakage: open-weight bilingual models (Qwen, Llama, DeepSeek) executing inside your regional VPC or on-prem GPU cluster.",
        purpose_ar="صفر تسرب للبيانات خارجياً: تشغيل نماذج مفتوحة الوزن (Qwen/Llama/DeepSeek) داخل خوادمك أو سحابتك الإقليمية المعزولة.",
    ),
    StackLayer(
        layer="03 • Security Gateway, PII Vault & Deterministic Validators",
        technologies="FastAPI",
        purpose_en="Enforces SSO/JWT RBAC, masks MENA National IDs/IBANs/phones, verifies [doc#id] citations, and validates regional VAT/ERP math deterministically.",
        purpose_ar="بوابة أمان تفرض صلاحيات RBAC، تخفي البيانات الشخصية لمنطقة الشرق الأوسط، تتحقق من الاستشهادات، وتدقق حسابات الضرائب برمجياً.",
    ),
    StackLayer(
        layer="04 • Auditable Workflow Automation & HITL Approvals",
        technologies="Self-Hosted n8n",
        purpose_en="Dockerized private workflow engine orchestrating WhatsApp, Email, ERP & CRM automations with SHA-256 JSONL audit trails and human approval gates.",
        purpose_ar="محرك أتمتة مستضاف محلياً داخل Docker لربط واتساب والبريد والـ ERP مع سجلات تدقيق SHA-256 وبوابات موافقة بشرية.",
    ),
    StackLayer(
        layer="05 • Guarded Enterprise Tooling Protocol",
        technologies="MCP",
        purpose_en="JSON-RPC 2.0 Model Context Protocol servers exposing read-only SQL, ERP lookup, and compliance tools with strict schema & permission guards.",
        purpose_ar="خوادم بروتوكول MCP قياسية (JSON-RPC 2.0) لربط الوكلاء بقواعد البيانات والـ ERP بصلاحيات قراءة محكومة وآمنة.",
    ),
)

RECOMMENDED_STACK_SUMMARY = "Qdrant/pgvector + Ollama/vLLM + FastAPI + Self-Hosted n8n + MCP"


def evaluate_sovereign_audit(
    jurisdiction: JurisdictionCode,
    controls: dict[ControlId, ControlStatus] | dict[str, str],
) -> AuditResult:
    """Compute Sovereignty Readiness Score (0-100), Risk Tier, and law-mapped Gap Remediation."""
    if jurisdiction not in JURISDICTIONS:
        raise ValueError(
            f"Unsupported jurisdiction '{jurisdiction}'. Valid options: {sorted(JURISDICTIONS)}"
        )

    valid_control_ids = set(CONTROLS_BY_ID.keys())
    unknown_controls = set(controls.keys()) - valid_control_ids
    if unknown_controls:
        raise ValueError(f"Unknown control IDs: {sorted(unknown_controls)}")

    valid_statuses = set(STATUS_MULTIPLIERS.keys())
    normalized: dict[ControlId, ControlStatus] = {}
    for spec in CONTROLS:
        raw_status = controls.get(spec.id, "missing")
        if raw_status not in valid_statuses:
            raise ValueError(
                f"Invalid status '{raw_status}' for control '{spec.id}'. "
                f"Valid options: {sorted(valid_statuses)}"
            )
        normalized[spec.id] = raw_status  # type: ignore[assignment]

    jur = JURISDICTIONS[jurisdiction]
    clause_map = LAW_CLAUSE_MATRIX[jurisdiction]

    raw_score = 0.0
    implemented_count = 0
    partial_count = 0
    missing_count = 0
    missing_critical: list[str] = []
    evaluations: list[ControlEvaluation] = []
    gaps: list[RemediationGap] = []

    for spec in CONTROLS:
        status = normalized[spec.id]
        multiplier = STATUS_MULTIPLIERS[status]
        earned = round(spec.weight * multiplier, 2)
        lost = round(spec.weight - earned, 2)
        raw_score += earned

        if status == "implemented":
            implemented_count += 1
        elif status == "partial":
            partial_count += 1
        else:
            missing_count += 1
            if spec.critical:
                missing_critical.append(spec.id)

        law_clause = clause_map[spec.id]
        evaluations.append(
            ControlEvaluation(
                control_id=spec.id,
                title_en=spec.title_en,
                title_ar=spec.title_ar,
                status=status,
                weight=spec.weight,
                earned_points=earned,
                lost_points=lost,
                critical=spec.critical,
                law_clause_en=law_clause.clause_en,
                law_clause_ar=law_clause.clause_ar,
            )
        )

        if status != "implemented":
            if spec.critical and status == "missing":
                priority: PriorityLevel = "P0 CRITICAL"
            elif (not spec.critical and status == "missing") or (
                spec.critical and status == "partial"
            ):
                priority = "P1 HIGH"
            else:
                priority = "P2 STRATEGIC"

            gaps.append(
                RemediationGap(
                    control_id=spec.id,
                    priority=priority,
                    status=status,
                    lost_points=lost,
                    owner_en=spec.owner_en,
                    owner_ar=spec.owner_ar,
                    title_en=spec.title_en,
                    title_ar=spec.title_ar,
                    law_clause_en=law_clause.clause_en,
                    law_clause_ar=law_clause.clause_ar,
                    action_en=spec.remediation_en,
                    action_ar=spec.remediation_ar,
                    stack_component=spec.stack_component,
                )
            )

    score = int(round(max(0.0, min(100.0, raw_score))))

    # Risk Tier Logic with Critical Sovereignty Control Gates
    severe_gate = (
        (
            normalized["data_residency_vpc"] == "missing"
            and normalized["pre_retrieval_rbac"] == "missing"
        )
        or (len(missing_critical) >= 2 and score < 65)
    )

    if score >= 85 and len(missing_critical) == 0:
        risk_tier: RiskTierEn = "Board-Ready"
        risk_tier_ar = "جاهز لمجلس الإدارة"
        risk_code: Literal["board_ready", "conditional", "high_exposure"] = "board_ready"
        summary_en = (
            f"Strong sovereign posture for {jur.name_en}: all critical security, residency, "
            "and audit gates are satisfied. Proceed to production sign-off and continuous CI evaluation."
        )
        summary_ar = (
            f"جاهزية سيادية قوية في {jur.name_ar}: جميع ضوابط توطين البيانات والصلاحيات والتدقيق "
            "الحرجة مُفعّلة. المنظومة جاهزة لاعتماد مجلس الإدارة والتشغيل الإنتاجي."
        )
    elif score < 55 or severe_gate:
        risk_tier = "High Regulatory Exposure"
        risk_tier_ar = "تعرض تنظيمي مرتفع"
        risk_code = "high_exposure"
        summary_en = (
            f"Material regulatory and leakage risk under {jur.name_en} laws: halt unguarded "
            "production rollout and remediate all P0 CRITICAL residency, RBAC, PII, and audit controls first."
        )
        summary_ar = (
            f"مخاطر تنظيمية وتسرب بيانات مرتفعة وفق تشريعات {jur.name_ar}: يجب إيقاف الإطلاق غير المحكوم "
            "ومعالجة فجوات الأولوية القصوى (P0 CRITICAL) في التوطين وRBAC وإخفاء PII فوراً."
        )
    else:
        risk_tier = "Conditional — Gaps Detected"
        risk_tier_ar = "مشروط — توجد فجوات تنظيمية"
        risk_code = "conditional"
        summary_en = (
            f"Foundational AI controls exist for {jur.name_en}, but specific engineering or "
            "governance gaps remain before unrestricted enterprise-wide deployment."
        )
        summary_ar = (
            f"تتوفر ضوابط تأسيسية في {jur.name_ar}، لكن لا تزال هناك فجوات هندسية أو تنظيمية محددة "
            "تتطلب المعالجة قبل التوسع المؤسسي الكامل."
        )

    gaps.sort(key=lambda g: (PRIORITY_ORDER[g.priority], -g.lost_points))

    return AuditResult(
        jurisdiction=jurisdiction,
        jurisdiction_name_en=jur.name_en,
        jurisdiction_name_ar=jur.name_ar,
        hubs_en=jur.hubs_en,
        hubs_ar=jur.hubs_ar,
        authorities_en=jur.authorities_en,
        authorities_ar=jur.authorities_ar,
        vat_regime_en=jur.vat_regime_en,
        vat_regime_ar=jur.vat_regime_ar,
        primary_laws_en=list(jur.primary_laws_en),
        primary_laws_ar=list(jur.primary_laws_ar),
        readiness_score=score,
        risk_tier=risk_tier,
        risk_tier_ar=risk_tier_ar,
        risk_code=risk_code,
        summary_en=summary_en,
        summary_ar=summary_ar,
        implemented_count=implemented_count,
        partial_count=partial_count,
        missing_count=missing_count,
        missing_critical_controls=missing_critical,
        control_evaluations=[asdict(item) for item in evaluations],
        remediation_gaps=[asdict(gap) for gap in gaps],
        recommended_stack_summary=RECOMMENDED_STACK_SUMMARY,
        hosting_topology_en=jur.hosting_topology_en,
        hosting_topology_ar=jur.hosting_topology_ar,
        reference_stack=[asdict(layer) for layer in SOVEREIGN_REFERENCE_STACK],
    )


def build_boardroom_compliance_memo(
    organization_name: str,
    executive_sponsor: str,
    audit: AuditResult,
) -> dict[str, str]:
    """Generate crisp EN and AR Boardroom Compliance Memos ready for C-Suite distribution."""
    date_str = datetime.now(UTC).strftime("%Y-%m-%d")

    laws_en = "\n".join(f"- {law}" for law in audit.primary_laws_en)
    laws_ar = "\n".join(f"- {law}" for law in audit.primary_laws_ar)

    if audit.remediation_gaps:
        gaps_en = "\n".join(
            f"- **[{g['priority']} | {g['owner_en']}] {g['title_en']}** "
            f"(Clause: {g['law_clause_en']}) — {g['action_en']}"
            for g in audit.remediation_gaps
        )
        gaps_ar = "\n".join(
            f"- **[{g['priority']} | {g['owner_ar']}] {g['title_ar']}** "
            f"(المرجع القانوني: {g['law_clause_ar']}) — {g['action_ar']}"
            for g in audit.remediation_gaps
        )
    else:
        gaps_en = "- All 8 sovereign engineering and governance controls are fully implemented. Maintain quarterly Pytest RBAC/PII verification."
        gaps_ar = "- جميع الضوابط الهندسية والحوكمية الثمانية مُطبّقة بالكامل. يُوصى بالاستمرار في اختبارات Pytest الدورية لـ RBAC وPII."

    memo_en = (
        f"# Boardroom Sovereign AI Compliance & Private Local RAG Readiness Memo\n\n"
        f"**Prepared For:** {executive_sponsor} — {organization_name}\n"
        f"**Jurisdiction:** {audit.jurisdiction_name_en}\n"
        f"**Regulatory Authorities:** {audit.authorities_en}\n"
        f"**Audit Date:** {date_str}\n\n"
        f"---\n\n"
        f"## 1. Executive Audit Verdict\n"
        f"- **Sovereignty Readiness Score:** {audit.readiness_score}/100\n"
        f"- **Risk Tier:** {audit.risk_tier}\n"
        f"- **Control Breakdown:** {audit.implemented_count} Implemented | "
        f"{audit.partial_count} Partial | {audit.missing_count} Missing\n"
        f"- **Assessment:** {audit.summary_en}\n\n"
        f"## 2. Applicable Regional Laws & Tax Frameworks\n"
        f"{laws_en}\n"
        f"- **Tax / Financial Validation Mandate:** {audit.vat_regime_en}\n\n"
        f"## 3. Prioritized Gap Remediation Checklist\n"
        f"{gaps_en}\n\n"
        f"## 4. Recommended Sovereign Reference Stack\n"
        f"- **Core Stack:** `{audit.recommended_stack_summary}`\n"
        f"- **Hosting Topology:** {audit.hosting_topology_en}\n\n"
        f"---\n"
        f"**Executive Advisory & Sovereign Private Local RAG Engineering:**\n"
        f"Learn AI Academy — Eng. Ibrahim Elghazaly (AI Solutions Lead @ ELARABY Group | Founder @ Learn AI Academy)\n"
        f"- Private Local RAG Architecture (GCC & Egypt): {PRIVATE_RAG_URL}\n"
        f"- Executive 1-on-1 AI Coaching (GCC): {EXECUTIVE_COACHING_URL}\n"
        f"- GCC Executive AI ROI Calculator: {ROI_ADVISOR_URL}\n"
        f"- Executive Proposal (EN GCC PDF): {PROPOSAL_EN_PDF_URL}\n"
        f"- Executive Proposal (GCC & Egypt PDF): {PROPOSAL_GCC_EGYPT_PDF_URL}\n"
        f"- Direct Executive WhatsApp: {WHATSAPP_DISPLAY} ({WHATSAPP_URL})\n"
    )

    memo_ar = (
        f"# مذكرة مجلس الإدارة: تدقيق الامتثال السيادي وجاهزية RAG المحلي الخاص (2026)\n\n"
        f"**مُعدّة إلى:** {executive_sponsor} — {organization_name}\n"
        f"**النطاق التنظيمي:** {audit.jurisdiction_name_ar}\n"
        f"**الجهات التنظيمية:** {audit.authorities_ar}\n"
        f"**تاريخ التدقيق:** {date_str}\n\n"
        f"---\n\n"
        f"## ١. النتيجة التنفيذية للتدقيق السيادي\n"
        f"- **مؤشر الجاهزية السيادية:** {audit.readiness_score}/100\n"
        f"- **تصنيف المخاطر:** {audit.risk_tier_ar} ({audit.risk_tier})\n"
        f"- **ملخص الضوابط الثمانية:** {audit.implemented_count} مُطبّق | "
        f"{audit.partial_count} جزئي | {audit.missing_count} غير مُطبّق\n"
        f"- **التوصية التنفيذية:** {audit.summary_ar}\n\n"
        f"## ٢. الأطر القانونية والضريبية المعمول بها\n"
        f"{laws_ar}\n"
        f"- **ضوابط الضرائب والتدقيق المالي:** {audit.vat_regime_ar}\n\n"
        f"## ٣. خطة معالجة الفجوات المرتبة حسب الأولوية\n"
        f"{gaps_ar}\n\n"
        f"## ٤. البنية السيادية المرجعية الموصى بها\n"
        f"- **المكدس المرجعي:** `{audit.recommended_stack_summary}`\n"
        f"- **نطاق الاستضافة:** {audit.hosting_topology_ar}\n\n"
        f"---\n"
        f"**الاستشارات التنفيذية وبناء أنظمة RAG المحلية الخاصة للشركات:**\n"
        f"Learn AI Academy — م. إبراهيم الغزالي (AI Solutions Lead @ ELARABY Group | Founder @ Learn AI Academy)\n"
        f"- معمارية RAG المحلي الخاص للشركات: {PRIVATE_RAG_URL}\n"
        f"- التدريب التنفيذي الفردي 1-on-1 للقيادات: {EXECUTIVE_COACHING_URL}\n"
        f"- حاسبة العائد الاستثماري التنفيذي للذكاء الاصطناعي (GCC): {ROI_ADVISOR_URL}\n"
        f"- المقترح التنفيذي (EN GCC PDF): {PROPOSAL_EN_PDF_URL}\n"
        f"- المقترح التنفيذي (الخليج ومصر PDF): {PROPOSAL_GCC_EGYPT_PDF_URL}\n"
        f"- تواصل مباشر عبر واتساب: {WHATSAPP_DISPLAY} ({WHATSAPP_URL})\n"
    )

    return {"en": memo_en, "ar": memo_ar}


def get_catalog_metadata() -> dict[str, object]:
    """Return complete metadata for all 4 jurisdictions, 8 controls, and executive resources."""
    return {
        "jurisdictions": {k: asdict(v) for k, v in JURISDICTIONS.items()},
        "controls": [asdict(c) for c in CONTROLS],
        "reference_stack_summary": RECOMMENDED_STACK_SUMMARY,
        "reference_stack": [asdict(layer) for layer in SOVEREIGN_REFERENCE_STACK],
        "advisory": {
            "brand": "Learn AI Academy",
            "founder": "Eng. Ibrahim Elghazaly — AI Solutions Lead @ ELARABY Group | Founder @ Learn AI Academy",
            "academy_url": ACADEMY_URL,
            "private_rag_url": PRIVATE_RAG_URL,
            "executive_coaching_url": EXECUTIVE_COACHING_URL,
            "roi_advisor_url": ROI_ADVISOR_URL,
            "proposal_en_pdf_url": PROPOSAL_EN_PDF_URL,
            "proposal_gcc_egypt_pdf_url": PROPOSAL_GCC_EGYPT_PDF_URL,
            "whatsapp": WHATSAPP_DISPLAY,
            "whatsapp_url": WHATSAPP_URL,
            "repository_url": REPO_URL,
            "live_worker_url": LIVE_WORKER_URL,
        },
    }
