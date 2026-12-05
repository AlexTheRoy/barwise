// Reads the v3 source, applies the audit corrections, and writes dist/content.json
// (one array, one subject record per line).
import fs from "node:fs";
import NEW_QUESTIONS from "./new-questions.mjs";
import CHOICE_OVERRIDES from "./choice-overrides.mjs";
import NEW_QUESTIONS_2 from "./new-questions-2.mjs";
import NEW_CARDS from "./new-cards.mjs";
import NEW_ISSUES from "./new-issues.mjs";

const src = fs.readFileSync(new URL("./barshark_v3_source.jsx", import.meta.url), "utf8");
const start = src.indexOf("const SUBJECTS = {");
const end = src.indexOf("const SECTIONS = {");
const literal = src.slice(start, end).replace(/^\s*icon: [A-Za-z0-9]+,\s*$/gm, "");
const SUBJECTS = new Function(literal + "; return SUBJECTS;")();

let fixes = 0;
const one = (list, test, what) => {
  const hits = list.filter(test);
  if (hits.length !== 1) throw new Error(`Expected one match for ${what}, found ${hits.length}`);
  fixes++;
  return hits[0];
};
const card = (s, front) => one(SUBJECTS[s].flashcards, (c) => c.front === front, `${s} card "${front}"`);
const mcq = (s, prefix) => one(SUBJECTS[s].mcq, (q) => q.q.startsWith(prefix), `${s} question "${prefix}"`);
const issue = (s, prefix) => one(SUBJECTS[s].issues, (q) => q.fact.startsWith(prefix), `${s} issue "${prefix}"`);
const pair = (s, term) => one(SUBJECTS[s].matching, (m) => m.term === term, `${s} pair "${term}"`);
const swap = (obj, field, from, to) => {
  if (!obj[field].includes(from)) throw new Error(`"${from}" not found in ${field}`);
  obj[field] = obj[field].replace(from, to);
};

// ---------------------------------------------------------------- CONTRACTS
card("contracts", "Damages — Reliance").back =
  "Put plaintiff in position AS IF contract never made. Out-of-pocket expenses reasonably incurred in reliance. Available when expectation damages are too speculative or in promissory estoppel cases. Reduced by any loss the breaching party proves plaintiff would have suffered had the contract been performed.";
card("contracts", "Statute of Frauds — Exceptions").back =
  "Land: part performance (usually two of: possession, payment, improvements). UCC goods: (a) merchant's confirmation not objected to within 10 days, (b) specially manufactured goods, (c) admission in court, (d) goods accepted or paid for (only to that extent). Promissory estoppel can overcome the SOF in some jurisdictions.";
Object.assign(mcq("contracts", "A homeowner promises a contractor $5,000"), {
  q: "On May 1, Seller mails Buyer an offer to sell a parcel of land. On May 3, Buyer mails a letter rejecting the offer. On May 4, Buyer changes her mind and mails an acceptance. The acceptance reaches Seller on May 6; the rejection arrives on May 7. Is there a contract?",
  choices: [
    "No. The rejection was mailed first, so it ended the offer on May 3.",
    "Yes. When a rejection is mailed before an acceptance, whichever reaches the offeror first controls, and the acceptance arrived first.",
    "Yes. Under the mailbox rule the acceptance took effect when mailed on May 4, whatever arrived first.",
    "No. An offeree who rejects can never later accept.",
  ],
  answer: 1,
  explain: "The mailbox rule (acceptance effective on dispatch) does not apply when the offeree sends a rejection first. Then the first communication to arrive controls. The acceptance arrived May 6, before the rejection, so a contract was formed. Had the rejection arrived first, the later acceptance would be only a counteroffer.",
});
Object.assign(mcq("contracts", "A consumer buys a used car"), {
  q: "A consumer buys a used car from a dealer. The written contract states in bold capital letters that the car is sold 'AS IS.' A week later the car breaks down because of a latent defect. The consumer sues for breach of the implied warranty of merchantability. Under the UCC, the disclaimer is:",
  choices: [
    "Ineffective. Implied warranties can never be disclaimed in consumer sales.",
    "Effective. Conspicuous 'as is' language excludes implied warranties under UCC § 2-316(3).",
    "Effective only as to express warranties.",
    "Ineffective, because it does not use the word 'merchantability.'",
  ],
  answer: 1,
  explain: "UCC § 2-316(3)(a): language such as 'as is' or 'with all faults' excludes all implied warranties, and no mention of merchantability is needed. The specific-wording rule in § 2-316(2) applies only when the seller disclaims without 'as is' language. Some state consumer statutes limit 'as is' sales, but that is outside the UCC rule tested here.",
});
Object.assign(mcq("contracts", "Painter and Owner contract"), {
  q: "Painter and Owner contract for Painter to paint Owner's house for $8,000. Halfway through, Painter gets a better-paying job offer and tells Owner he will walk away unless Owner agrees to pay $10,000. Nothing about the job has changed. Owner agrees in writing, and Painter finishes. Owner then pays only $8,000. Under the common law, Painter can recover:",
  choices: [
    "$10,000, because the parties agreed to the new price.",
    "$8,000. The modification lacked consideration under the preexisting duty rule.",
    "$10,000, because the modification was in writing.",
    "Nothing, because Painter threatened to breach.",
  ],
  answer: 1,
  explain: "At common law a promise to do what one is already bound to do is not consideration. Painter gave nothing new for the extra $2,000, and there were no unanticipated difficulties that would trigger the Restatement § 89 exception, so the modification is unenforceable. A writing does not cure the lack of consideration (the UCC's good-faith modification rule applies only to goods).",
});
Object.assign(mcq("contracts", "A and B contract for the sale of B's restaurant"), {
  q: "A agrees to buy B's restaurant. The contract makes A's duty to close conditional on A obtaining financing within 30 days. A never applies for a loan, and the 30 days pass. A then refuses to close, pointing to the unmet condition. B sues. B's strongest argument is:",
  choices: [
    "Conditions are always treated as promises, so A is strictly liable.",
    "A had an implied duty to make good-faith efforts to obtain financing, so A cannot rely on a condition A caused to fail.",
    "The financing clause was unconscionable.",
    "The contract was illusory and B may rescind it.",
  ],
  answer: 1,
  explain: "When a condition is within a party's control, the implied duty of good faith and fair dealing requires reasonable efforts to bring it about. A party who prevents a condition, or makes no effort to satisfy it, cannot use its failure as an excuse (the prevention doctrine). The condition is excused and A is in breach.",
});

// ---------------------------------------------------------------- CRIMINAL
Object.assign(card("crimlaw", "Stop Standards (Terry)"), {
  front: "Invoking Miranda Rights",
  back: "RIGHT TO SILENCE: must be invoked unambiguously (Berghuis). Police must scrupulously honor it and may re-approach later about a different crime after fresh warnings (Mosley). RIGHT TO COUNSEL: must be invoked unambiguously (Davis). ALL questioning stops until counsel is present or the suspect reinitiates (Edwards). That protection ends 14 days after a break in custody (Shatzer). WAIVER: knowing, intelligent and voluntary; can be implied by answering after warnings.",
});
mcq("crimlaw", "Two friends decide to burglarize").choices[3] = "Liable only as an accessory after the fact.";

// ---------------------------------------------------------------- EVIDENCE
swap(card("evidence", "Hearsay Exceptions — Declarant Available"), "back", "ancient documents (20+ yrs)", "ancient documents (prepared before 1998)");
card("evidence", "Character Evidence — Criminal").back =
  "PROSECUTION cannot open the door. DEFENDANT may offer reputation or opinion evidence of his own pertinent trait; prosecution may then rebut. Defendant may also offer the victim's pertinent trait (subject to rape shield); prosecution may then rebut AND offer the same trait of the defendant. HOMICIDE: if defendant offers any evidence that the victim was the first aggressor, prosecution may prove the victim's peacefulness. Non-propensity uses (MIMIC: motive, intent, mistake, identity, common plan) fall under 404(b).";
card("evidence", "Impeachment — Prior Convictions (FRE 609)").back =
  "CRIMES OF DISHONESTY OR FALSE STATEMENT (felony or misdemeanor): must be admitted, no balancing. OTHER FELONIES: against a criminal defendant who testifies, admitted only if probative value outweighs prejudicial effect; against any other witness, admitted subject to ordinary Rule 403. OVER 10 YEARS since conviction or release (whichever is later): admitted only if probative value substantially outweighs prejudice, with written notice.";
Object.assign(mcq("evidence", "In a murder trial, the prosecution offers the victim's statement"), {
  q: "In a murder trial, the prosecution offers the victim's statement made to a paramedic 30 minutes after being shot. Still bleeding heavily and gasping, the victim said: 'I'm not going to make it. Defendant did this to me.' The victim died shortly after. The statement is:",
  explain: "A dying declaration is admissible in a homicide case when the declarant believed death was imminent and spoke about its cause; 'I'm not going to make it' shows that belief. The statement also qualifies as an excited utterance because the victim was still under the stress of the shooting. More than one exception can apply to the same statement.",
});
Object.assign(mcq("evidence", "In a homicide trial, the defendant offers evidence of his good character"), {
  q: "In a homicide trial, Defendant claims self-defense and testifies that the victim attacked him first. Defendant offers no evidence about the victim's character. In rebuttal, the prosecution calls a witness to testify that the victim had a reputation as a peaceful person. The testimony is:",
  choices: [
    "Inadmissible, because Defendant never offered character evidence about the victim.",
    "Admissible. In a homicide case the prosecution may prove the victim's peacefulness to rebut evidence that the victim was the first aggressor.",
    "Inadmissible, because character may be proved only by specific acts.",
    "Admissible only if Defendant first testifies to his own good character.",
  ],
  answer: 1,
  explain: "FRE 404(a)(2)(C): in a homicide case, once the defendant offers any evidence that the victim was the first aggressor, the prosecution may offer evidence of the victim's trait of peacefulness. The defendant does not need to have attacked the victim's character. Reputation and opinion testimony are the proper methods on direct examination.",
});
Object.assign(mcq("evidence", "Witness testifies the defendant ran a red light"), {
  q: "In a breach of contract trial, Plaintiff testifies from memory about what the written delivery clause says. The wording of the clause is the disputed issue, and Plaintiff admits the signed original is sitting in her office. Defendant objects. The court should:",
  choices: [
    "Overrule the objection, because Plaintiff has personal knowledge of the contract.",
    "Sustain the objection under the best evidence rule, because the testimony is offered to prove the contents of a writing and the original is available.",
    "Sustain the objection as hearsay.",
    "Overrule the objection, because the contract is a verbal act.",
  ],
  answer: 1,
  explain: "FRE 1002: to prove the content of a writing, the original (or a duplicate) is required unless production is excused, for example because it was lost without bad faith. Here the terms themselves are in dispute and the original is available, so testimony about its contents is barred. The contract's words are not hearsay because they have independent legal effect, but that does not satisfy the best evidence rule.",
});
issue("evidence", "Defendant takes the stand. Prosecution wants to introduce his 12-year-old conviction").spot = [
  "FRE 609(b): conviction more than 10 years old",
  "Admissible only if probative value substantially outweighs prejudice",
  "Written notice to the adverse party",
];

// ---------------------------------------------------------------- PROPERTY
swap(card("property", "Easements — Scope & Termination"), "back", "destruction, severance.", "destruction of the servient estate.");
mcq("property", "Owner conveys 'to A for life, then to A's children who reach 25.'").explain =
  "The validating life must be someone alive at the conveyance. A could have another child after the conveyance, and that child might reach 25 more than 21 years after the death of everyone alive at the grant. Because the gift might vest too remotely for one class member, it fails for the whole class at common law (the all-or-nothing rule). Wait-and-see and USRAP reforms would likely save it.";

// ---------------------------------------------------------------- TORTS
swap(card("torts", "Privacy Torts"), "back", "Truth not a defense to all four.", "Truth is a defense only to false light.");
card("torts", "Defamation — Special Damages").back =
  "LIBEL (written or broadcast): general damages are presumed in most jurisdictions; a minority requires special damages for libel per quod (defamatory only with extrinsic facts). SLANDER (spoken): plaintiff must prove special damages (actual pecuniary loss) UNLESS slander per se: (1) crime of moral turpitude, (2) loathsome disease, (3) unchastity, (4) incompetence in business or profession. Constitutional limit: on matters of public concern, presumed damages require actual malice (Gertz).";
Object.assign(mcq("torts", "Manufacturer sells a chainsaw without a safety guard"), {
  q: "A bottling company uses a state-of-the-art inspection process. One bottle with a hidden flaw in the glass still reaches a store. It shatters in a customer's hand when she picks it up, cutting her badly. She sues the bottler in strict products liability. The bottler proves it used all possible care. The customer will:",
  choices: [
    "Lose, because the bottler was not negligent.",
    "Win. A product that departs from its intended design has a manufacturing defect, and the maker's care is no defense.",
    "Lose, unless she can show a safer alternative design.",
    "Win only if she bought the bottle directly from the bottler.",
  ],
  answer: 1,
  explain: "Strict products liability for a manufacturing defect asks only whether the unit departed from its intended design and caused injury during foreseeable use. Reasonable care is irrelevant. A reasonable alternative design is the test for design defects, not manufacturing defects, and privity is not required.",
});
Object.assign(mcq("torts", "Plaintiff, a freelance journalist"), {
  q: "A freelance journalist publishes an article stating that the local mayor takes bribes. The mayor sues for defamation. Besides the basic elements of defamation, the mayor must prove:",
  choices: [
    "Nothing more. Accusing someone of a crime is defamatory per se.",
    "That the journalist was negligent about whether the statement was true.",
    "That the statement was false and that the journalist knew it was false or recklessly disregarded the truth.",
    "That the journalist acted out of ill will toward the mayor.",
  ],
  answer: 2,
  explain: "A public official suing over a statement about official conduct must prove falsity and actual malice: knowledge of falsity or reckless disregard for the truth (New York Times v. Sullivan). Negligence is not enough, and ill will alone is not actual malice.",
});
Object.assign(mcq("torts", "Defendant negligently sets a fire on her property"), {
  q: "Defendant negligently starts a fire that spreads toward a neighbor's house. A passerby sees a child at an upstairs window, runs inside to carry the child out, and is badly burned. The passerby sues Defendant in negligence. Defendant argues he owed the passerby no duty. The court will most likely find that:",
  choices: [
    "Defendant owed no duty, because the passerby chose to enter the house.",
    "The passerby was a foreseeable plaintiff under the rescue doctrine, so Defendant owed a duty.",
    "The passerby assumed the risk and is barred from recovery.",
    "Defendant is liable only if he acted with gross negligence.",
  ],
  answer: 1,
  explain: "Danger invites rescue (Wagner v. International Railway). A defendant who negligently creates a peril owes a duty to those who foreseeably come to the rescue, and a reasonable rescue attempt is neither a superseding cause nor an assumption of risk. Recovery is reduced or barred only if the rescue was reckless.",
});

// ---------------------------------------------------------------- CIV PRO
Object.assign(mcq("civpro", "Three plaintiffs sue Defendant for separate but related injuries"), {
  q: "Three passengers injured in the same bus crash, all citizens of Ohio, join as plaintiffs in one federal diversity suit against the bus company, a Texas citizen. Passenger A claims $80,000. Passengers B and C claim $40,000 and $30,000. May the court hear B's and C's claims?",
  choices: [
    "No. Each plaintiff must independently satisfy the amount in controversy.",
    "No. Section 1367(b) bars supplemental jurisdiction over claims by plaintiffs joined under Rule 20.",
    "Yes. Co-plaintiffs may always add their claims together to exceed $75,000.",
    "Yes. One plaintiff meets the amount, diversity is complete, and the claims share a common nucleus of fact, so supplemental jurisdiction covers the rest.",
  ],
  answer: 3,
  explain: "Exxon Mobil v. Allapattah (2005): if at least one plaintiff satisfies the amount in controversy and complete diversity exists, § 1367 supplemental jurisdiction reaches co-plaintiffs' related claims that fall short. Section 1367(b) restricts claims by plaintiffs against persons joined under Rules 14, 19, 20 or 24, not claims by plaintiffs who are themselves joined under Rule 20. Separate plaintiffs cannot aggregate distinct claims.",
});

// ---------------------------------------------------------------- BUSINESS
card("buslaw", "Shareholder Derivative Suit").back =
  "Shareholder sues ON BEHALF OF CORPORATION for harm to the corporation. Requirements: (1) STANDING: owned stock at the time of the wrong and throughout the suit. (2) DEMAND on the board. MBCA: written demand is always required, then wait 90 days unless rejected sooner or irreparable harm would result. Delaware: demand is excused if futile (particularized facts that a majority of the board is interested or not independent). (3) Verified complaint. Recovery goes to the corporation.";

// ---------------------------------------------------------------- TRUSTS
swap(card("trusts", "Will Revocation"), "back",
  "(4) DEPENDENT RELATIVE REVOCATION: if testator revokes under mistaken belief, original may be revived.",
  "(4) DEPENDENT RELATIVE REVOCATION: a revocation made under a mistaken belief (for example, that a new will is valid) is disregarded if the testator would not have revoked but for the mistake.");
swap(card("trusts", "Trustee Powers"), "back", "SETTLER", "SETTLOR");
card("trusts", "Modification & Termination of Trusts").back =
  "CLAFLIN DOCTRINE: beneficiaries cannot compel early termination or modification if it would defeat a MATERIAL PURPOSE of the settlor (spendthrift, support or age-delay provisions). UTC § 411: settlor plus all beneficiaries may modify or terminate even against a material purpose; all beneficiaries alone may do so if no material purpose is defeated. EQUITABLE DEVIATION (UTC § 412): a court may modify terms because of circumstances the settlor did not anticipate. CY PRES handles failing charitable purposes.";
swap(card("trusts", "Self-Settled vs. Third-Party Trusts (Asset Protection)"), "back", "17+ states now permit", "roughly 20 states now permit");
Object.assign(mcq("trusts", "A is named trustee of a trust holding 50% of XYZ Corp stock"), {
  q: "Trustee of a family trust buys the trust's lake house for herself at its appraised fair market value. She does not get court approval or the beneficiaries' consent, and the trust instrument does not authorize the sale. When the beneficiaries find out, they sue. The beneficiaries will:",
  choices: [
    "Lose, because the price was fair and the trust suffered no loss.",
    "Win. Self-dealing breaches the duty of loyalty and the sale is voidable whether or not the price was fair.",
    "Win only if they prove the trustee acted in bad faith.",
    "Lose, because trustees have inherent power to sell trust property.",
  ],
  answer: 1,
  explain: "A trustee who buys trust property for herself engages in self-dealing. Under the no-further-inquiry rule, good faith and fairness of the price are irrelevant. The beneficiaries may set the sale aside or hold the trustee to account for any profit, unless the settlor, a court or fully informed beneficiaries authorized the transaction.",
});

// ---------------------------------------------------------------- SECURED
card("secured", "Proceeds — Tracking & Continuation").back =
  "A security interest CONTINUES in IDENTIFIABLE PROCEEDS of collateral (§ 9-315). Perfection in proceeds lasts automatically for 20 DAYS, and continues beyond that if: (1) the proceeds are identifiable CASH PROCEEDS (money, checks, deposit accounts), (2) a filed financing statement covers the original collateral and the proceeds are a type perfected by filing in the same office (and were not bought with cash proceeds), or (3) the secured party perfects in the proceeds within the 20 days. Commingled cash is traced by the lowest intermediate balance rule.";
card("secured", "Default — Consumer Goods Protections").back =
  "Stricter rules: (1) MANDATORY DISPOSITION: if 60% of the cash price (PMSI) or of the loan has been paid, the creditor must sell within 90 days of repossession unless the debtor waives after default. (2) No partial strict foreclosure. (3) Notice must follow the consumer form and content. (4) Creditor must explain how any deficiency or surplus was calculated. (5) Statutory minimum damages for violations. (6) The rebuttable-presumption rule of § 9-626 covers only non-consumer deals; in consumer transactions courts may bar the deficiency entirely.";
pair("secured", "Control (deposit account)").def = "Only way to perfect in a deposit account as original collateral";
Object.assign(mcq("secured", "Bank perfects a security interest in Debtor's equipment by filing. Debtor sells the equipment to Buyer for cash"), {
  q: "Bank perfects a security interest in Debtor's equipment by filing. Without Bank's consent, Debtor sells one machine for $20,000 cash and deposits the money into an otherwise empty business checking account at a different bank. Thirty days later, Bank's interest in the $20,000 is:",
  choices: [
    "Unperfected, because a deposit account can be perfected only by control.",
    "Perfected. The deposit is identifiable cash proceeds, so perfection continues automatically past the 20-day period.",
    "Unperfected, because Bank did not file a new financing statement within 20 days.",
    "Gone. A security interest never follows proceeds into a bank account.",
  ],
  answer: 1,
  explain: "UCC § 9-315: a security interest attaches to identifiable proceeds, and perfection in identifiable cash proceeds (money, checks, deposit accounts) continues automatically with no 20-day cutoff. The control requirement applies when a deposit account is the original collateral, not when it holds proceeds. If the cash were commingled, Bank would trace it under the lowest intermediate balance rule.",
});
Object.assign(mcq("secured", "After default, Bank disposes of repossessed collateral"), {
  q: "After Debtor, a trucking company, defaults, Bank repossesses and sells a truck that secured a business loan. Bank sends no notice of the sale to Debtor or to other secured parties of record. The sale brings less than the debt, and Bank sues for the deficiency. The likely result:",
  explain: "UCC § 9-626: in a non-consumer transaction, when the secured party fails to follow the disposition rules there is a rebuttable presumption that a proper sale would have brought enough to cover the debt. Bank recovers a deficiency only to the extent it proves a compliant sale would still have fallen short. In consumer transactions, courts may apply an absolute bar instead.",
});

// ---------------------------------------------------------------- CLEANUP + OUTPUT
// House style: no em dashes. Titles use a colon; body text uses a colon.
// Paired or stacked dashes that a plain swap would mangle are rewritten by hand first.
const HAND = [
  [" — even non-denominational, even with opt-outs — ", " (even non-denominational, even with opt-outs) "],
  ["FEE SIMPLE DETERMINABLE — 'so long as,' 'until,' 'while' — automatically", "FEE SIMPLE DETERMINABLE ('so long as,' 'until,' 'while'): automatically"],
  ["MODIFIED — 50% bar:", "MODIFIED (50% bar):"],
  ["MODIFIED — 51% bar:", "MODIFIED (51% bar):"],
  ["CIVIL — bursting bubble (FRE 301):", "CIVIL (bursting bubble, FRE 301):"],
  ["EXPERT (702 — Daubert):", "EXPERT (702, Daubert):"],
  ["majority — no duty to retreat (stand your ground); minority — duty to retreat", "the majority imposes no duty to retreat (stand your ground); a minority requires retreat"],
];
const commaCases = [];
const tidy = (s) => {
  for (const [from, to] of HAND) s = s.split(from).join(to);
  // Sentence by sentence: a dash after an existing label colon becomes a comma, otherwise a colon.
  s = s.split(/(?<=[.;])\s+/).map((part) => {
    // A list marker such as (2) or (b) starts a fresh item, so the colon test restarts there.
    let ctx = "", emitted = false;
    return part.split(/\s*—\s*/).map((piece, i, all) => {
      const marker = [...piece.matchAll(/\((?:\d{1,2}|[a-e])\)\s/g)].pop();
      if (marker) { ctx = piece.slice(marker.index + marker[0].length); emitted = false; } else ctx += piece;
      if (i === all.length - 1) return piece;
      const useComma = emitted || /:(\s|$)/.test(ctx);
      if (useComma) commaCases.push(part);
      emitted = true;
      return piece + (useComma ? ", " : ": ");
    }).join("");
  }).join(" ");
  return s.replace(/\s{2,}/g, " ").trim();
};
const hash = (s) => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
};
const ORDER = ["conlaw", "contracts", "crimlaw", "evidence", "property", "torts", "civpro", "buslaw", "family", "trusts", "secured", "conflicts"];
const multiDash = [];
const note = (s) => { if ((s.match(/—/g) || []).length > 1) multiDash.push(s); return tidy(s); };

for (const [key, list] of Object.entries(NEW_QUESTIONS)) SUBJECTS[key].mcq.push(...list);
for (const [key, list] of Object.entries(NEW_QUESTIONS_2)) SUBJECTS[key].mcq.push(...list);
for (const [key, list] of Object.entries(NEW_CARDS)) SUBJECTS[key].flashcards.push(...list);
for (const [key, list] of Object.entries(NEW_ISSUES)) SUBJECTS[key].issues.push(...list);
SUBJECTS.conlaw.flashcards.push({
  front: "Tenth Amendment: Anti-Commandeering",
  back: "Congress may not COMMANDEER the states. It cannot order a state legislature to enact or refrain from enacting laws (New York v. United States; Murphy v. NCAA) or conscript state executive officers to run a federal program (Printz). Congress MAY regulate states directly on the same terms as private actors (Reno v. Condon), attach conditions to federal funds, or preempt state law by validly regulating private conduct.",
});

const out = ORDER.map((key) => {
  const s = SUBJECTS[key];
  return {
    key, name: s.name, short: s.short, color: s.color,
    cards: s.flashcards.map((c) => ({ id: hash(key + "c" + c.front), front: note(c.front), back: note(c.back) })),
    matching: s.matching.map((m) => ({ term: note(m.term), def: note(m.def) })),
    mcq: s.mcq.map((q) => ({ id: hash(key + "q" + q.q), q: note(q.q), choices: q.choices.map(note), answer: q.answer, explain: note(q.explain), ...(q.rule ? { rf: q.rule } : {}) })),
    issues: s.issues.map((i) => ({ fact: note(i.fact), spot: i.spot.map(note) })),
  };
});

// ---------------------------------------------------------------- SINGLE-RULE PROMPTS
// A card whose back is several labeled rules ("NON-DEADLY: ... DEADLY: ... RETREAT: ...") becomes one
// prompt per rule so each can be recalled and scheduled on its own. Element lists stay whole.
// The text of every answer is carried over unchanged from the audited card.
const ACR = new Set("UCC PMSI FRE MPC SOL RAP BFP UTC UPC LLC LP GP SMJ PJ JMOL TPM IIED NIED MBCA RUPA UPA USRAP UCCJEA UIFSA PKPA QDRO UPAA UPMAA ALI II III IV ID US PPB SOF TPB FS BIOC".split(" "));
const PROPER = [["m'naghten", "M'Naghten"], ["durham", "Durham"], ["claflin", "Claflin"], ["delaware", "Delaware"], ["virginia", "Virginia"], ["hertz", "Hertz"], ["erie", "Erie"], ["amendment", "Amendment"], ["daubert", "Daubert"]];
function sentenceCase(label) {
  let s = label.replace(/[A-Z0-9][A-Z0-9']*/g, (tok) => (ACR.has(tok) || !/[A-Z]{2}/.test(tok) ? tok : tok.toLowerCase())).replace(/ A /g, " a ");
  for (const [from, to] of PROPER) s = s.replace(new RegExp("\\b" + from + "\\b", "g"), to);
  return s.charAt(0).toUpperCase() + s.slice(1);
}
const LABEL_SRC = "(?:[A-Z]'?[A-Z]+|\\d+[A-Z]{2,})[A-Z0-9'&\\/\\-]*(?:[ ,](?:\\([^)]*\\)|[^:.;]){0,60})?";
const LABEL_RE = new RegExp("^(" + LABEL_SRC + "):\\s+([\\s\\S]+)$");
const balanced = (t) => (t.match(/\(/g) || []).length === (t.match(/\)/g) || []).length;
// "EXCEPTION:" belongs to the rule before it, so it never starts a prompt of its own.
const LABEL = { exec: (item) => { const m = LABEL_RE.exec(item); return m && m[1].length <= 75 && balanced(m[1]) && !/^EXCEPTIONS?$/.test(m[1]) ? m : null; }, test: (item) => !!LABEL.exec(item) };
function segment(back) {
  const parts = back.split(/\s(?=\(\d{1,2}\)\s)/);
  const first = parts.findIndex((p) => /^\(\d{1,2}\)\s/.test(p));
  if (first !== -1 && parts.length - first >= 2) return { intro: parts.slice(0, first).join(" "), items: parts.slice(first).map((p) => p.replace(/^\(\d{1,2}\)\s/, "")) };
  return { intro: "", items: back.split(new RegExp("(?<=[.;])\\s+(?=" + LABEL_SRC + ":\\s)")) };
}
const cleanIntro = (s) => { s = s.trim().replace(/\s+[A-Z][A-Z ]+:?$/, "").replace(/:$/, "").trim(); return s ? finish(s) : ""; };
const finish = (s) => { s = s.trim().replace(/[,;]$/, ""); return /[.!?)'"]$/.test(s) ? s : s + "."; };
const splits = [];
const ruleIds = {}; // subject -> parent front -> ids of the cards that now carry it
for (const s of out) {
  ruleIds[s.key] = {};
  const next = [];
  for (const c of s.cards) {
    let { intro, items } = segment(c.back);
    const kids = [];
    for (const item of items) {
      const m = LABEL.exec(item);
      if (m) kids.push({ label: m[1], body: m[2] });
      else if (kids.length) kids[kids.length - 1].body += " " + item;
      else intro = (intro + " " + item).trim();
    }
    const labeled = items.filter((it) => LABEL.test(it)).length;
    const lengths = kids.map((k) => k.body.length).sort((a, b) => a - b);
    const median = lengths.length ? lengths[Math.floor(lengths.length / 2)] : 0;
    const ok = kids.length >= 2 && labeled / items.length >= 0.7 && median >= 40 && c.back.length >= 200 && intro.length <= 170;
    if (!ok) {
      const parts = (c.back.match(/(?:^|\s)\(\d{1,2}\)\s/g) || []).length;
      if (parts >= 2) c.n = parts;
      next.push(c); ruleIds[s.key][c.front] = [c.id]; continue;
    }
    const made = kids.map((k) => ({
      id: hash(s.key + "c" + c.front + "|" + k.label), topic: c.front, ...(cleanIntro(intro) ? { context: cleanIntro(intro) } : {}),
      front: sentenceCase(k.label), back: ((b) => b.charAt(0).toUpperCase() + b.slice(1))(finish(k.body)),
    }));
    next.push(...made);
    ruleIds[s.key][c.front] = made.map((k) => k.id);
    splits.push({ subject: s.key, parent: c.front, intro, kids: made.map((k) => k.front) });
  }
  s.cards = next;
}

// ---------------------------------------------------------------- QUESTION -> RULE
// Each practice question points at the card that states its rule. A miss sends that card to review.
const RULES = {
  conlaw: [
    ["A state law prohibits trucks over 65 feet", "Dormant Commerce Clause"],
    ["Congress passes a law requiring all state DMVs", "Tenth Amendment: Anti-Commandeering"],
    ["A city ordinance prohibits all picketing", "Public Forum Analysis"],
    ["A state university denies a student-run Christian", "Public Forum Analysis"],
    ["Congress passes a statute making it a federal crime to possess a firearm", "Commerce Clause: Congressional Power"],
    ["A state law requires all candidates for state office", "Rational Basis Review"],
    ["A state passes a law requiring all attorneys", "Privileges & Immunities: Art. IV"],
    ["A city denies a permit for a parade", "Public Forum Analysis"],
    ["Federal law conditions all federal highway funds", "Spending Clause Conditions"],
    ["A state requires public school teachers to lead daily prayers", "Establishment Clause (Current Test)"],
  ],
  contracts: [
    ["Buyer orders 1,000 widgets", "UCC § 2-207 (Battle of Forms)"],
    ["A homeowner orally agrees to pay a contractor $20,000", "Statute of Frauds: MY LEGS"],
    ["Seller agrees in writing to sell Buyer 'all the corn", null],
    ["Buyer pays Seller $50,000 in advance", "UCC Risk of Loss (No Breach)"],
    ["On May 1, Seller mails Buyer an offer", "Mailbox Rule"],
    ["Seller offers to sell Buyer a car for $10,000", "Option Contracts"],
    ["A consumer buys a used car from a dealer", "Implied Warranties (UCC)"],
    ["Painter and Owner contract for Painter", "Modifications"],
    ["A agrees to buy B's restaurant", "Excuse by Non-Occurrence of Condition"],
  ],
  crimlaw: [
    ["Defendant breaks into a house at night", "Burglary (Common Law)"],
    ["Police, without a warrant, place a GPS device", "4th Amendment: Standing"],
    ["Defendant, suspecting his wife of infidelity", "Voluntary Manslaughter"],
    ["Officer stops Defendant's car for a broken taillight", "Automobile Exception"],
    ["Defendant agrees with co-conspirator to rob a bank", "Conspiracy"],
    ["Defendant points a loaded gun at Victim", "Larceny"],
    ["Officer pulls over a car for a broken taillight", "Terry Stop & Frisk"],
    ["Defendant is arrested for shoplifting", "Miranda Triggers"],
    ["Two friends decide to burglarize a home", "Accomplice Liability"],
    ["Officer obtains a search warrant for Defendant's home", "Exclusionary Rule & Exceptions"],
    ["Defendant intends to kill V", "Common Law Murder"],
  ],
  evidence: [
    ["In a personal injury case, plaintiff offers a hospital record", "Business Records Exception"],
    ["In a murder trial, the prosecution offers the victim's statement", "Hearsay Exceptions: Declarant UNAVAILABLE"],
    ["Defendant is charged with bank robbery", "Prior Bad Acts: FRE 404(b)"],
    ["Witness testifies that the light was red", "Impeachment: Prior Convictions (FRE 609)"],
    ["In a slip-and-fall case", "Subsequent Remedial Measures"],
    ["Plaintiff sues for breach of contract. During settlement", "Compromises & Settlement Offers"],
    ["In a homicide trial, Defendant claims self-defense", "Character Evidence: Criminal"],
    ["In a breach of contract trial, Plaintiff testifies from memory", "Best Evidence Rule (FRE 1002)"],
  ],
  property: [
    ["Owner conveys Blackacre 'to A for life, then to B and her heirs", "Remainders"],
    ["In a notice jurisdiction", "Recording Acts: Three Types"],
    ["L leases an apartment to T for one year", "Quiet Enjoyment / Constructive Eviction"],
    ["A and B own Blackacre as joint tenants", "Mortgage: Lien vs. Title Theory"],
    ["Owner conveys 'to A for life, then to A's children who reach 25.'", "Rule Against Perpetuities"],
    ["T leases a building from L for 5 years", "Subleases vs. Assignments"],
    ["Owner conveys 'to A, and her heirs, but if Whiteacre", "Defeasible Fees"],
    ["In a race-notice jurisdiction", "Recording Acts: Three Types"],
  ],
  torts: [
    ["A driver runs a red light and strikes a pedestrian", "Proximate Cause"],
    ["A bottling company uses", "Products Liability: Strict Liability"],
    ["Two negligent drivers, A and B", "Joint & Several Liability"],
    ["A freelance journalist publishes", "Defamation"],
    ["Doctor performs surgery on Patient", "Standard of Care"],
    ["Defendant negligently starts a fire", "Proximate Cause"],
    ["Restaurant negligently allows a wet floor", "Comparative Fault Schemes"],
    ["An employer's truck driver", "Vicarious Liability"],
  ],
  civpro: [
    ["Plaintiff (NY citizen) sues Defendant1", "Subject Matter Jurisdiction: Diversity"],
    ["Plaintiff sues Defendant in federal court for trademark", "Supplemental Jurisdiction"],
    ["Plaintiff sues Defendant in federal court (proper diversity)", "Claim Preclusion (Res Judicata)"],
    ["An Ohio plaintiff sues a California defendant", "Removal"],
    ["Plaintiff sues Defendant in federal court, then voluntarily dismisses", "Voluntary & Involuntary Dismissals"],
    ["Three passengers injured", "Supplemental Jurisdiction"],
    ["Plaintiff sues in federal district court for the Southern District", "Venue (Federal)"],
    ["Defendant files an answer with a 12(b)(6)", "12(b) Motions"],
  ],
  buslaw: [
    ["A director of XYZ Corp owns 10%", "Duty of Loyalty: Self-Dealing"],
    ["Three friends operate a coffee cart", "Partnership Formation"],
    ["A corporation's bylaws require unanimous director consent", "Agency: Actual vs. Apparent Authority"],
    ["Shareholder of a Delaware corporation", "Shareholder Derivative Suit"],
    ["A partner in a general partnership dies", "Partnership Dissolution"],
  ],
  family: [
    ["After 10 years of marriage", "Equitable Distribution (Majority)"],
    ["Husband and Wife sign a premarital agreement", "Premarital Agreements (UPAA)"],
    ["Parents divorce; court grants joint legal custody", "Child Support"],
  ],
  trusts: [
    ["Testator's will leaves '$10,000 to my niece Sarah.'", "Anti-Lapse Statute"],
    ["Settlor creates a revocable trust", "Revocable (Living) Trust"],
    ["Testator's will leaves '$100,000 to my husband", "Will Construction Rules"],
    ["Trustee of a family trust buys", "Trustee Duties"],
  ],
  secured: [
    ["Bank lends Dealer $100,000", "Priority: General Rules"],
    ["On June 1, Bank A files", "PMSI: Purchase Money Security Interest"],
    ["Bank perfects a security interest in Debtor's equipment by filing. Without", "Proceeds: Tracking & Continuation"],
    ["Bank's security interest in Debtor's equipment is perfected by filing. Debtor defaults", "Default: Remedies"],
    ["After Debtor, a trucking company", "Sale & Notice Requirements"],
  ],
  conflicts: [
    ["A New York domiciliary drives into Connecticut", "Choice of Law: Torts (Second Restatement § 145)"],
    ["A and B sign a contract in State X", "Choice of Law: Contracts (Second Restatement)"],
    ["A car accident occurs in State A", "Statute of Limitations: Choice of Law"],
  ],
};
const linkProblems = [];
let linked = 0;
for (const s of out) {
  const table = RULES[s.key] || [];
  for (const q of s.mcq) {
    if (q.rf) {
      const front = q.rf;
      delete q.rf;
      if (!ruleIds[s.key][front]) { linkProblems.push(`${s.key}: no card titled "${front}"`); q.rule = []; continue; }
      q.rule = ruleIds[s.key][front]; q.ruleName = front; linked++;
      continue;
    }
    const rows = table.filter(([prefix]) => q.q.startsWith(prefix));
    if (rows.length !== 1) { linkProblems.push(`${s.key}: ${rows.length} rule rows for "${q.q.slice(0, 50)}"`); q.rule = []; continue; }
    const front = rows[0][1];
    if (front === null) { q.rule = []; continue; }
    if (!ruleIds[s.key][front]) { linkProblems.push(`${s.key}: no card titled "${front}"`); q.rule = []; continue; }
    q.rule = ruleIds[s.key][front];
    q.ruleName = front;
    linked++;
  }
  for (const [prefix] of table) if (!s.mcq.some((q) => q.q.startsWith(prefix))) linkProblems.push(`${s.key}: no question starts "${prefix}"`);
  s.issues.forEach((i) => { i.id = hash(s.key + "i" + i.fact); });
}

// ---------------------------------------------------------------- ANSWER-LENGTH BALANCE
for (const [key, qStart, choiceStart, text] of CHOICE_OVERRIDES) {
  const subject = out.find((s) => s.key === key);
  const qs = subject.mcq.filter((q) => q.q.startsWith(qStart));
  if (qs.length !== 1) { linkProblems.push(`override: ${qs.length} questions start "${qStart}"`); continue; }
  const idx = qs[0].choices.map((c, i) => (c.startsWith(choiceStart) ? i : -1)).filter((i) => i >= 0);
  if (idx.length !== 1 || idx[0] === qs[0].answer) { linkProblems.push(`override: bad choice match "${choiceStart}" in "${qStart}"`); continue; }
  qs[0].choices[idx[0]] = text;
}
const longestIsRight = out.flatMap((s) => s.mcq).filter((q) => { const L = q.choices.map((c) => c.length); return L[q.answer] === Math.max(...L); }).length;

// Integrity checks
const problems = [...linkProblems];
for (const s of out) {
  const seen = new Set();
  for (const c of s.cards) {
    if (!c.front || !c.back) problems.push(`${s.key}: empty card`);
    if (seen.has(c.id)) problems.push(`${s.key}: duplicate card "${c.front}"`);
    seen.add(c.id);
  }
  for (const q of s.mcq) {
    if (q.choices.length !== 4) problems.push(`${s.key}: not 4 choices: ${q.q.slice(0, 40)}`);
    if (!(q.answer >= 0 && q.answer < 4)) problems.push(`${s.key}: bad answer index`);
    if (new Set(q.choices).size !== 4) problems.push(`${s.key}: repeated choice: ${q.q.slice(0, 40)}`);
    if (!q.explain) problems.push(`${s.key}: no explanation`);
    if (seen.has(q.id)) problems.push(`${s.key}: duplicate question`);
    seen.add(q.id);
    const blob = q.choices.join(" ") + " " + q.explain;
    if (/\b(choice|answer|option)s? \(?[A-D]\)?\b|\b[A-D] and [A-D]\b|of the above/i.test(blob)) problems.push(`${s.key}: refers to a choice by letter or position: ${q.q.slice(0, 50)}`);
  }
  for (const m of s.matching) if (!m.term || !m.def) problems.push(`${s.key}: empty pair`);
}

fs.mkdirSync(new URL("../dist/", import.meta.url), { recursive: true });
fs.writeFileSync(new URL("../dist/content.json", import.meta.url), "[\n" + out.map((s) => JSON.stringify(s)).join(",\n") + "\n]\n");

const total = (f) => out.reduce((n, s) => n + s[f].length, 0);
console.log(`corrections applied: ${fixes}`);
console.log(`cards ${total("cards")}, questions ${total("mcq")}, pairs ${total("matching")}, issue patterns ${total("issues")}`);
console.log(`correct answer is the longest choice in ${longestIsRight} of ${total("mcq")} questions (chance would be about a quarter)`);
console.log(`cards split: ${splits.length} into ${splits.reduce((n, x) => n + x.kids.length, 0)} single-rule prompts | questions linked to a rule: ${linked}`);
if (process.argv.includes("--splits")) for (const x of splits) console.log(`${x.subject} | ${x.parent}${x.intro ? " [ctx " + x.intro.length + "]" : ""} => ${x.kids.join(" | ")}`);
if (process.argv.includes("--review")) {
  const all = JSON.stringify(out);
  console.log(`sentences where a dash became a comma: ${new Set(commaCases).size}`);
  [...new Set(commaCases)].forEach((s) => console.log("  ~ " + tidy(s).slice(0, 200)));
  console.log("colon chains (label: text: text) left in one sentence:");
  const chains = new Set();
  for (const s of out) for (const c of [...s.cards.map((x) => x.back), ...s.mcq.map((x) => x.explain)])
    for (const part of c.split(/(?<=[.;])\s+/)) if ((part.match(/: /g) || []).length >= 3) chains.add(part);
  [...chains].forEach((s) => console.log("  # " + s.slice(0, 200)));
  void all;
}
console.log(problems.length ? "PROBLEMS:\n" + problems.join("\n") : "integrity checks passed");
console.log("remaining em dashes:", (JSON.stringify(out).match(/—/g) || []).length, "| double colons:", (JSON.stringify(out).match(/: :|::/g) || []).length);
