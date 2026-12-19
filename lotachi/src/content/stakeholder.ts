// Shared copy for the "who's registering, and who else should be involved"
// block reused by both the provider and brand partnership forms; see
// StakeholderFields.tsx. Kept separate from either page's own content file
// so the two forms show identical wording rather than two copies that can
// drift apart.
export const stakeholderFields = {
  roleRequiredError: "Please select your role.",
  decisionAuthorityQuestion: "Are you responsible for approving new partnerships or recruitment services?",
  decisionAuthorityOptions: [
    "Yes, I can approve partnerships.",
    "I share responsibility with others.",
    "I can recommend partnerships internally.",
    "Someone else approves partnerships.",
    "I'm not sure.",
  ],
  decisionAuthorityRequiredError: "Please let us know your role in approving partnerships.",
  additionalContactHeading: "Who else should be involved?",
  additionalContactIntro:
    "LOTACHI complements your team rather than going around it. Optionally, share a contact for whoever approves partnerships.",
  additionalContactCheckboxLabel: "I'd like to provide an additional business contact",
  additionalContactAlternativeNote:
    "Prefer to introduce us yourself? Just mention LOTACHI to them, or get in touch whenever suits you.",
  additionalContactNameLabel: "Their name",
  additionalContactRoleLabel: "Their role",
  additionalContactEmailLabel: "Their professional email",
  // Privacy information for the person whose details are shared. Flagged
  // for solicitor review in docs/legal-data-governance-audit-2026-12.md.
  additionalContactPrivacyNote:
    "Only share a colleague's work contact if they'd expect to hear from us. We'll use it once, to introduce LOTACHI, tell them how we got it, and they can ask us to delete it at any time.",
};
