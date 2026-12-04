/* Language toggle: Arabic is written in index.html; English lives here. */
(function () {
  var EN = {
    skip: "Skip to content", brand: "Abubakr Alfaki",
    nav_about: "About", nav_numbers: "Results", nav_exp: "Experience", nav_skills: "Skills", nav_contact: "Contact",
    status: "Available immediately",
    name: "Abubakr Mohamed Alfaki Idris",
    role: "Accounts Payable Specialist",
    role_alt: "محاسب حسابات الموردين",
    lead: "I run the payment cycle from invoice to settlement: 3-way matching, bank reconciliations and VAT compliance in SAP, for companies in Riyadh.",
    cta_wa: "Message on WhatsApp", cta_cv: "Download CV",
    photo_alt: "Abubakr Mohamed Alfaki Idris",
    match_head: "How I check every invoice before it is paid:",
    slip1: "Purchase order", slip2: "Goods receipt", slip3: "Invoice",
    m_supplier: "Supplier", m_qty: "Quantity", m_price: "Price",
    stamp: "3-way match", stamp_sub: "Ready to pay",
    about_h: "Professional summary",
    about_p: "Accounts Payable Specialist and SOCPA affiliate member, experienced in invoice processing, 3-way matching, bank reconciliations, receivables and payables management, and VAT compliance using SAP, Odoo and Excel. I have helped reduce costs and strengthen cash flow and internal controls for companies in Saudi Arabia.",
    num_h: "Key results",
    n1: "invoices processed daily", n2: "suppliers and contractors managed",
    n3: "reduction in operating costs", n4: "SAR in cost savings",
    exp_h: "Work experience",
    j1_when: "04/2023 – Present", j1_t: "Accounts Payable Accountant", j1_c: "CAP FRANCE BAT — Riyadh, Saudi Arabia",
    j1_1: "Process 300+ invoices daily in SAP with accurate VAT compliance.",
    j1_2: "Perform 3-way matching of POs, goods receipts and invoices before payment.",
    j1_3: "Manage 1,500+ supplier and contractor accounts with aging analysis.",
    j1_4: "Reconcile customer, supplier and contractor accounts after site approval.",
    j1_5: "Prepare monthly bank reconciliations and reports; manage liquidity.",
    j1_6: "Execute supplier payments, payroll and transfers; manage petty cash.",
    j1_7: "Follow up collections to reduce DSO; prepare claims with the legal team.",
    j1_8: "Negotiate payment terms with suppliers, cutting operating costs by 35%.",
    j1_9: "Support internal and external audits and improve digital archiving.",
    j2_when: "02/2022 – 02/2023", j2_t: "Account Officer — Residential Compound", j2_c: "Antara Compound — Riyadh",
    j2_1: "Reconciled rent payments for 300+ residential units and resolved variances.",
    j2_2: "Set up new unit accounts with payment terms and billing rules.",
    j2_3: "Entered SAP data, issued remittance advices and handled billing inquiries.",
    j3_when: "02/2021 – 02/2022", j3_t: "Corporate Logistics Manager", j3_c: "White Nile Company — Riyadh",
    j3_1: "Supervised procurement, purchase orders and supplier negotiations.",
    j3_2: "Reduced operating costs by more than SAR 1,000,000.",
    j3_3: "Controlled inventory and stock aging to cut waste; reported on supply chain.",
    j4_when: "06/2017 – 06/2020", j4_t: "Owner & Manager", j4_c: "Jumeirah Desalination & Sewage Treatment Plant — Sudan",
    j4_1: "Managed finance and operations, budgeting, and cost and revenue control.",
    j4_2: "Prepared financial analyses and reports; led, trained and evaluated staff.",
    sk_h: "Skills and qualifications",
    sys_h: "Systems and software", adv: "Advanced user",
    s_etimad: "Etimad platform", s_gosi: "GOSI platform", s_hrms: "HRMS systems", s_bank: "Online banking systems",
    crs_h: "Training courses",
    c1: "Electronic accounting", c2: "Administrative leadership", c3: "Business writing", c4: "Time management", c5: "First aid",
    lng_h: "Languages", l1: "Arabic — native", l2: "English — upper intermediate",
    edu_h: "Education",
    edu_t: "B.Sc. in Economic & Administrative Sciences — Accounting",
    edu_s: "Port Sudan Ahlia University, Sudan — 2016",
    mem_l: "Membership:", mem_v: "SOCPA affiliate",
    avail_l: "Availability:", avail_v: "Immediate",
    ct_h: "Hiring for an accounting role?",
    ct_p: "I am in Riyadh and available immediately. Send me a message and I will send over the details.",
    cta_mail: "Send an email", cta_in: "LinkedIn"
  };

  var html = document.documentElement;
  var btn = document.getElementById("lang");
  var nodes = document.querySelectorAll("[data-i18n]");
  var alts = document.querySelectorAll("[data-i18n-alt]");
  var titles = {
    ar: "أبوبكر محمد الفكي إدريس — محاسب حسابات الموردين",
    en: "Abubakr Alfaki — Accounts Payable Specialist"
  };

  nodes.forEach(function (el) { el.dataset.ar = el.innerHTML; });
  alts.forEach(function (el) { el.dataset.arAlt = el.getAttribute("alt"); });

  function apply(lang) {
    var en = lang === "en";
    html.lang = lang;
    html.dir = en ? "ltr" : "rtl";
    nodes.forEach(function (el) {
      var k = el.dataset.i18n;
      el.innerHTML = en && EN[k] !== undefined ? EN[k] : el.dataset.ar;
      if (k === "role_alt") { // secondary line shows the other language
        el.lang = en ? "ar" : "en";
        el.dir = en ? "rtl" : "ltr";
      }
    });
    alts.forEach(function (el) {
      el.setAttribute("alt", en ? EN[el.dataset.i18nAlt] : el.dataset.arAlt);
    });
    btn.textContent = en ? "العربية" : "English";
    document.title = titles[lang];
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  btn.addEventListener("click", function () {
    apply(html.lang === "ar" ? "en" : "ar");
  });

  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  if (saved === "en") apply("en");

  document.getElementById("yr").textContent = new Date().getFullYear();
})();
