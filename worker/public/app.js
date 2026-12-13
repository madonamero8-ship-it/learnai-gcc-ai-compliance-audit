/* Learn AI Academy — GCC & Egypt Sovereign AI Compliance & Private Local RAG Readiness Audit (2026)
 * Interactive Bilingual (EN default + 1-Click AR toggle) Diagnostic Engine
 */

(function () {
  "use strict";

  const LINKS = {
    academy: "https://tantajobs.com",
    privateRag: "https://tantajobs.com/en/private-local-rag-gcc-enterprise",
    executiveCoaching: "https://tantajobs.com/en/executive-ai-coaching-gcc",
    roiAdvisor: "https://gcc-executive-ai-roi.madonamero8.workers.dev",
    proposalEnPdf: "https://tantajobs.com/LearnAI_Executive_Proposal_EN_GCC_2026.pdf",
    proposalGccEgyptPdf: "https://tantajobs.com/LearnAI_Executive_Proposal_GCC_Egypt_2026.pdf",
    whatsappDisplay: "+20 109 803 0332",
    whatsappUrl: "https://wa.me/201098030332",
    liveUrl: "https://gcc-ai-compliance-audit.madonamero8.workers.dev"
  };

  const STATUS_MULTIPLIERS = { implemented: 1.0, partial: 0.45, missing: 0.0 };
  const PRIORITY_ORDER = { "P0 CRITICAL": 0, "P1 HIGH": 1, "P2 STRATEGIC": 2 };
  const STACK_SUMMARY = "Qdrant/pgvector + Ollama/vLLM + FastAPI + Self-Hosted n8n + MCP";

  const JURISDICTIONS = {
    uae: {
      code: "uae",
      pillEn: "UAE • DUBAI DIFC / ABU DHABI ADGM",
      pillAr: "الإمارات • دبي DIFC / أبوظبي ADGM",
      nameEn: "UAE (Dubai DIFC / Abu Dhabi ADGM / Hub71)",
      nameAr: "الإمارات (دبي DIFC / أبوظبي ADGM / Hub71)",
      vatEn: "UAE FTA 5% VAT",
      vatAr: "ضريبة الإمارات 5% (FTA)",
      vatFullEn: "UAE FTA 5% VAT & Electronic Invoicing Readiness",
      vatFullAr: "ضريبة القيمة المضافة الإماراتية 5% (FTA) والفوترة الإلكترونية",
      authoritiesEn: "UAE Data Office • DIFC Commissioner of Data Protection • ADGM ORDP • UAE FTA",
      authoritiesAr: "مكتب الإمارات للبيانات • مفوض حماية البيانات DIFC • سلطة ADGM • الهيئة الاتحادية للضرائب FTA",
      lawsEn: [
        "UAE Federal Decree-Law No. 45 of 2021 (UAE PDPL)",
        "DIFC Data Protection Law No. 5 of 2020 & Regulation 10 (Autonomous & AI Systems)",
        "ADGM Data Protection Regulations 2021",
        "UAE FTA 5% VAT Federal Decree-Law No. 8 & Tax Procedures Recordkeeping"
      ],
      lawsAr: [
        "المرسوم بقانون اتحادي رقم 45 لسنة 2021 بشأن حماية البيانات الشخصية (UAE PDPL)",
        "قانون حماية البيانات في DIFC رقم 5 لسنة 2020 واللائحة 10 للأنظمة الذاتية والذكاء الاصطناعي",
        "لوائح حماية البيانات في سوق أبوظبي العالمي (ADGM DPR 2021)",
        "قانون ضريبة القيمة المضافة 5% (FTA) وضوابط السجلات الضريبية"
      ],
      topologyEn: "Recommended Hosting: UAE-Resident Sovereign VPC (Dubai/Abu Dhabi region) or On-Premises GPU Cluster with zero third-party model retention.",
      topologyAr: "الاستضافة الموصى بها: سحابة خاصة معزولة داخل الإمارات (دبي/أبوظبي) أو خوادم GPU محلية داخل مقر الشركة بدون احتفاظ خارجي بالبيانات."
    },
    qatar: {
      code: "qatar",
      pillEn: "QATAR • DOHA / LUSAIL / QFC / QSTP",
      pillAr: "قطر • الدوحة / لوسيل / QFC / QSTP",
      nameEn: "Qatar (Doha / Lusail / QFC / QSTP)",
      nameAr: "قطر (الدوحة / لوسيل / QFC / QSTP)",
      vatEn: "QFC Tax & Audit",
      vatAr: "معايير تدقيق QFC",
      vatFullEn: "QFC Tax & Financial Audit Reconciliation Standards",
      vatFullAr: "معايير التدقيق المالي والضريبي في مركز قطر للمال (QFC)",
      authoritiesEn: "NCSA (National Cyber Security Agency) • QFC Regulatory Authority • QCB",
      authoritiesAr: "الوكالة الوطنية للأمن السيبراني (NCSA) • هيئة تنظيم مركز قطر للمال • مصرف قطر المركزي",
      lawsEn: [
        "Qatar Personal Data Privacy Protection Law (QDPPL — Law No. 13 of 2016)",
        "QFC Data Protection Regulations & QFC Data Governance Rules",
        "NCSA National Cloud Security Guidelines & Qatar Central Bank (QCB) AI Risk Controls"
      ],
      lawsAr: [
        "قانون حماية خصوصية البيانات الشخصية القطري (QDPPL — قانون رقم 13 لسنة 2016)",
        "لوائح حماية البيانات وحوكمة البيانات في مركز قطر للمال (QFC)",
        "ضوابط الوكالة الوطنية للأمن السيبراني (NCSA) وتعليمات مصرف قطر المركزي (QCB)"
      ],
      topologyEn: "Recommended Hosting: Qatar-Resident Sovereign VPC (Doha region) or 100% Air-Gapped On-Premises Data Center inside Doha/Lusail.",
      topologyAr: "الاستضافة الموصى بها: سحابة سيادية داخل قطر (الدوحة) أو تشغيل محلي معزول 100% داخل مركز بيانات الشركة في الدوحة أو لوسيل."
    },
    saudi: {
      code: "saudi",
      pillEn: "SAUDI ARABIA • RIYADH KAFD / JEDDAH / KHOBAR",
      pillAr: "السعودية • الرياض KAFD / جدة / الخبر",
      nameEn: "Saudi Arabia (Riyadh KAFD / Jeddah / Al Khobar)",
      nameAr: "السعودية (الرياض KAFD / جدة / الخبر)",
      vatEn: "ZATCA Phase 2 • 15% VAT",
      vatAr: "ZATCA المرحلة 2 • 15%",
      vatFullEn: "ZATCA Phase 2 (Fatoora) 15% VAT UBL 2.1 XML & Cryptographic Stamp",
      vatFullAr: "هيئة الزكاة والضريبة والجمارك — الفوترة الإلكترونية المرحلة الثانية (15% ضريبة)",
      authoritiesEn: "SDAIA • NCA (National Cybersecurity Authority) • ZATCA • SAMA",
      authoritiesAr: "سدايا (SDAIA) • الهيئة الوطنية للأمن السيبراني (NCA) • الزكاة والضريبة (ZATCA) • ساما (SAMA)",
      lawsEn: [
        "Saudi SDAIA Personal Data Protection Law (PDPL) & Cross-Border Transfer Regulation",
        "NCA Essential Cybersecurity Controls (ECC-2) & Cloud Cybersecurity Controls (CCC)",
        "ZATCA Phase 2 (Fatoora) 15% VAT UBL 2.1 XML, UUID & Cryptographic Stamp Compliance"
      ],
      lawsAr: [
        "نظام حماية البيانات الشخصية السعودي (SDAIA PDPL) ولائحة نقل البيانات خارج المملكة",
        "الضوابط الأساسية للأمن السيبراني (NCA ECC-2) وضوابط الأمن السيبراني للحوسبة السحابية (CCC)",
        "متطلبات الزكاة والضريبة والجمارك المرحلة الثانية (ZATCA Phase 2 — ضريبة 15%)"
      ],
      topologyEn: "Recommended Hosting: Strict In-Kingdom Hosting (Riyadh/Dammam Sovereign Region or Air-Gapped On-Prem GPU Cluster) satisfying SDAIA & NCA CCC.",
      topologyAr: "الاستضافة الموصى بها: استضافة إلزامية داخل المملكة (الرياض/الدمام أو خوادم GPU محلية معزولة) وفق ضوابط سدايا وNCA CCC."
    },
    egypt: {
      code: "egypt",
      pillEn: "EGYPT • NEW CAIRO / 5TH SETTLEMENT / ZAYED",
      pillAr: "مصر • القاهرة الجديدة / التجمع الخامس / زايد",
      nameEn: "Egypt (New Cairo / Fifth Settlement / Sheikh Zayed)",
      nameAr: "مصر (القاهرة الجديدة / التجمع الخامس / الشيخ زايد)",
      vatEn: "ETA 14% E-Invoicing",
      vatAr: "الضرائب 14% (ETA)",
      vatFullEn: "Egyptian Tax Authority (ETA) 14% VAT E-Invoicing & E-Receipt Mandate",
      vatFullAr: "منظومة الفاتورة الإلكترونية والإيصال الإلكتروني لمصلحة الضرائب المصرية (ضريبة 14% ETA)",
      authoritiesEn: "PDPC (Personal Data Protection Center) • ETA • Central Bank of Egypt (CBE) • NTRA",
      authoritiesAr: "مركز حماية البيانات الشخصية • مصلحة الضرائب المصرية (ETA) • البنك المركزي المصري (CBE)",
      lawsEn: [
        "Egypt Personal Data Protection Law (PDPL — Law No. 151 of 2020)",
        "Egyptian Tax Authority (ETA) 14% VAT E-Invoicing & E-Receipt Mandate (Law No. 206/2020)",
        "Central Bank of Egypt (CBE) Data Localization & Banking Cybersecurity Framework"
      ],
      lawsAr: [
        "قانون حماية البيانات الشخصية المصري (PDPL — قانون رقم 151 لسنة 2020)",
        "منظومة الفاتورة الإلكترونية والإيصال الإلكتروني لمصلحة الضرائب المصرية (14% ضريبة — ETA)",
        "ضوابط البنك المركزي المصري (CBE) لتوطين البيانات والأمن السيبراني"
      ],
      topologyEn: "Recommended Hosting: Egypt-Resident Private VPC or On-Premises Enterprise GPU Server (New Cairo / Sheikh Zayed DC) with strict cross-border controls.",
      topologyAr: "الاستضافة الموصى بها: سحابة خاصة معزولة أو خوادم GPU محلية في مركز بيانات الشركة (القاهرة الجديدة / الشيخ زايد) مع ضوابط تصدير البيانات."
    }
  };

  const CONTROLS = [
    {
      id: "data_residency_vpc",
      order: "01",
      weight: 16,
      critical: true,
      ownerEn: "CISO / Cloud Architect",
      ownerAr: "رئيس أمن المعلومات / مهندس البنية السحابية",
      titleEn: "Data Residency & VPC Isolation",
      titleAr: "توطين البيانات وعزل الشبكة الخاصة (VPC Isolation)",
      descEn: "All documents, vector embeddings, and LLM inference stay inside an in-country VPC or air-gapped on-premises GPU cluster with zero outbound leakage to consumer AI APIs.",
      descAr: "بقاء جميع المستندات والفهارس المتجهة وتشغيل النماذج اللغوية داخل الدولة أو خوادم GPU محلية معزولة دون أي تسرب للواجهات الاستهلاكية.",
      remEn: "Deploy Ollama/vLLM + Qdrant/pgvector inside an isolated in-country VPC or air-gapped VLAN with strict egress firewall rules blocking external LLM endpoints.",
      remAr: "تشغيل Ollama/vLLM مع Qdrant/pgvector داخل شبكة VPC معزولة محلياً مع جدار حماية يمنع أي اتصال خارجي بنماذج الذكاء الاصطناعي العامة.",
      stack: "Ollama/vLLM + Qdrant/pgvector"
    },
    {
      id: "pre_retrieval_rbac",
      order: "02",
      weight: 15,
      critical: true,
      ownerEn: "CISO / IAM Lead",
      ownerAr: "أمن المعلومات / إدارة الصلاحيات (IAM)",
      titleEn: "Pre-Retrieval RBAC Enforcement",
      titleAr: "فرض صلاحيات الوصول قبل الاسترجاع (Pre-Retrieval RBAC)",
      descEn: "Document-level permissions (JWT / Active Directory / Entra ID) filter vector and BM25 partitions BEFORE chunks enter the LLM context window (zero prompt-only security).",
      descAr: "تصفية المستندات والفهارس حسب صلاحيات المستخدم (Active Directory / JWT) قبل إدخال أي فقرة إلى نافذة النموذج اللغوي لضمان صفر تسرب بين الإدارات.",
      remEn: "Enforce metadata-filtered Pre-Retrieval ACLs inside the FastAPI gateway and Qdrant/pgvector query filter bound to corporate SSO/AD roles, verified with automated Pytest leak tests.",
      remAr: "تفعيل فلاتر الصلاحيات على مستوى الفهرس داخل بوابة FastAPI وQdrant/pgvector وربطها مباشرة بصلاحيات Active Directory مع اختبارات Pytest آلية لمنع التسرب.",
      stack: "FastAPI + Qdrant/pgvector ACLs"
    },
    {
      id: "mena_pii_vault",
      order: "03",
      weight: 14,
      critical: true,
      ownerEn: "DPO / AI Security",
      ownerAr: "مسؤول حماية البيانات (DPO) / أمن الذكاء الاصطناعي",
      titleEn: "MENA PII Redaction Vault",
      titleAr: "خزنة إخفاء البيانات الشخصية لمنطقة الشرق الأوسط (MENA PII Vault)",
      descEn: "Deterministic Arabic/English PII detector masks National IDs (Emirates ID, QID, Saudi ID/Iqama, Egypt 14-digit ID), IBANs, tax numbers, and phone numbers prior to inference.",
      descAr: "محرك حتمي باللغتين العربية والإنجليزية لإخفاء أرقام الهوية الوطنية والإقامة والآيبان والهواتف والبيانات الحساسة تلقائياً قبل المعالجة.",
      remEn: "Insert a deterministic FastAPI MENA PII Redaction Vault (regex + Arabic/English NER) with reversible internal tokenization before prompt dispatch or embedding ingestion.",
      remAr: "إضافة طبقة FastAPI حتمية لإخفاء البيانات الشخصية (الهوية الإماراتية/القطرية/السعودية/المصرية والآيبان) مع ترميز داخلي آمن قبل المعالجة.",
      stack: "FastAPI MENA PII Vault"
    },
    {
      id: "citation_refusal_guard",
      order: "04",
      weight: 13,
      critical: false,
      ownerEn: "AI Lead / QA Governance",
      ownerAr: "قائد حلول الذكاء الاصطناعي / حوكمة الجودة",
      titleEn: "Deterministic Citation Grounding & Refuse-to-Guess Guard",
      titleAr: "توثيق المصادر الحتمي وحاجز منع التخمين والهلوسة",
      descEn: "Every RAG response binds claims to exact source IDs, page/clause anchors, and automatically refuses to answer when hybrid RRF retrieval confidence falls below threshold.",
      descAr: "ربط كل إجابة برقم المستند والصفحة والبند المرجعي بدقة، مع رفض الإجابة تلقائياً عند غياب الدليل الكافي لمنع الهلوسة في العقود والسياسات.",
      remEn: "Implement hybrid BM25 + dense vector RRF retrieval with mandatory [doc#id:page] citation verification and deterministic refusal thresholds when evidence scores are low.",
      remAr: "تفعيل البحث الهجين (BM25 + المتجهات عبر RRF) مع إلزامية إرفاق [doc#id] وحدود ثقة حتمية ترفض التخمين عند نقص الأدلة.",
      stack: "Qdrant/pgvector Hybrid RRF + FastAPI"
    },
    {
      id: "tax_erp_math_validation",
      order: "05",
      weight: 12,
      critical: false,
      ownerEn: "CFO / ERP Architect",
      ownerAr: "المدير المالي (CFO) / مهندس أنظمة ERP",
      titleEn: "Tax/ERP Deterministic Math Validation",
      titleAr: "التحقق البرمجي الحتمي لحسابات الضرائب وERP",
      descEn: "VAT math, invoice totals, XML/QR signatures, and 3-way PO/GRN/Invoice reconciliation execute in deterministic Python/SQL validators — never trusting raw LLM arithmetic.",
      descAr: "تنفيذ حسابات ضريبة القيمة المضافة ومطابقة أوامر الشراء والفواتير والتحقق من التوقيعات الرقمية عبر كود برمجي حتمي خارج النموذج اللغوي.",
      remEn: "Decouple extraction from verification: route extracted invoice JSON through deterministic Python/MCP validators checking regional VAT rates, totals, tax IDs, and ERP ledgers.",
      remAr: "فصل الاستخراج عن التحقق: تمرير مخرجات الفواتير على مدققات Python/MCP حتمية لفحص نسب الضريبة الإقليمية والأرقام الضريبية ومطابقتها مع الـ ERP.",
      stack: "FastAPI + MCP Read-Only SQL/ERP"
    },
    {
      id: "n8n_audit_hitl",
      order: "06",
      weight: 12,
      critical: true,
      ownerEn: "CISO / Operations Lead",
      ownerAr: "أمن المعلومات / قيادة التشغيل",
      titleEn: "Self-Hosted n8n Audit Logs & HITL Gates",
      titleAr: "سجلات التدقيق وبوابات الموافقة البشرية (Self-Hosted n8n + HITL)",
      descEn: "Workflow automation and agentic tool calls run on Dockerized Self-Hosted n8n & MCP with immutable SHA-256 JSONL audit logs and Human-in-the-Loop approvals on high-risk actions.",
      descAr: "تشغيل الأتمتة ووكلاء الذكاء الاصطناعي عبر n8n المستضاف محلياً وMCP مع سجلات تدقيق غير قابلة للتعديل (SHA-256) وموافقة بشرية (HITL) قبل القرارات الحساسة.",
      remEn: "Host Dockerized n8n + JSON-RPC 2.0 MCP tool servers inside your private network with append-only SHA-256 audit trails and mandatory HITL approval gates for financial/HR actions.",
      remAr: "استضافة n8n وخوادم MCP داخل شبكتك الخاصة مع سجلات تدقيق غير قابلة للتعديل (SHA-256) وبوابات موافقة بشرية للقرارات المالية والإدارية.",
      stack: "Self-Hosted n8n + MCP"
    },
    {
      id: "vendor_code_ownership",
      order: "07",
      weight: 9,
      critical: false,
      ownerEn: "CTO / Procurement",
      ownerAr: "المدير التقني (CTO) / المشتريات",
      titleEn: "Vendor Lock-In / Code Ownership",
      titleAr: "التحرر من احتكار الموردين وملكية الكود 100%",
      descEn: "Organization owns 100% of source code, Docker Infrastructure-as-Code, prompts, evaluation tests, and swappable open-weight models with zero proprietary SaaS captivity.",
      descAr: "امتلاك الشركة لكامل الكود المصدري وملفات Docker واختبارات التقييم والقدرة على تبديل النماذج المفتوحة دون ارتباط قسري بمنصة مغلقة.",
      remEn: "Standardize on open-source MIT/Apache stack (FastAPI, Qdrant/pgvector, Ollama/vLLM, Self-Hosted n8n, MCP) packaged in reproducible Docker Compose & CI pipelines owned by your org.",
      remAr: "اعتماد بنية مفتوحة المصدر بالكامل (FastAPI وQdrant/pgvector وOllama/vLLM وn8n وMCP) داخل Docker Compose مملوك بالكامل للشركة.",
      stack: "Open-Source Docker IaC + CI"
    },
    {
      id: "executive_team_readiness",
      order: "08",
      weight: 9,
      critical: false,
      ownerEn: "CEO / IT & HR Leadership",
      ownerAr: "الرئيس التنفيذي / قيادات التقنية والموارد البشرية",
      titleEn: "Executive & Team 1-on-1 Capability Readiness",
      titleAr: "جاهزية القيادات التنفيذية وفريق التقنية عبر التمكين الفردي 1-on-1",
      descEn: "C-Suite sponsors understand AI risk/ROI governance while internal engineers possess hands-on capability to operate, audit, and extend Private Local RAG & MCP workflows.",
      descAr: "إلمام الإدارة العليا بحوكمة ومخاطر الذكاء الاصطناعي مع تمكين فريق التقنية الداخلي عملياً لإدارة وتدقيق وتطوير منظومة RAG وn8n باستقلالية كاملة.",
      remEn: "Establish private 1-on-1 Executive AI Governance coaching for leadership alongside hands-on architecture handover workshops for internal IT/AI engineers.",
      remAr: "تنفيذ جلسات تمكين تنفيذي فردي 1-on-1 للقيادات العليا بالتوازي مع تسليم عملي وتدريب هندسي مباشر لفريق التقنية الداخلي.",
      stack: "Executive 1-on-1 Enablement & Handover"
    }
  ];

  const CLAUSES = {
    uae: {
      data_residency_vpc: {
        en: "UAE PDPL Art. 22–23 (Cross-Border Transfer) & ADGM DPR §42–44",
        ar: "نظام حماية البيانات الإماراتي UAE PDPL المادتان 22–23 ولوائح ADGM المواد 42–44"
      },
      pre_retrieval_rbac: {
        en: "UAE PDPL Art. 20 (Technical & Organizational Security) & DIFC Law 5/2020 §14",
        ar: "نظام UAE PDPL المادة 20 (الضوابط التقنية) وقانون DIFC رقم 5/2020 المادة 14"
      },
      mena_pii_vault: {
        en: "UAE PDPL Art. 5 & Art. 20 (Data Minimization & Pseudonymization)",
        ar: "نظام UAE PDPL المادتان 5 و20 (تقليل البيانات وإخفاء الهوية)"
      },
      citation_refusal_guard: {
        en: "DIFC Regulation 10 §10.2–10.3 (AI Transparency, Accuracy & Explainability)",
        ar: "لائحة DIFC رقم 10 (الشفافية والدقة وقابلية التفسير لأنظمة الذكاء الاصطناعي)"
      },
      tax_erp_math_validation: {
        en: "UAE FTA Federal Decree-Law No. 8 (5% VAT Accuracy & 5-Year Audit Records)",
        ar: "المرسوم الاتحادي رقم 8 للهيئة الاتحادية للضرائب (دقة ضريبة 5% وحفظ السجلات 5 سنوات)"
      },
      n8n_audit_hitl: {
        en: "DIFC Regulation 10 §10.3 (Human Oversight / Override & Autonomous Audit Logs)",
        ar: "لائحة DIFC رقم 10 المادة 10.3 (الإشراف البشري وسجلات تدقيق القرارات الذاتية)"
      },
      vendor_code_ownership: {
        en: "ADGM DPR §34 & DIFC §24 (Processor Governance & Exit Portability)",
        ar: "لوائح ADGM المادة 34 وقانون DIFC المادة 24 (حوكمة المعالج واستقلالية البيانات)"
      },
      executive_team_readiness: {
        en: "DIFC Reg 10 AI Officer Accountability & UAE AI Strategy 2031 Governance",
        ar: "مسؤولية قيادات الذكاء الاصطناعي وفق DIFC Reg 10 واستراتيجية الإمارات 2031"
      }
    },
    qatar: {
      data_residency_vpc: {
        en: "Qatar QDPPL Law No. 13/2016 Art. 15 (Cross-Border Flows) & NCSA Cloud Policy",
        ar: "قانون حماية البيانات القطري QDPPL رقم 13/2016 المادة 15 وضوابط NCSA السحابية"
      },
      pre_retrieval_rbac: {
        en: "Qatar QDPPL Art. 13 (Controller Security Measures) & QFC Data Governance §19",
        ar: "قانون QDPPL المادة 13 (تدابير الأمان) وحوكمة البيانات في مركز قطر للمال QFC"
      },
      mena_pii_vault: {
        en: "Qatar QDPPL Art. 16 (Special Nature Personal Data Protection & Masking)",
        ar: "قانون QDPPL المادة 16 (حماية البيانات الشخصية ذات الطبيعة الخاصة وإخفائها)"
      },
      citation_refusal_guard: {
        en: "Qatar QDPPL Art. 8 (Data Accuracy Obligation) & QFC Automated Processing Integrity",
        ar: "قانون QDPPL المادة 8 (التزام دقة البيانات) وضوابط المعالجة الآلية في QFC"
      },
      tax_erp_math_validation: {
        en: "QFC Tax Regulations & QCB Financial Reporting Deterministic Controls",
        ar: "لوائح مركز قطر للمال الضريبية وضوابط الدقة المالية لمصرف قطر المركزي QCB"
      },
      n8n_audit_hitl: {
        en: "NCSA National Cyber Governance Auditability & QCB AI Outsourcing Oversight",
        ar: "ضوابط التدقيق للوكالة الوطنية للأمن السيبراني NCSA وإشراف مصرف قطر المركزي"
      },
      vendor_code_ownership: {
        en: "Qatar QDPPL Art. 11–12 (Processor Contractual Control & Sovereign Custody)",
        ar: "قانون QDPPL المادتان 11–12 (السيطرة التعاقدية على المعالج والسيادة الكاملة)"
      },
      executive_team_readiness: {
        en: "Qatar QDPPL Art. 11(5) (Staff Training & Governance Readiness) & Vision 2030",
        ar: "قانون QDPPL المادة 11(5) (تأهيل الكوادر والحوكمة) ورؤية قطر الوطنية 2030"
      }
    },
    saudi: {
      data_residency_vpc: {
        en: "SDAIA PDPL Art. 29 (In-Kingdom Localization & Transfer Rules) & NCA CCC-2",
        ar: "نظام حماية البيانات السعودي سدايا المادة 29 (التوطين داخل المملكة) وضوابط NCA CCC"
      },
      pre_retrieval_rbac: {
        en: "NCA ECC-2-2 (Identity & Access Management — Least Privilege Isolation)",
        ar: "الضوابط الأساسية للأمن السيبراني NCA ECC-2-2 (إدارة الهويات والصلاحيات)"
      },
      mena_pii_vault: {
        en: "SDAIA PDPL Art. 11 & Art. 19 (Data Minimization & Sensitive PII Safeguards)",
        ar: "نظام سدايا PDPL المادتان 11 و19 (تقليل البيانات وحماية البيانات الشخصية الحساسة)"
      },
      citation_refusal_guard: {
        en: "SDAIA AI Ethics Principles (Reliability, Transparency & Accountability)",
        ar: "مبادئ أخلاقيات الذكاء الاصطناعي من سدايا (الموثوقية والشفافية والمساءلة)"
      },
      tax_erp_math_validation: {
        en: "ZATCA Phase 2 (Fatoora) 15% VAT UBL 2.1 XML & Cryptographic Stamp Validation",
        ar: "متطلبات ZATCA المرحلة الثانية (ضريبة 15% والتحقق الحتمي من UBL 2.1 XML والختم التشفيري)"
      },
      n8n_audit_hitl: {
        en: "NCA ECC-2-12 (Cybersecurity Event Logs & SIEM) & SDAIA Human Oversight",
        ar: "ضوابط NCA ECC-2-12 (سجلات أحداث الأمن السيبراني) والإشراف البشري وفق سدايا"
      },
      vendor_code_ownership: {
        en: "NCA CCC-3 (Cloud Exit Strategy & Sovereign Asset Ownership)",
        ar: "ضوابط الحوسبة السحابية NCA CCC-3 (استراتيجية الخروج وملكية الأصول الرقمية)"
      },
      executive_team_readiness: {
        en: "NCA ECC-1-10 (Cybersecurity & AI Governance Awareness) & Vision 2030",
        ar: "ضوابط NCA ECC-1-10 (التمكين وحوكمة الأمن السيبراني والذكاء الاصطناعي) ورؤية 2030"
      }
    },
    egypt: {
      data_residency_vpc: {
        en: "Egypt PDPL Law No. 151/2020 Art. 14–16 (Cross-Border Transfer License) & CBE",
        ar: "قانون حماية البيانات المصري 151/2020 المواد 14–16 (ترخيص النقل الخارجي) والبنك المركزي"
      },
      pre_retrieval_rbac: {
        en: "Egypt PDPL Law No. 151/2020 Art. 4 & Art. 6 (Access Control & Confidentiality)",
        ar: "قانون حماية البيانات المصري 151/2020 المادتان 4 و6 (التحكم بالوصول والسرية)"
      },
      mena_pii_vault: {
        en: "Egypt PDPL Law No. 151/2020 Art. 12 (Sensitive Personal Data Safeguards)",
        ar: "قانون حماية البيانات المصري 151/2020 المادة 12 (ضوابط حماية البيانات الشخصية الحساسة)"
      },
      citation_refusal_guard: {
        en: "Egypt PDPL Art. 4 (Accuracy & Integrity) & Enterprise Contract Auditability",
        ar: "قانون 151/2020 المادة 4 (دقة وسلامة البيانات) وقابلية التدقيق التعاقدي"
      },
      tax_erp_math_validation: {
        en: "ETA Law No. 206/2020 (14% VAT E-Invoicing UUID, Tax ID & Receipt Math)",
        ar: "قانون الإجراءات الضريبية الموحد 206/2020 (ضريبة 14% ومطابقة UUID الفاتورة الإلكترونية ETA)"
      },
      n8n_audit_hitl: {
        en: "Egypt PDPL Art. 7 (Breach & Processing Records) & CBE Operational Audit Trails",
        ar: "قانون 151/2020 المادة 7 (سجلات المعالجة والإخطار) ومسار التدقيق التشغيلي CBE"
      },
      vendor_code_ownership: {
        en: "Egypt PDPL Art. 5–6 (Processor Accountability & Sovereign Code Custody)",
        ar: "قانون 151/2020 المادتان 5 و6 (مسؤولية معالج البيانات والملكية الكاملة للكود)"
      },
      executive_team_readiness: {
        en: "Egypt PDPL Art. 8 (DPO & Internal Governance Readiness) & Executive Enablement",
        ar: "قانون 151/2020 المادة 8 (مسؤول حماية البيانات وجاهزية الإدارة العليا والفريق التقني)"
      }
    }
  };

  const STACK_LAYERS = [
    {
      num: "LAYER 01",
      tech: "Qdrant / pgvector",
      en: "Hybrid Arabic/English BM25 + dense semantic RRF retrieval with strict Pre-Retrieval ACL partition filters.",
      ar: "بحث هجين باللغتين العربية والإنجليزية (BM25 + متجهات عبر RRF) مع فلاتر صلاحيات مسبقة قبل الاسترجاع."
    },
    {
      num: "LAYER 02",
      tech: "Ollama / vLLM",
      en: "Zero external token leakage: open-weight bilingual models running strictly inside your regional VPC or on-prem GPU node.",
      ar: "صفر تسرب خارجي: تشغيل نماذج مفتوحة الوزن داخل خوادم GPU محلية أو سحابة إقليمية معزولة."
    },
    {
      num: "LAYER 03",
      tech: "FastAPI",
      en: "Security gateway enforcing SSO/JWT RBAC, MENA PII redaction, [doc#id] citation checks, and deterministic VAT/ERP validators.",
      ar: "بوابة أمان تفرض RBAC، تخفي البيانات الشخصية MENA PII، تتحقق من الاستشهادات، وتدقق الضرائب برمجياً."
    },
    {
      num: "LAYER 04",
      tech: "Self-Hosted n8n",
      en: "Dockerized workflow automation connecting WhatsApp, ERP, CRM & Email with SHA-256 JSONL audit logs and HITL approval gates.",
      ar: "محرك أتمتة مستضاف محلياً داخل Docker لربط واتساب والـ ERP مع سجلات تدقيق SHA-256 وبوابات موافقة بشرية."
    },
    {
      num: "LAYER 05",
      tech: "MCP (JSON-RPC 2.0)",
      en: "Guarded enterprise Model Context Protocol servers exposing read-only SQL, ERP lookups, and deterministic compliance checks.",
      ar: "خوادم بروتوكول MCP قياسية لربط الوكلاء بقواعد البيانات والـ ERP بصلاحيات قراءة محكومة وآمنة."
    }
  ];

  const FAQS = [
    {
      qEn: "What regional AI and data protection laws does this GCC & Egypt compliance audit cover?",
      aEn: "The diagnostic maps 8 engineering controls directly to UAE PDPL (Law 45/2021), DIFC Data Protection Law No. 5/2020 & Regulation 10 (AI Systems), ADGM DPR 2021 & UAE FTA 5% VAT; Qatar QDPPL (Law 13/2016) & QFC Data Governance; Saudi SDAIA PDPL, NCA ECC/CCC & ZATCA Phase 2 (15% VAT); and Egypt PDPL (Law 151/2020) & ETA 14% E-Invoicing.",
      qAr: "ما الأطر القانونية الإقليمية التي يغطيها تدقيق الامتثال السيادي للخليج ومصر؟",
      aAr: "يربط التدقيق 8 ضوابط هندسية مباشرة مع: UAE PDPL ولائحة DIFC Reg 10 وADGM وضريبة الإمارات 5% FTA؛ قانون QDPPL القطري 13/2016 وحوكمة QFC؛ نظام سدايا PDPL وضوابط NCA ECC/CCC وZATCA المرحلة الثانية (15%) في السعودية؛ وقانون 151/2020 والفاتورة الإلكترونية 14% ETA في مصر."
    },
    {
      qEn: "Why is Pre-Retrieval RBAC treated as a critical compliance gate in Private Local RAG?",
      aEn: "Prompt-only access instructions can be bypassed via prompt injection. Pre-Retrieval RBAC filters Qdrant or pgvector partitions using verified SSO/Active Directory roles before any document chunks reach the LLM context window — guaranteeing zero cross-department disclosure.",
      qAr: "لماذا تُعد صلاحيات ما قبل الاسترجاع (Pre-Retrieval RBAC) بوابة امتثال حرجة في أنظمة RAG الخاصة؟",
      aAr: "لأن تقييد الصلاحيات عبر الأوامر النصية (Prompts) يمكن تجاوزه بهجمات حقن الأوامر. أما Pre-Retrieval RBAC فتُصفّي فهارس Qdrant/pgvector عبر صلاحيات Active Directory قبل وصول أي نص للنموذج اللغوي، مما يمنع تسرب المستندات بين الإدارات نهائياً."
    },
    {
      qEn: "How is the 0–100 Sovereignty Readiness Score and Risk Tier calculated?",
      aEn: "Each of the 8 controls carries an explicit weight summing to 100 points. Implemented earns 100%, Partial earns 45%, and Missing earns 0%. Achieving Board-Ready requires at least 85/100 with zero missing critical controls (Data Residency, Pre-Retrieval RBAC, MENA PII Vault, and Self-Hosted n8n Audit/HITL).",
      qAr: "كيف يتم احتساب مؤشر الجاهزية السيادية (0–100) وتصنيف المخاطر؟",
      aAr: "يحمل كل ضابط وزناً محدداً بمجموع 100 نقطة (مُطبّق = 100%، جزئي = 45%، غير مُطبّق = 0%). يتطلب تصنيف «جاهز لمجلس الإدارة» تحقيق 85 نقطة فأكثر دون غياب أي ضابط حرج (توطين البيانات، RBAC، خزنة PII، وسجلات n8n/HITL)."
    },
    {
      qEn: "Why should VAT and ERP calculations run deterministically outside the LLM?",
      aEn: "Large language models are probabilistic and should never perform authoritative tax math. Deterministic Python/FastAPI and read-only MCP SQL validators enforce exact 5% UAE FTA, 15% Saudi ZATCA Phase 2 UBL 2.1 XML/QR, and 14% Egypt ETA e-invoicing arithmetic before ERP posting.",
      qAr: "لماذا يجب تنفيذ حسابات الضرائب ومطابقة الـ ERP برمجياً خارج النموذج اللغوي؟",
      aAr: "لأن النماذج اللغوية احتمالية بطبيعتها ولا يصح الاعتماد عليها في الحسابات المالية الملزمة. تقوم مدققات FastAPI وMCP الحتمية بمراجعة نسب الضريبة (5% FTA / 15% ZATCA / 14% ETA) وتوقيعات XML/UUID بدقة 100% قبل الترحيل للـ ERP."
    },
    {
      qEn: "What is the recommended Sovereign Reference Stack for zero vendor lock-in?",
      aEn: "Learn AI Academy recommends an open, 100% client-owned architecture: Qdrant/pgvector for hybrid Arabic/English RRF retrieval, Ollama/vLLM for local GPU inference, FastAPI for Pre-Retrieval RBAC and MENA PII masking, Self-Hosted n8n for auditable HITL automation, and MCP servers for guarded ERP/SQL tools.",
      qAr: "ما البنية المرجعية السيادية الموصى بها لتجنب احتكار الموردين؟",
      aAr: "توصي Learn AI Academy بمكدس مفتوح ومملوك بالكامل للشركة: Qdrant/pgvector للبحث الهجين، Ollama/vLLM للتشغيل المحلي، FastAPI لصلاحيات RBAC وخزنة PII، وn8n المستضاف محلياً للأتمتة وبوابات HITL، وخوادم MCP للربط الآمن مع الـ ERP."
    }
  ];

  const PRESETS = {
    pilot: {
      data_residency_vpc: "missing",
      pre_retrieval_rbac: "missing",
      mena_pii_vault: "missing",
      citation_refusal_guard: "partial",
      tax_erp_math_validation: "missing",
      n8n_audit_hitl: "missing",
      vendor_code_ownership: "partial",
      executive_team_readiness: "partial"
    },
    hybrid: {
      data_residency_vpc: "implemented",
      pre_retrieval_rbac: "partial",
      mena_pii_vault: "partial",
      citation_refusal_guard: "implemented",
      tax_erp_math_validation: "implemented",
      n8n_audit_hitl: "partial",
      vendor_code_ownership: "implemented",
      executive_team_readiness: "partial"
    },
    sovereign: {
      data_residency_vpc: "implemented",
      pre_retrieval_rbac: "implemented",
      mena_pii_vault: "implemented",
      citation_refusal_guard: "implemented",
      tax_erp_math_validation: "implemented",
      n8n_audit_hitl: "implemented",
      vendor_code_ownership: "implemented",
      executive_team_readiness: "implemented"
    }
  };

  const I18N = {
    en: {
      brandSub: "GCC Sovereign AI Compliance Audit (2026)",
      navDiagnostic: "1. 8-Check Audit",
      navGaps: "2. Gap Plan & Stack",
      navMemo: "3. Boardroom Memo",
      navAdvisory: "4. Advisory & FAQ",
      navCta: "Executive Review",
      heroBadge1: "2026 C-Suite & CISO Diagnostic",
      heroBadge2: "UAE • Qatar • Saudi Arabia • Egypt",
      heroTitle: "GCC & Egypt Sovereign AI Compliance & Private Local RAG Readiness Audit",
      heroLead: "Benchmark your enterprise AI deployment against 8 concrete engineering controls mapped to UAE PDPL / DIFC Reg 10 / ADGM, Qatar QDPPL / QFC, Saudi SDAIA PDPL / NCA ECC / ZATCA 15%, and Egypt PDPL 151/2020 / ETA 14%. Export a ready-to-sign Boardroom Compliance Memo in 1 click.",
      heroFounder: "Eng. Ibrahim Elghazaly — AI Solutions Lead @ ELARABY Group | Founder @ Learn AI Academy",
      heroStackPill: "Qdrant/pgvector + Ollama/vLLM + FastAPI + Self-Hosted n8n + MCP",
      docEnKicker: "EXECUTIVE PROPOSAL (EN GCC 2026)",
      docEnTitle: "Sovereign Private RAG & Executive AI Proposal (PDF)",
      docOpen: "Open PDF Brief →",
      docRoiKicker: "COMPANION CFO TOOL",
      docRoiTitle: "GCC & Egypt Executive AI ROI Calculator",
      docRoiAction: "Model Payback in AED / QAR / SAR / EGP →",
      jurUaeName: "United Arab Emirates",
      jurUaeHubs: "Dubai DIFC • Abu Dhabi ADGM • Hub71",
      jurQatarName: "State of Qatar",
      jurQatarHubs: "Doha • Lusail • QFC • QSTP",
      jurSaudiName: "Saudi Arabia",
      jurSaudiHubs: "Riyadh KAFD • Jeddah • Al Khobar",
      jurEgyptName: "Egypt",
      jurEgyptHubs: "New Cairo • Fifth Settlement • Sheikh Zayed",
      sec1Tag: "01 • 8-CONTROL EXECUTIVE DIAGNOSTIC",
      sec1Title: "Score Your Sovereign AI & Private Local RAG Posture",
      sec1Desc: "Rate each of the 8 production controls below as Implemented, Partial, or Missing. Clauses and remediation guidance automatically update for your selected jurisdiction.",
      presetLabel: "Load Scenario:",
      presetPilot: "Unaudited Pilot",
      presetHybrid: "Hybrid Enterprise",
      presetSovereign: "Sovereign Production",
      gaugeKicker: "SOVEREIGNTY SCORE",
      lblImplemented: "Implemented",
      lblPartial: "Partial",
      lblMissing: "Missing",
      btnCopyMemo: "Copy Boardroom Compliance Memo",
      btnJumpGaps: "Inspect Law-Mapped Remediation Plan ↓",
      scopeTag: "ACTIVE REGULATORY SCOPE",
      sec2Tag: "02 • LAW-MAPPED REMEDIATION & ARCHITECTURE",
      sec2Title: "Prioritized Gap Remediation Checklist",
      sec2Desc: "Every missing or partial control is prioritized by regulatory blast radius (P0 CRITICAL → P1 HIGH → P2 STRATEGIC) and mapped directly to regional statutory clauses.",
      stackTag: "RECOMMENDED SOVEREIGN REFERENCE STACK",
      stackTitle: "Zero-Leakage Private Local RAG & Agentic Architecture",
      sec3Tag: "03 • ONE-CLICK EXECUTIVE HANDOFF",
      sec3Title: "Boardroom Compliance Memo Generator",
      sec3Desc: "Customize your organization and executive sponsor, then copy or export a structured compliance brief ready for Board, CISO, DPO, and Legal review.",
      lblOrg: "Organization / Group Name",
      lblSponsor: "Executive Sponsor",
      lblMemoLang: "Memo Output Language",
      mlBoth: "EN + AR",
      btnDownloadMemo: "Download .md Report",
      btnPrintMemo: "Print / Save PDF",
      btnWhatsappMemo: "Review Audit on WhatsApp (+20 109 803 0332)",
      sec4Tag: "04 • SOVEREIGN DELIVERY & EXECUTIVE ENABLEMENT",
      sec4Title: "Move from Compliance Audit to Production Private Local RAG",
      sec4Desc: "Led directly by Eng. Ibrahim Elghazaly (AI Solutions Lead @ ELARABY Group | Founder @ Learn AI Academy) — delivering Done-For-You Sovereign Private Local RAG systems and private 1-on-1 Executive AI Coaching across Dubai, Abu Dhabi, Doha, Riyadh, and New Cairo.",
      eco1Kicker: "DONE-FOR-YOU ARCHITECTURE",
      eco1Title: "Private Local RAG for GCC Enterprise",
      eco1Desc: "Zero-leakage Qdrant/pgvector + Ollama/vLLM + FastAPI + Self-Hosted n8n + MCP engineered with 100% client code ownership.",
      eco1Link: "Explore Private RAG Architecture →",
      eco2Kicker: "C-SUITE & LEADERSHIP ENABLEMENT",
      eco2Title: "Executive 1-on-1 AI Coaching (GCC)",
      eco2Desc: "Private live executive sessions for CEOs, CFOs, Founders, CISOs, and IT/HR Directors to govern and ship sovereign AI workflows.",
      eco2Link: "Explore Executive Coaching →",
      eco3Kicker: "COMPANION LIVE TOOL",
      eco3Title: "GCC & Egypt Executive AI ROI Calculator",
      eco3Desc: "Quantify payback weeks, local currency savings (AED / QAR / SAR / EGP), and GPU vs Cloud operating costs before board approval.",
      eco3Link: "Launch Live ROI Calculator →",
      eco4Kicker: "BOARDROOM BRIEF (ENGLISH PDF)",
      eco4Title: "Executive Proposal — EN GCC (2026)",
      eco4Desc: "Downloadable board-ready proposal covering Private Local RAG delivery, governance controls, and leadership enablement.",
      eco4Link: "Open EN GCC Proposal PDF →",
      eco5Kicker: "REGIONAL BRIEF (GCC & EGYPT PDF)",
      eco5Title: "Executive Proposal — GCC & Egypt (2026)",
      eco5Desc: "Comprehensive regional executive dossier covering UAE, Qatar, Saudi Arabia, and New Cairo enterprise AI systems.",
      eco5Link: "Open GCC & Egypt Proposal PDF →",
      eco6Kicker: "OPEN-SOURCE ENGINE (MIT)",
      eco6Title: "Inspect Python FastAPI Engine & Pytest CI",
      eco6Desc: "Audit the deterministic compliance scoring engine, FastAPI OpenAPI server, automated Pytest suite, and Cloudflare Worker code.",
      ctaTitle: "Need a Confidential CISO & Board Architecture Walkthrough?",
      ctaDesc: "Direct WhatsApp advisory line with Eng. Ibrahim Elghazaly for private sovereign RAG scoping or executive 1-on-1 enablement: +20 109 803 0332",
      ctaWhatsapp: "WhatsApp: +20 109 803 0332",
      ctaRag: "Private Local RAG Blueprint",
      sec5Tag: "05 • EXECUTIVE GOVERNANCE FAQ",
      sec5Title: "Key Questions for Boards, CISOs & General Counsel",
      footerCred: "Eng. Ibrahim Elghazaly — AI Solutions Lead @ ELARABY Group | Founder @ Learn AI Academy",
      footRag: "Private Local RAG",
      footCoach: "Executive Coaching",
      footRoi: "ROI Calculator",
      stImplemented: "Implemented",
      stPartial: "Partial",
      stMissing: "Missing",
      criticalGateBadge: "CRITICAL GATE",
      ptsLabel: "pts",
      clausePrefix: "Mapped Clause:",
      ownerPrefix: "Owner:",
      openGapsSingular: "1 Open Gap",
      openGapsPlural: "{n} Open Gaps",
      zeroGapsBadge: "0 Open Gaps — Board-Ready",
      copiedToast: "Boardroom Compliance Memo copied to clipboard.",
      boardReadyBannerTitle: "All 8 Sovereign AI Engineering Controls Implemented",
      boardReadyBannerBody: "Zero remediation blockers detected for this jurisdiction. Export the Boardroom Compliance Memo below for CISO & General Counsel sign-off.",
      criticalAlertText: "Critical Control Gate Triggered: {n} mandatory sovereign control(s) missing — Board-Ready sign-off is blocked until remediated.",
      authoritiesPrefix: "Regulators:"
    },
    ar: {
      brandSub: "تدقيق الامتثال السيادي للذكاء الاصطناعي (2026)",
      navDiagnostic: "1. التدقيق الثماني",
      navGaps: "2. خطة الفجوات والبنية",
      navMemo: "3. مذكرة مجلس الإدارة",
      navAdvisory: "4. الاستشارات والأسئلة",
      navCta: "مراجعة تنفيذية",
      heroBadge1: "أداة تشخيص تنفيذية للقيادات وCISO لعام 2026",
      heroBadge2: "الإمارات • قطر • السعودية • مصر",
      heroTitle: "تدقيق الامتثال السيادي للذكاء الاصطناعي وجاهزية RAG المحلي الخاص (الخليج ومصر)",
      heroLead: "قيّم منظومة الذكاء الاصطناعي في مؤسستك عبر 8 ضوابط هندسية عملية مرتبطة بتشريعات الإمارات (PDPL / DIFC Reg 10 / ADGM)، قطر (QDPPL / QFC)، السعودية (سدايا / NCA ECC / ZATCA 15%)، ومصر (قانون 151/2020 / ETA 14%)، وانسخ مذكرة مجلس الإدارة بضغطة واحدة.",
      heroFounder: "م. إبراهيم الغزالي — AI Solutions Lead @ ELARABY Group | مؤسس Learn AI Academy",
      heroStackPill: "Qdrant/pgvector + Ollama/vLLM + FastAPI + Self-Hosted n8n + MCP",
      docEnKicker: "المقترح التنفيذي (EN GCC 2026)",
      docEnTitle: "المقترح التنفيذي لأنظمة RAG السيادية والقيادات (PDF)",
      docOpen: "فتح الملف التنفيذي ←",
      docRoiKicker: "أداة مرافقة للمدير المالي CFO",
      docRoiTitle: "حاسبة العائد الاستثماري التنفيذي للذكاء الاصطناعي",
      docRoiAction: "احسب العائد بالدرهم والريال والجنيه ←",
      jurUaeName: "الإمارات العربية المتحدة",
      jurUaeHubs: "دبي DIFC • أبوظبي ADGM • Hub71",
      jurQatarName: "دولة قطر",
      jurQatarHubs: "الدوحة • لوسيل • QFC • QSTP",
      jurSaudiName: "المملكة العربية السعودية",
      jurSaudiHubs: "الرياض KAFD • جدة • الخبر",
      jurEgyptName: "جمهورية مصر العربية",
      jurEgyptHubs: "القاهرة الجديدة • التجمع الخامس • الشيخ زايد",
      sec1Tag: "01 • التشخيص التنفيذي للضوابط الثمانية",
      sec1Title: "قيّم جاهزية الامتثال السيادي وبنية RAG المحلي الخاص",
      sec1Desc: "حدد حالة كل ضابط من الضوابط الهندسية الثمانية (مُطبّق / جزئي / غير مُطبّق)، وستتحدث البنود القانونية وخطة المعالجة تلقائياً وفق الدولة المختارة.",
      presetLabel: "سيناريو جاهز:",
      presetPilot: "تجربة غير مدقّقة",
      presetHybrid: "مؤسسة هجينة",
      presetSovereign: "إنتاج سيادي كامل",
      gaugeKicker: "مؤشر الجاهزية السيادية",
      lblImplemented: "مُطبّق",
      lblPartial: "جزئي",
      lblMissing: "غير مُطبّق",
      btnCopyMemo: "نسخ مذكرة الامتثال لمجلس الإدارة",
      btnJumpGaps: "عرض خطة معالجة الفجوات المرتبطة بالقوانين ↓",
      scopeTag: "النطاق التنظيمي النشط",
      sec2Tag: "02 • معالجة الفجوات والمكدس السيادي",
      sec2Title: "قائمة معالجة الفجوات المرتبة حسب الأولوية القانونية",
      sec2Desc: "يُرتّب كل ضابط ناقص أو جزئي حسب خطورة التعرض التنظيمي (P0 CRITICAL → P1 HIGH → P2 STRATEGIC) مع البند القانوني الدقيق والحل الهندسي.",
      stackTag: "المكدس المرجعي السيادي الموصى به",
      stackTitle: "معمارية RAG المحلي الخاص صفر تسرب والأتمتة المحكومة",
      sec3Tag: "03 • تصدير تنفيذي بضغطة واحدة",
      sec3Title: "مولّد مذكرة الامتثال لمجلس الإدارة (عربي / إنجليزي)",
      sec3Desc: "خصص اسم المؤسسة والراعي التنفيذي، ثم انسخ أو حمّل مذكرة الامتثال الجاهزة للعرض على مجلس الإدارة ومدير أمن المعلومات والمستشار القانوني.",
      lblOrg: "اسم المؤسسة أو المجموعة",
      lblSponsor: "الراعي التنفيذي للمبادرة",
      lblMemoLang: "لغة المذكرة",
      mlBoth: "EN + العربية",
      btnDownloadMemo: "تحميل تقرير .md",
      btnPrintMemo: "طباعة / حفظ PDF",
      btnWhatsappMemo: "مراجعة التدقيق عبر واتساب (+20 109 803 0332)",
      sec4Tag: "04 • التنفيذ السيادي والتمكين التنفيذي",
      sec4Title: "انتقل من تدقيق الامتثال إلى تشغيل RAG محلي خاص في الإنتاج",
      sec4Desc: "بقيادة مباشرة من م. إبراهيم الغزالي (AI Solutions Lead @ ELARABY Group | مؤسس Learn AI Academy) — لتنفيذ أنظمة RAG المحلية الخاصة للشركات والتدريب التنفيذي الفردي 1-on-1 في دبي وأبوظبي والدوحة والرياض والقاهرة الجديدة.",
      eco1Kicker: "بناء أنظمة جاهزة للشركات",
      eco1Title: "معمارية RAG المحلي الخاص لشركات الخليج ومصر",
      eco1Desc: "منظومة Qdrant/pgvector + Ollama/vLLM + FastAPI + Self-Hosted n8n + MCP مع صفر تسرب للبيانات وملكية 100% للكود.",
      eco1Link: "استكشف معمارية RAG الخاص ←",
      eco2Kicker: "تمكين القيادات التنفيذية",
      eco2Title: "التدريب التنفيذي الفردي 1-on-1 (GCC)",
      eco2Desc: "جلسات فردية مباشرة للرؤساء التنفيذيين والمديرين الماليين ومؤسسي الشركات وقادة التقنية لحوكمة وتنفيذ أنظمة الذكاء الاصطناعي السيادية.",
      eco2Link: "استكشف التدريب التنفيذي ←",
      eco3Kicker: "أداة مالية مرافقة",
      eco3Title: "حاسبة العائد الاستثماري التنفيذي للذكاء الاصطناعي",
      eco3Desc: "احسب فترة الاسترداد والوفورات بالعملة المحلية (AED / QAR / SAR / EGP) وقارن تكلفة التشغيل المحلي مقابل السحابة.",
      eco3Link: "افتح حاسبة العائد الاستثماري ←",
      eco4Kicker: "ملف تعريفي لمجلس الإدارة (EN PDF)",
      eco4Title: "المقترح التنفيذي — الخليج بالإنجليزية (2026)",
      eco4Desc: "وثيقة تنفيذية جاهزة لمجالس الإدارات تغطي أنظمة RAG المحلية الخاصة وضوابط الامتثال والتمكين القيادي.",
      eco4Link: "فتح المقترح بالإنجليزية PDF ←",
      eco5Kicker: "ملف إقليمي (الخليج ومصر PDF)",
      eco5Title: "المقترح التنفيذي — الخليج ومصر (2026)",
      eco5Desc: "ملف تنفيذي شامل للشركات الكبرى في الإمارات وقطر والسعودية والقاهرة الجديدة.",
      eco5Link: "فتح مقترح الخليج ومصر PDF ←",
      eco6Kicker: "كود مفتوح المصدر (MIT)",
      eco6Title: "تصفح محرك Python FastAPI واختبارات Pytest CI",
      eco6Desc: "راجع محرك حساب الامتثال الحتمي وخادم FastAPI ومجموعة اختبارات Pytest وكود Cloudflare Worker المفتوح.",
      ctaTitle: "هل تحتاج مراجعة معمارية سرية مع فريق أمن المعلومات ومجلس الإدارة؟",
      ctaDesc: "تواصل مباشرة عبر واتساب مع م. إبراهيم الغزالي لمراجعة نتائج التدقيق أو تخطيط منظومة RAG السيادية: +20 109 803 0332",
      ctaWhatsapp: "واتساب مباشر: +20 109 803 0332",
      ctaRag: "مخطط RAG المحلي الخاص",
      sec5Tag: "05 • أسئلة تنفيذية شائعة حول الحوكمة",
      sec5Title: "أسئلة محورية لمجالس الإدارات ومديري أمن المعلومات والشؤون القانونية",
      footerCred: "م. إبراهيم الغزالي — AI Solutions Lead @ ELARABY Group | مؤسس Learn AI Academy",
      footRag: "أنظمة RAG المحلية",
      footCoach: "التدريب التنفيذي 1-on-1",
      footRoi: "حاسبة العائد ROI",
      stImplemented: "مُطبّق",
      stPartial: "جزئي",
      stMissing: "غير مُطبّق",
      criticalGateBadge: "بوابة حرجة",
      ptsLabel: "نقطة",
      clausePrefix: "المرجع القانوني:",
      ownerPrefix: "المسؤول:",
      openGapsSingular: "فجوة واحدة مفتوحة",
      openGapsPlural: "{n} فجوات مفتوحة",
      zeroGapsBadge: "0 فجوات — جاهز لمجلس الإدارة",
      copiedToast: "تم نسخ مذكرة الامتثال لمجلس الإدارة بنجاح.",
      boardReadyBannerTitle: "جميع الضوابط الهندسية السيادية الثمانية مُطبّقة بالكامل",
      boardReadyBannerBody: "لا توجد عوائق تنظيمية مفتوحة في هذا النطاق. يمكنك نسخ أو تصدير مذكرة مجلس الإدارة أدناه للاعتماد الرسمي.",
      criticalAlertText: "تنبيه بوابة حرجة: يوجد {n} ضابط سيادي إلزامي غير مُطبّق — يُعلّق اعتماد الجاهزية الكاملة حتى استكماله.",
      authoritiesPrefix: "الجهات التنظيمية:"
    }
  };

  const state = {
    lang: "en",
    jurisdiction: "uae",
    memoLang: "bilingual",
    controls: { ...PRESETS.hybrid },
    orgName: "GCC Enterprise AI Governance Committee",
    sponsor: "CEO, CISO & General Counsel"
  };

  function evaluateAudit() {
    const jur = JURISDICTIONS[state.jurisdiction];
    const clauseMap = CLAUSES[state.jurisdiction];
    let rawScore = 0;
    let implementedCount = 0;
    let partialCount = 0;
    let missingCount = 0;
    const missingCritical = [];
    const gaps = [];

    for (const ctrl of CONTROLS) {
      const status = state.controls[ctrl.id] || "missing";
      const earned = Math.round(ctrl.weight * STATUS_MULTIPLIERS[status] * 100) / 100;
      const lost = Math.round((ctrl.weight - earned) * 100) / 100;
      rawScore += earned;

      if (status === "implemented") implementedCount += 1;
      else if (status === "partial") partialCount += 1;
      else {
        missingCount += 1;
        if (ctrl.critical) missingCritical.push(ctrl.id);
      }

      if (status !== "implemented") {
        let priority = "P2 STRATEGIC";
        if (ctrl.critical && status === "missing") priority = "P0 CRITICAL";
        else if ((!ctrl.critical && status === "missing") || (ctrl.critical && status === "partial")) {
          priority = "P1 HIGH";
        }

        gaps.push({
          id: ctrl.id,
          priority,
          status,
          lost,
          ownerEn: ctrl.ownerEn,
          ownerAr: ctrl.ownerAr,
          titleEn: ctrl.titleEn,
          titleAr: ctrl.titleAr,
          clauseEn: clauseMap[ctrl.id].en,
          clauseAr: clauseMap[ctrl.id].ar,
          actionEn: ctrl.remEn,
          actionAr: ctrl.remAr,
          stack: ctrl.stack
        });
      }
    }

    const score = Math.round(Math.max(0, Math.min(100, rawScore)));
    const severeGate =
      (state.controls.data_residency_vpc === "missing" && state.controls.pre_retrieval_rbac === "missing") ||
      (missingCritical.length >= 2 && score < 65);

    let riskTierEn = "Conditional — Gaps Detected";
    let riskTierAr = "مشروط — توجد فجوات تنظيمية";
    let riskCode = "conditional";
    let summaryEn = `Foundational AI controls exist for ${jur.nameEn}, but specific engineering or governance gaps remain before unrestricted enterprise-wide deployment.`;
    let summaryAr = `تتوفر ضوابط تأسيسية في ${jur.nameAr}، لكن لا تزال هناك فجوات هندسية أو تنظيمية محددة تتطلب المعالجة قبل التوسع المؤسسي الكامل.`;

    if (score >= 85 && missingCritical.length === 0) {
      riskTierEn = "Board-Ready";
      riskTierAr = "جاهز لمجلس الإدارة";
      riskCode = "board_ready";
      summaryEn = `Strong sovereign posture for ${jur.nameEn}: all critical security, residency, and audit gates are satisfied. Proceed to production sign-off and continuous CI evaluation.`;
      summaryAr = `جاهزية سيادية قوية في ${jur.nameAr}: جميع ضوابط توطين البيانات والصلاحيات والتدقيق الحرجة مُفعّلة. المنظومة جاهزة لاعتماد مجلس الإدارة والتشغيل الإنتاجي.`;
    } else if (score < 55 || severeGate) {
      riskTierEn = "High Regulatory Exposure";
      riskTierAr = "تعرض تنظيمي مرتفع";
      riskCode = "high_exposure";
      summaryEn = `Material regulatory and leakage risk under ${jur.nameEn} laws: halt unguarded production rollout and remediate all P0 CRITICAL residency, RBAC, PII, and audit controls first.`;
      summaryAr = `مخاطر تنظيمية وتسرب بيانات مرتفعة وفق تشريعات ${jur.nameAr}: يجب إيقاف الإطلاق غير المحكوم ومعالجة فجوات الأولوية القصوى (P0 CRITICAL) في التوطين وRBAC وإخفاء PII فوراً.`;
    }

    gaps.sort((a, b) => {
      const pDiff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      return pDiff !== 0 ? pDiff : b.lost - a.lost;
    });

    return {
      jur,
      score,
      riskTierEn,
      riskTierAr,
      riskCode,
      summaryEn,
      summaryAr,
      implementedCount,
      partialCount,
      missingCount,
      missingCritical,
      gaps
    };
  }

  function buildMemo(audit) {
    const today = new Date().toISOString().slice(0, 10);
    const org = (state.orgName || "GCC Enterprise AI Governance Committee").trim();
    const sponsor = (state.sponsor || "CEO, CISO & General Counsel").trim();

    const lawsEn = audit.jur.lawsEn.map((l) => `- ${l}`).join("\n");
    const lawsAr = audit.jur.lawsAr.map((l) => `- ${l}`).join("\n");

    const gapsEn = audit.gaps.length
      ? audit.gaps
          .map(
            (g) =>
              `- **[${g.priority} | ${g.ownerEn}] ${g.titleEn}** (Clause: ${g.clauseEn}) — ${g.actionEn}`
          )
          .join("\n")
      : "- All 8 sovereign engineering and governance controls are fully implemented. Maintain quarterly Pytest RBAC/PII verification.";

    const gapsAr = audit.gaps.length
      ? audit.gaps
          .map(
            (g) =>
              `- **[${g.priority} | ${g.ownerAr}] ${g.titleAr}** (المرجع القانوني: ${g.clauseAr}) — ${g.actionAr}`
          )
          .join("\n")
      : "- جميع الضوابط الهندسية والحوكمية الثمانية مُطبّقة بالكامل. يُوصى بالاستمرار في اختبارات Pytest الدورية لـ RBAC وPII.";

    const enMemo = [
      "# Boardroom Sovereign AI Compliance & Private Local RAG Readiness Memo",
      "",
      `**Prepared For:** ${sponsor} — ${org}`,
      `**Jurisdiction:** ${audit.jur.nameEn}`,
      `**Regulatory Authorities:** ${audit.jur.authoritiesEn}`,
      `**Audit Date:** ${today}`,
      "",
      "---",
      "",
      "## 1. Executive Audit Verdict",
      `- **Sovereignty Readiness Score:** ${audit.score}/100`,
      `- **Risk Tier:** ${audit.riskTierEn}`,
      `- **Control Breakdown:** ${audit.implementedCount} Implemented | ${audit.partialCount} Partial | ${audit.missingCount} Missing`,
      `- **Assessment:** ${audit.summaryEn}`,
      "",
      "## 2. Applicable Regional Laws & Tax Frameworks",
      lawsEn,
      `- **Tax / Financial Validation Mandate:** ${audit.jur.vatFullEn}`,
      "",
      "## 3. Prioritized Gap Remediation Checklist",
      gapsEn,
      "",
      "## 4. Recommended Sovereign Reference Stack",
      `- **Core Stack:** \`${STACK_SUMMARY}\``,
      `- **${audit.jur.topologyEn}**`,
      "",
      "---",
      "**Executive Advisory & Sovereign Private Local RAG Engineering:**",
      "Learn AI Academy — Eng. Ibrahim Elghazaly (AI Solutions Lead @ ELARABY Group | Founder @ Learn AI Academy)",
      `- Private Local RAG Architecture (GCC & Egypt): ${LINKS.privateRag}`,
      `- Executive 1-on-1 AI Coaching (GCC): ${LINKS.executiveCoaching}`,
      `- GCC Executive AI ROI Calculator: ${LINKS.roiAdvisor}`,
      `- Executive Proposal (EN GCC 2026 PDF): ${LINKS.proposalEnPdf}`,
      `- Executive Proposal (GCC & Egypt 2026 PDF): ${LINKS.proposalGccEgyptPdf}`,
      `- Direct Executive WhatsApp: ${LINKS.whatsappDisplay} (${LINKS.whatsappUrl})`
    ].join("\n");

    const arMemo = [
      "# مذكرة مجلس الإدارة: تدقيق الامتثال السيادي وجاهزية RAG المحلي الخاص (2026)",
      "",
      `**مُعدّة إلى:** ${sponsor} — ${org}`,
      `**النطاق التنظيمي:** ${audit.jur.nameAr}`,
      `**الجهات التنظيمية:** ${audit.jur.authoritiesAr}`,
      `**تاريخ التدقيق:** ${today}`,
      "",
      "---",
      "",
      "## ١. النتيجة التنفيذية للتدقيق السيادي",
      `- **مؤشر الجاهزية السيادية:** ${audit.score}/100`,
      `- **تصنيف المخاطر:** ${audit.riskTierAr} (${audit.riskTierEn})`,
      `- **ملخص الضوابط الثمانية:** ${audit.implementedCount} مُطبّق | ${audit.partialCount} جزئي | ${audit.missingCount} غير مُطبّق`,
      `- **التوصية التنفيذية:** ${audit.summaryAr}`,
      "",
      "## ٢. الأطر القانونية والضريبية المعمول بها",
      lawsAr,
      `- **ضوابط الضرائب والتدقيق المالي:** ${audit.jur.vatFullAr}`,
      "",
      "## ٣. خطة معالجة الفجوات المرتبة حسب الأولوية",
      gapsAr,
      "",
      "## ٤. البنية السيادية المرجعية الموصى بها",
      `- **المكدس المرجعي:** \`${STACK_SUMMARY}\``,
      `- **${audit.jur.topologyAr}**`,
      "",
      "---",
      "**الاستشارات التنفيذية وبناء أنظمة RAG المحلية الخاصة للشركات:**",
      "Learn AI Academy — م. إبراهيم الغزالي (AI Solutions Lead @ ELARABY Group | Founder @ Learn AI Academy)",
      `- معمارية RAG المحلي الخاص للشركات: ${LINKS.privateRag}`,
      `- التدريب التنفيذي الفردي 1-on-1 للقيادات: ${LINKS.executiveCoaching}`,
      `- حاسبة العائد الاستثماري التنفيذي للذكاء الاصطناعي: ${LINKS.roiAdvisor}`,
      `- المقترح التنفيذي (EN GCC PDF): ${LINKS.proposalEnPdf}`,
      `- المقترح التنفيذي (الخليج ومصر PDF): ${LINKS.proposalGccEgyptPdf}`,
      `- تواصل مباشر عبر واتساب: ${LINKS.whatsappDisplay} (${LINKS.whatsappUrl})`
    ].join("\n");

    if (state.memoLang === "en") return enMemo;
    if (state.memoLang === "ar") return arMemo;
    return `${enMemo}\n\n================================================================\n\n${arMemo}`;
  }

  function applyStaticTranslations() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === state.lang);
    });
  }

  function renderControls() {
    const container = document.getElementById("controls-list");
    const dict = I18N[state.lang];
    const clauseMap = CLAUSES[state.jurisdiction];
    const isAr = state.lang === "ar";

    container.innerHTML = CONTROLS.map((ctrl) => {
      const st = state.controls[ctrl.id] || "missing";
      const title = isAr ? ctrl.titleAr : ctrl.titleEn;
      const desc = isAr ? ctrl.descAr : ctrl.descEn;
      const owner = isAr ? ctrl.ownerAr : ctrl.ownerEn;
      const clause = isAr ? clauseMap[ctrl.id].ar : clauseMap[ctrl.id].en;

      return `
        <article class="control-card status-${st}" data-control-id="${ctrl.id}">
          <div class="control-top">
            <div class="control-title-group">
              <span class="control-num">${ctrl.order}</span>
              <h3 class="control-title">${escapeHtml(title)}</h3>
            </div>
            <div class="control-badges">
              ${ctrl.critical ? `<span class="badge-critical">${escapeHtml(dict.criticalGateBadge)}</span>` : ""}
              <span class="badge-weight">${ctrl.weight} ${escapeHtml(dict.ptsLabel)}</span>
            </div>
          </div>
          <p class="control-desc">${escapeHtml(desc)}</p>
          <div class="control-clause">
            <strong>${escapeHtml(dict.clausePrefix)}</strong>
            <span>${escapeHtml(clause)}</span>
          </div>
          <div class="control-footer">
            <span class="control-owner">${escapeHtml(dict.ownerPrefix)} ${escapeHtml(owner)}</span>
            <div class="status-pills" role="group" aria-label="${escapeHtml(title)}">
              <button type="button" class="status-btn ${st === "implemented" ? "active-implemented" : ""}" data-cid="${ctrl.id}" data-status="implemented">${escapeHtml(dict.stImplemented)}</button>
              <button type="button" class="status-btn ${st === "partial" ? "active-partial" : ""}" data-cid="${ctrl.id}" data-status="partial">${escapeHtml(dict.stPartial)}</button>
              <button type="button" class="status-btn ${st === "missing" ? "active-missing" : ""}" data-cid="${ctrl.id}" data-status="missing">${escapeHtml(dict.stMissing)}</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderScorecard(audit) {
    const dict = I18N[state.lang];
    const isAr = state.lang === "ar";

    document.getElementById("score-jur-pill").textContent = isAr ? audit.jur.pillAr : audit.jur.pillEn;

    const tierBadge = document.getElementById("score-tier-badge");
    tierBadge.textContent = isAr ? audit.riskTierAr : audit.riskTierEn;
    tierBadge.className = `score-tier-badge tier-${audit.riskCode}`;

    document.getElementById("score-number").textContent = String(audit.score);
    document.getElementById("score-summary").textContent = isAr ? audit.summaryAr : audit.summaryEn;

    document.getElementById("count-implemented").textContent = String(audit.implementedCount);
    document.getElementById("count-partial").textContent = String(audit.partialCount);
    document.getElementById("count-missing").textContent = String(audit.missingCount);

    // SVG gauge ring math (r=74 -> circumference ≈ 465)
    const circumference = 2 * Math.PI * 74;
    const offset = circumference * (1 - audit.score / 100);
    const gaugeEl = document.getElementById("gauge-progress");
    gaugeEl.style.strokeDasharray = String(circumference);
    gaugeEl.style.strokeDashoffset = String(offset);
    if (audit.riskCode === "board_ready") gaugeEl.style.stroke = "#1BD979";
    else if (audit.riskCode === "conditional") gaugeEl.style.stroke = "#D4AF37";
    else gaugeEl.style.stroke = "#EF4444";

    const alertEl = document.getElementById("critical-gate-alert");
    if (audit.missingCritical.length > 0) {
      alertEl.hidden = false;
      alertEl.textContent = dict.criticalAlertText.replace("{n}", String(audit.missingCritical.length));
    } else {
      alertEl.hidden = true;
    }

    // Active Regulatory Scope Card
    document.getElementById("scope-vat-pill").textContent = isAr ? audit.jur.vatAr : audit.jur.vatEn;
    document.getElementById("scope-jur-title").textContent = isAr ? audit.jur.nameAr : audit.jur.nameEn;
    const laws = isAr ? audit.jur.lawsAr : audit.jur.lawsEn;
    document.getElementById("scope-laws-list").innerHTML = laws
      .map((law) => `<li>${escapeHtml(law)}</li>`)
      .join("");
    document.getElementById("scope-authorities").textContent =
      `${dict.authoritiesPrefix} ${isAr ? audit.jur.authoritiesAr : audit.jur.authoritiesEn}`;
  }

  function renderGapsAndStack(audit) {
    const dict = I18N[state.lang];
    const isAr = state.lang === "ar";
    const gapsCountBadge = document.getElementById("gaps-count-badge");
    const gapsContainer = document.getElementById("gaps-container");

    if (audit.gaps.length === 0) {
      gapsCountBadge.textContent = dict.zeroGapsBadge;
      gapsContainer.innerHTML = `
        <div class="board-ready-banner">
          <div>
            <h3>✓ ${escapeHtml(dict.boardReadyBannerTitle)}</h3>
            <p>${escapeHtml(dict.boardReadyBannerBody)}</p>
          </div>
          <a href="#memo-section" class="btn-emerald">${escapeHtml(dict.btnCopyMemo)}</a>
        </div>
      `;
    } else {
      gapsCountBadge.textContent =
        audit.gaps.length === 1
          ? dict.openGapsSingular
          : dict.openGapsPlural.replace("{n}", String(audit.gaps.length));

      gapsContainer.innerHTML = audit.gaps
        .map((gap) => {
          const prioCls =
            gap.priority === "P0 CRITICAL" ? "p0" : gap.priority === "P1 HIGH" ? "p1" : "p2";
          return `
            <article class="gap-card gap-${prioCls}">
              <div class="gap-head">
                <span class="gap-prio prio-${prioCls}">${escapeHtml(gap.priority)}</span>
                <span class="gap-pts">-${gap.lost} ${escapeHtml(dict.ptsLabel)}</span>
              </div>
              <h3>${escapeHtml(isAr ? gap.titleAr : gap.titleEn)}</h3>
              <div class="gap-clause">${escapeHtml(isAr ? gap.clauseAr : gap.clauseEn)}</div>
              <p class="gap-action">${escapeHtml(isAr ? gap.actionAr : gap.actionEn)}</p>
              <div class="gap-meta">
                <span>${escapeHtml(dict.ownerPrefix)} ${escapeHtml(isAr ? gap.ownerAr : gap.ownerEn)}</span>
                <span class="gap-stack-tag">${escapeHtml(gap.stack)}</span>
              </div>
            </article>
          `;
        })
        .join("");
    }

    document.getElementById("stack-topology-note").textContent = isAr
      ? audit.jur.topologyAr
      : audit.jur.topologyEn;

    document.getElementById("stack-layers-grid").innerHTML = STACK_LAYERS.map(
      (layer) => `
        <div class="stack-layer-card">
          <span class="stack-layer-num">${escapeHtml(layer.num)}</span>
          <strong class="stack-layer-tech">${escapeHtml(layer.tech)}</strong>
          <p class="stack-layer-desc">${escapeHtml(isAr ? layer.ar : layer.en)}</p>
        </div>
      `
    ).join("");
  }

  function renderMemoAndFaq(audit) {
    const memoText = buildMemo(audit);
    document.getElementById("memo-preview").textContent = memoText;

    const waSummary =
      state.lang === "ar"
        ? `مرحباً م. إبراهيم، أجريت تدقيق الامتثال السيادي للذكاء الاصطناعي لمنظومة (${state.orgName}) في ${audit.jur.nameAr} — النتيجة: ${audit.score}/100 (${audit.riskTierAr}) مع ${audit.gaps.length} فجوات. أرغب في مناقشة خطة المعالجة وبنية RAG المحلي الخاص.`
        : `Hello Eng. Ibrahim, we ran the GCC Sovereign AI Compliance Audit for ${state.orgName} (${audit.jur.nameEn}) — Score: ${audit.score}/100 (${audit.riskTierEn}), ${audit.gaps.length} open gaps. We would like to discuss Sovereign Private Local RAG remediation.`;

    document.getElementById("btn-whatsapp-memo").href =
      `${LINKS.whatsappUrl}?text=${encodeURIComponent(waSummary)}`;

    const isAr = state.lang === "ar";
    document.getElementById("faq-list").innerHTML = FAQS.map(
      (item, idx) => `
        <details class="faq-item" ${idx === 0 ? "open" : ""}>
          <summary>${escapeHtml(isAr ? item.qAr : item.qEn)}</summary>
          <p>${escapeHtml(isAr ? item.aAr : item.aEn)}</p>
        </details>
      `
    ).join("");
  }

  function renderAll() {
    applyStaticTranslations();
    const audit = evaluateAudit();
    renderControls();
    renderScorecard(audit);
    renderGapsAndStack(audit);
    renderMemoAndFaq(audit);
  }

  function showToast(message) {
    const toast = document.getElementById("copy-toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  async function copyMemoToClipboard() {
    const text = document.getElementById("memo-preview").textContent || "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    showToast(I18N[state.lang].copiedToast);
  }

  function downloadMemoMarkdown() {
    const text = document.getElementById("memo-preview").textContent || "";
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `LearnAI-Sovereign-AI-Compliance-Memo-${state.jurisdiction}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function bindEvents() {
    // Language switch
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.getAttribute("data-lang");
        renderAll();
      });
    });

    // Jurisdiction switch
    document.querySelectorAll(".jur-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.jurisdiction = card.getAttribute("data-jur");
        document.querySelectorAll(".jur-card").forEach((c) => {
          const active = c === card;
          c.classList.toggle("active", active);
          c.setAttribute("aria-pressed", String(active));
        });
        renderAll();
      });
    });

    // Scenario Presets
    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-preset");
        if (!PRESETS[key]) return;
        state.controls = { ...PRESETS[key] };
        document.querySelectorAll(".preset-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderAll();
      });
    });

    // Delegated clicks for 8 control status buttons
    document.getElementById("controls-list").addEventListener("click", (e) => {
      const btn = e.target.closest(".status-btn");
      if (!btn) return;
      const cid = btn.getAttribute("data-cid");
      const status = btn.getAttribute("data-status");
      if (!cid || !status) return;
      state.controls[cid] = status;
      document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
      renderAll();
    });

    // Memo inputs & language selector
    document.getElementById("input-org").addEventListener("input", (e) => {
      state.orgName = e.target.value;
      renderMemoAndFaq(evaluateAudit());
    });
    document.getElementById("input-sponsor").addEventListener("input", (e) => {
      state.sponsor = e.target.value;
      renderMemoAndFaq(evaluateAudit());
    });
    document.querySelectorAll("#memo-lang-selector .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.memoLang = btn.getAttribute("data-mlang");
        document.querySelectorAll("#memo-lang-selector .seg-btn").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderMemoAndFaq(evaluateAudit());
      });
    });

    // Copy, Download, Print actions
    document.getElementById("btn-quick-copy-memo").addEventListener("click", copyMemoToClipboard);
    document.getElementById("btn-copy-memo").addEventListener("click", copyMemoToClipboard);
    document.getElementById("btn-download-memo").addEventListener("click", downloadMemoMarkdown);
    document.getElementById("btn-print-memo").addEventListener("click", () => window.print());
  }

  bindEvents();
  renderAll();
})();
