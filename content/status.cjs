'use strict';
// Source of the public status guide. The original proposal stays in roadmap.json.
// No project is called "in development" without a dated build record in shipped, below.
const states = ['Available now','In development','Paused or waitlist','Long-term research'];
const milestones = {
  fynx:[0,'Estimate risk before a trade and compare it with your journal afterwards.','The journal needs a signed-in account.','Verify that a saved plan opens on a second device.','https://fynxnews.com/tools/position-size','Open position sizing'],
  fynx1:[1,'Practice placing, sizing and managing trades with demo money, on one chart, before risking your own.','Real order routing would need regulated access, controls and jurisdiction review. Demo trades never reach a market.','Publish a simulated order review with entry, stop, size and maximum planned loss.','https://www.fynxfunded.com/trade','Open the free FYNX Trade demo'],
  fynx2:[1,'Compare timeframes and annotate the evidence behind an idea across stocks, currencies, commodities and crypto.','Wider coverage depends on licensed history and indicator testing.','Compare a published chart calculation against its source series.','https://www.fynxfunded.com/trade','Open FYNX Trade charts'],
  fynx3:[3,'Bring account information together without retyping statements.','Broker permissions, audit controls and regulatory review are prerequisites.','Publish a read-only connection test and revocation guide.'],
  fynx4:[2,'Understand simulated drawdown rules before considering an evaluation. New purchases are paused.','Availability depends on a reviewed purchase flow and program terms.','Publish eligibility rules and verify checkout in a sandbox.','https://www.fynxfunded.com/','Review the simulation rules'],
  fynx5:[0,'Check a headline against the original publisher and compare related reporting.','Coverage depends on permitted feeds and verified publication times.','Publish measured results for duplicate reports and source corrections.','https://fynxnews.com/news','Browse reporting'],
  fynx6:[2,'Study digital assets and use free crypto safety tools. The Wallet waitlist is open. Wallet accounts and transactions are not available.','Custody, security and jurisdiction review would be needed before offering transfers.','Publish a reviewed custody model and recovery test.','https://fynxnews.com/wallet/','Open the safety tools and waitlist'],
  fynxai:[0,'Use the research assistant to explore a question, then verify its sources.','Availability varies by plan and data coverage.','Publish a citation accuracy evaluation.','https://fynxnews.com/tools/financial-research-assistant','Open research assistant'],
  stock:[3,'Let prospective shareholders assess the business using public disclosures. A listing is only an ambition.','Audited accounts, governance, filings and exchange approval would be necessary.','Document listing prerequisites and gaps.'],
  coin:[3,'Assess whether a native asset would solve a real payment problem.','Legal classification, utility and security are unresolved.','Publish a feasibility comparison against existing payment methods.'],
  banking:[3,'Explore a simpler way for customers to reconcile balances and payments.','Licensing or authorized providers, capital and safeguards would be required.','Publish a scope and jurisdiction assessment.'],
  privateequity:[3,'Study how long-term capital could help private businesses grow.','Funding, mandates, due diligence and governance are unresolved.','Publish illustrative investment criteria and a conflict policy.'],
  investmentbanking:[3,'Help companies evaluate financing alternatives.','Qualified staff, authorization and conflicts controls would be required.','Document the proposed advisory process and its regulatory limits.'],
  wallstreet:[3,'Give institutional teams consistent records for research and risk review.','Data rights, operational resilience and enterprise security reviews are dependencies.','Publish a reliability benchmark and audit export for an enterprise pilot.']
};
// Dated public commits behind each shipped or active milestone. Each one can be opened and read.
const web='https://github.com/elhamamini1/FYNX-web/commit/', funded='https://github.com/elhamamini1/fynxfunded/commit/';
const shipped = {
  fynx:['2026-12-15','Improved the workspace, journal and research navigation',web+'61f61ef71'],
  fynx1:['2026-12-24','Added demo trading on every market',funded+'edd4807'],
  fynx2:['2026-12-26','Rebuilt FYNX Trade around a market chart',funded+'3b7e68e'],
  fynx4:['2026-12-24','Added a challenge rules check to FYNX Trade',funded+'a775aba'],
  fynx5:['2026-12-14','Raised the publication standards for news briefs',web+'d419f7dc9'],
  fynxai:['2026-12-24','Refined the Ask FYNX assistant while reading',web+'62f481f9b']
};
module.exports={states,milestones,shipped};
