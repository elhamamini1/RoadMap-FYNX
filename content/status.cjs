'use strict';
// Source of the public status guide. The original proposal stays in roadmap.json.
// No project is called "in development" without a current build record.
const states = ['Available now','In development','Paused or waitlist','Long-term research'];
const milestones = {
  fynx:[0,'Estimate risk before a trade and compare it with your journal afterwards.','The journal needs a signed-in account.','Verify that a saved plan opens on a second device.','https://fynxnews.com/tools/position-size','Open position sizing'],
  fynx1:[3,'Understand an order and its maximum planned loss before committing capital.','Order routing would require regulated access, controls and jurisdiction review.','Publish a simulated order review with no execution.'],
  fynx2:[3,'Compare timeframes and annotate the evidence behind an idea.','Advanced charting depends on licensed history and indicator testing.','Compare a published chart calculation against its source series.','https://fynxnews.com/terminal?demo=1','Try existing historical charts'],
  fynx3:[3,'Bring account information together without retyping statements.','Broker permissions, audit controls and regulatory review are prerequisites.','Publish a read-only connection test and revocation guide.'],
  fynx4:[2,'Understand simulated drawdown rules before considering an evaluation. New purchases are paused.','Availability depends on a reviewed purchase flow and program terms.','Publish eligibility rules and verify checkout in a sandbox.','https://www.fynxfunded.com/','Review the simulation rules'],
  fynx5:[0,'Check a headline against the original publisher and compare related reporting.','Coverage depends on permitted feeds and verified publication times.','Publish measured results for duplicate reports and source corrections.','https://fynxnews.com/news','Browse reporting'],
  fynx6:[2,'Study digital assets. Wallet services and alerts are paused.','Custody, security and jurisdiction review would be needed before offering transfers.','Publish a reviewed custody model and recovery test.','https://fynxnews.com/crypto','Explore digital asset research'],
  fynxai:[0,'Use the research assistant to explore a question, then verify its sources.','Availability varies by plan and data coverage.','Publish a citation accuracy evaluation.','https://fynxnews.com/tools/financial-research-assistant','Open research assistant'],
  stock:[3,'Let prospective shareholders assess the business using public disclosures. A listing is only an ambition.','Audited accounts, governance, filings and exchange approval would be necessary.','Document listing prerequisites and gaps.'],
  coin:[3,'Assess whether a native asset would solve a real payment problem.','Legal classification, utility and security are unresolved.','Publish a feasibility comparison against existing payment methods.'],
  banking:[3,'Explore a simpler way for customers to reconcile balances and payments.','Licensing or authorized providers, capital and safeguards would be required.','Publish a scope and jurisdiction assessment.'],
  privateequity:[3,'Study how long-term capital could help private businesses grow.','Funding, mandates, due diligence and governance are unresolved.','Publish illustrative investment criteria and a conflict policy.'],
  investmentbanking:[3,'Help companies evaluate financing alternatives.','Qualified staff, authorization and conflicts controls would be required.','Document the proposed advisory process and its regulatory limits.'],
  wallstreet:[3,'Give institutional teams consistent records for research and risk review.','Data rights, operational resilience and enterprise security reviews are dependencies.','Publish a reliability benchmark and audit export for an enterprise pilot.']
};
module.exports={states,milestones};
