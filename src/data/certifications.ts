import { Certification } from "../types";

/**
 * ============================================================================
 * CERTIFICATIONS REPOSITORY & CONFIGURATION
 * ============================================================================
 * 
 * HOW TO ADD A NEW CERTIFICATE:
 * 
 * 1. Copy one of the certificate objects below inside the `certifications` array.
 * 2. Paste it at the VERY TOP of the `certifications` array.
 * 3. Update the fields:
 *    - id: A unique string identifier (e.g., "google-cybersecurity")
 *    - title: The name of the certification (e.g., "Google Cybersecurity Professional")
 *    - issuer: The organization issuing it (e.g., "Google (Coursera)")
 *    - enrolmentCode: Credential ID / Enrollment ref
 *    - userCode: Candidate ID / User code ref
 *    - certificateUrl: Direct URL to verify or download PDF
 * 
 * NOTE: The home page automatically displays the top 4 certificates!
 * ============================================================================
 */

export const certifications: Certification[] = [
  {
    id: "deloitte",
    title: "Cyber Job Simulation by Deloitte",
    issuer: "Deloitte (Forage)",
    enrolmentCode: "Qfb86H6BtXFmyfEdv",
    userCode: "5AP7GwML7wr28a7LC",
    certificateUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_5AP7GwML7wr28a7LC_1750787257974_completion_certificate.pdf"
  },
  {
    id: "tata",
    title: "Tata Cybersecurity Analyst",
    issuer: "Tata Consultancy Services (Forage)",
    enrolmentCode: "NmPZrXveiCe6CZ7pn",
    userCode: "5AP7GwML7wr28a7LC",
    certificateUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/gmf3ypEXBj2wvfQWC_ifobHAoMjQs9s6bKS_5AP7GwML7wr28a7LC_1751909271672_completion_certificate.pdf"
  },
  {
    id: "mastercard",
    title: "Mastercard Cybersecurity Program",
    issuer: "Mastercard (Forage)",
    enrolmentCode: "wDTsm5ujcqB6neQ3S",
    userCode: "5AP7GwML7wr28a7LC",
    certificateUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/mfxGwGDp6WkQmtmTf/vcKAB5yYAgvemepGQ_mfxGwGDp6WkQmtmTf_5AP7GwML7wr28a7LC_1751912367317_completion_certificate.pdf"
  },
  {
    id: "anz",
    title: "ANZ Cyber Security Management",
    issuer: "ANZ Banking Group (Forage)",
    enrolmentCode: "wZMWMJo8hFJ4MQJd3",
    userCode: "5AP7GwML7wr28a7LC",
    certificateUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/AKkAyEwWc8wjPxx9n/Hf4QMESoFeQwXPsiH_AKkAyEwWc8wjPxx9n_5AP7GwML7wr28a7LC_1753624679816_completion_certificate.pdf"
  },
  {
    id: "Commonwealth Bank",
    title: "Introduction to Cybersecurity Job Simulation",
    issuer: "Commonwealth Bank (Forage)",
    enrolmentCode: "xePMQv3zRdqGFMTdX",
    userCode: "5AP7GwML7wr28a7LC",
    certificateUrl: "https://www.theforage.com/completion-certificates/2sNmYuurxgpFYawco/x52Jy9s26xNbZkTQ7_2sNmYuurxgpFYawco_5AP7GwML7wr28a7LC_1782846701202_completion_certificate.pdf"
  },
  {
    id: "DLA Piper",
    title: "Global Cyber with Data Privacy Job Simulation",
    issuer: "DLA Piper (Forage)",
    enrolmentCode: "N49Lq4PExoc5fXBcm",
    userCode: "5AP7GwML7wr28a7LC",
    certificateUrl: "https://www.theforage.com/completion-certificates/uxGH3sjkNN8brpyKQ/BF9cCduWYEyMJiLea_uxGH3sjkNN8brpyKQ_5AP7GwML7wr28a7LC_1782934051985_completion_certificate.pdf"
  },
  {
    id: "PwC US",
    title: "Cyber Security Consulting Job Simulation",
    issuer: "PwC US (Forage)",
    enrolmentCode: "jbS6hkJ69nDq4J8Zb",
    userCode: "5AP7GwML7wr28a7LC",
    certificateUrl: "https://www.theforage.com/completion-certificates/CA4pBqsy4b4PdyaBP/4KqDALSkyRNPXjQGa_CA4pBqsy4b4PdyaBP_5AP7GwML7wr28a7LC_1783002585172_completion_certificate.pdf"
  },
  {
    id: "Datacom",
    title: "Cyber Security Operations Job Simulation",
    issuer: "Datacom (Forage)",
    enrolmentCode: "wcibaSEqeFaKLbd8R",
    userCode: "5AP7GwML7wr28a7LC",
    certificateUrl: "https://www.theforage.com/completion-certificates/gCW7Xki5Y3vNpBmnn/yTszJTvkHFBH6zAn3_gCW7Xki5Y3vNpBmnn_5AP7GwML7wr28a7LC_1783019129627_completion_certificate.pdf"
  },
  {
    id: "AIG",
    title: "AIG - Shields Up: Cybersecurity Job Simulation",
    issuer: "AIG (Forage)",
    enrolmentCode: "FRib7GTbGH3tNiETm",
    userCode: "5AP7GwML7wr28a7LC",
    certificateUrl: "https://www.theforage.com/completion-certificates/4nAmAbTbHbnGMNSyo/2ZFnEGEDKTQMtEv9C_4nAmAbTbHbnGMNSyo_5AP7GwML7wr28a7LC_1783105388765_completion_certificate.pdf"
  },
  {
    id: "Clifford Chance",
    title: "Clifford Chance - Cyber Security Job Simulation",
    issuer: "Clifford Chance (Forage)",
    enrolmentCode: "hjE3ofhPftB9ir9Gr",
    userCode: "5AP7GwML7wr28a7LC",
    certificateUrl: "https://www.theforage.com/completion-certificates/qbcPPWhE6mhQeKgdy/33CKX5eTKH3dXer7X_qbcPPWhE6mhQeKgdy_5AP7GwML7wr28a7LC_1783104978968_completion_certificate.pdf"
  },
  {
    id: "BCG",
    title: "BCG - IT Architecture Job Simulation",
    issuer: "BCG (Forage)",
    enrolmentCode: "ED7AFb7QjvDrPfqLm",
    userCode: "5AP7GwML7wr28a7LC",
    certificateUrl: "https://www.theforage.com/completion-certificates/SKZxezskWgmFjRvj9/q9ZbcqEDGshc76fjh_SKZxezskWgmFjRvj9_5AP7GwML7wr28a7LC_1783279196265_completion_certificate.pdf"
  },
  {
    id: "JPMorganChase",
    title: "JPMorganChase - Software Engineering Job Simulation",
    issuer: "JPMorganChase (Forage)",
    enrolmentCode: "Yrhr7quu6etBjwPzx",
    userCode: "5AP7GwML7wr28a7LC",
    certificateUrl: "https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/E6McHJDKsQYh79moz_Sj7temL583QAYpHXD_5AP7GwML7wr28a7LC_1783279681724_completion_certificate.pdf"
  }
];
