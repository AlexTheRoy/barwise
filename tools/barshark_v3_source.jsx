import React, { useState, useEffect, useMemo, useRef } from "react";
import { BookOpen, Brain, Layers, Target, Search, ChevronRight, ChevronLeft, RotateCcw, Check, X, Trophy, Flame, Anchor, Scale, Gavel, FileText, ArrowLeft, Shuffle, Award, Zap, Clock, TrendingUp } from "lucide-react";

// ============================================================================
// CONTENT
// ============================================================================

const SUBJECTS = {
  conlaw: {
    name: "Constitutional Law",
    short: "Con Law",
    section: "MBE",
    icon: Scale,
    color: "#D2691E",
    flashcards: [
      { front: "Standing — 3 Requirements", back: "(1) INJURY IN FACT — concrete & particularized, actual or imminent. (2) CAUSATION — fairly traceable to defendant's conduct. (3) REDRESSABILITY — favorable ruling will likely redress the injury." },
      { front: "Strict Scrutiny", back: "Law must be NECESSARY (narrowly tailored) to achieve a COMPELLING government interest. Government bears burden. Triggered by: suspect classifications (race, national origin, alienage) & fundamental rights (privacy, voting, interstate travel, marriage)." },
      { front: "Intermediate Scrutiny", back: "Law must be SUBSTANTIALLY RELATED to an IMPORTANT government interest. Government bears burden. Triggered by: gender (must show 'exceedingly persuasive justification'), illegitimacy, content-neutral speech regulations." },
      { front: "Rational Basis Review", back: "Law must be RATIONALLY RELATED to a LEGITIMATE government interest. Challenger bears burden. Default standard. Applied to: economic regulations, age, wealth, disability, sexual orientation (formally)." },
      { front: "Commerce Clause — Congressional Power", back: "Congress may regulate: (1) CHANNELS of interstate commerce (highways, waterways, airwaves), (2) INSTRUMENTALITIES & persons/things in interstate commerce, (3) ACTIVITIES SUBSTANTIALLY AFFECTING interstate commerce (aggregated for economic activity)." },
      { front: "Dormant Commerce Clause", back: "State laws DISCRIMINATING against out-of-state commerce are virtually per se invalid unless necessary to achieve an important non-economic interest with no reasonable non-discriminatory alternatives. Non-discriminatory laws judged under Pike balancing: invalid if burden clearly excessive relative to local benefits." },
      { front: "First Amendment — Content-Based", back: "Restrictions based on content of speech subject to STRICT SCRUTINY. Content-neutral time/place/manner restrictions in public forums: must be narrowly tailored to serve a significant interest AND leave open ample alternative channels." },
      { front: "Procedural Due Process — Mathews Balancing", back: "Court balances: (1) PRIVATE INTEREST affected by official action, (2) RISK of erroneous deprivation through current procedures & probable value of additional safeguards, (3) GOVERNMENT INTEREST including fiscal & administrative burdens of additional procedures." },
      { front: "Takings Clause — Regulatory Takings", back: "Per se taking: (1) physical invasion, (2) denial of ALL economically viable use (Lucas). Otherwise apply PENN CENTRAL balancing: (a) economic impact, (b) interference with investment-backed expectations, (c) character of government action." },
      { front: "Establishment Clause (Current Test)", back: "Kennedy v. Bremerton (2022) replaced Lemon with HISTORICAL PRACTICES & UNDERSTANDINGS test. Government practice consistent with historical tradition of the Founding era is permissible." },
      { front: "Free Exercise Clause", back: "Neutral, generally applicable laws that incidentally burden religion are subject to RATIONAL BASIS (Employment Division v. Smith). Laws targeting religion get STRICT SCRUTINY. RFRA requires strict scrutiny for federal actions." },
      { front: "Equal Protection — Facially Neutral Laws", back: "Plaintiff must show both DISCRIMINATORY IMPACT AND DISCRIMINATORY INTENT to trigger heightened scrutiny. Disparate impact alone is insufficient (Washington v. Davis)." },
      { front: "State Action Doctrine", back: "14th Amendment applies only to STATE ACTION. Private conduct triggers it when: (1) PUBLIC FUNCTION (running election, company town), or (2) SIGNIFICANT STATE INVOLVEMENT/entanglement (judicial enforcement of racial covenants, joint participation)." },
      { front: "Privileges & Immunities — Art. IV", back: "No state may discriminate against citizens of other states regarding FUNDAMENTAL RIGHTS (commercial activity, civil liberties). Only protects INDIVIDUALS (not corporations) and only US CITIZENS." },
      { front: "Free Speech — Categories of Unprotected Speech", back: "(1) Incitement (Brandenburg: directed to & likely to produce imminent lawless action), (2) Fighting words, (3) True threats, (4) Obscenity (Miller test), (5) Defamation, (6) Child pornography, (7) False commercial speech." },
      { front: "Procedural Due Process — Liberty/Property Interests", back: "PROPERTY: requires legitimate claim of entitlement (welfare benefits, public employment for cause, public education). LIBERTY: physical restraint, fundamental rights, government action damaging reputation + tangible harm (stigma-plus)." },
      { front: "Spending Clause Conditions", back: "Conditions on federal funding valid if: (1) for general welfare, (2) unambiguous, (3) related to federal program, (4) not unconstitutional, (5) not coercive (NFIB v. Sebelius — losing all Medicaid funds was coercive)." },
      { front: "Equal Protection — Affirmative Action", back: "Race-based programs get STRICT SCRUTINY. SFFA v. Harvard (2023) — using race in college admissions violates EP. Must consider individuals based on their experiences as individuals, not race." },
      { front: "Public Forum Analysis", back: "TRADITIONAL public forum (streets, parks, sidewalks): content-based = strict scrutiny; TPM allowed if narrowly tailored. DESIGNATED public forum: same rules while open. LIMITED public forum: reasonable + viewpoint-neutral. NONPUBLIC forum (mailboxes, military bases): reasonable + viewpoint-neutral." },
      { front: "Prior Restraints", back: "Heavy presumption of unconstitutionality. Must satisfy: (1) PROCEDURAL safeguards (prompt judicial review, short duration, burden on government). (2) Limited to narrow categories (national security, obscenity, etc.). Licensing schemes: must have narrow, objective, definite standards." },
      { front: "Symbolic Speech — O'Brien Test", back: "Government regulation of conduct with expressive element valid if: (1) within constitutional power, (2) furthers IMPORTANT or SUBSTANTIAL government interest, (3) interest UNRELATED to suppression of expression, (4) incidental restriction NO GREATER than necessary." },
      { front: "Bills of Attainder & Ex Post Facto", back: "BILL OF ATTAINDER: legislative act punishing named persons without trial. Prohibited in Art. I §§ 9-10 (fed & state). EX POST FACTO: criminalizes prior act, increases punishment, or alters evidence rules retroactively. Civil retroactivity OK if rational basis." },
      { front: "Equal Protection — Fundamental Rights", back: "Strict scrutiny for: (1) right to VOTE, (2) right to INTERSTATE TRAVEL, (3) right to ACCESS COURTS in certain matters, (4) PRIVACY rights (marriage, procreation, intimate relations, child-rearing). Education, welfare: NOT fundamental — rational basis." },
      { front: "Equal Protection — Voting", back: "ONE PERSON ONE VOTE for state/local legislative districts (close to equal population). Strict scrutiny for restrictions on the right to vote in state elections. Poll taxes: unconstitutional (Harper). Voter ID: balanced — Crawford v. Marion County allows reasonable ID requirements." },
      { front: "Privileges or Immunities (14th Amendment)", back: "Narrow — only protects rights of NATIONAL citizenship (travel between states, federal protection abroad, access to federal courts). Slaughter-House Cases gutted this clause. Distinct from Art. IV P&I (state discrimination)." },
      { front: "11th Amendment Sovereign Immunity", back: "Bars suits in federal court AGAINST STATES by: (1) citizens of another state, (2) citizens of same state (by interpretation — Hans v. Louisiana), (3) foreign citizens. EXCEPTIONS: state consent, Congress abrogation via § 5 of 14th Amendment, Ex parte Young (sue state OFFICIAL for prospective relief)." },
      { front: "Contracts Clause", back: "States cannot pass laws SUBSTANTIALLY IMPAIRING existing contracts unless: (1) significant & legitimate public purpose, (2) reasonable & necessary means. PRIVATE contracts: intermediate-like review. PUBLIC contracts (state is party): stricter scrutiny. Applies only to STATES, not federal government." },
      { front: "Justiciability — Mootness & Ripeness", back: "MOOTNESS: live controversy must exist throughout litigation. Exceptions: capable of repetition yet evading review, voluntary cessation, class actions. RIPENESS: claim must be ready for judicial decision — actual or imminent harm, not speculative." },
      { front: "Political Question Doctrine", back: "Federal courts won't decide questions when: (1) textually committed to another branch, (2) lack of judicially manageable standards, (3) impossibility of decision without policy determination, (4) lack of respect for coordinate branches, (5) need for unquestioning adherence to political decision, (6) potential for embarrassing multifarious pronouncements. Foreign affairs, impeachment, guarantee clause typical examples." },
    ],
    matching: [
      { term: "Marbury v. Madison", def: "Established judicial review of federal acts" },
      { term: "McCulloch v. Maryland", def: "Necessary & Proper; states can't tax federal entities" },
      { term: "Brown v. Board", def: "Separate is inherently unequal" },
      { term: "Miller Test", def: "Obscenity: prurient + patently offensive + lacks SLAPS value" },
      { term: "Central Hudson", def: "4-part test for commercial speech regulation" },
      { term: "Brandenburg", def: "Incitement: imminent + likely + intended lawless action" },
      { term: "Lemon Test (overruled)", def: "Old 3-part Establishment Clause analysis" },
      { term: "NY Times v. Sullivan", def: "Actual malice standard for public officials" },
      { term: "Lopez", def: "Limits on Commerce Clause — non-economic activity" },
      { term: "Printz", def: "Anti-commandeering of state executives" },
      { term: "Penn Central", def: "Regulatory takings balancing test" },
      { term: "Lucas", def: "Per se taking: denial of all economic use" },
      { term: "O'Brien Test", def: "Symbolic speech / conduct with expressive element" },
      { term: "Ex parte Young", def: "Suit against state official for prospective relief" },
    ],
    mcq: [
      {
        q: "A state law prohibits trucks over 65 feet long on state highways, though 48 of 50 states permit 75-foot trucks. The law applies equally to in-state and out-of-state trucks. An interstate trucking company challenges the law. The strongest argument against the law is:",
        choices: [
          "It violates the Privileges & Immunities Clause.",
          "It violates the Equal Protection Clause.",
          "Under Pike balancing, the burden on interstate commerce clearly exceeds the local benefits.",
          "It violates the Contracts Clause.",
        ],
        answer: 2,
        explain: "Non-discriminatory state laws affecting interstate commerce are judged under Pike v. Bruce Church: invalid if the burden on commerce is clearly excessive in relation to local benefits. With 48 states allowing longer trucks, the burden is substantial and the safety justification weak.",
      },
      {
        q: "Congress passes a law requiring all state DMVs to perform background checks before issuing driver's licenses. The strongest constitutional objection is:",
        choices: [
          "Violation of the Tenth Amendment anti-commandeering doctrine.",
          "Exceeds the Commerce Clause.",
          "Violates equal protection.",
          "Violates substantive due process.",
        ],
        answer: 0,
        explain: "Under Printz v. United States, Congress cannot commandeer state executive officials to enforce federal regulatory programs. This is a classic anti-commandeering problem.",
      },
      {
        q: "A city ordinance prohibits all picketing within 100 feet of a funeral. A religious group challenges it. The ordinance is most likely:",
        choices: [
          "Valid as a content-neutral time, place, and manner restriction if narrowly tailored and leaves open alternative channels.",
          "Invalid as a prior restraint.",
          "Invalid because funerals are public events.",
          "Valid under rational basis review.",
        ],
        answer: 0,
        explain: "Content-neutral TPM restrictions in public forums must be (1) content-neutral, (2) narrowly tailored to a significant interest, and (3) leave open ample alternative channels. Funeral buffer zones typically satisfy this.",
      },
      {
        q: "A state university denies a student-run Christian organization official recognition, while recognizing other ideological groups. The strongest constitutional claim is:",
        choices: [
          "Establishment Clause violation.",
          "Free Exercise violation requiring strict scrutiny.",
          "Viewpoint discrimination violating the Free Speech Clause.",
          "Equal Protection violation under rational basis.",
        ],
        answer: 2,
        explain: "Once a limited public forum is opened, the government cannot discriminate based on viewpoint. Denying recognition to a religious group while recognizing other ideological groups is viewpoint discrimination (Rosenberger v. Rector).",
      },
      {
        q: "Congress passes a statute making it a federal crime to possess a firearm within 1,000 feet of a school. The strongest constitutional objection is:",
        choices: [
          "Second Amendment violation.",
          "Exceeds Congress's Commerce Clause power because possession near a school is not economic activity substantially affecting interstate commerce.",
          "Tenth Amendment anti-commandeering.",
          "Vagueness under due process.",
        ],
        answer: 1,
        explain: "U.S. v. Lopez (1995) struck down the original Gun-Free School Zones Act on this exact ground. Mere possession near a school is non-economic local activity that does not substantially affect interstate commerce.",
      },
      {
        q: "A state law requires all candidates for state office to be at least 30 years old. A 28-year-old challenges the law. The court should apply:",
        choices: [
          "Strict scrutiny because voting is a fundamental right.",
          "Intermediate scrutiny.",
          "Rational basis review.",
          "Strict scrutiny because it restricts political speech.",
        ],
        answer: 2,
        explain: "Age is not a suspect classification, and there is no fundamental right to hold office (distinct from voting). Age-based eligibility requirements for office get rational basis review and almost always pass.",
      },
      {
        q: "A state passes a law requiring all attorneys practicing in the state to be state residents. An out-of-state attorney challenges the law. The strongest argument:",
        choices: [
          "Equal protection violation.",
          "Article IV Privileges & Immunities — discrimination against non-residents regarding fundamental right to pursue a livelihood.",
          "Dormant Commerce Clause violation.",
          "First Amendment violation.",
        ],
        answer: 1,
        explain: "The Article IV Privileges & Immunities Clause prohibits state discrimination against out-of-state citizens regarding fundamental rights including the right to pursue a common calling (Supreme Court of NH v. Piper).",
      },
      {
        q: "A city denies a permit for a parade by a controversial group but routinely grants permits to less controversial groups. The denial is most likely:",
        choices: [
          "Valid as a public safety measure.",
          "Invalid as viewpoint discrimination.",
          "Valid under the heckler's veto doctrine.",
          "Invalid only if the city's standards are unconstitutionally vague.",
        ],
        answer: 1,
        explain: "Denying permits based on the controversial nature of speech is viewpoint discrimination, which is presumptively unconstitutional even in limited public forums. The 'heckler's veto' (silencing speech because audience may react badly) is not a valid government interest.",
      },
      {
        q: "Federal law conditions all federal highway funds on states raising their drinking age to 21. A state challenges the condition. The condition is:",
        choices: [
          "Unconstitutional as commandeering.",
          "Constitutional under the spending power if not coercive and reasonably related.",
          "Unconstitutional because alcohol regulation is reserved to states.",
          "Unconstitutional as exceeding the Commerce Clause.",
        ],
        answer: 1,
        explain: "South Dakota v. Dole upheld this exact condition. Spending power conditions are valid if: (1) general welfare, (2) unambiguous, (3) related to the federal program, (4) not unconstitutional, (5) not coercive. Loss of 5% of highway funds was not coercive (contrast NFIB on Medicaid).",
      },
      {
        q: "A state requires public school teachers to lead daily prayers. Parents challenge under the Establishment Clause. The law is:",
        choices: [
          "Constitutional under historical practices test.",
          "Unconstitutional — government-led prayer in schools is coercive.",
          "Constitutional if students may opt out.",
          "Constitutional only for non-denominational prayers.",
        ],
        answer: 1,
        explain: "Engel v. Vitale and decades of precedent prohibit state-led prayer in public schools — even non-denominational, even with opt-outs — because of the inherent coercion on minors. Kennedy v. Bremerton did not overrule school prayer cases.",
      },
    ],
    issues: [
      { fact: "A federal statute requires state police to conduct firearm background checks.", spot: ["10th Amendment anti-commandeering", "Printz v. United States", "Distinction from Congress regulating state activity directly"] },
      { fact: "A state taxes only out-of-state wine sellers but not in-state ones.", spot: ["Dormant Commerce Clause — facial discrimination", "21st Amendment exception (limited)", "Granholm v. Heald"] },
      { fact: "A public school requires a moment of silence 'for prayer or meditation' each morning.", spot: ["Establishment Clause", "Wallace v. Jaffree", "Historical practices test (Kennedy v. Bremerton)"] },
      { fact: "City passes ordinance requiring all newsracks on public sidewalks to be removed for 'aesthetic reasons,' but allows commercial newsracks.", spot: ["Content-based discrimination", "Commercial vs. non-commercial speech", "Strict scrutiny analysis"] },
      { fact: "Congress passes a law allowing private citizens to sue states for patent infringement in federal court.", spot: ["11th Amendment sovereign immunity", "Abrogation under § 5 of 14th Amendment", "Florida Prepaid analysis"] },
    ],
  },

  contracts: {
    name: "Contracts & Sales",
    short: "Contracts",
    section: "MBE",
    icon: FileText,
    color: "#2E86AB",
    flashcards: [
      { front: "Offer — 3 Requirements", back: "(1) Manifestation of PRESENT INTENT to contract (objective standard — not jokes, invitations to negotiate, ads usually), (2) DEFINITE & CERTAIN terms (parties, subject, price, quantity), (3) COMMUNICATED to an identified offeree." },
      { front: "Acceptance", back: "Manifestation of assent to terms in manner invited or required by offer. Common law: MIRROR IMAGE RULE — must accept exact terms. UCC § 2-207: additional terms can become part of contract between merchants." },
      { front: "UCC § 2-207 (Battle of Forms)", back: "Definite acceptance with additional/different terms still forms a contract. Between MERCHANTS, additional terms become part of contract UNLESS: (a) offer expressly limits acceptance to its terms, (b) terms MATERIALLY ALTER, or (c) offeror objects within reasonable time." },
      { front: "Statute of Frauds — MY LEGS", back: "Must be in writing: MARRIAGE in consideration of, YEAR (cannot possibly be performed within one year), LAND (interest in real estate), EXECUTOR'S promise to pay estate debts personally, GOODS $500+ (UCC), SURETYSHIP (promise to answer for another's debt)." },
      { front: "Statute of Frauds — Exceptions", back: "Land: part performance (possession + payment + improvements). UCC Goods: (a) merchant confirmation, (b) specially manufactured goods, (c) admission in court, (d) part performance (limited to that part). Promissory estoppel may overcome SOF." },
      { front: "Parol Evidence Rule", back: "Prior or contemporaneous oral/written agreements that CONTRADICT a fully integrated writing are INADMISSIBLE. Exceptions: ambiguity, fraud, duress, mistake, illegality, condition precedent to formation, subsequent modifications, partial integration (consistent additional terms)." },
      { front: "Consideration", back: "BARGAINED-FOR exchange of legal detriment (or benefit). PAST consideration is NOT consideration. Preexisting duty rule: no consideration if already legally obligated. UCC exception: good-faith modifications need no new consideration." },
      { front: "Promissory Estoppel", back: "Substitute for consideration when: (1) PROMISE that promisor should reasonably expect to induce reliance, (2) REASONABLE & FORESEEABLE RELIANCE by promisee, (3) ACTUAL RELIANCE, (4) injustice avoidable only by enforcement." },
      { front: "Material Breach", back: "Substantial failure to perform that defeats the purpose of the contract. Non-breaching party may SUSPEND performance AND sue for damages. Minor breach: must continue performance but may sue for damages. Restatement factors: extent of deprivation, adequacy of compensation, forfeiture, likelihood of cure, good faith." },
      { front: "Anticipatory Repudiation", back: "Clear, unequivocal statement BEFORE performance is due that party will not perform. Non-repudiating party may: (1) sue immediately, (2) suspend performance, (3) await performance for commercially reasonable time, (4) treat contract as ended. Repudiation may be retracted before reliance." },
      { front: "Expectation Damages", back: "Put plaintiff in position AS IF contract performed. Formula: loss in value + consequential damages + incidental damages − costs avoided − loss avoided by mitigation. Must be foreseeable (Hadley v. Baxendale) and reasonably certain." },
      { front: "UCC Risk of Loss (No Breach)", back: "SHIPMENT contract: passes on delivery to carrier (default for FOB seller). DESTINATION contract: passes on tender at destination. NO CARRIER, merchant seller: passes on buyer's actual receipt. NO CARRIER, non-merchant seller: passes on tender." },
      { front: "Perfect Tender Rule (UCC)", back: "Buyer may reject goods if they fail to conform 'in any respect' to the contract. Limits: (1) INSTALLMENT contracts — only if substantial impairment, (2) seller's right to CURE (within time for performance, or reasonable belief tender acceptable), (3) acceptance bars rejection." },
      { front: "Mailbox Rule", back: "ACCEPTANCE effective on DISPATCH (when properly addressed & stamped). REJECTIONS & REVOCATIONS effective on RECEIPT. If rejection sent first then acceptance: whichever arrives first controls. Doesn't apply to option contracts (acceptance effective on receipt)." },
      { front: "Mutual Mistake", back: "Contract VOIDABLE by adversely affected party if: (1) mistake of FACT existing at time of contract, (2) concerning a BASIC ASSUMPTION on which contract was made, (3) has a MATERIAL EFFECT on agreed exchange, (4) party seeking avoidance did not bear the risk." },
      { front: "Unconscionability", back: "Court may refuse to enforce contract or clause that was unconscionable at time made. PROCEDURAL: unfair bargaining process (adhesion, hidden terms, no choice). SUBSTANTIVE: oppressive/shocking terms. Most courts require both to some degree." },
      { front: "Third-Party Beneficiaries", back: "INTENDED beneficiary (creditor or donee) can enforce. INCIDENTAL beneficiary cannot. Rights VEST when beneficiary: (1) materially relies, (2) assents at request, or (3) sues. After vesting, original parties cannot modify without beneficiary's consent." },
      { front: "Conditions", back: "EXPRESS conditions must be strictly satisfied; non-occurrence excuses performance. CONSTRUCTIVE conditions require substantial performance. Conditions may be EXCUSED by: waiver, estoppel, prevention/hindrance, anticipatory repudiation, impossibility." },
      { front: "Impracticability & Frustration", back: "IMPRACTICABILITY: performance excused if event not anticipated, non-occurrence basic assumption, no fault, no risk assumed. FRUSTRATION OF PURPOSE: principal purpose substantially frustrated; performance still possible but pointless (Krell v. Henry — coronation cases)." },
      { front: "Option Contracts", back: "Promise to keep offer open SUPPORTED BY CONSIDERATION (or recital of nominal consideration in some courts). Irrevocable for the option period. Acceptance effective on RECEIPT (mailbox rule doesn't apply). UCC § 2-205 FIRM OFFER: signed merchant offer in writing, irrevocable up to 90 days without consideration." },
      { front: "Mistake — Unilateral", back: "Generally NOT grounds for avoidance. EXCEPTIONS: (1) other party knew or had reason to know of mistake, (2) other party caused the mistake, (3) mistake would make enforcement unconscionable. Computational errors in bids: often relief if rescission promptly sought." },
      { front: "Misrepresentation", back: "Contract voidable if: (1) misrepresentation (assertion not in accord with facts), (2) FRAUDULENT (knowing/reckless) OR MATERIAL (induced reasonable reliance), (3) RELIANCE that was JUSTIFIABLE. Concealment & non-disclosure (where duty to disclose) count as misrepresentation." },
      { front: "Duress & Undue Influence", back: "DURESS: improper threat leaving no reasonable alternative (physical, economic — but mere hard bargaining not enough). UNDUE INFLUENCE: unfair persuasion of party under domination or in confidential relationship. Effect: contract voidable by victim." },
      { front: "Implied Warranties (UCC)", back: "(1) MERCHANTABILITY (§ 2-314) — goods fit for ordinary purposes; arises automatically when seller is merchant in goods of that kind. (2) FITNESS FOR PARTICULAR PURPOSE (§ 2-315) — seller knows buyer's purpose AND buyer relies on seller's skill/judgment to select. Both DISCLAIMABLE with conspicuous language (\"as is\" or specific language)." },
      { front: "Express Warranties (UCC)", back: "Created by: (1) AFFIRMATION OF FACT or PROMISE relating to goods, (2) DESCRIPTION of goods, (3) SAMPLE or MODEL. Must be part of basis of bargain. Seller's opinion or 'puffery' is not a warranty. Cannot disclaim language inconsistent with the warranty itself." },
      { front: "Damages — Reliance", back: "Put plaintiff in position AS IF contract never made. Out-of-pocket expenses reasonably incurred in reliance. Available when expectation damages too speculative or in promissory estoppel cases. Cannot exceed contract price (no windfalls)." },
      { front: "Damages — Restitution", back: "Prevent unjust enrichment — defendant returns benefits conferred. Available: breaching party's restitution (in some jurisdictions), non-breaching party recovery, quasi-contract. Measured by reasonable value of benefit conferred (not contract price)." },
      { front: "Specific Performance", back: "Equitable remedy compelling actual performance. Available when DAMAGES INADEQUATE: (1) UNIQUE goods (real estate always; art, heirlooms), (2) sentimental value, (3) damages uncertain. NOT for personal services (13th Amendment, supervision issues). Defenses: laches, unclean hands, hardship." },
      { front: "Modifications", back: "COMMON LAW: requires CONSIDERATION (preexisting duty rule). EXCEPTION: unanticipated difficulties + fair & equitable. UCC § 2-209: NO CONSIDERATION needed if modification in GOOD FAITH. Writing requirement: if SOF would apply to modified contract, or if NOM (no oral modification) clause." },
      { front: "Statute of Frauds — Writing Sufficient", back: "COMMON LAW: must contain essential terms (parties, subject, price, quantity) + signed by party to be charged. UCC § 2-201: signed writing showing quantity (other terms can be supplied). MERCHANT'S CONFIRMATION: signed by sender to merchant, recipient has 10 days to object." },
      { front: "Acceptance — UCC § 2-206", back: "Buyer's offer to buy goods invites acceptance by EITHER prompt promise to ship OR prompt shipment of conforming OR nonconforming goods. Nonconforming shipment = acceptance AND breach (unless seller seasonably notifies it's an accommodation, then only counteroffer)." },
      { front: "Excuse by Non-Occurrence of Condition", back: "Express conditions strictly construed. Excused by: (1) WAIVER (intentional relinquishment), (2) ESTOPPEL (detrimental reliance), (3) PREVENTION/HINDRANCE by party benefited, (4) ANTICIPATORY REPUDIATION, (5) IMPOSSIBILITY of performance of the condition, (6) AVOIDANCE OF FORFEITURE in equity." },
    ],
    matching: [
      { term: "Quasi-contract", def: "Restitution for unjust enrichment — no valid contract exists" },
      { term: "Liquidated damages", def: "Pre-agreed damages; valid if reasonable & actual damages hard to estimate" },
      { term: "Accord & satisfaction", def: "New agreement substituting for an existing obligation" },
      { term: "Novation", def: "Substitution of new party; original party released by all" },
      { term: "Assignment", def: "Transfer of contractual RIGHTS to a third party" },
      { term: "Delegation", def: "Transfer of contractual DUTIES to a third party" },
      { term: "Output contract", def: "Buyer agrees to buy all seller produces" },
      { term: "Requirements contract", def: "Seller agrees to supply all buyer needs" },
      { term: "Firm offer", def: "UCC merchant's signed written offer; irrevocable up to 90 days" },
      { term: "Option contract", def: "Offer made irrevocable by consideration" },
      { term: "Specific performance", def: "Equitable remedy — actual performance compelled" },
      { term: "Reliance damages", def: "Recovery of out-of-pocket expenses" },
      { term: "Implied-in-fact contract", def: "Contract formed by conduct rather than words" },
      { term: "Course of dealing", def: "Prior conduct between parties used to interpret terms" },
    ],
    mcq: [
      {
        q: "Buyer orders 1,000 widgets at $2 each from Seller, a merchant. Seller's acknowledgment states the same price and quantity but adds: 'All disputes subject to arbitration in Delaware.' Both parties are merchants. Is the arbitration clause part of the contract?",
        choices: [
          "Yes, automatically, because both are merchants under § 2-207.",
          "Only if it does not materially alter the contract.",
          "No, because the offer didn't mention arbitration.",
          "No, because additional terms always require express consent.",
        ],
        answer: 1,
        explain: "Under UCC § 2-207(2), between merchants additional terms become part of the contract unless they materially alter it. Most courts find arbitration clauses to be material alterations, so the term typically would NOT become part of the contract.",
      },
      {
        q: "A homeowner orally agrees to pay a contractor $20,000 to renovate a kitchen, work to start in 2 months and finish 4 months later. Before any work begins, the homeowner backs out. The Statute of Frauds:",
        choices: [
          "Bars enforcement because the contract is for over $500.",
          "Bars enforcement because it involves real estate.",
          "Does not bar enforcement because the contract can be performed within one year.",
          "Bars enforcement because it must be in writing.",
        ],
        answer: 2,
        explain: "The one-year provision applies only when the contract CANNOT POSSIBLY be performed within one year. Total time is 6 months. UCC $500 rule applies to goods, not services. Kitchen renovation is services, not transfer of real estate.",
      },
      {
        q: "Seller agrees in writing to sell Buyer 'all the corn I grow on my farm this season.' Seller produces 10,000 bushels but sells them all to a third party. Buyer sues. Buyer's strongest argument is:",
        choices: [
          "The contract was illusory because Seller could grow no corn.",
          "Output contracts are enforceable under UCC § 2-306; Seller must tender output in good faith.",
          "The contract fails for indefiniteness.",
          "The contract violates the Statute of Frauds.",
        ],
        answer: 1,
        explain: "Output contracts are explicitly enforceable under UCC § 2-306. The seller's obligation is mediated by the duty of good faith; the contract is not illusory because the seller is bound to deliver actual output in good faith.",
      },
      {
        q: "Buyer pays Seller $50,000 in advance for a custom yacht. Before delivery, the yacht is destroyed by lightning while still at Seller's marina. Both are non-merchants. Risk of loss:",
        choices: [
          "Was on Buyer because Buyer had paid.",
          "Was on Seller because the goods had not been tendered to Buyer.",
          "Was shared equally.",
          "Was on Buyer because the yacht was identified.",
        ],
        answer: 1,
        explain: "Under UCC § 2-509(3), when there is no carrier and seller is a non-merchant, risk of loss passes on TENDER of delivery. The yacht was still at Seller's marina, so risk had not passed. Payment alone does not shift risk.",
      },
      {
        q: "A homeowner promises a contractor $5,000 to fix the homeowner's gutters. The contractor begins work, then halfway through, the homeowner asks 'Could you also clean the driveway?' The contractor agrees and does both. The homeowner refuses to pay extra for the driveway. The contractor can recover:",
        choices: [
          "Nothing extra — no consideration for the driveway promise.",
          "The reasonable value of the driveway work under restitution.",
          "$5,000 plus a separate amount for the driveway under quasi-contract.",
          "Nothing because the original contract covers the work.",
        ],
        answer: 1,
        explain: "If no price was agreed for the additional work and no enforceable modification exists (no consideration in some jurisdictions, though UCC and modern Restatement may differ), the contractor can recover the reasonable value of the additional services under restitution/quasi-contract.",
      },
      {
        q: "Seller offers to sell Buyer a car for $10,000, saying 'This offer is firm for 30 days.' Seller is not a merchant. After 5 days, Seller sells the car to a third party and notifies Buyer. Buyer sues for breach. Buyer:",
        choices: [
          "Wins — the firm offer was irrevocable.",
          "Loses — without consideration, the offer was revocable; firm offer rule only applies to merchants.",
          "Wins under promissory estoppel.",
          "Wins because Buyer relied on the offer.",
        ],
        answer: 1,
        explain: "UCC § 2-205 firm offers require the offeror be a MERCHANT in goods of that kind. Without consideration or being a merchant, the offer is revocable at any time before acceptance. Selling to a third party + notification = effective revocation.",
      },
      {
        q: "A consumer buys a used car 'as is.' The car breaks down a week later due to a latent defect. Consumer sues for breach of implied warranty of merchantability. The disclaimer is:",
        choices: [
          "Ineffective against consumers.",
          "Effective — 'as is' disclaims implied warranties under UCC § 2-316(3).",
          "Effective only for express warranties.",
          "Effective only if conspicuous.",
        ],
        answer: 1,
        explain: "UCC § 2-316(3)(a) specifically allows disclaimers using 'as is,' 'with all faults,' or similar language to exclude implied warranties. (State consumer protection acts may override this in some jurisdictions, but pure UCC analysis honors 'as is.')",
      },
      {
        q: "Painter and Owner contract for Painter to paint Owner's house for $8,000. Halfway through, Painter says the job is more difficult than expected and demands $10,000. Owner agrees in writing. Painter completes. Owner refuses to pay anything over $8,000. Under common law, Painter recovers:",
        choices: [
          "$10,000 — they agreed.",
          "$8,000 — modification lacked consideration under the preexisting duty rule.",
          "$10,000 if unanticipated difficulties existed.",
          "Nothing — modification was made under duress.",
        ],
        answer: 1,
        explain: "Under the common law preexisting duty rule, a promise to do what one is already obligated to do is not consideration for a modification. Without new consideration (or unanticipated difficulties under the Restatement exception), the modification is unenforceable.",
      },
      {
        q: "A and B contract for the sale of B's restaurant. The contract requires A to obtain financing within 30 days. A makes no effort to obtain financing and the deal falls through. B sues for damages. B's strongest argument is:",
        choices: [
          "The condition was excused by A's prevention/hindrance.",
          "A breached the implied duty of good faith by making no effort.",
          "The financing clause was unconscionable.",
          "The contract is voidable by A only.",
        ],
        answer: 1,
        explain: "Every contract has an implied duty of good faith and fair dealing. When a party's performance is subject to a condition within that party's control (like obtaining financing), the party must make GOOD FAITH efforts to satisfy the condition. Doing nothing breaches this duty.",
      },
    ],
    issues: [
      { fact: "Seller delivers 990 of 1,000 ordered widgets, a day late.", spot: ["Perfect tender rule (UCC)", "Seller's cure rights", "Material vs. minor breach", "Substantial performance (common law)"] },
      { fact: "Uncle promises nephew $10,000 if nephew refrains from smoking until 21. Nephew complies.", spot: ["Consideration via forbearance", "Hamer v. Sidway", "Legal detriment"] },
      { fact: "Painter agrees to paint house for $5,000; halfway through, demands $7,000 to finish. Owner pays.", spot: ["Preexisting duty rule", "Lack of consideration for modification", "Duress"] },
      { fact: "Buyer signs contract to purchase rare painting. Before delivery, seller decides to keep it.", spot: ["Specific performance — unique goods", "Inadequacy of damages", "Equitable remedies"] },
      { fact: "A orally agrees to lease commercial property to B for 18 months at $2,000/month.", spot: ["Statute of Frauds — one year provision", "Part performance exception", "Promissory estoppel"] },
    ],
  },

  crimlaw: {
    name: "Criminal Law & Procedure",
    short: "Crim Law/Pro",
    section: "MBE",
    icon: Gavel,
    color: "#A23E48",
    flashcards: [
      { front: "Mens Rea — Common Law Hierarchy", back: "(1) SPECIFIC INTENT — solicitation, conspiracy, attempt, first-degree murder, assault, larceny, embezzlement, false pretenses, robbery, burglary, forgery. (2) MALICE — common law murder, arson. (3) GENERAL INTENT — battery, rape, kidnapping, false imprisonment. (4) STRICT LIABILITY — statutory rape, public welfare offenses." },
      { front: "MPC Mens Rea (4 Levels)", back: "(1) PURPOSELY — conscious object to engage in conduct/cause result. (2) KNOWINGLY — aware nearly certain. (3) RECKLESSLY — conscious disregard of substantial unjustifiable risk (default). (4) NEGLIGENTLY — should be aware of substantial unjustifiable risk." },
      { front: "Felony Murder", back: "Unintended killing during commission of inherently dangerous felony (BARRK: Burglary, Arson, Rape, Robbery, Kidnapping). Killing must be FORESEEABLE and during felony OR immediate flight. Co-felons liable. Limits: independent felonious purpose required (no felony murder for assault)." },
      { front: "Common Law Murder", back: "Unlawful killing of another human being with MALICE AFORETHOUGHT. Malice = (1) intent to kill, (2) intent to cause serious bodily harm, (3) depraved heart (reckless indifference), or (4) felony murder." },
      { front: "Voluntary Manslaughter", back: "Intentional killing reduced from murder by ADEQUATE PROVOCATION: (1) provocation that would arouse heat of passion in reasonable person, (2) defendant actually provoked, (3) no time to cool off, (4) defendant didn't actually cool off. Words alone usually insufficient." },
      { front: "Involuntary Manslaughter", back: "Unintentional killing resulting from: (1) CRIMINAL NEGLIGENCE (gross deviation from reasonable care), or (2) UNLAWFUL ACT (misdemeanor manslaughter — during commission of malum in se misdemeanor or non-dangerous felony)." },
      { front: "Larceny", back: "(1) TRESPASSORY TAKING, (2) CARRYING AWAY (asportation — slightest movement suffices), (3) of PERSONAL PROPERTY of another, (4) with INTENT TO PERMANENTLY DEPRIVE. Intent must exist AT TIME of taking (continuing trespass doctrine fills the gap if intent forms later)." },
      { front: "Burglary (Common Law)", back: "(1) BREAKING (actual or constructive — fraud, threat, chimney), (2) ENTERING (any part of body or instrument), (3) DWELLING (4) of ANOTHER, (5) at NIGHTTIME, (6) with INTENT TO COMMIT A FELONY THEREIN at time of entry. Modern statutes relax most elements." },
      { front: "Conspiracy", back: "(1) AGREEMENT between 2 or more (Wharton's Rule: no conspiracy if crime inherently requires 2+, e.g., dueling, adultery, bigamy). (2) INTENT TO AGREE. (3) INTENT TO ACHIEVE OBJECTIVE. (4) Majority: OVERT ACT in furtherance (any act, however slight). Pinkerton: co-conspirator liable for foreseeable crimes in furtherance." },
      { front: "Attempt", back: "(1) SPECIFIC INTENT to commit target offense, (2) SUBSTANTIAL STEP toward commission (MPC) or proximate to completion (common law). Legal impossibility = defense; factual impossibility ≠ defense." },
      { front: "Self-Defense", back: "NON-DEADLY: reasonable belief of imminent unlawful force. DEADLY: reasonable belief of imminent death/serious bodily harm. RETREAT: majority — no duty to retreat (stand your ground); minority — duty to retreat before deadly force unless in own home (castle doctrine)." },
      { front: "Insanity — Tests", back: "M'NAGHTEN: didn't know nature/quality of act OR didn't know it was wrong. IRRESISTIBLE IMPULSE: couldn't control conduct due to mental disease. DURHAM: act was 'product of' mental disease. MPC/ALI: lacked substantial capacity to appreciate criminality OR conform conduct (combines M'Naghten + irresistible impulse)." },
      { front: "Miranda Triggers", back: "Required when: (1) CUSTODY (reasonable person wouldn't feel free to leave; objective test) AND (2) INTERROGATION (express questioning OR words/actions police should know likely to elicit incriminating response). PUBLIC SAFETY exception applies (NY v. Quarles)." },
      { front: "4th Amendment — Standing", back: "Reasonable expectation of privacy. Overnight guests: YES. Casual visitor for commercial purpose: NO. Car passenger: no standing in vehicle but yes in own person/effects. Owner who isn't present: yes. Curtilage: yes; open fields: no." },
      { front: "Warrant Exceptions (ESCAPIST)", back: "Exigent circumstances (hot pursuit, evidence destruction, emergency), Search Incident to lawful Arrest (person + wingspan), Consent (voluntary; any co-occupant with apparent authority), Automobile (probable cause), Plain view (lawfully present + immediately apparent), Inventory (standardized), Stop & frisk (Terry — reasonable suspicion)." },
      { front: "Search Incident to Arrest", back: "Lawful custodial arrest permits warrantless search of: (1) ARRESTEE'S PERSON, (2) AREA WITHIN IMMEDIATE CONTROL (wingspan), (3) PASSENGER COMPARTMENT of vehicle if arrestee unsecured & within reach OR evidence of crime of arrest may be found (Arizona v. Gant). Phones require warrant (Riley v. California)." },
      { front: "Terry Stop & Frisk", back: "STOP: reasonable articulable suspicion of criminal activity. FRISK: separate reasonable suspicion subject is armed & dangerous; pat-down of outer clothing only. Plain feel doctrine: contraband immediately apparent may be seized." },
      { front: "Confrontation Clause (Crawford)", back: "TESTIMONIAL out-of-court statements inadmissible against criminal defendant unless: (1) declarant unavailable AND (2) defendant had PRIOR OPPORTUNITY TO CROSS-EXAMINE. Testimonial = primary purpose to establish past facts for criminal prosecution (formal statements to police, prior testimony)." },
      { front: "6th Amendment Right to Counsel", back: "OFFENSE-SPECIFIC (only for charged offense). Attaches at INITIATION OF ADVERSARIAL PROCEEDINGS (formal charge, preliminary hearing, indictment, information, arraignment). Distinct from Miranda's 5th Amendment right to counsel (custodial interrogation; not offense-specific)." },
      { front: "Double Jeopardy", back: "Same OFFENSE (Blockburger: each statute requires proof of element the other doesn't). Same SOVEREIGN (separate sovereigns doctrine — fed/state OK). Attaches: jury sworn / first witness in bench trial. Mistrial: retrial OK if manifest necessity or defendant's motion." },
      { front: "Exclusionary Rule & Exceptions", back: "Evidence from constitutional violations excluded. EXCEPTIONS: (1) GOOD FAITH (Leon — warrant believed valid), (2) INEVITABLE DISCOVERY, (3) INDEPENDENT SOURCE, (4) ATTENUATION (sufficient passage of time/intervening acts), (5) IMPEACHMENT use, (6) KNOCK-AND-ANNOUNCE violations." },
      { front: "Accomplice Liability", back: "(1) AIDS, COUNSELS, OR ENCOURAGES principal, (2) with INTENT that crime be committed. Accomplice liable for PLANNED crime PLUS all other foreseeable crimes committed in furtherance. Mere presence insufficient — must intend to assist. Withdrawal: must repudiate AND neutralize prior assistance OR notify authorities." },
      { front: "Solicitation", back: "(1) ASKING, ENTICING, ENCOURAGING another (2) to COMMIT A FELONY OR SERIOUS MISDEMEANOR (3) with INTENT that crime be committed. Complete when request made — no need for response. MERGES into completed crime or attempt. Renunciation defense in MPC if voluntary & complete." },
      { front: "Necessity (Choice of Evils)", back: "Defendant reasonably believed criminal conduct was necessary to AVOID GREATER HARM. Available for natural/physical pressures (not human threats — that's duress). Requires: imminent threat, no legal alternative, defendant didn't create situation, harm caused < harm avoided. NOT available for homicide in most jurisdictions." },
      { front: "Duress", back: "Defendant reasonably believed unlawful threat of IMMEDIATE DEATH OR SERIOUS BODILY INJURY to self or family would result from non-compliance. NOT available for homicide (most jurisdictions). Threats by humans (vs. natural — necessity). Must reasonably believe no escape." },
      { front: "Mistake of Fact vs. Law", back: "MISTAKE OF FACT: defense if it NEGATES MENS REA. Specific intent: any honest mistake. General intent: must be reasonable. Strict liability: no defense. MISTAKE OF LAW: generally NOT a defense (\"ignorance of law no excuse\"). Exceptions: official misstatement of law, statute requires knowledge of law, statute not published." },
      { front: "Plain View Doctrine", back: "Officer may SEIZE evidence without warrant if: (1) officer LAWFULLY PRESENT at vantage point, (2) lawfully has access to item, (3) item's INCRIMINATING CHARACTER immediately apparent (probable cause). Inadvertence NOT required (Horton v. California). Curtilage protected, but plain view from public vantage point usually OK." },
      { front: "Consent Searches", back: "Voluntary consent obviates warrant requirement. Voluntariness: TOTALITY OF CIRCUMSTANCES (age, education, custody, knowledge of right to refuse — not required). CO-OCCUPANT consent: any with APPARENT AUTHORITY over common areas. But PHYSICALLY PRESENT objecting occupant defeats consent (Georgia v. Randolph)." },
      { front: "Automobile Exception", back: "Vehicle + PROBABLE CAUSE that contains evidence/contraband → warrantless search of vehicle AND ANY CONTAINERS inside that could hold the item. Includes locked containers (California v. Acevedo). Mobility + reduced privacy expectation justify exception. Applies even after car secured." },
      { front: "Suspicion Standards Hierarchy", back: "REASONABLE SUSPICION: articulable basis (more than hunch) — for Terry stop & frisk. PROBABLE CAUSE: fair probability of criminal activity / evidence — for arrest, warrant, full search. BEYOND REASONABLE DOUBT: trial conviction. PREPONDERANCE: most civil and some sentencing facts." },
      { front: "Identification Procedures", back: "DUE PROCESS challenges: identification inadmissible if procedure UNNECESSARILY SUGGESTIVE AND created SUBSTANTIAL LIKELIHOOD of misidentification (totality). 6TH AMENDMENT: right to counsel attaches at POST-INDICTMENT line-ups (NOT photo arrays, pre-charge IDs). Manson v. Brathwaite reliability factors." },
      { front: "Voluntariness of Confessions", back: "Confession must be VOLUNTARY (5th & 14th Amendment Due Process). Considers TOTALITY: length of detention, physical coercion, deprivation, deception (some allowed), suspect's vulnerability (age, mental capacity). Required SEPARATELY from Miranda — Miranda compliance doesn't guarantee voluntariness." },
      { front: "Massiah Doctrine", back: "After 6th Amendment right to counsel attaches (formal charges), POLICE/AGENTS may not DELIBERATELY ELICIT incriminating statements from charged defendant without counsel. Offense-specific. Distinct from Miranda (5th Am., requires custody)." },
      { front: "Knock-and-Announce", back: "Police executing warrant must KNOCK AND ANNOUNCE presence before entry. Wait reasonable time. EXCEPTIONS: futility, exigency (evidence destruction, danger). VIOLATION: does NOT trigger exclusionary rule (Hudson v. Michigan); civil remedies only." },
      { front: "Stop Standards (Terry)", back: "STOP requires REASONABLE SUSPICION based on articulable facts. FRISK requires SEPARATE reasonable suspicion subject is ARMED AND DANGEROUS. Pat down OUTER clothing ONLY for weapons. Plain feel: contraband immediately apparent may be seized. Duration must be brief & reasonably related to purpose." },
      { front: "Probable Cause for Arrest", back: "FAIR PROBABILITY based on TOTALITY of circumstances. Sources: officer observation, victim/witness statements, informant tips (Gates totality — no longer Aguilar-Spinelli rigid). Felony in public: warrantless arrest OK. Misdemeanor: usually only if committed in officer's presence." },
    ],
    matching: [
      { term: "Larceny by trick", def: "Obtain possession by misrepresentation; title doesn't pass" },
      { term: "False pretenses", def: "Obtain title by misrepresentation of present/past fact" },
      { term: "Embezzlement", def: "Fraudulent conversion of property in lawful possession" },
      { term: "Robbery", def: "Larceny + force or threat from person/presence" },
      { term: "Extortion", def: "Obtaining property by future threats (blackmail)" },
      { term: "Pinkerton Rule", def: "Co-conspirator liable for foreseeable crimes in furtherance" },
      { term: "Wharton's Rule", def: "No conspiracy if crime requires 2+ participants" },
      { term: "Merger", def: "Solicitation/attempt merge into completed crime" },
      { term: "Blockburger Test", def: "Double jeopardy same-offense analysis" },
      { term: "Miranda triggers", def: "Custody + interrogation" },
      { term: "Massiah", def: "6th Am. right to counsel — deliberate elicitation" },
      { term: "Terry", def: "Stop & frisk requires reasonable suspicion" },
      { term: "Plain view doctrine", def: "Lawful vantage + immediately apparent contraband" },
      { term: "Fruit of poisonous tree", def: "Derivative evidence from illegal search excluded" },
    ],
    mcq: [
      {
        q: "Defendant breaks into a house at night intending to steal a TV. Once inside, he finds no TV and leaves. He is charged with burglary at common law. Is he guilty?",
        choices: [
          "No, because he didn't take anything.",
          "No, because he must commit the intended felony.",
          "Yes, because burglary is complete on breaking and entering with the requisite intent.",
          "No, because larceny requires actual taking.",
        ],
        answer: 2,
        explain: "Common law burglary is complete the moment of breaking and entering with intent to commit a felony inside. The intended felony need not be completed.",
      },
      {
        q: "Police, without a warrant, place a GPS device on a suspect's car and track him for 28 days. Tracking yields drug evidence. The defendant moves to suppress. The court should:",
        choices: [
          "Deny the motion; cars on public roads have no privacy expectation.",
          "Grant the motion; physical attachment of GPS is a Fourth Amendment 'search' under Jones.",
          "Deny because of the automobile exception.",
          "Grant only if tracking exceeded a reasonable duration.",
        ],
        answer: 1,
        explain: "United States v. Jones (2012) held that physically attaching a GPS device to a vehicle is a 'search' under the Fourth Amendment, requiring a warrant.",
      },
      {
        q: "Defendant, suspecting his wife of infidelity, returns home and finds her in bed with another man. He immediately seizes his hunting knife and kills the man. Charged with murder, his best defense is:",
        choices: [
          "Self-defense.",
          "Insanity.",
          "Voluntary manslaughter due to adequate provocation.",
          "Diminished capacity.",
        ],
        answer: 2,
        explain: "Discovering one's spouse in adultery is a classic 'adequate provocation' at common law, reducing murder to voluntary manslaughter if all four elements are met (provocation, actual heat of passion, no cooling time, no actual cool-off).",
      },
      {
        q: "Officer stops Defendant's car for a broken taillight. Smelling marijuana, Officer searches the entire car, including a locked briefcase in the trunk, finding drugs. The search of the briefcase is:",
        choices: [
          "Invalid; the automobile exception doesn't cover locked containers.",
          "Valid under the automobile exception (California v. Acevedo).",
          "Invalid; required a separate warrant for the briefcase.",
          "Valid only as search incident to arrest.",
        ],
        answer: 1,
        explain: "California v. Acevedo: the automobile exception extends to any container in a vehicle when there is probable cause to believe contraband is present. The smell of marijuana provides probable cause for the entire vehicle, including locked containers.",
      },
      {
        q: "Defendant agrees with co-conspirator to rob a bank. Co-conspirator, during the robbery, kills a guard. Defendant did not know co-conspirator was armed. Defendant is charged with murder. Defendant is:",
        choices: [
          "Not liable; he didn't intend the killing.",
          "Liable under Pinkerton because the killing was foreseeable in a bank robbery.",
          "Liable only if he was present at the robbery.",
          "Not liable; co-conspirators are not vicariously liable.",
        ],
        answer: 1,
        explain: "Under Pinkerton, co-conspirators are liable for foreseeable crimes committed in furtherance of the conspiracy. Killing during an armed robbery is foreseeable, particularly under felony murder principles, even if a particular defendant did not know of the weapon.",
      },
      {
        q: "Defendant points a loaded gun at Victim and demands his wallet. Victim hands it over. Defendant runs away. What crime(s) has Defendant committed?",
        choices: [
          "Larceny only.",
          "Robbery only — which includes the larceny.",
          "Assault and larceny.",
          "Robbery and assault, which do not merge.",
        ],
        answer: 1,
        explain: "Robbery is larceny + force or threat from person/presence. The assault (apprehension of imminent harm) and larceny both merge into the single charge of robbery — robbery encompasses both elements.",
      },
      {
        q: "Officer pulls over a car for a broken taillight and orders the driver out. Without any specific articulable suspicion of weapons, Officer pats down the driver and finds drugs. The pat-down is:",
        choices: [
          "Valid — incident to traffic stop.",
          "Invalid — Terry pat-down requires separate reasonable suspicion the person is armed and dangerous.",
          "Valid — automobile exception covers driver.",
          "Valid because the driver was out of the car.",
        ],
        answer: 1,
        explain: "While ordering the driver out of the car during a traffic stop is permissible (Pennsylvania v. Mimms), a Terry frisk requires ADDITIONAL reasonable suspicion that the person is armed and dangerous. A frisk based solely on a traffic stop is invalid.",
      },
      {
        q: "Defendant is arrested for shoplifting. At the police station, before any warnings, an officer says, 'You know, the store has cameras everywhere.' Defendant confesses. The confession is:",
        choices: [
          "Admissible — no interrogation occurred.",
          "Inadmissible — the statement was the functional equivalent of interrogation.",
          "Admissible because deception is allowed.",
          "Admissible because defendant volunteered the confession.",
        ],
        answer: 1,
        explain: "Under Rhode Island v. Innis, 'interrogation' under Miranda includes not just direct questions but also words or actions that police should know are reasonably likely to elicit an incriminating response. Mentioning cameras to a shoplifting suspect is functional interrogation.",
      },
      {
        q: "Two friends decide to burglarize a home. One stays in the car as lookout while the other enters and steals jewelry. The lookout is:",
        choices: [
          "Not liable; he was outside the home.",
          "Liable as an accomplice — aided with intent to assist the burglary.",
          "Liable only for conspiracy, not burglary.",
          "Liable for conspiracy only because he didn't enter.",
        ],
        answer: 1,
        explain: "Accomplice liability requires (1) aid/encouragement and (2) intent to assist the crime. Serving as a lookout is classic aid. The lookout is liable for burglary (as accomplice) AND conspiracy (separate inchoate crime, no merger).",
      },
      {
        q: "Officer obtains a search warrant for Defendant's home based on an informant's tip. The warrant was issued in good faith. The tip turns out to be totally false and the magistrate erred in finding probable cause. Evidence found in the search is:",
        choices: [
          "Inadmissible because there was no probable cause.",
          "Admissible under Leon good-faith exception.",
          "Inadmissible because the warrant was defective.",
          "Admissible only if the officer also had probable cause independently.",
        ],
        answer: 1,
        explain: "United States v. Leon — when officers act in good-faith reliance on a facially valid warrant, the exclusionary rule does not apply even if probable cause is later found lacking. Exceptions: officer knew warrant lacked PC, magistrate abandoned judicial role, warrant facially deficient.",
      },
      {
        q: "Defendant intends to kill V. He fires at V but misses, killing X (a bystander). Defendant is charged with murder of X. Under transferred intent:",
        choices: [
          "Defendant has no intent as to X, so cannot be guilty of murder.",
          "Defendant's intent to kill V transfers to X — guilty of murder.",
          "Guilty only of involuntary manslaughter.",
          "Guilty of attempted murder of V but not murder of X.",
        ],
        answer: 1,
        explain: "Transferred intent applies in criminal law (homicide especially): intent to kill one person transfers to the actual victim. Defendant is guilty of murder of X AND attempted murder of V (separate crimes, no merger).",
      },
    ],
    issues: [
      { fact: "During an armed robbery, accomplice's gun accidentally discharges, killing a bystander.", spot: ["Felony murder rule", "Co-felon liability (agency vs. proximate cause theory)", "BARRK predicate offenses"] },
      { fact: "Officer asks suspect 'where's the gun?' before reading Miranda; gun is in a school playground.", spot: ["Public safety exception", "New York v. Quarles", "Custodial interrogation triggers"] },
      { fact: "Defendant aims to kill rival but misses and kills bystander.", spot: ["Transferred intent doctrine", "First-degree murder analysis", "Felony murder if during another felony"] },
      { fact: "Police follow suspect into his apartment after he flees a traffic stop, observing drugs on the table.", spot: ["Hot pursuit exigent circumstances", "Plain view doctrine", "Welsh v. Wisconsin limits for minor offenses"] },
      { fact: "Defendant agrees to be getaway driver for robbery. Gets cold feet, drives away before crime begins. Robbery occurs anyway.", spot: ["Conspiracy formation (still liable)", "Withdrawal defense — must neutralize or notify", "Accomplice liability — no aid given"] },
    ],
  },

  evidence: {
    name: "Evidence",
    short: "Evidence",
    section: "MBE",
    icon: Search,
    color: "#8B5A3C",
    flashcards: [
      { front: "Relevance — FRE 401", back: "Evidence is RELEVANT if it has ANY tendency to make a fact MORE or LESS probable than without the evidence AND the fact is of consequence to the action. Low bar — 'any tendency.'" },
      { front: "FRE 403 Balancing", back: "Relevant evidence may be excluded if probative value is SUBSTANTIALLY OUTWEIGHED by danger of: (1) unfair prejudice, (2) confusing the issues, (3) misleading the jury, (4) undue delay, (5) wasting time, (6) needlessly cumulative." },
      { front: "Hearsay — Definition", back: "(1) STATEMENT — oral, written, or assertive conduct, (2) OUT-OF-COURT, (3) Offered to prove TRUTH OF MATTER ASSERTED. NON-HEARSAY uses: state of mind, effect on listener, verbal acts (operative legal effect), prior identification, prior consistent statement (rebut motive to fabricate)." },
      { front: "Hearsay Exceptions — Declarant Available", back: "(1) Present sense impression, (2) excited utterance, (3) then-existing state of mind/physical condition, (4) statements for medical diagnosis, (5) recorded recollection, (6) business records, (7) public records, (8) learned treatises, (9) ancient documents (20+ yrs), (10) reputation, (11) judgments." },
      { front: "Hearsay Exceptions — Declarant UNAVAILABLE", back: "(1) FORMER TESTIMONY — given at prior proceeding, party had opportunity & motive to develop. (2) DYING DECLARATION — homicide or civil case; belief of imminent death; concerns cause. (3) STATEMENT AGAINST INTEREST. (4) Statement of personal/family history. (5) Forfeiture by wrongdoing." },
      { front: "Statements of Party-Opponent (Non-Hearsay)", back: "FRE 801(d)(2). Any statement offered against opposing party that is: (a) party's own statement, (b) adopted by party, (c) authorized statement, (d) by agent/employee within scope, or (e) by co-conspirator during & in furtherance of conspiracy. NOT exceptions — these are categorically non-hearsay." },
      { front: "Business Records Exception", back: "FRE 803(6). Record of regularly conducted activity: (1) made at or near time of event, (2) by or from person with knowledge, (3) kept in regular practice of business, (4) regular practice to make such record, (5) authenticated by custodian/qualified witness. Lack of trustworthiness can exclude." },
      { front: "Character Evidence — Civil", back: "Generally INADMISSIBLE to prove conduct in conformity. ADMISSIBLE when character is an ESSENTIAL ELEMENT of claim/defense (defamation, negligent hiring/entrustment, child custody, fraud)." },
      { front: "Character Evidence — Criminal", back: "PROSECUTION can't initiate. DEFENDANT may 'open door' with reputation/opinion of own pertinent trait; prosecution then rebuts (and may introduce same trait of victim, except sexual assault). MIMIC (motive, intent, mistake, identity, common plan) admissible as NON-PROPENSITY use under 404(b)." },
      { front: "Prior Bad Acts — FRE 404(b)", back: "Inadmissible to show propensity. Admissible for NON-PROPENSITY purposes: MOTIVE, OPPORTUNITY, INTENT, PREPARATION, PLAN, KNOWLEDGE, IDENTITY, ABSENCE OF MISTAKE, MODUS OPERANDI. Notice required in criminal cases." },
      { front: "Habit Evidence — FRE 406", back: "Habit of a person or routine practice of an organization is ADMISSIBLE to prove conduct in conformity. Habit = regular response to specific repeated situation. Distinguished from character — habit is semi-automatic." },
      { front: "Privileges — Attorney-Client", back: "(1) CONFIDENTIAL COMMUNICATION (2) between attorney & client (or rep) (3) for purpose of LEGAL ADVICE. Survives client's death. Exceptions: crime/fraud, joint clients in subsequent litigation between them, breach of duty by attorney." },
      { front: "Spousal Privileges", back: "(1) SPOUSAL TESTIMONIAL — only in criminal cases; testifying spouse holds privilege; covers all topics; only during marriage. (2) MARITAL COMMUNICATIONS — civil & criminal; either spouse holds; only confidential communications during marriage; survives divorce." },
      { front: "Best Evidence Rule (FRE 1002)", back: "To prove the CONTENT of a writing, recording, or photograph, the ORIGINAL is required. Duplicates usually OK (FRE 1003). DOESN'T APPLY when: writing is collateral, only existence/identity at issue, original lost without bad faith, original in opponent's control." },
      { front: "Impeachment — Prior Convictions (FRE 609)", back: "CRIMES OF DISHONESTY/FALSE STATEMENT: automatic admission (subject to 10-year limit). OTHER FELONIES: balancing — for non-criminal-D witness use 403 reverse balancing; for CRIMINAL DEFENDANT, probative must outweigh prejudicial (heightened protection)." },
      { front: "Impeachment Methods", back: "(1) Prior inconsistent statements, (2) bias/interest/motive, (3) character for untruthfulness (reputation/opinion only), (4) prior convictions (FRE 609), (5) prior bad acts probative of untruthfulness (608(b) — cross only, no extrinsic), (6) sensory/mental defects, (7) contradiction." },
      { front: "Lay vs. Expert Opinion", back: "LAY (701): (a) rationally based on perception, (b) helpful to determine fact, (c) NOT specialized knowledge. EXPERT (702 — Daubert): qualified by knowledge/experience, reliable principles & methods, reliably applied to facts. Bases: facts perceived, presented at trial, or reasonably relied on by experts in field." },
      { front: "Authentication", back: "Evidence sufficient to support finding that the item is what proponent claims. Methods: testimony of witness with knowledge, distinctive characteristics, voice identification, public records, ancient documents. SELF-AUTHENTICATING (902): certified public records, official publications, newspapers, trade inscriptions, notarized documents." },
      { front: "Subsequent Remedial Measures", back: "FRE 407. Evidence of measures taken after an injury that would have made it less likely to occur is INADMISSIBLE to prove negligence, culpable conduct, defect, or need for warning. ADMISSIBLE for: ownership/control, feasibility of precautions (if disputed), impeachment." },
      { front: "Compromises & Settlement Offers", back: "FRE 408. Conduct or statements made in COMPROMISE NEGOTIATIONS regarding a DISPUTED claim INADMISSIBLE to prove or disprove validity or amount of claim. EXCEPTIONS: bias, undue delay, obstruction of investigation. Doesn't protect facts merely discussed during negotiations (only if as part of compromise offer)." },
      { front: "Plea Bargains & Withdrawn Pleas", back: "FRE 410. Withdrawn guilty pleas, nolo contendere pleas, statements made during plea discussions with prosecutor are INADMISSIBLE against defendant. EXCEPTION: completeness rule, perjury prosecution. Statements to police (not prosecutor) NOT protected." },
      { front: "Liability Insurance", back: "FRE 411. Evidence that person was or was not INSURED is INADMISSIBLE to prove negligence or wrongful action. ADMISSIBLE for: bias, agency, ownership, control." },
      { front: "Sexual Assault Cases — Rape Shield (FRE 412)", back: "Victim's other sexual behavior or predisposition generally INADMISSIBLE in civil/criminal cases involving sexual misconduct. EXCEPTIONS (criminal): (1) specific instances showing third-party source of physical evidence, (2) specific past instances with defendant to show consent, (3) constitutional requirement. Civil: reverse 403 balancing — admissible if probative substantially outweighs prejudice." },
      { front: "Defendant's Other Sexual Misconduct (FRE 413-415)", back: "In sexual assault & child molestation cases, defendant's prior similar acts ARE ADMISSIBLE for propensity purposes — major exception to character rules. Still subject to 403 balancing." },
      { front: "Judicial Notice", back: "FRE 201. Court takes notice of facts NOT SUBJECT TO REASONABLE DISPUTE because: (1) GENERALLY KNOWN within trial court's jurisdiction, or (2) capable of ACCURATE & READY DETERMINATION from unquestionable sources. Civil: conclusive. Criminal: instructed but jury may reject." },
      { front: "Burdens of Proof", back: "BURDEN OF PRODUCTION: party must come forward with enough evidence to allow factfinder to find for them on the issue. BURDEN OF PERSUASION: party must convince factfinder by applicable standard — preponderance (civil default), clear & convincing (fraud, mental capacity, deportation), beyond reasonable doubt (criminal)." },
      { front: "Presumptions", back: "CIVIL — bursting bubble (FRE 301): once basic facts established, presumption shifts burden of production; opponent's contrary evidence bursts the bubble (burden of persuasion stays with proponent). CRIMINAL: presumptions can only be PERMISSIVE (jury may but need not infer) against defendant — Sandstrom forbids mandatory presumptions on elements." },
      { front: "Doctor-Patient Privilege", back: "Federal common law: NO general physician-patient privilege (most state laws recognize one). PSYCHOTHERAPIST privilege exists in federal & state. Communication for purpose of diagnosis/treatment. Exceptions: court-ordered exam, condition put at issue by patient, public safety exceptions." },
      { front: "5th Amendment Privilege Against Self-Incrimination", back: "Witness can refuse to answer if answer would PROVIDE LINK in chain of evidence for prosecution. Available in any proceeding (civil, criminal, grand jury, administrative). NOT available for: corporations, voluntarily produced documents, blood/handwriting samples (non-testimonial). IMMUNITY (use & derivative-use) waives." },
      { front: "Refreshing Recollection vs. Recorded Recollection", back: "REFRESHING RECOLLECTION (FRE 612): witness uses ANYTHING to refresh memory then testifies from memory (writing itself not evidence). RECORDED RECOLLECTION (FRE 803(5)): witness has insufficient memory; record made/adopted when matter fresh; record read into evidence (not received as exhibit by proponent)." },
      { front: "Admissibility — Bench vs. Jury Trial", back: "Many rules (especially 403, 404, 609 balancing) developed to prevent JURY confusion or prejudice. In bench trials, judges may admit more freely with assurance that they'll consider only proper purposes. But all rules still technically apply." },
      { front: "Completeness Doctrine", back: "FRE 106. When a party introduces part of writing or recorded statement, adverse party may require introduction of OTHER PARTS or other writings that in FAIRNESS ought to be considered AT THE SAME TIME. Prevents misleading by selective quotation." },
    ],
    matching: [
      { term: "Present sense impression", def: "Statement describing event while or immediately after perceiving it" },
      { term: "Excited utterance", def: "Statement about startling event made under stress of excitement" },
      { term: "Dying declaration", def: "Statement under belief of imminent death about cause/circumstances" },
      { term: "Business record", def: "Made at/near time, by knowledgeable person, regular business practice" },
      { term: "Statement against interest", def: "Against declarant's pecuniary/penal interest; declarant unavailable" },
      { term: "Prior identification", def: "Witness's prior ID of person; declarant testifies & subject to cross" },
      { term: "Recorded recollection", def: "Witness once knew matter, now insufficient memory; record accurate" },
      { term: "Learned treatise", def: "Established as reliable authority; read into evidence" },
      { term: "Co-conspirator statement", def: "Made during & in furtherance of conspiracy by party member" },
      { term: "Rape shield (FRE 412)", def: "Limits on victim's sexual behavior evidence" },
      { term: "Subsequent remedial measure", def: "Inadmissible to prove negligence (FRE 407)" },
      { term: "Judicial notice", def: "Facts not subject to reasonable dispute" },
      { term: "Best evidence rule", def: "Original required to prove writing contents" },
      { term: "Completeness doctrine", def: "Other parts of writing for context (FRE 106)" },
    ],
    mcq: [
      {
        q: "In a personal injury case, plaintiff offers a hospital record stating, 'Patient reports he was struck by a blue truck running a red light.' Defendant objects on hearsay grounds. The record is:",
        choices: [
          "Admissible in full as a business record.",
          "Admissible only as to medical observations, not the cause statement, unless the cause statement falls within the medical diagnosis exception.",
          "Inadmissible hearsay in its entirety.",
          "Admissible as a present sense impression.",
        ],
        answer: 1,
        explain: "The medical record is a business record, but the patient's statement about cause is hearsay within hearsay. Statements for medical diagnosis (FRE 803(4)) cover statements pertinent to diagnosis/treatment — but typically NOT fault statements (the truck running a red light is about fault, not pertinent to diagnosis).",
      },
      {
        q: "In a murder trial, the prosecution offers the victim's statement made to a paramedic 30 minutes after being shot: 'Defendant did this to me.' Victim died shortly after. The statement is:",
        choices: [
          "Admissible as a dying declaration only.",
          "Admissible as an excited utterance.",
          "Inadmissible hearsay.",
          "Admissible under multiple exceptions: dying declaration AND excited utterance.",
        ],
        answer: 3,
        explain: "Dying declaration applies in homicide cases when declarant believes death is imminent. Excited utterance covers statements made under the stress of a startling event. Multiple exceptions can apply simultaneously.",
      },
      {
        q: "Defendant is charged with bank robbery. Prosecution offers evidence that defendant robbed three other banks in the prior year using the same disguise, same demand note format, and same getaway pattern. Identity is disputed. This evidence is:",
        choices: [
          "Inadmissible character evidence.",
          "Admissible under 404(b) to prove identity through modus operandi.",
          "Admissible only with a limiting instruction.",
          "Inadmissible because it's more prejudicial than probative.",
        ],
        answer: 1,
        explain: "Prior bad acts are admissible under FRE 404(b) for non-propensity purposes including IDENTITY. Distinctive modus operandi (signature crime) is a classic identity use — the unique pattern shows the same person committed both crimes.",
      },
      {
        q: "Witness testifies that the light was red. On cross, defendant asks: 'Isn't it true you were convicted of perjury 8 years ago?' This question is:",
        choices: [
          "Improper; convictions cannot impeach.",
          "Proper; crimes of dishonesty are automatically admissible under FRE 609 if within 10 years.",
          "Improper; only felonies can impeach.",
          "Proper only if probative value substantially outweighs prejudice.",
        ],
        answer: 1,
        explain: "FRE 609(a)(2): crimes involving a dishonest act or false statement (perjury is the paradigm) are automatically admissible for impeachment if within the 10-year limit, regardless of whether felony or misdemeanor.",
      },
      {
        q: "In a slip-and-fall case, plaintiff offers evidence that defendant repaired the broken step the day after the accident. The evidence is:",
        choices: [
          "Admissible as an admission of negligence.",
          "Inadmissible under FRE 407 (subsequent remedial measures) to prove negligence.",
          "Admissible if relevant to causation.",
          "Admissible because it occurred after the lawsuit was filed.",
        ],
        answer: 1,
        explain: "FRE 407 bars evidence of subsequent remedial measures to prove negligence, defect, or culpable conduct. The policy reason: to encourage safety improvements. Admissible only for other purposes like ownership/control, feasibility (if disputed), or impeachment.",
      },
      {
        q: "Plaintiff sues for breach of contract. During settlement negotiations, defendant says 'I admit I broke the contract, but I think $50,000 is too much — I'll pay $30,000.' Plaintiff sues and offers the admission at trial. The admission is:",
        choices: [
          "Admissible as a party admission.",
          "Inadmissible under FRE 408 because made during settlement negotiations.",
          "Admissible because liability was admitted, not just damages.",
          "Inadmissible only as to amount of damages.",
        ],
        answer: 1,
        explain: "FRE 408 bars BOTH conduct/statements AND admissions of liability made during compromise negotiations regarding a disputed claim. This is broader than the common law (which allowed admissions of independent facts).",
      },
      {
        q: "In a homicide trial, the defendant offers evidence of his good character for peacefulness through a reputation witness. The prosecution then offers evidence of the victim's good character for peacefulness. The victim's good character evidence is:",
        choices: [
          "Inadmissible because the prosecution opened the door.",
          "Admissible under FRE 404(a)(2)(C) to rebut evidence that the victim was the first aggressor.",
          "Admissible because the defendant put character at issue.",
          "Inadmissible unless self-defense is claimed.",
        ],
        answer: 2,
        explain: "Under FRE 404(a)(2)(B), once the defendant introduces evidence of the victim's character (e.g., aggressive), or in homicide cases offers ANY evidence that victim was the first aggressor, prosecution may rebut. Under (a)(2)(C), in homicide where defendant claimed victim was first aggressor, prosecution can offer victim's peaceful character.",
      },
      {
        q: "Witness testifies the defendant ran a red light. On cross, defense shows witness has been convicted of felony embezzlement (a crime of dishonesty) 7 years ago. The question is proper:",
        choices: [
          "Only if convicted within 10 years.",
          "Always — embezzlement is a crime of dishonesty.",
          "Only with the judge's discretion.",
          "Only if it bears on truthfulness.",
        ],
        answer: 1,
        explain: "FRE 609(a)(2): crimes involving dishonesty or false statement are AUTOMATICALLY admissible for impeachment (subject to the 10-year limit). 7 years is within 10 — no discretion required. Embezzlement involves dishonesty (deceit + breach of trust).",
      },
    ],
    issues: [
      { fact: "Plaintiff offers witness's statement, 'I saw the light was red,' to prove the light was red.", spot: ["Hearsay analysis", "Present sense impression?", "Witness availability — could testify directly"] },
      { fact: "Defendant takes the stand. Prosecution wants to introduce his 12-year-old conviction for perjury.", spot: ["FRE 609 — 10-year limit", "Dishonesty crime — heightened probative analysis", "Stale conviction balancing"] },
      { fact: "Wife wants to testify that husband told her in private 'I robbed the bank' during their marriage. They are now divorced.", spot: ["Marital communications privilege", "Survives divorce", "Either spouse may invoke"] },
      { fact: "Prosecution offers defendant's prior conviction for the same crime to show he 'has the propensity' to commit this type of crime.", spot: ["FRE 404(b) — improper propensity use", "MIMIC purposes available?", "FRE 403 balancing"] },
      { fact: "Doctor testifies as expert; on cross opposing counsel reads aloud from a medical journal that contradicts the doctor's opinion.", spot: ["Learned treatise exception", "Limit: read into evidence, not received as exhibit", "Reliability requirement"] },
    ],
  },

  property: {
    name: "Real Property",
    short: "Property",
    section: "MBE",
    icon: Anchor,
    color: "#2F5233",
    flashcards: [
      { front: "Fee Simple Absolute", back: "Largest possible estate. Created by 'to A' or 'to A and her heirs' (modern: 'to A' alone). Freely transferable, devisable, descendible. No accompanying future interest." },
      { front: "Defeasible Fees", back: "(1) FEE SIMPLE DETERMINABLE — 'so long as,' 'until,' 'while' — automatically reverts → POSSIBILITY OF REVERTER in grantor. (2) FEE SIMPLE SUBJECT TO CONDITION SUBSEQUENT — 'but if... grantor may re-enter' → RIGHT OF ENTRY (must act). (3) FEE SIMPLE SUBJECT TO EXECUTORY LIMITATION — 'but if X, then to Z' → EXECUTORY INTEREST in third party." },
      { front: "Life Estate", back: "'To A for life.' Measuring life is A's (per autre vie if measured by another's life). LIFE TENANT'S DUTIES: not commit waste — (a) voluntary/affirmative, (b) permissive, (c) ameliorative. Future interest: REVERSION (grantor) or REMAINDER (third party)." },
      { front: "Remainders", back: "Future interest in third party that becomes possessory upon natural expiration of prior estate. VESTED: ascertained beneficiary, no condition precedent. CONTINGENT: unascertained beneficiary OR subject to condition precedent. VESTED SUBJECT TO OPEN: class gift with at least one taker; closes by rule of convenience." },
      { front: "Executory Interests", back: "Future interest in third party that CUTS SHORT a prior estate (not natural expiration). SHIFTING: cuts short estate of another grantee. SPRINGING: cuts short grantor's estate or follows a gap." },
      { front: "Rule Against Perpetuities", back: "No interest is valid unless it MUST VEST, if at all, WITHIN 21 YEARS after some LIFE IN BEING at the creation of the interest. Applies to: CONTINGENT remainders, EXECUTORY interests, VESTED REMAINDERS SUBJECT TO OPEN, options & rights of first refusal not part of leasehold. Modern: wait-and-see + USRAP (90-yr alternative)." },
      { front: "Joint Tenancy — 4 Unities (T-TIP)", back: "TIME — interests vested same time. TITLE — same instrument. INTEREST — equal share. POSSESSION — equal right. PLUS right of survivorship. Modern: clear language required ('as joint tenants with right of survivorship'). SEVERANCE: sale (always), mortgage (title-theory states), partition." },
      { front: "Tenancy by the Entirety", back: "Joint tenancy between SPOUSES with the 4 unities + 5th: unity of MARRIAGE. Neither spouse alone can convey or encumber. Creditors of one spouse generally cannot reach the property. Terminated by: death, divorce (becomes tenancy in common), joint conveyance, mutual agreement." },
      { front: "Adverse Possession (COAH)", back: "(1) CONTINUOUS for statutory period (tacking with privity allowed), (2) OPEN & notorious (visible use putting owner on notice), (3) ACTUAL physical possession (must use as a true owner would), (4) HOSTILE (without permission). Some jurisdictions: claim of right (state of mind doctrines vary). Tolling for disability." },
      { front: "Easements — Creation", back: "(1) EXPRESS (written, satisfies SOF), (2) IMPLICATION from prior use (severance + apparent & continuous use + reasonably necessary), (3) NECESSITY (severance + strict necessity, e.g., landlocked), (4) PRESCRIPTION (like adverse possession but use, not possession), (5) ESTOPPEL." },
      { front: "Easements — Scope & Termination", back: "Scope: presumed for reasonable development of dominant estate; can't be expanded to other parcels. TERMINATION: release (writing), merger (unity of title), abandonment (intent + act), estoppel, prescription, end of necessity, condemnation, destruction, severance." },
      { front: "Covenants (Real)", back: "Promise about land enforceable AT LAW for damages. Requirements TO RUN WITH LAND: (1) intent to bind successors, (2) notice (to burdened party), (3) touch & concern land, (4) horizontal privity (estate transfer between original parties — for burden), (5) vertical privity (successor has same estate)." },
      { front: "Equitable Servitudes", back: "Promise enforceable IN EQUITY (injunction). Requirements: (1) intent to bind successors, (2) notice (actual, record, or inquiry), (3) touch & concern. NO PRIVITY REQUIRED. Common scheme doctrine: implied reciprocal servitudes from developer's general plan." },
      { front: "Recording Acts — Three Types", back: "(1) RACE — first to record wins, regardless of notice. (2) NOTICE — subsequent BFP without notice wins (no need to record first). (3) RACE-NOTICE — subsequent BFP without notice who records FIRST wins. BFP = paid valuable consideration + no notice (actual, record, or inquiry)." },
      { front: "Mortgage — Lien vs. Title Theory", back: "LIEN theory (majority): mortgagee has only a lien; mortgagor retains title & possession. TITLE theory (minority): mortgagee has legal title until paid off. Affects: (1) joint tenancy severance (yes in title states), (2) right to possession before default." },
      { front: "Mortgage Priorities", back: "First in time, first in right (subject to recording). PMSI mortgage: priority over other claims even if recorded later (limited). After-acquired property: lien attaches when acquired. Future advances: priority depends on whether obligatory or optional + notice." },
      { front: "Implied Warranty of Habitability", back: "RESIDENTIAL LEASES only. Premises must be fit for human habitation (most jurisdictions: housing code violations affecting health/safety). Tenant remedies: (1) move out & terminate, (2) repair & deduct (some states), (3) reduce/withhold rent, (4) sue for damages. Non-waivable." },
      { front: "Quiet Enjoyment / Constructive Eviction", back: "Implied in every lease. Breach by SUBSTANTIAL INTERFERENCE with use & enjoyment (caused by landlord or those for whom LL responsible). CONSTRUCTIVE EVICTION: substantial interference + notice + tenant vacates within reasonable time. Tenant may terminate & sue." },
      { front: "Deed Requirements", back: "(1) Writing, (2) signed by grantor, (3) identifies grantor & grantee, (4) words of conveyance, (5) description of property (need not be metes & bounds — anything sufficient to identify). DELIVERY required (presumed if recorded or handed over). ACCEPTANCE presumed if beneficial. NO consideration needed." },
      { front: "Types of Deeds", back: "GENERAL WARRANTY: grantor warrants against all defects in title (present + future covenants). SPECIAL WARRANTY: only warrants against defects from grantor's tenure. QUITCLAIM: no warranties — conveys whatever interest grantor has (could be nothing). Marketable title obligation is implied in PURCHASE CONTRACT regardless of deed type." },
      { front: "Covenants of Title", back: "PRESENT (breach at delivery, doesn't run with land): (1) seisin, (2) right to convey, (3) against encumbrances. FUTURE (breach when buyer disturbed, runs with land): (4) quiet enjoyment, (5) warranty, (6) further assurances. SOL runs from delivery for present, from disturbance for future." },
      { front: "Marketable Title", back: "Title free from reasonable doubt of defects that would expose buyer to litigation. UNMARKETABLE: defects in chain of title, undisclosed encumbrances (most easements, restrictive covenants), zoning violations (in some states), encroachments, adverse possession claims. Buyer must notify and give reasonable time to cure." },
      { front: "Equitable Conversion", back: "Once an enforceable land contract is signed, EQUITY treats BUYER as the OWNER. Risk of loss shifts to buyer (majority rule). If buyer dies, real estate interest passes to buyer's heirs (not personal property estate). If seller dies, proceeds go to seller's personal estate. UPRPA modifies in some states." },
      { front: "Holdover Tenant", back: "Tenant who remains after lease ends. LANDLORD'S CHOICE: (1) treat as TRESPASSER & evict + recover damages, OR (2) bind as PERIODIC tenant (terms of expired lease, except duration becomes period of rent payment). May increase rent prospectively if proper notice given." },
      { front: "Periodic Tenancy", back: "Continues for successive periods (month-to-month, year-to-year) until proper notice of termination. NOTICE required: same as period (month-to-month = 30 days; year-to-year = 6 months traditionally, often less by statute). Created expressly OR implied (holdover, rent payments accepted without lease)." },
      { front: "Tenancy at Will & Sufferance", back: "AT WILL: no fixed period; terminable by either party at any time (modern statutes often require notice). AT SUFFERANCE: tenant wrongfully holds over; LL may evict immediately OR create new tenancy. Both lesser tenancies than periodic." },
      { front: "Subleases vs. Assignments", back: "ASSIGNMENT: tenant transfers ENTIRE remaining lease interest. Assignee in PRIVITY OF ESTATE with LL (liable for rent, real covenants). Original tenant in PRIVITY OF CONTRACT (still liable unless released). SUBLEASE: tenant transfers LESS than entire interest. Subtenant NOT in privity with LL — original tenant remains primary." },
      { front: "Anti-Discrimination — Fair Housing Act", back: "Prohibits discrimination in housing based on RACE, COLOR, NATIONAL ORIGIN, RELIGION, SEX, FAMILIAL STATUS, DISABILITY. Covers: refusal to rent/sell, terms, advertising, financing. EXCEPTIONS: Mrs. Murphy (owner-occupied 4-or-fewer units, no broker, no discriminatory ad), single-family if owner doesn't own > 3, religious orgs (limited)." },
      { front: "Zoning", back: "Police power exercise — must be reasonably related to public health, safety, morals, welfare. VARIANCE: hardship + no detriment to public welfare + not self-created. SPECIAL USE permits authorized by ordinance. NONCONFORMING USE: pre-existing use allowed to continue but cannot be expanded; amortization (forced phase-out) often upheld if reasonable." },
      { front: "Eminent Domain & Public Use", back: "5th Amendment requires JUST COMPENSATION (fair market value) for PUBLIC USE takings. PUBLIC USE broadly construed (Kelo — economic development qualifies, though many states subsequently restricted). PARTIAL TAKINGS: compensation for taken portion + severance damages to remaining property." },
      { front: "Fixtures", back: "Personal property so attached to real property that it becomes part of the realty. Factors: (1) METHOD OF ATTACHMENT, (2) ADAPTATION (specially fitted to building), (3) INTENT of party who attached. Trade fixtures (commercial tenants): removable if can be removed without substantial damage." },
      { front: "Waste — 3 Types", back: "Life tenant or tenant must not commit: (1) VOLUNTARY/AFFIRMATIVE waste — actual destruction or exploitation. (2) PERMISSIVE waste — failure to maintain. (3) AMELIORATIVE waste — changes that improve value (still waste at common law, but most states now allow with consent or for changed circumstances)." },
    ],
    matching: [
      { term: "Equitable conversion", def: "Buyer bears risk of loss after contract signed but before closing" },
      { term: "Marketable title", def: "Title free from reasonable doubt of defects or litigation" },
      { term: "Doctrine of merger", def: "Contract obligations merge into deed at closing" },
      { term: "Estoppel by deed", def: "Grantor's later-acquired title automatically passes to grantee" },
      { term: "Lateral support", def: "Right against neighbor's excavation causing land collapse" },
      { term: "Profit a prendre", def: "Right to enter & remove resources from another's land" },
      { term: "License", def: "Revocable permission to use land; not interest in land" },
      { term: "Riparian rights", def: "Reasonable use rights of landowners along watercourse" },
      { term: "Shelter rule", def: "Successor takes BFP's protected status" },
      { term: "Holdover tenant", def: "Remains after lease ends; LL can bind as periodic tenant" },
      { term: "Trade fixture", def: "Commercial tenant attachment; removable with care" },
      { term: "Quitclaim deed", def: "No warranties — conveys whatever interest grantor has" },
      { term: "Variance", def: "Zoning relief for hardship without public detriment" },
      { term: "Nonconforming use", def: "Pre-existing use protected, can't be expanded" },
    ],
    mcq: [
      {
        q: "Owner conveys Blackacre 'to A for life, then to B and her heirs, but if B does not survive A, then to C and his heirs.' A is alive. B's interest is:",
        choices: [
          "Contingent remainder.",
          "Vested remainder subject to complete divestment.",
          "Executory interest.",
          "Vested remainder subject to open.",
        ],
        answer: 1,
        explain: "B is an ascertained person with no condition precedent — she takes upon A's death IF still alive. But her interest can be cut short by the executory limitation. That's a vested remainder subject to complete divestment.",
      },
      {
        q: "In a notice jurisdiction, O conveys to A (who fails to record). O then conveys to B (a BFP without notice, who records). B conveys to C (with notice of A). Who has title?",
        choices: [
          "A, because A was first in time.",
          "B, because B was a BFP who recorded.",
          "C, because C took from B.",
          "A, because C had notice.",
        ],
        answer: 2,
        explain: "SHELTER RULE: a person who takes from a BFP gets the BFP's protected status, even if the taker had notice. B cut off A's interest; C steps into B's shoes.",
      },
      {
        q: "L leases an apartment to T for one year. After two months, the heating system fails in mid-January and L refuses to fix it despite repeated notice. T moves out a week later and stops paying rent. L sues for breach. T's best defense is:",
        choices: [
          "Frustration of purpose.",
          "Constructive eviction — substantial interference with use, notice to LL, and timely vacation.",
          "Impossibility.",
          "Lack of consideration.",
        ],
        answer: 1,
        explain: "Constructive eviction requires (1) substantial interference with use & enjoyment caused by LL, (2) notice & opportunity to cure, and (3) tenant vacating within reasonable time. No heat in January satisfies substantial interference. Tenant may also assert breach of implied warranty of habitability.",
      },
      {
        q: "A and B own Blackacre as joint tenants. A, without telling B, mortgages her interest to Bank. The jurisdiction is a lien theory state. A then dies. The result is:",
        choices: [
          "Bank has security interest in entire property.",
          "Joint tenancy severed; Bank has lien on half.",
          "Joint tenancy continues; Bank's lien disappears with A's death.",
          "B owns half; A's estate owns half subject to Bank's lien.",
        ],
        answer: 2,
        explain: "In LIEN theory states, a mortgage does NOT sever a joint tenancy. The lien attaches only to A's interest, and when A dies, A's interest is extinguished by the right of survivorship. The lien typically disappears (modern courts vary).",
      },
      {
        q: "Owner conveys 'to A for life, then to A's children who reach 25.' A has two children, ages 22 and 19. Is the gift to the children valid under the common law Rule Against Perpetuities?",
        choices: [
          "Valid because the children are alive.",
          "Invalid because A could have additional children whose interests might not vest within 21 years of any life in being.",
          "Valid because it will vest within A's lifetime.",
          "Invalid because the contingent class is not closed.",
        ],
        answer: 1,
        explain: "Classic 'fertile octogenarian' / 'unborn widow' problem. The validating lives must include only persons alive at the conveyance. A could have additional children AFTER the conveyance. Such after-born children might reach 25 more than 21 years after every life in being dies — so the contingent remainder violates RAP at common law.",
      },
      {
        q: "T leases a building from L for 5 years. After 2 years, T assigns the lease to A without L's consent (lease is silent on assignment). A pays rent for 6 months, then stops. L sues both T and A for unpaid rent. L can recover from:",
        choices: [
          "Only A — assignment substituted A for T.",
          "Only T — T remained obligated.",
          "Both A (privity of estate) and T (privity of contract).",
          "Neither, because the assignment was unauthorized.",
        ],
        answer: 2,
        explain: "After assignment, ASSIGNEE is in privity of ESTATE with LL (liable for rent + real covenants). ORIGINAL TENANT remains in privity of CONTRACT (liable on the lease itself unless released). Both are liable. (Lease silence means assignment was permitted.)",
      },
      {
        q: "Owner conveys 'to A, and her heirs, but if Whiteacre is ever used for commercial purposes, to B and his heirs.' What does A have?",
        choices: [
          "Fee simple determinable.",
          "Fee simple subject to condition subsequent.",
          "Fee simple subject to executory limitation.",
          "Life estate with executory interest.",
        ],
        answer: 2,
        explain: "When a fee is followed by a divesting interest in a THIRD PARTY (B), the present estate is a fee simple subject to executory limitation, and B has an executory interest. (If the divesting interest were in the grantor, it would be FS determinable or FSSCS.)",
      },
      {
        q: "In a race-notice jurisdiction, O conveys Blackacre to A on Monday (A does not record). O then conveys to B on Tuesday (B is a BFP without notice and records Wednesday). A records Thursday. Who owns Blackacre?",
        choices: [
          "A — first to receive deed.",
          "B — BFP who recorded first.",
          "A — recorded eventually.",
          "Tenants in common.",
        ],
        answer: 1,
        explain: "Race-notice jurisdiction: subsequent purchaser wins ONLY IF (1) BFP without notice AT TIME of conveyance AND (2) records BEFORE prior unrecorded grantee. B was BFP without notice on Tuesday and recorded Wednesday — before A recorded Thursday. B wins.",
      },
    ],
    issues: [
      { fact: "Neighbor's tree roots crack the foundation of A's house.", spot: ["Private nuisance — substantial interference", "Lateral support doctrine", "Trespass theory (encroachment)"] },
      { fact: "Landlord enters tenant's apartment without notice to inspect.", spot: ["Quiet enjoyment", "Trespass by landlord", "Notice requirements under modern leases"] },
      { fact: "Buyer signs purchase contract for a house. Before closing, a fire destroys the house. Both parties are insured.", spot: ["Equitable conversion (majority)", "Risk of loss on buyer", "Insurance proceeds as substitute"] },
      { fact: "Adverse possessor uses property for 15 years (statutory period is 10) but pays no taxes and never claims title.", spot: ["COAH elements — open & notorious", "Tax payment requirement (state-specific)", "Hostility — claim of right vs. good faith jurisdictions"] },
      { fact: "Developer creates subdivision with deed restrictions limiting residential use. Some lots sold without restrictions; later buyer challenges enforcement.", spot: ["Equitable servitudes", "Common scheme doctrine — implied reciprocal servitudes", "Notice (inquiry from neighborhood character)"] },
    ],
  },

  torts: {
    name: "Torts",
    short: "Torts",
    section: "MBE",
    icon: Target,
    color: "#B8860B",
    flashcards: [
      { front: "Intentional Torts — Intent", back: "Desire to bring about the result OR substantial certainty it will occur (Garratt v. Dailey). TRANSFERRED INTENT applies among: assault, battery, false imprisonment, trespass to land, trespass to chattels (the five common law trespass writs)." },
      { front: "Battery", back: "(1) HARMFUL OR OFFENSIVE CONTACT (offensive judged by reasonable-person standard), (2) with PLAINTIFF'S PERSON (anything connected), (3) INTENT, (4) CAUSATION. No actual damages required — nominal available. No awareness required at time of contact." },
      { front: "Assault", back: "(1) Reasonable APPREHENSION (not fear) of IMMINENT harmful/offensive contact, (2) INTENT, (3) CAUSATION. Plaintiff must be aware. Words alone usually insufficient (need accompanying act); but words can negate (conditional threats)." },
      { front: "False Imprisonment", back: "(1) Act intending to CONFINE in a BOUNDED AREA, (2) Plaintiff conscious of confinement OR harmed by it, (3) Causation. Means: physical barriers, force/threat, omission where duty to act, false legal authority. NOT confinement: future threats, moral pressure, exclusion." },
      { front: "IIED", back: "(1) EXTREME & OUTRAGEOUS conduct (beyond all bounds of decency), (2) INTENT OR RECKLESSNESS, (3) Causation, (4) SEVERE emotional distress (proof of physical injury not required). BYSTANDER: present, defendant knew of presence, close relative (or severe distress with physical manifestation if not relative)." },
      { front: "Defenses to Intentional Torts", back: "CONSENT (express, implied, by law — emergency). SELF-DEFENSE (reasonable belief, reasonable force, no deadly force unless deadly threat). DEFENSE OF OTHERS. DEFENSE OF PROPERTY (no deadly force; no mechanical devices that could kill). NECESSITY (public — complete; private — qualified, pay for damage). RECAPTURE OF CHATTELS (fresh pursuit, reasonable force, peaceful entry on wrongdoer's land)." },
      { front: "Negligence — Prima Facie", back: "(1) DUTY, (2) BREACH, (3) CAUSATION (actual AND proximate), (4) DAMAGES (actual harm; no nominal damages in negligence)." },
      { front: "Standard of Care", back: "Reasonable person under like circumstances (objective). CHILDREN: like age, intelligence, experience — UNLESS engaged in adult/dangerous activity (then adult standard). PROFESSIONALS: same training/skill/knowledge. COMMON CARRIERS & innkeepers: utmost care. CUSTOM: evidence but not conclusive." },
      { front: "Negligence Per Se", back: "Violation of statute = breach when: (1) plaintiff is in class statute meant to protect, (2) harm is type statute meant to prevent. Majority: conclusive on breach (still need causation & damages). Minority: evidence of negligence only. Excuses: incapacity, didn't know, can't comply, emergency, compliance more dangerous." },
      { front: "Res Ipsa Loquitur", back: "Permits inference of negligence when: (1) accident usually does NOT occur without negligence, (2) instrumentality was in DEFENDANT'S EXCLUSIVE CONTROL, (3) plaintiff did NOT contribute. Effect: gets to jury (doesn't shift burden in most jurisdictions)." },
      { front: "Actual Cause (Cause-in-Fact)", back: "BUT-FOR test: but for defendant's conduct, injury would not have occurred. MULTIPLE SUFFICIENT CAUSES (two fires merge): SUBSTANTIAL FACTOR test. ALTERNATIVE LIABILITY (Summers v. Tice): two defendants, only one caused harm — burden shifts to each to disprove causation. MARKET SHARE liability (DES cases)." },
      { front: "Proximate Cause", back: "FORESEEABILITY of harm. EGGSHELL PLAINTIFF: take victim as you find them — extent of harm need not be foreseeable. INTERVENING vs. SUPERSEDING: foreseeable intervening cause doesn't break chain; unforeseeable superseding cause does. Generally foreseeable: medical malpractice, rescuer injuries, subsequent diseases/accidents." },
      { front: "Strict Liability — Categories", back: "(1) WILD ANIMALS & known-dangerous domestic animals (one bite rule for domestic), (2) ABNORMALLY DANGEROUS ACTIVITIES (Restatement: high risk, can't eliminate, not common, inappropriate location, value outweighed by risk), (3) PRODUCTS LIABILITY (strict liability theory)." },
      { front: "Products Liability — Strict Liability", back: "(1) COMMERCIAL SUPPLIER of product, (2) Product was DEFECTIVE when it left defendant's control, (3) Defect CAUSED plaintiff's injury, (4) Product used in REASONABLY FORESEEABLE way. Defect types: MANUFACTURING (departure from intended design), DESIGN (risk-utility or consumer expectation), WARNING/INFORMATION." },
      { front: "Defamation", back: "(1) DEFAMATORY statement of FACT (not opinion), (2) OF & CONCERNING plaintiff, (3) PUBLICATION (to at least one third person), (4) DAMAGES. PUBLIC FIGURE/MATTER: actual malice (NYT v. Sullivan — knowledge of falsity or reckless disregard). PRIVATE FIGURE/MATTER OF PUBLIC CONCERN: negligence + actual damages. Defamation PER SE (crime, loathsome disease, business/profession, unchastity): presumed damages." },
      { front: "Privacy Torts", back: "(1) APPROPRIATION of name/likeness (commercial use). (2) INTRUSION on seclusion (highly offensive to reasonable person). (3) PUBLIC DISCLOSURE of private facts (not newsworthy). (4) FALSE LIGHT (highly offensive false portrayal; actual malice for public concern). Truth not a defense to all four." },
      { front: "Nuisance", back: "PRIVATE: substantial & unreasonable interference with use & enjoyment of land. Remedies: damages, injunction (balance hardships). PUBLIC: unreasonable interference with right common to general public. Private plaintiff for public nuisance needs SPECIAL HARM different in kind from public." },
      { front: "Vicarious Liability", back: "EMPLOYER liable for employee torts within SCOPE OF EMPLOYMENT (frolic vs. detour analysis). INDEPENDENT CONTRACTORS: generally no liability, EXCEPT: (1) inherently dangerous activities, (2) non-delegable duties (safety of business invitees, etc.), (3) negligent hiring. JOINT VENTURE: each member liable for others' acts in furtherance." },
      { front: "Joint & Several Liability", back: "Each joint tortfeasor liable for ENTIRE judgment; plaintiff may collect from any. CONTRIBUTION: tortfeasor who pays more than fair share may recover from others. INDEMNITY: complete shifting of loss to more culpable party (vicarious liability situations, products in chain of distribution)." },
      { front: "Premises Liability — Status of Entrant", back: "INVITEE (business or public): duty of reasonable care + inspect for non-obvious hazards. LICENSEE (social guest): duty to warn of known dangers + reasonable care in active operations. TRESPASSER: only duty not to willfully/wantonly injure. ATTRACTIVE NUISANCE (children): duty re artificial conditions if foreseeable trespass, knows danger, child can't appreciate, low remedial cost." },
      { front: "Comparative Fault Schemes", back: "PURE COMPARATIVE: plaintiff recovers reduced by own % fault, regardless of how much. MODIFIED — 50% bar: plaintiff barred if 50%+ at fault. MODIFIED — 51% bar: plaintiff barred if 51%+ at fault. CONTRIBUTORY NEGLIGENCE (rare now): any plaintiff fault completely bars recovery. LAST CLEAR CHANCE doctrine softens contributory in some states." },
      { front: "Assumption of Risk", back: "EXPRESS: written waiver/release. Generally enforceable unless against public policy (gross negligence, common carriers, employer-employee, essential services). IMPLIED: voluntary encounter with known risk. Most states have merged into comparative fault rather than complete bar; some retain primary AOR (no duty) vs. secondary AOR (comparative)." },
      { front: "Statutes of Limitations & Discovery Rule", back: "SOL begins when CAUSE OF ACTION ACCRUES. Traditional: at injury. DISCOVERY RULE (modern majority): when plaintiff knew or should have known of injury AND its cause. Tolling: minors, mental incapacity, fraudulent concealment, continuous treatment (medical malpractice)." },
      { front: "Intentional Torts — Mistake Doctrine", back: "Honest mistake is NO DEFENSE to intentional torts (Ranson v. Kitner — shot dog believing it was a wolf still liable for trespass to chattels). Defendant intended the contact/result, which is enough. Exception: claim of right defenses (recapture of chattels, defense of property) may justify the act." },
      { front: "Trespass to Land", back: "(1) Physical invasion of land of another (entry, projection, throwing object), (2) intent to BE THERE (not intent to trespass). Even mistake as to ownership doesn't excuse. Damages presumed. Above & below to reasonable height/depth. AIRPLANES: only if interferes with use. PARTICLES/POLLUTION: traditionally nuisance, modern trespass for tangible." },
      { front: "Defamation — Special Damages", back: "Required for LIBEL (written) and SLANDER (spoken) per quod (requires extrinsic facts to be defamatory) — must prove actual pecuniary loss. NOT required for: LIBEL PER SE (defamatory on face), SLANDER PER SE — (1) crime of moral turpitude, (2) loathsome disease, (3) unchastity (woman), (4) business/professional incompetence. These have presumed damages." },
      { front: "Defamation Defenses & Privileges", back: "TRUTH — absolute defense (defendant's burden in some states; plaintiff's burden under modern rule for matters of public concern). ABSOLUTE PRIVILEGES: judicial proceedings, legislative proceedings, communications between high government officials. QUALIFIED PRIVILEGE: reasonable belief, no malice — credit reporting, references, fair report of public proceedings (lost on abuse)." },
      { front: "Misrepresentation (Tort)", back: "INTENTIONAL (Deceit/Fraud): (1) misrepresentation of material fact, (2) scienter (knowledge of falsity OR reckless disregard), (3) intent to induce reliance, (4) actual reliance, (5) JUSTIFIABLE reliance, (6) damages. NEGLIGENT misrepresentation: defendant in business of providing info; limited to those defendant intends to influence." },
      { front: "Intentional Interference with Economic Relations", back: "(1) EXISTING contract / valid business expectancy, (2) defendant KNEW of relationship, (3) INTENTIONALLY induced breach or interference, (4) without privilege/justification, (5) damages. Privilege: legitimate business competition, financial interest, advisor's good faith advice." },
      { front: "Wrongful Death & Survival Actions", back: "WRONGFUL DEATH (statutory in all states): claim by surviving family members for their own losses (loss of support, companionship). SURVIVAL ACTION: decedent's own claim continues — recovers damages decedent could have recovered before death (pain & suffering, lost wages between injury and death)." },
      { front: "Loss of Consortium", back: "Spouse's claim for loss of services, society, companionship, sex caused by injury to other spouse. Derivative — limited by tortfeasor's defenses against injured spouse. Some states extend to parents-children. Damages: separate from injured spouse's damages." },
      { front: "Indemnity vs. Contribution", back: "INDEMNITY: complete shifting of loss from one tortfeasor to another. Available: vicarious liability situations, products liability (downstream seller from manufacturer), express agreements. CONTRIBUTION: tortfeasor who paid more than fair share recovers excess from co-tortfeasors. By statute in most jurisdictions; pro rata or by relative fault." },
      { front: "Pure Economic Loss Rule", back: "Economic loss without physical injury or property damage generally NOT recoverable in NEGLIGENCE (most jurisdictions). Goal: prevent unlimited liability for ripple economic effects. EXCEPTIONS: special relationships, professional services (lawyers, accountants to clients), some product liability (limited)." },
    ],
    matching: [
      { term: "Trespass to chattels", def: "Intentional interference; actual damage or dispossession required" },
      { term: "Conversion", def: "Serious interference with chattel; fair market value damages" },
      { term: "False imprisonment", def: "Confinement to bounded area; plaintiff aware or harmed" },
      { term: "NIED (zone of danger)", def: "Within zone of physical risk + physical manifestation (most jx)" },
      { term: "Private nuisance", def: "Substantial & unreasonable interference with use & enjoyment" },
      { term: "Attractive nuisance", def: "Duty re artificial conditions attractive to trespassing children" },
      { term: "Eggshell plaintiff", def: "Take victim as you find them — extent of harm need not be foreseeable" },
      { term: "Pure comparative", def: "Plaintiff recovers reduced by own % fault (any amount)" },
      { term: "Modified comparative", def: "Plaintiff barred if 50% or 51%+ at fault" },
      { term: "Last clear chance", def: "Plaintiff may recover despite contributory negligence" },
      { term: "Loss of consortium", def: "Spouse's derivative claim for loss of services/companionship" },
      { term: "Wrongful death", def: "Statutory claim by survivors for their own losses" },
      { term: "Negligent infliction", def: "Emotional distress from defendant's negligence" },
      { term: "Intentional interference", def: "Knowing inducement of contract breach" },
    ],
    mcq: [
      {
        q: "A driver runs a red light and strikes a pedestrian who has a thin skull. Pedestrian dies from injuries that would have been minor to a normal person. Driver argues he could not have foreseen the death. Driver is:",
        choices: [
          "Liable only for the foreseeable injuries.",
          "Liable for the full extent under the eggshell plaintiff rule.",
          "Not liable because death was unforeseeable.",
          "Liable only if he knew of the condition.",
        ],
        answer: 1,
        explain: "Eggshell (thin-skull) plaintiff rule: defendant takes plaintiff as he finds them. The extent of harm need not be foreseeable so long as the general type of harm is foreseeable.",
      },
      {
        q: "Manufacturer sells a chainsaw without a safety guard. Consumer is injured when the chain breaks and strikes him. He sues on strict products liability. Manufacturer's best defense:",
        choices: [
          "Consumer should have used safety glasses.",
          "Lack of a guard did not cause the injury — the chain breaking did.",
          "The product was misused.",
          "There was no privity of contract.",
        ],
        answer: 1,
        explain: "Even in strict liability, the defect must CAUSE the injury. A chain breaking is not caused by lack of a guard — the design defect is not a cause-in-fact of THIS injury. Privity is irrelevant in strict products liability.",
      },
      {
        q: "Two negligent drivers, A and B, cause a single accident severely injuring P. A is judgment-proof. Jurisdiction has joint & several liability. P sues only B. B's liability is:",
        choices: [
          "Limited to B's percentage of fault.",
          "For the entire judgment, subject to B's right of contribution from A.",
          "Zero, because P had to join A.",
          "Half the judgment.",
        ],
        answer: 1,
        explain: "Under traditional joint & several liability, P may collect the entire judgment from any single tortfeasor. B has a right of CONTRIBUTION from A for A's share — but A's insolvency is B's problem, not P's.",
      },
      {
        q: "Plaintiff, a freelance journalist, writes that the local mayor (a public figure) takes bribes. Mayor sues for defamation. To recover, mayor must prove:",
        choices: [
          "The statement was false.",
          "Negligence as to falsity.",
          "Actual malice — knowledge of falsity or reckless disregard for truth.",
          "Strict liability.",
        ],
        answer: 2,
        explain: "Public figures must prove actual malice (NYT v. Sullivan): knowledge of falsity or reckless disregard for truth. The plaintiff also bears burden of proving falsity for matters of public concern.",
      },
      {
        q: "Doctor performs surgery on Patient. Doctor acts reasonably throughout but a rare known complication occurs. Patient sues for negligence. Doctor's best defense:",
        choices: [
          "Assumption of risk by signing informed consent.",
          "No breach of duty — doctor met the professional standard of care.",
          "Contributory negligence by patient.",
          "Statute of limitations.",
        ],
        answer: 1,
        explain: "The strongest defense is that there was NO BREACH OF DUTY. Doctors are not strict-liability insurers; they're held to the standard of care of similar practitioners. Meeting that standard = no breach, even if an injury occurs. (Informed consent is a separate doctrine.)",
      },
      {
        q: "Defendant negligently sets a fire on her property. Plaintiff's neighbor, attempting to save her own house, suffers injuries. Plaintiff sues defendant for her injuries. The rescuer doctrine:",
        choices: [
          "Bars recovery — plaintiff chose to act.",
          "Makes the rescuer a foreseeable plaintiff; defendant liable absent reckless rescue.",
          "Limits damages to economic loss.",
          "Requires plaintiff prove gross negligence.",
        ],
        answer: 1,
        explain: "Rescuer doctrine: 'danger invites rescue' (Cardozo). A rescuer is a foreseeable plaintiff. Defendant who creates a peril owes a duty to those who attempt rescue. The rescuer's own contributory negligence is not assumed unless the rescue itself was reckless.",
      },
      {
        q: "Restaurant negligently allows a wet floor. Patron slips and sustains $50,000 in injuries. Jury finds Patron 30% at fault for not looking. The jurisdiction is a modified comparative jurisdiction (50% bar). Patron recovers:",
        choices: [
          "$50,000.",
          "$35,000 (reduced by 30%).",
          "Nothing (over 50% bar).",
          "$25,000 (50% of damages).",
        ],
        answer: 1,
        explain: "Modified comparative with 50% bar: plaintiff can recover if 50% or less at fault. At 30%, plaintiff is under the bar. Recovery = damages reduced by plaintiff's percentage = $50,000 - 30% = $35,000.",
      },
      {
        q: "An employer's truck driver, while making deliveries, gets into a fight with another motorist over a parking spot. The truck driver punches the motorist. The employer is:",
        choices: [
          "Liable — driver was on the job.",
          "Not liable — fighting was outside the scope of employment.",
          "Liable for negligent hiring only.",
          "Liable under apparent authority.",
        ],
        answer: 1,
        explain: "Intentional torts are usually OUTSIDE the scope of employment unless: (1) authorized by employer, (2) of the kind typical in employment (bouncer, debt collector), or (3) committed to serve employer's interest. Random road rage during deliveries doesn't fit — it's personal motive, not employer business.",
      },
    ],
    issues: [
      { fact: "Bartender serves a visibly intoxicated patron who later kills a family in a DUI crash.", spot: ["Dram shop liability (statutory + common law)", "Duty to third parties", "Proximate cause — foreseeable intervening conduct"] },
      { fact: "A newspaper publishes that a private accountant embezzled client funds, which is false.", spot: ["Defamation per se (business/profession)", "Private figure standard — negligence", "Damages — presumed for per se"] },
      { fact: "Child trespasses onto fenced construction site to play on equipment and is seriously injured.", spot: ["Attractive nuisance doctrine", "Foreseeability of trespass", "Cost-benefit of safety precautions"] },
      { fact: "Mother sees son hit by car from across the street, suffers severe emotional distress requiring hospitalization.", spot: ["NIED — bystander recovery", "Zone of danger (some jx) vs. Dillon factors", "Physical manifestation requirement"] },
      { fact: "Surgeon leaves sponge inside patient during surgery; discovered 6 months later when complications arise.", spot: ["Res ipsa loquitur", "Discovery rule for SOL", "Medical malpractice standard"] },
    ],
  },

  civpro: {
    name: "Civil Procedure",
    short: "Civ Pro",
    section: "MBE",
    icon: BookOpen,
    color: "#4A6FA5",
    flashcards: [
      { front: "Subject Matter Jurisdiction — Diversity", back: "(1) COMPLETE DIVERSITY of citizenship between all plaintiffs & all defendants AT TIME OF FILING. (2) AMOUNT IN CONTROVERSY exceeds $75,000 (plaintiff's good-faith allegation; aggregation: single plaintiff can aggregate all claims against single defendant; co-plaintiffs only on joint claims). Citizenship: individuals domicile; corporations both state of incorporation AND PPB; LLCs/partnerships every member's citizenship." },
      { front: "Federal Question Jurisdiction", back: "Claim ARISES UNDER federal law. WELL-PLEADED COMPLAINT rule: federal question must appear on face of plaintiff's complaint, not as defense or anticipated defense. No amount-in-controversy requirement." },
      { front: "Supplemental Jurisdiction", back: "Federal court may exercise over claims forming same case or controversy (common nucleus of operative fact). LIMIT IN DIVERSITY: plaintiffs cannot use supplemental to evade complete diversity or amount requirement against defendants joined under Rule 14, 19, 20, or 24." },
      { front: "Personal Jurisdiction — Minimum Contacts", back: "Defendant must have MINIMUM CONTACTS such that exercise doesn't offend traditional notions of fair play & substantial justice. SPECIFIC: purposeful availment + claim arises from/relates to contacts. GENERAL: continuous & systematic — for corps, essentially at home (place of incorporation or PPB)." },
      { front: "Venue (Federal)", back: "Proper in district where: (1) ANY DEFENDANT RESIDES if all defendants reside in same state, (2) SUBSTANTIAL PART of events or property, or (3) Fallback (only if no district fits #1 or #2) — any district with personal jurisdiction over any defendant. Residence: individuals domicile; corporations any district with PJ." },
      { front: "Erie Doctrine", back: "Federal court sitting in DIVERSITY applies state SUBSTANTIVE law and federal PROCEDURAL law. Procedure vs. substance test: (1) federal directly conflicts — apply federal if valid under Constitution/REA, (2) no federal rule — apply state if outcome-determinative or twin aims of Erie advanced (forum-shopping, inequity)." },
      { front: "Removal", back: "Defendant may remove if action could have been filed in federal court originally. ALL DEFENDANTS must consent. Within 30 DAYS of receipt of complaint (or amended pleading first making removable). DIVERSITY cases NOT removable if any defendant is citizen of forum state (forum defendant rule). Remand: within 30 days for procedural; anytime for SMJ." },
      { front: "12(b) Motions", back: "(1) SMJ — can raise anytime (never waived). (2) Personal jurisdiction, (3) venue, (4) insufficient process, (5) insufficient service — WAIVED if not raised in first response. (6) Failure to state claim — anytime through trial. (7) Failure to join indispensable party — anytime." },
      { front: "Discovery Scope", back: "Rule 26(b)(1): any nonprivileged matter RELEVANT to any party's claim or defense AND PROPORTIONAL to needs of case (importance of issues, amount in controversy, parties' resources, importance of discovery, burden vs. benefit). Need not be admissible. Privileged matter excluded." },
      { front: "Summary Judgment", back: "Rule 56. NO GENUINE DISPUTE as to any material fact AND movant entitled to judgment as a matter of law. Movant's burden: show absence of dispute (point to record). Non-movant must then identify specific facts showing genuine issue. Court views evidence in light most favorable to non-movant." },
      { front: "Judgment as a Matter of Law (JMOL)", back: "Rule 50. JURY TRIALS only. After party fully heard on issue, court may grant JMOL if no reasonable jury would find for that party. RENEWED JMOL: must have moved for JMOL during trial. NEW TRIAL motion: errors at trial, verdict against weight of evidence, excessive damages." },
      { front: "Claim Preclusion (Res Judicata)", back: "Bars relitigation of CLAIMS that were or COULD HAVE BEEN raised. Requirements: (1) SAME CLAIM (transactional test — same transaction/occurrence), (2) SAME PARTIES OR PRIVIES, (3) VALID FINAL JUDGMENT ON THE MERITS (dismissals: 12(b)(6) yes; lack of jurisdiction, venue, joinder no)." },
      { front: "Issue Preclusion (Collateral Estoppel)", back: "Bars relitigation of ISSUES. Requirements: (1) SAME ISSUE, (2) actually LITIGATED, (3) actually DECIDED, (4) NECESSARY to the judgment, (5) party against whom asserted had FULL & FAIR opportunity. Mutuality: traditional required identity of parties; modern allows non-mutual offensive/defensive use." },
      { front: "Class Actions — Rule 23", back: "PREREQS (23(a)): NUMEROSITY, COMMONALITY, TYPICALITY, ADEQUACY of representation. TYPES (23(b)): (1) PREJUDICE to non-class — separate suits would create inconsistent results, (2) INJUNCTIVE/DECLARATORY relief appropriate for class as whole, (3) COMMON QUESTIONS PREDOMINATE AND class action SUPERIOR (most common — must give notice & opt-out)." },
      { front: "Joinder of Parties — Rules 19, 20", back: "RULE 20 (PERMISSIVE): same transaction/occurrence + common question of law/fact. RULE 19 (REQUIRED): (a) NECESSARY — complete relief impossible OR absent party's interest impaired OR multiple obligations risk. If joinder destroys SMJ → (b) court decides if INDISPENSABLE (4 factors: prejudice, can shape relief to avoid, adequate remedy elsewhere, equity & good conscience)." },
      { front: "Counterclaims & Cross-Claims", back: "COMPULSORY counterclaim (Rule 13(a)): arises from same transaction/occurrence; MUST raise or lose. PERMISSIVE counterclaim (13(b)): different transaction; may raise. CROSS-CLAIM (13(g)): against CO-PARTY; arises from same transaction/occurrence; permissive (but if not raised, no claim preclusion bars it later)." },
      { front: "Impleader (Rule 14)", back: "Third-party plaintiff (defending party) brings in third-party defendant for INDEMNITY, CONTRIBUTION, or SUBROGATION — TPD 'is or may be liable to TPP for all or part of plaintiff's claim against TPP.' Not for plaintiff's claim against TPD directly." },
      { front: "Intervention (Rule 24)", back: "(a) AS OF RIGHT: unconditional statutory right OR interest in subject + impairment without intervention + not adequately represented. (b) PERMISSIVE: common question + court's discretion. Both: timely application." },
      { front: "Appeals — Final Judgment Rule", back: "28 USC § 1291: appeals only from FINAL JUDGMENTS (ends litigation on merits). EXCEPTIONS: (1) Interlocutory injunctions, (2) certified interlocutory appeals (§ 1292(b)), (3) collateral order doctrine, (4) Rule 54(b) partial final judgments in multi-claim cases, (5) mandamus." },
      { front: "Service of Process — Rule 4", back: "INDIVIDUALS: (1) personal delivery, (2) leaving at dwelling with someone of suitable age & discretion, (3) delivering to agent, OR (4) state-law methods. CORPORATIONS: officer, managing/general agent, or registered agent. WAIVER (Rule 4(d)): mail with waiver form; 30 days to return; cost-shifting for refusing without good cause. FOREIGN: international agreements + Hague Convention." },
      { front: "Pleading Standards", back: "Notice pleading (traditional). TWOMBLY/IQBAL: complaint must contain enough factual matter to state a claim PLAUSIBLE on its face. Court disregards conclusory allegations. Heightened pleading for: fraud/mistake (Rule 9), securities fraud (PSLRA). Rule 8(a): short & plain statement of grounds + claim + relief sought." },
      { front: "Amendments to Pleadings", back: "Rule 15. ONCE as a matter of course within 21 days of serving (or 21 days after responsive pleading). OTHERWISE: opposing party's written consent OR court's leave (freely given when justice requires). RELATION BACK: new claim relates back if arises from same conduct/transaction (15(c)) — changes party identity OK if mistake & new party knew within 90 days." },
      { front: "Discovery — Mandatory Disclosures", back: "Rule 26(a)(1) INITIAL DISCLOSURES (within 14 days of 26(f) conference): (a) witnesses with discoverable info, (b) documents party may use, (c) damages computation, (d) insurance agreements. Updates required as needed. (2) Expert disclosures. (3) Pretrial disclosures (witnesses, exhibits, deposition designations)." },
      { front: "Discovery — Methods", back: "(1) DEPOSITIONS — oral examination; 7 hours, 1 day, 10 per side limit. (2) INTERROGATORIES — 25 questions to parties only. (3) DOCUMENT REQUESTS to parties. (4) Requests for ADMISSIONS. (5) PHYSICAL/MENTAL EXAMINATIONS (Rule 35) — for good cause, condition in controversy, court order. (6) Subpoenas (Rule 45) — to non-parties." },
      { front: "Discovery — Work Product Doctrine", back: "Materials prepared IN ANTICIPATION OF LITIGATION protected from discovery. ORDINARY work product: discoverable on showing of substantial need + cannot obtain equivalent without undue hardship. OPINION work product (attorney's mental impressions, conclusions, opinions, legal theories): nearly absolute protection. Distinct from attorney-client privilege." },
      { front: "Sanctions", back: "Rule 11: signing pleading certifies — (1) not improper purpose, (2) warranted by law, (3) factual contentions have evidentiary support, (4) denials have basis. 21-day safe harbor. Court may sanction sua sponte. Rule 37: discovery sanctions — orders compelling, fees, dismissal/default for willful violations." },
      { front: "Pretrial Conferences", back: "Rule 16. Court schedules conferences to: (1) expedite disposition, (2) establish early control, (3) discourage wasteful pretrial activities, (4) improve quality of trial. Final PRETRIAL ORDER controls subsequent course — supersedes pleadings, modified only to prevent manifest injustice." },
      { front: "Voluntary & Involuntary Dismissals", back: "VOLUNTARY (Rule 41(a)): plaintiff may dismiss WITHOUT prejudice by NOTICE before answer OR motion for SJ. Once dismissed by notice + previously dismissed same claim = WITH prejudice. INVOLUNTARY (41(b)): for failure to prosecute or comply with rules/order — operates WITH prejudice unless court orders otherwise." },
      { front: "Default & Default Judgment", back: "Rule 55. DEFAULT: clerk enters when defendant fails to plead or otherwise defend & failure shown by affidavit. DEFAULT JUDGMENT: (1) by clerk — if claim for sum certain & defendant defaulted, OR (2) by court — all other cases (hearing if needed). Setting aside: 55(c) good cause (default); 60(b) for default judgment." },
      { front: "Rule 60 — Relief from Judgment", back: "Within REASONABLE time (and at most 1 year for (1), (2), (3)): (1) mistake/inadvertence/excusable neglect, (2) newly discovered evidence, (3) fraud/misrepresentation. NO time limit on: (4) judgment void, (5) judgment satisfied/equity demands relief, (6) any other reason justifying relief." },
      { front: "Jury Trial Right", back: "7th Amendment preserves right to jury trial in CIVIL cases at LAW (not equity) where amount in controversy exceeds $20 (federal). Demand: written within 14 days of service of last pleading on issue. Waived if not demanded. Equitable claims: no jury (court decides). Mixed: legal claims tried to jury first." },
      { front: "Federal Diversity — Citizenship of Entities", back: "INDIVIDUALS: domicile (presence + intent to remain indefinitely). CORPORATIONS: BOTH (1) state of incorporation AND (2) state of principal place of business (PPB) — Hertz: 'nerve center,' typically headquarters. LLCs, PARTNERSHIPS, UNINCORPORATED ASSOCIATIONS: citizenship of EVERY MEMBER. Trustees vs. trusts: trustee's citizenship for traditional trusts." },
    ],
    matching: [
      { term: "Compulsory counterclaim", def: "Same transaction; must be raised or lost (13(a))" },
      { term: "Permissive counterclaim", def: "Different transaction; may bring in later suit (13(b))" },
      { term: "Cross-claim", def: "Against co-party; same transaction; permissive (13(g))" },
      { term: "Impleader (Rule 14)", def: "Third-party claim for indemnity/contribution" },
      { term: "Intervention of right", def: "Unprotected interest would be impaired (24(a))" },
      { term: "Class action 23(b)(3)", def: "Common questions predominate; class action superior" },
      { term: "Interpleader", def: "Stakeholder facing multiple claims to same property (Rule 22)" },
      { term: "Necessary party", def: "Required for complete relief or to protect interests (19(a))" },
      { term: "Indispensable party", def: "Cannot proceed without; case dismissed if can't join (19(b))" },
      { term: "Work product", def: "Materials prepared in anticipation of litigation" },
      { term: "Twombly/Iqbal", def: "Plausibility standard for pleading" },
      { term: "Rule 11", def: "Sanctions for frivolous filings" },
      { term: "Relation back", def: "Amended claim treated as filed at original time" },
      { term: "Collateral order doctrine", def: "Exception to final judgment rule" },
    ],
    mcq: [
      {
        q: "Plaintiff (NY citizen) sues Defendant1 (NY) and Defendant2 (NJ) in federal court for $100,000 based on state-law claims. The federal court:",
        choices: [
          "Has diversity jurisdiction because amount exceeds $75,000.",
          "Lacks SMJ because diversity is not complete.",
          "Has federal question jurisdiction.",
          "May exercise supplemental jurisdiction.",
        ],
        answer: 1,
        explain: "Diversity requires COMPLETE diversity — no plaintiff may share citizenship with any defendant. P and D1 are both NY citizens, destroying diversity. No federal question is alleged. No basis for original jurisdiction means no supplemental.",
      },
      {
        q: "Plaintiff sues Defendant in federal court for trademark infringement (federal question). Plaintiff also asserts a state-law breach of contract claim arising from the same business deal. The contract claim:",
        choices: [
          "Must be dismissed; no diversity.",
          "May be heard via supplemental jurisdiction because it forms part of the same case or controversy.",
          "Requires its own jurisdictional basis.",
          "Can be heard only if both parties consent.",
        ],
        answer: 1,
        explain: "Supplemental jurisdiction (28 USC § 1367) permits federal courts to hear additional state-law claims forming part of the same case or controversy (common nucleus of operative fact). The trademark and contract claims arise from the same business relationship.",
      },
      {
        q: "Plaintiff sues Defendant in federal court (proper diversity). The trial ends in a defense verdict. Plaintiff later sues Defendant in state court on a different theory arising from the same incident. Defendant's strongest defense:",
        choices: [
          "Lack of jurisdiction.",
          "Improper venue.",
          "Claim preclusion (res judicata) — all claims arising from the same transaction must be brought in one action.",
          "Statute of limitations.",
        ],
        answer: 2,
        explain: "Claim preclusion bars relitigation of claims that were or COULD HAVE BEEN brought in the first action. Federal courts use the transactional test — all theories arising from the same transaction or occurrence are one claim.",
      },
      {
        q: "An Ohio plaintiff sues a California defendant for $200,000 in California state court for state-law claims. Defendant timely removes to federal court. Removal is:",
        choices: [
          "Proper — diversity exists and amount exceeds $75,000.",
          "Improper — forum defendant rule bars removal when any defendant is a citizen of the forum state.",
          "Proper only if both parties consent.",
          "Improper because state-law claims must stay in state court.",
        ],
        answer: 1,
        explain: "Even when diversity SMJ exists, the FORUM DEFENDANT RULE (28 USC § 1441(b)(2)) bars removal in diversity cases when any defendant is a citizen of the state where the action is brought. Defendant is a California citizen, action filed in California — no removal.",
      },
      {
        q: "Plaintiff sues Defendant in federal court, then voluntarily dismisses by notice before Defendant answers. Plaintiff later refiles the same claim in federal court. Plaintiff voluntarily dismisses the second action by notice. Plaintiff then files a third time. The third action is:",
        choices: [
          "Properly filed.",
          "Barred — two-dismissal rule under Rule 41(a)(1)(B) makes second dismissal operate with prejudice.",
          "Barred by laches.",
          "Allowed because dismissals were before answer.",
        ],
        answer: 1,
        explain: "Rule 41(a)(1)(B): a notice of dismissal by a plaintiff who has ONCE BEFORE dismissed the same claim in ANY court operates as an adjudication on the merits. So the second voluntary dismissal had preclusive effect, barring the third suit.",
      },
      {
        q: "Three plaintiffs sue Defendant for separate but related injuries. Plaintiff A has $80,000 claim, B has $40,000, C has $30,000. The federal court has SMJ over A's claim. May the court hear B's and C's claims under supplemental jurisdiction?",
        choices: [
          "Yes — supplemental jurisdiction covers all related claims.",
          "Only if B and C are also diverse from Defendant.",
          "No — under § 1367(b), plaintiffs joined under Rule 20 cannot use supplemental jurisdiction to evade amount-in-controversy requirement in diversity.",
          "Yes — Exxon v. Allapattah allows this for amount-in-controversy.",
        ],
        answer: 3,
        explain: "Exxon Mobil v. Allapattah Services (2005): when one plaintiff satisfies amount-in-controversy in a diversity case, supplemental jurisdiction CAN be exercised over co-plaintiffs whose claims don't meet $75,000 — provided complete diversity is preserved. Different rule than for defendants joined under Rule 20.",
      },
      {
        q: "Plaintiff sues in federal district court for the Southern District of New York. Defendant resides in Texas and the events all occurred in California. Venue is:",
        choices: [
          "Proper because Plaintiff resides in NY.",
          "Improper — neither defendant's residence nor substantial events fit the district.",
          "Proper because federal courts have nationwide venue.",
          "Improper unless personal jurisdiction is challenged.",
        ],
        answer: 1,
        explain: "Venue under § 1391(b): (1) any district where any defendant resides if all in same state, (2) substantial part of events/property. Defendant in Texas, events in California — SDNY satisfies neither. Plaintiff's residence is irrelevant for venue (unlike old special venue rules).",
      },
      {
        q: "Defendant files an answer with a 12(b)(6) failure-to-state-claim defense. Defendant later moves to dismiss for lack of personal jurisdiction. The personal jurisdiction motion is:",
        choices: [
          "Properly raised; 12(b)(6) and PJ defenses are separate.",
          "Waived — must be raised in first 12(b) motion or first responsive pleading.",
          "Permissible because PJ defenses are never waived.",
          "Permissible after discovery shows lack of contacts.",
        ],
        answer: 1,
        explain: "Rule 12(h)(1): defenses of personal jurisdiction, venue, insufficient process, insufficient service are WAIVED if omitted from a Rule 12 motion that joins other defenses OR if not raised in first responsive pleading. Defendant should have included PJ defense in original 12(b)(6) motion.",
      },
    ],
    issues: [
      { fact: "Plaintiff loses a contract suit in state court, then files a tort suit on the same incident in federal court.", spot: ["Claim preclusion (res judicata)", "Same transaction analysis", "Full faith & credit owed to state judgments"] },
      { fact: "After answering the complaint, defendant moves to dismiss for lack of personal jurisdiction.", spot: ["Waiver of personal jurisdiction defense (Rule 12(h))", "Consolidation requirement (12(g))", "Must be raised in first response"] },
      { fact: "Class representative settles in 23(b)(3) class action without notice to absent class members.", spot: ["Notice & opt-out requirements (23(c)(2))", "Court approval of settlement (23(e))", "Adequate representation"] },
      { fact: "Defendant's witness gives evasive answers at deposition; opposing counsel coaches witness during breaks.", spot: ["Rule 30 deposition limits", "Rule 37 sanctions", "Improper coaching prohibition"] },
    ],
  },

  // ---------- MEE SUBJECTS ----------
  buslaw: {
    name: "Business Associations",
    short: "Bus Orgs",
    section: "MEE",
    icon: Layers,
    color: "#8A6FAF",
    flashcards: [
      { front: "Agency — Actual vs. Apparent Authority", back: "ACTUAL: principal's words/conduct lead AGENT to reasonably believe authority exists (express or implied). APPARENT: principal's words/conduct lead THIRD PARTY to reasonably believe agent has authority. INHERENT/RATIFICATION: principal accepts benefits or affirms. Principal liable in all three." },
      { front: "Agency — Respondeat Superior", back: "Principal liable for AGENT'S TORTS committed within SCOPE OF EMPLOYMENT. Factors: time/place, kind of activity authorized, foreseeability, motive. FROLIC: substantial deviation — outside scope. DETOUR: minor deviation — within scope. Intentional torts: usually outside scope unless authorized or foreseeable in nature of work." },
      { front: "Partnership Formation", back: "ASSOCIATION OF 2+ PERSONS to carry on as CO-OWNERS a BUSINESS FOR PROFIT (UPA/RUPA). No writing required. SHARING OF PROFITS = presumption of partnership (rebuttable — wages, debt repayment, rent etc. don't count)." },
      { front: "Partnership — Authority & Liability", back: "Each partner is AGENT of partnership for ordinary business (apparent authority). Each general partner has JOINT & SEVERAL liability for all partnership obligations (some jx joint for contracts). NEW PARTNERS: not personally liable for pre-admission obligations (only capital contribution at risk)." },
      { front: "Partnership Dissolution", back: "Triggers: partner's express will (at-will partnership), expulsion, court order, fulfillment of term, illegality, partner's death/bankruptcy (RUPA: dissociation rather than dissolution). After dissolution: winding up → distribution (creditors → capital contributions → profits)." },
      { front: "Limited Partnership", back: "GENERAL PARTNERS: unlimited personal liability + management rights. LIMITED PARTNERS: liability limited to contribution + NO MANAGEMENT (under RULPA; ULPA-2001 abolishes 'control rule'). Filing required (certificate of limited partnership)." },
      { front: "LLC", back: "Hybrid: limited liability for all members + pass-through tax. Operating agreement governs (statute fills gaps). Member-managed (default) or manager-managed. Members owe FIDUCIARY DUTIES of loyalty & care to LLC. Veil-piercing applies but more reluctantly than corporations." },
      { front: "Corporation — Formation", back: "(1) ARTICLES OF INCORPORATION filed with state, (2) NAME (with corporate designator), (3) INCORPORATORS sign, (4) REGISTERED AGENT, (5) Authorized shares. ORGANIZATIONAL MEETING: adopt bylaws, elect directors, issue stock. DE FACTO corp & corporation by estoppel doctrines protect against formation defects." },
      { front: "Corporation — Piercing the Corporate Veil", back: "Disregard entity to reach shareholders when: (1) ALTER EGO (unity of interest, ignoring formalities, commingling), (2) UNDERCAPITALIZATION at formation, (3) FRAUD or injustice (avoiding obligations). Closely-held more vulnerable. Tort plaintiffs more readily protected than contract claimants." },
      { front: "Business Judgment Rule", back: "Presumes directors acted (1) on an INFORMED BASIS, (2) in GOOD FAITH, (3) in HONEST BELIEF action was in corporation's best interest. PROTECTS directors from second-guessing. Rebutted by: gross negligence, conflict of interest, illegality, bad faith. Plaintiff must rebut to challenge." },
      { front: "Duty of Loyalty — Self-Dealing", back: "Conflicting interest transaction valid if ANY ONE: (1) approved by DISINTERESTED DIRECTORS after full disclosure, (2) approved by DISINTERESTED SHAREHOLDERS after full disclosure, OR (3) FAIR to corporation (entire fairness test). Burden on interested director to prove safe harbor." },
      { front: "Corporate Opportunity Doctrine", back: "Director/officer may not take an opportunity belonging to corporation. CORPORATE OPPORTUNITY: (1) found through corporate capacity, (2) closely related to corporation's existing/prospective business, (3) corporation has expectancy. DEFENSE: full disclosure + corporation rejects (or financially unable)." },
      { front: "Shareholder Derivative Suit", back: "Shareholder sues ON BEHALF OF CORPORATION for harm to corporation. Requirements: (1) STANDING (own stock at time of wrong; continue throughout), (2) DEMAND on board (excused if futile — Delaware: factual particularity that majority interested or board not independent), (3) verified complaint. Recovery to corporation." },
      { front: "Stock Issuance & Distributions", back: "Board sets price (no par values now). CONSIDERATION: any tangible/intangible property, services rendered, promissory notes. DISTRIBUTIONS (dividends): board discretion subject to (1) corporation can pay debts as they come due (equity test), AND (2) assets > liabilities + preferred share liquidation preferences (balance sheet test)." },
      { front: "Fundamental Changes", back: "Require: (1) board resolution, (2) notice to shareholders, (3) shareholder vote (majority of outstanding shares for major changes — MBCA; super-majority for some). Includes: merger, share exchange, sale of all/substantially all assets, conversion, dissolution, amendments. APPRAISAL RIGHTS (dissenters' rights) often available." },
      { front: "Shareholder Voting", back: "STRAIGHT voting: each share = 1 vote per directorship. CUMULATIVE (some states authorize/require): shareholder multiplies shares by number of directors being elected; may cast all for one candidate — protects minority. PROXIES: revocable unless coupled with interest. VOTING TRUSTS & AGREEMENTS: enforceable; allow concentration of voting power." },
      { front: "Securities Fraud — Rule 10b-5", back: "Prohibits manipulation/deception in connection with purchase or sale of securities. ELEMENTS: (1) MATERIAL misrepresentation/omission, (2) SCIENTER (knowing or reckless), (3) IN CONNECTION WITH purchase/sale, (4) RELIANCE (fraud-on-the-market presumption in open market), (5) ECONOMIC LOSS, (6) LOSS CAUSATION. Private right of action exists." },
      { front: "Insider Trading", back: "10b-5 prohibits trading on MATERIAL NONPUBLIC information in breach of FIDUCIARY DUTY. CLASSICAL theory: insiders breach duty to shareholders. MISAPPROPRIATION theory: outsider misappropriates info from source owed duty. TIPPER/TIPPEE: tippee liable if tipper breached duty for personal benefit AND tippee knew/should have known." },
      { front: "Direct vs. Derivative Suits", back: "DIRECT: shareholder sues for OWN injury (voting rights, dividend declared, contract rights). Recovery to shareholder. DERIVATIVE: shareholder sues for CORPORATION'S injury (mismanagement, waste, breach of fiduciary duty). Recovery to corporation. Requirements differ: derivative requires demand + verified complaint." },
      { front: "Closely Held Corporations", back: "Few shareholders, no public market, often controlled by founders. Special rules: (1) Enhanced fiduciary duties between shareholders (some jx). (2) Oppression doctrine — minority shareholder remedies for majority misconduct. (3) Buyout rights. (4) Restrictions on stock transfer often enforced. (5) Veil-piercing easier." },
      { front: "Promoters' Liability", back: "PROMOTER: person who organizes corporation before formation. Promoter PERSONALLY LIABLE on pre-incorporation contracts UNLESS: (1) contract expressly relieves liability, OR (2) NOVATION after incorporation. Corporation NOT liable on pre-incorporation contracts unless: (1) it ADOPTS (act/conduct manifesting acceptance), OR (2) NOVATION. Promoters owe fiduciary duties." },
      { front: "Ultra Vires Doctrine", back: "Historically: acts beyond corporation's stated purposes were void. MODERN: ultra vires NOT a defense to enforcement of contracts. Limited use: (1) shareholder action to ENJOIN ultra vires act, (2) corporation suing officers/directors for damages from ultra vires, (3) AG action to dissolve corporation." },
      { front: "LLC — Member Duties & Rights", back: "FIDUCIARY DUTIES: care + loyalty (good faith & fair dealing); modifiable in operating agreement to some extent (but cannot eliminate care or good faith entirely). DISTRIBUTIONS: per agreement; absent agreement, equally OR pro rata to contributions (varies by state). DISSOCIATION: withdrawal; may or may not trigger dissolution." },
    ],
    matching: [
      { term: "LLC", def: "Limited liability + pass-through tax; operating agreement" },
      { term: "S-Corp", def: "Pass-through tax; ≤100 shareholders; one class of stock" },
      { term: "C-Corp", def: "Separate tax entity; double taxation; unlimited shareholders" },
      { term: "Limited partnership", def: "GP unlimited liability + LP limited liability; filing required" },
      { term: "Ultra vires", def: "Act beyond corporation's stated purposes" },
      { term: "Derivative suit", def: "Shareholder sues on behalf of corporation" },
      { term: "Direct action", def: "Shareholder sues for personal injury (voting rights, dividends)" },
      { term: "Proxy", def: "Authority to vote shares on behalf of owner" },
      { term: "Cumulative voting", def: "Shareholders multiply shares by number of directorships" },
      { term: "Rule 10b-5", def: "Anti-fraud rule for securities transactions" },
      { term: "Insider trading", def: "Trading on material nonpublic info in breach of duty" },
      { term: "Promoter", def: "Pre-incorporation organizer; personally liable absent novation" },
    ],
    mcq: [
      {
        q: "A director of XYZ Corp owns 10% of a supplier company. He proposes that XYZ enter a contract with the supplier on terms favorable to the supplier. The contract is:",
        choices: [
          "Valid only if the director did not vote on it.",
          "Valid if approved by disinterested directors after full disclosure OR fair to the corporation.",
          "Valid as long as the director acted in good faith.",
          "Void per se as self-dealing.",
        ],
        answer: 1,
        explain: "Self-dealing transactions are valid if any ONE of three safe harbors is met: (1) approved by disinterested directors after disclosure, (2) approved by shareholders after disclosure, or (3) entire fairness to the corporation. Any one suffices.",
      },
      {
        q: "Three friends operate a coffee cart, splitting profits 1/3 each and making decisions jointly. They never filed any formation papers. One friend orders $5,000 of supplies on behalf of the cart but doesn't pay. The supplier sues all three personally. The court should:",
        choices: [
          "Dismiss; no contract exists with the other two friends.",
          "Hold all three personally liable as general partners — partnership formed by conduct.",
          "Limit liability to the ordering friend.",
          "Require veil-piercing analysis.",
        ],
        answer: 1,
        explain: "Profit-sharing co-ownership of a for-profit business creates a partnership by conduct under RUPA — no writing required. Each partner is an agent for ordinary business and all are jointly & severally liable for partnership obligations.",
      },
      {
        q: "A corporation's bylaws require unanimous director consent for any contract over $50,000. The CEO, without board approval, signs a $75,000 supply contract with a vendor who knew the bylaws. The contract is:",
        choices: [
          "Binding because CEO has apparent authority.",
          "Not binding — vendor had actual knowledge of the limitation.",
          "Binding only if ratified by the board.",
          "Voidable by either party.",
        ],
        answer: 1,
        explain: "Apparent authority requires the third party's REASONABLE BELIEF in authority. A vendor who has ACTUAL KNOWLEDGE of a limitation on agent's authority cannot reasonably rely on apparent authority. The contract is not binding unless ratified.",
      },
      {
        q: "Shareholder of a Delaware corporation believes the board has wasted corporate assets. She wants to sue derivatively. The first step required:",
        choices: [
          "File a verified complaint.",
          "Make a written demand on the board to act, unless demand is excused as futile.",
          "Obtain consent of all shareholders.",
          "Demand a special shareholder meeting.",
        ],
        answer: 1,
        explain: "Derivative suit prerequisites: (1) standing (own stock at time of wrong + continuing ownership), (2) DEMAND on board to act (with particularity), OR demand-futility allegations (Delaware: factual particularity showing majority of board not independent or interested), (3) verified complaint.",
      },
      {
        q: "A partner in a general partnership dies. The partnership agreement is silent on what happens. Under RUPA, the partnership:",
        choices: [
          "Automatically dissolves.",
          "Continues — death is a dissociation, not necessarily a dissolution event.",
          "Continues only if the deceased partner's estate consents.",
          "Must be reformed as an LLC.",
        ],
        answer: 1,
        explain: "Under RUPA, death is a dissociation event but does NOT automatically dissolve the partnership. The remaining partners may continue the business and buy out the deceased partner's interest. (Under older UPA, death did cause dissolution.)",
      },
    ],
    issues: [
      { fact: "Two friends jointly run a food truck, splitting profits and decisions, but never sign anything.", spot: ["Partnership formed by conduct (UPA/RUPA)", "Joint & several liability", "Fiduciary duties to each other"] },
      { fact: "CEO uses corporate accounts to pay personal expenses for years; corporation lacks formal records.", spot: ["Piercing the corporate veil", "Alter ego theory", "Breach of fiduciary duty"] },
      { fact: "Officer learns of investment opportunity through corporate research, then takes it personally.", spot: ["Corporate opportunity doctrine", "Duty of loyalty", "Disclosure & corporate rejection safe harbor"] },
      { fact: "Promoter signs office lease 'on behalf of XYZ Corp (to be formed).' Corporation never adopts the lease.", spot: ["Promoter personal liability", "Pre-incorporation contracts", "Novation requirements"] },
    ],
  },

  conflicts: {
    name: "Conflict of Laws",
    short: "Conflicts",
    section: "MEE",
    icon: Shuffle,
    color: "#5C4D7D",
    flashcards: [
      { front: "Traditional (First Restatement)", back: "TORTS: place of injury (lex loci delicti). CONTRACTS: place of making for validity / place of performance for performance. REAL PROPERTY: situs of the land. PERSONAL PROPERTY: domicile of owner. MARRIAGE: place of celebration. Rigid territorial rules — predictability over fairness." },
      { front: "Most Significant Relationship (Second Restatement)", back: "Apply law of state with most significant relationship to OCCURRENCE & PARTIES. General factors (§ 6): needs of interstate system, relevant policies, expectations of parties, certainty/predictability, ease of determination. Subject-specific factors: § 145 (torts), § 188 (contracts)." },
      { front: "Governmental Interest Analysis", back: "Identify each state's policy & whether each state has interest in applying its law to facts. FALSE CONFLICT: only one state has interest → apply that law. TRUE CONFLICT: more than one state has interest → forum's law (with restraint). UNPROVIDED-FOR CASE: no state has interest → forum's law." },
      { front: "Domicile", back: "PHYSICAL PRESENCE + INTENT TO REMAIN INDEFINITELY. Acquired domicile continues until new domicile established (presence + intent both required to change). Only ONE domicile at a time. Domicile of origin: birth (legitimate child = father's; non-marital = mother's). Domicile of dependence: minors, incapacitated." },
      { front: "Public Policy Exception", back: "Forum will not apply foreign law if it would VIOLATE a STRONG, FUNDAMENTAL PUBLIC POLICY of the forum. Narrowly applied — mere difference between states' laws is INSUFFICIENT. Effect: forum dismisses or applies its own law." },
      { front: "Marriage Validity", back: "Place of CELEBRATION rule (traditional): if valid where celebrated, valid everywhere. EXCEPTIONS: (1) public policy of strong-interest state (consanguinity, polygamy historically), (2) some statutes regulating residents' attempts to evade local law. Obergefell ensures interstate recognition of same-sex marriages." },
      { front: "Renvoi", back: "Forum's choice-of-law rule refers to foreign state's law — but does forum apply foreign state's substantive law or also their conflict-of-laws rules? Most US courts: REJECT renvoi (apply only foreign substantive law). EXCEPTIONS: real property (apply situs's whole law) & marriage validity in some contexts." },
      { front: "Substance vs. Procedure", back: "Forum applies its OWN PROCEDURE regardless of governing substantive law. SUBSTANCE (foreign): elements of claim, statute of limitations (modern — borrowing statutes complicate), substantive defenses, damages caps. PROCEDURE (forum): pleading, discovery, evidence rules, burden of production, jury rules." },
      { front: "Statute of Limitations — Choice of Law", back: "TRADITIONAL: SOL is procedural — apply forum's SOL. MODERN trend: SOL substantive when it bars cause of action vs. merely the remedy. UCC § 1-301 lets parties choose applicable law (within limits). BORROWING STATUTES: forum applies shorter SOL of forum or jurisdiction where claim arose (prevents forum-shopping)." },
      { front: "Choice of Law — Contracts (Second Restatement)", back: "§ 187 — parties' choice generally honored unless: (1) no substantial relationship to chosen jurisdiction AND no reasonable basis, OR (2) chosen law contrary to fundamental policy of state with materially greater interest. § 188 (absent choice): most significant relationship — place of contracting, negotiation, performance, subject, domicile." },
      { front: "Choice of Law — Torts (Second Restatement § 145)", back: "Most significant relationship considering: (a) place where injury occurred, (b) place where conduct causing injury occurred, (c) domicile, residence, nationality, place of incorporation, place of business of parties, (d) place where relationship is centered. Apply within general § 6 framework." },
      { front: "Property — Choice of Law", back: "REAL PROPERTY: situs (law of where property located) — strong rule, even for inheritance & conveyance. PERSONAL PROPERTY (tangible): situs at time of transaction for most issues. PERSONAL PROPERTY (intangible): domicile of owner (usually). MARRIAGE/COMMUNITY PROPERTY: domicile at time of acquisition." },
      { front: "Successions & Wills", back: "VALIDITY of will: (1) law of state of execution for formal requirements (most state statutes), (2) law of testator's domicile at death for substantive validity & inheritance rights. PERSONAL PROPERTY: domicile of decedent. REAL PROPERTY: situs of land. UPC simplifies — recognizes wills valid under various standards." },
      { front: "Recognition of Foreign Judgments", back: "FULL FAITH & CREDIT: states must recognize sister-state judgments rendered with proper jurisdiction (only narrow defenses: lack of jurisdiction, fraud, denial of due process). FOREIGN COUNTRY judgments: not full faith & credit, but recognized under comity if rendered by competent court with due process. UNIFORM FOREIGN MONEY JUDGMENTS RECOGNITION ACT in many states." },
      { front: "Constitutional Limits on Choice of Law", back: "DUE PROCESS & FULL FAITH & CREDIT: state may apply its law if has SIGNIFICANT CONTACT or significant aggregation of contacts creating state interests, such that choice of its law is neither arbitrary nor fundamentally unfair (Allstate v. Hague). Most state laws survive these challenges." },
    ],
    matching: [
      { term: "Renvoi", def: "Reference back to forum's law via foreign state's choice rules" },
      { term: "Depecage", def: "Different issues in same case governed by different states' laws" },
      { term: "Lex fori", def: "Law of the forum" },
      { term: "Lex loci delicti", def: "Law of the place of the wrong (tort)" },
      { term: "Lex loci contractus", def: "Law of the place of contracting" },
      { term: "Lex situs", def: "Law of the place where property is located" },
      { term: "False conflict", def: "Only one state's policy implicated" },
      { term: "Erie doctrine", def: "Federal diversity court applies state substantive law" },
      { term: "Comity", def: "Voluntary recognition of foreign laws/judgments" },
      { term: "Borrowing statute", def: "Forum applies shorter SOL to prevent forum-shopping" },
    ],
    mcq: [
      {
        q: "A New York domiciliary drives into Connecticut and negligently injures another New Yorker. Both return to NY. NY's guest statute bars suit; CT has no guest statute. Under most significant relationship analysis, which law applies?",
        choices: [
          "Connecticut, because that's where the injury occurred.",
          "New York, because both parties are NY domiciliaries and NY has the strongest interest in regulating relations between its citizens.",
          "Forum law always.",
          "Whichever favors plaintiff.",
        ],
        answer: 1,
        explain: "Babcock v. Jackson — when both parties share a common domicile, that state's interest in regulating relations between its citizens typically trumps the place of injury under the Second Restatement.",
      },
      {
        q: "A and B sign a contract in State X with a choice-of-law clause selecting State Y law. State Y has no contacts with the parties or transaction. The choice is:",
        choices: [
          "Always enforced — party autonomy.",
          "Enforced only if Y has substantial relationship OR reasonable basis for the choice (per Second Restatement § 187).",
          "Never enforced because of lack of contacts.",
          "Enforced unless one party objects.",
        ],
        answer: 1,
        explain: "Restatement (Second) § 187: choice of law honored UNLESS (a) chosen state has no substantial relationship AND no other reasonable basis for the choice, OR (b) chosen law violates fundamental policy of state with materially greater interest.",
      },
      {
        q: "A car accident occurs in State A. Plaintiff sues in State B. State A has a 1-year SOL; State B has a 3-year SOL. Suit is filed after 18 months. Under the traditional view:",
        choices: [
          "Barred — apply State A's SOL.",
          "Allowed — SOL is procedural, apply forum's law.",
          "Allowed only if borrowing statute applies.",
          "Barred under all approaches.",
        ],
        answer: 1,
        explain: "Traditional view treats SOL as PROCEDURAL — apply forum's SOL (State B's 3-year). Modern view often treats SOL as substantive when it goes to the existence of the right, not just the remedy. Borrowing statutes complicate the analysis.",
      },
    ],
    issues: [
      { fact: "Couple married in State A (where valid) moves to State B (where the marriage would have been void as too close kinship).", spot: ["Marriage validity — place of celebration", "Public policy exception", "Comity considerations"] },
      { fact: "Forum state has uncapped punitive damages; place of injury caps punitives at $250,000. Plaintiff seeks $5M.", spot: ["Substance vs. procedure", "Most significant relationship analysis", "Constitutional limits on choice of law"] },
    ],
  },

  family: {
    name: "Family Law",
    short: "Family",
    section: "MEE",
    icon: Anchor,
    color: "#B5476B",
    flashcards: [
      { front: "Marriage Requirements", back: "(1) CAPACITY — age (18+ or with consent), mental capacity, not currently married, not within prohibited degrees of kinship. (2) LICENSE from state. (3) SOLEMNIZATION — ceremony by authorized officiant + witnesses (varies). Common law marriage: recognized in a few states; requires capacity + present agreement + cohabitation + holding out as married." },
      { front: "Annulment vs. Divorce", back: "ANNULMENT: declares marriage was VOID (never valid — bigamy, incest, fraud as to essentials) or VOIDABLE (defect at formation — duress, fraud, age, impotence). Treats as if marriage never existed. DIVORCE: dissolves a VALID marriage. No-fault grounds universal; fault grounds (adultery, cruelty, desertion) survive in some states." },
      { front: "Premarital Agreements (UPAA)", back: "Enforceable if: (1) VOLUNTARY, (2) not UNCONSCIONABLE when executed, (3) FAIR DISCLOSURE of assets (or waiver in writing), (4) OPPORTUNITY for independent counsel. Cannot adversely affect CHILD SUPPORT (parens patriae). Increasing scrutiny if waiver of spousal support causes hardship." },
      { front: "Equitable Distribution (Majority)", back: "Court divides MARITAL PROPERTY equitably (not necessarily equally) considering: contributions (financial & homemaker), length of marriage, age/health, economic circumstances, future earning capacity, education, custodial arrangements. SEPARATE PROPERTY: pre-marital, gifts, inheritance, post-separation acquisitions, personal injury (pain & suffering) recoveries." },
      { front: "Community Property", back: "Property ACQUIRED DURING MARRIAGE owned 50/50 by spouses, regardless of who earned/titled. SEPARATE: pre-marital, gifts to one, inheritance, post-separation. CP states: AZ, CA, ID, LA, NV, NM, TX, WA, WI. Commingling can transmute separate into community." },
      { front: "Spousal Support (Alimony)", back: "Types: (1) PERMANENT — long marriage, large income disparity. (2) REHABILITATIVE — until self-sufficient. (3) REIMBURSEMENT — for spouse's contribution to other's education. (4) LUMP SUM. Factors: length of marriage, standard of living, age/health, earning capacity, contributions. Modifiable on substantial change; terminates on remarriage (typically)." },
      { front: "Child Support", back: "Federal law requires guidelines (income shares model in most states OR percentage of obligor income). Both parents owe. Calculated from gross income. MODIFICATION: substantial change in circumstances since last order (some states allow review every 3 years regardless). Cannot retroactively reduce vested arrearages. Bankruptcy: nondischargeable." },
      { front: "Child Custody — Best Interest", back: "Court considers: wishes of parents, child's wishes (if mature), child's relationships, adjustment to home/school/community, mental/physical health of all parties, history of abuse/violence, willingness to facilitate other parent's relationship. NO GENDER PRESUMPTION. Joint custody favored where workable." },
      { front: "UCCJEA Jurisdiction", back: "(1) HOME STATE jurisdiction: where child lived with parent for 6+ months prior (or since birth if under 6 months). (2) Significant connection if no home state. (3) Default if no other state has jurisdiction. Issuing court has CONTINUING EXCLUSIVE JURISDICTION until significant connection ends." },
      { front: "Adoption", back: "Severs legal relationship with biological parents (except some inheritance & open adoption rights). Requires: TERMINATION of bio parents' rights (consent or involuntary based on abandonment, abuse, unfitness). Best interest of child controls. Same-sex couples have full rights post-Obergefell." },
      { front: "Putative Spouse Doctrine", back: "Person who in GOOD FAITH believed they were validly married, but marriage is actually void/voidable, may receive certain marital rights (property division, support, inheritance from putative spouse) until learns of invalidity. Most states recognize this equitable doctrine." },
      { front: "Paternity", back: "PRESUMPTION OF LEGITIMACY: child born during marriage presumed to be husband's. Rebuttable by clear & convincing evidence (some states). Establishing paternity: voluntary acknowledgment, genetic testing, court order. Once established: support obligations, inheritance rights, custody/visitation." },
      { front: "Divorce Jurisdiction", back: "DIVORCE (ex parte): one spouse's DOMICILE in forum state for statutory residency period. PROPERTY/SUPPORT: requires personal jurisdiction over both spouses (often through long-arm). Williams v. North Carolina: ex parte divorce valid only for marital status, not for property/support without PJ over absent spouse." },
      { front: "Child Custody Modification", back: "Generally requires SUBSTANTIAL CHANGE IN CIRCUMSTANCES since last order AND modification serves CHILD'S BEST INTEREST. Some states impose heightened standard for major modifications. Relocation: typically requires court approval if affects visitation; analysis varies (some states presume in favor, others against)." },
      { front: "Termination of Parental Rights", back: "Requires CLEAR & CONVINCING evidence (Santosky v. Kramer). Grounds: abandonment, abuse/neglect, parental unfitness, mental incapacity, conviction of serious crime against child. Even with grounds, court must find termination in best interest of child. Severe due process protections." },
      { front: "Premarital Agreements — Modern Trend", back: "UPAA (1983): voluntary + not unconscionable + fair disclosure (or waiver). UPMAA (2012): tighter — requires access to independent counsel, financial disclosures, choice of law. Courts INCREASINGLY scrutinize: substance, circumstances of execution, time before wedding, sophistication of parties." },
    ],
    matching: [
      { term: "Annulment", def: "Marriage declared void/voidable; treated as never existing" },
      { term: "Legal separation", def: "Court order resolving rights without dissolving marriage" },
      { term: "Alimony pendente lite", def: "Temporary support during divorce proceedings" },
      { term: "UCCJEA", def: "Uniform act — home state jurisdiction for child custody" },
      { term: "PKPA", def: "Federal full faith & credit for custody decrees" },
      { term: "UIFSA", def: "Uniform Interstate Family Support Act — child support" },
      { term: "QDRO", def: "Order dividing retirement benefits in divorce" },
      { term: "Putative spouse", def: "Good-faith belief in valid marriage; some rights" },
      { term: "Equitable distribution", def: "Marital property divided equitably (not necessarily 50/50)" },
      { term: "Community property", def: "Marital property owned 50/50 by spouses (9 states)" },
    ],
    mcq: [
      {
        q: "After 10 years of marriage, one spouse files for divorce. During the marriage, that spouse received a $500,000 inheritance, kept in a separate account. Under equitable distribution, the inheritance is:",
        choices: [
          "Marital property subject to division.",
          "Separate property not subject to division, unless commingled.",
          "Always divided 50/50.",
          "Marital property because received during marriage.",
        ],
        answer: 1,
        explain: "Inheritances are separate property even when received during marriage, PROVIDED they are kept separate. Commingling with marital funds (joint accounts, paying joint expenses) can transmute them into marital property.",
      },
      {
        q: "Husband and Wife sign a premarital agreement two days before the wedding. Wife is told 'just sign — we can't get married without it.' She has no independent counsel and no detailed financial disclosure. After 20 years, husband files for divorce, seeking to enforce the agreement that gives wife minimal support. The agreement is:",
        choices: [
          "Enforceable — she signed it.",
          "Likely unenforceable — coercion, no independent counsel, inadequate disclosure suggest involuntariness.",
          "Enforceable if wife had basic understanding.",
          "Enforceable only as to property, not support.",
        ],
        answer: 1,
        explain: "Modern courts (especially under UPMAA) scrutinize circumstances of premarital agreement execution. Pressure (two days before wedding), lack of independent counsel, inadequate financial disclosure all suggest INVOLUNTARINESS — a major ground for unenforceability.",
      },
      {
        q: "Parents divorce; court grants joint legal custody with primary physical custody to Mother. Father is paying child support. Three years later, Father loses his job and seeks reduction. Father must show:",
        choices: [
          "Anything that justifies reduction.",
          "Substantial change in circumstances and that reduction is in child's best interest.",
          "Mother's consent.",
          "That the original order was wrong.",
        ],
        answer: 1,
        explain: "Modification of child support requires SUBSTANTIAL CHANGE IN CIRCUMSTANCES since the last order. Job loss can qualify (involuntary, in good faith). The court will also examine the child's needs and the obligor's earning capacity. Voluntary unemployment doesn't qualify.",
      },
    ],
    issues: [
      { fact: "Mother moves out of state with child after divorce, in violation of custody order.", spot: ["UCCJEA continuing jurisdiction", "Contempt of court", "Modification of custody (likely warranted)"] },
      { fact: "Couple married 8 years; wife was a homemaker, husband earned a medical degree during marriage and now has high income.", spot: ["Reimbursement alimony", "Marital labor & contribution to education", "Equitable distribution of professional license/degree (jurisdictional split)"] },
      { fact: "Same-sex couple has child via surrogate; biological mother and non-biological spouse later divorce.", spot: ["Parentage by presumption (marriage)", "Best interest of child", "Equal protection in custody"] },
    ],
  },

  trusts: {
    name: "Trusts & Estates",
    short: "Trusts",
    section: "MEE",
    icon: FileText,
    color: "#3F6634",
    flashcards: [
      { front: "Valid Will — Requirements", back: "(1) TESTAMENTARY CAPACITY: 18+ AND sound mind (understands extent of property, natural objects of bounty, what a will does, plan of distribution). (2) TESTAMENTARY INTENT (present intent for this document to be will). (3) WRITING. (4) SIGNED by testator (or by another at direction in presence). (5) ATTESTED by 2 WITNESSES (most states; conscious presence). HOLOGRAPHIC (some states): testator's handwriting + signature, no witnesses." },
      { front: "Will Revocation", back: "(1) PHYSICAL ACT: burning, tearing, canceling with intent. (2) SUBSEQUENT WRITING: new will expressly revokes OR inconsistent will (revokes only conflicting portions). (3) OPERATION OF LAW: divorce typically revokes provisions for ex-spouse. (4) DEPENDENT RELATIVE REVOCATION: if testator revokes under mistaken belief, original may be revived." },
      { front: "Intestate Succession", back: "(1) SURVIVING SPOUSE: share depends on whether children survive (varies — often all if no descendants; ½ to ⅓ if descendants). (2) ISSUE (children, grandchildren): per stirpes OR per capita with representation OR per capita at each generation. (3) PARENTS → siblings → grandparents → cousins. (4) ESCHEAT to state if no heirs." },
      { front: "Anti-Lapse Statute", back: "If a beneficiary PREDECEASES testator, gift would normally LAPSE → goes to residuary or by intestacy. ANTI-LAPSE: if beneficiary was within statutory degree of kinship (varies; often descendants of testator's grandparents), gift goes to beneficiary's ISSUE. Typically does not apply if will provides otherwise." },
      { front: "Will Construction Rules", back: "ADEMPTION (by extinction): specific gift fails if property not in estate (some states limit — replacement property may pass). EXONERATION: liens paid from residue (common law; many states reverse by statute). ABATEMENT order: intestate → residuary → general → specific (reduced to pay debts/expenses). LAPSE/anti-lapse for predeceasing beneficiaries." },
      { front: "Trust — Required Elements", back: "(1) SETTLOR with capacity & INTENT to create trust. (2) ASCERTAINABLE BENEFICIARY (except charitable & honorary). (3) IDENTIFIABLE TRUST PROPERTY (res). (4) VALID PURPOSE (not illegal/against policy). (5) TRUSTEE (court will appoint if necessary — a trust will not fail for lack of trustee). WRITING required for trusts of real property (SOF)." },
      { front: "Revocable (Living) Trust", back: "Settlor RETAINS power to revoke/amend. Uses: (1) probate avoidance, (2) incapacity planning, (3) privacy. At settlor's death, becomes IRREVOCABLE. Property still subject to settlor's creditors during settlor's lifetime (and in many states for limited period post-death). Often paired with POUR-OVER WILL." },
      { front: "Irrevocable Trust", back: "Settlor cannot revoke or amend (unless retained limited powers). Once funded, generally outside settlor's estate for tax & creditor purposes. SPENDTHRIFT provisions protect beneficiary's interest from creditors and assignment. Some states allow self-settled spendthrift (asset protection) trusts." },
      { front: "Charitable Trusts & Cy Pres", back: "CHARITABLE TRUST: must benefit indefinite charitable purpose (relief of poverty, advancement of education, religion, health, government, community benefit). RAP DOES NOT APPLY. CY PRES: when specific purpose becomes impossible/impracticable, court directs property to similar charitable purpose consistent with settlor's GENERAL CHARITABLE INTENT." },
      { front: "Trustee Duties", back: "(1) DUTY OF LOYALTY — no self-dealing; no conflicts. (2) DUTY OF CARE — prudent investor standard (modern portfolio theory; diversification). (3) DUTY OF IMPARTIALITY between beneficiaries. (4) DUTY TO ACCOUNT. (5) DUTY OF CONFIDENTIALITY. (6) DUTY NOT TO DELEGATE inappropriately. Breach: surcharge, removal, constructive trust." },
      { front: "Rule Against Perpetuities (Trusts)", back: "Common law RAP: no interest valid unless must vest, if at all, within 21 years after life in being. Most states have MODIFIED RAP for trusts: (1) wait-and-see, (2) USRAP (90-year alternative period), (3) abolished entirely (Delaware, others — facilitating dynasty trusts). RAP doesn't apply to charitable trusts." },
      { front: "Powers of Appointment", back: "GENERAL: holder may appoint to anyone including self/estate/creditors (taxed in holder's estate). SPECIAL/LIMITED: holder may appoint only to designated class (not self). EXERCISE: by will (testamentary) or during life (presently exercisable). FAILURE: property passes to takers in default; if none, to donor or donor's estate." },
      { front: "Will Contests — Grounds", back: "(1) LACK OF TESTAMENTARY CAPACITY (must understand: extent of property, natural objects of bounty, disposition being made, plan). (2) UNDUE INFLUENCE (susceptible testator + opportunity + motive + result reflecting influence; presumption arises from confidential relationship + active procurement). (3) FRAUD (in execution or in inducement). (4) MISTAKE (in execution may invalidate; in inducement generally not)." },
      { front: "Disclaimer of Inheritance", back: "Beneficiary may DISCLAIM gift/inheritance. Effect: treated as predeceasing testator/intestate decedent. Requirements: in writing, signed, filed with court/personal rep within 9 months (federal tax). Cannot be used to defeat creditors (federal tax liens, etc.). Often used for tax planning." },
      { front: "Pretermitted Heirs (Omitted Children)", back: "Most states have statutes giving INTESTATE SHARE to children who are: (1) BORN OR ADOPTED AFTER will execution AND (2) unintentionally omitted. EXCEPTIONS: explicit disinheritance in will, child provided for outside will, surviving parent receives substantial portion. Some states cover children alive at execution but omitted." },
      { front: "Spousal Elective Share", back: "Surviving spouse may ELECT against will to take statutory share (typically 1/3 of estate; some states 1/2; UPC uses sliding scale based on marriage length). Protects against disinheritance. Includes 'augmented estate' calculations counting non-probate transfers (revocable trusts, joint accounts) in many states." },
      { front: "Trustee Powers", back: "INHERENT: collect & preserve assets, defend trust, pay taxes & expenses, sell tangible personal property. STATUTORY (UTC default): comprehensive list including invest, sell real estate, distribute, contract, settle claims. SETTLER may grant broader or narrower powers. Trustee owes duties regardless of breadth of powers." },
      { front: "Modification & Termination of Trusts", back: "CY PRES for failing charitable. EQUITABLE DEVIATION (Claflin doctrine): trust terms may be modified if compliance would defeat material purpose; rare. UTC § 411: termination/modification with consent of settlor + all beneficiaries, OR by court if not contrary to material purpose. Settlor's purposes paramount." },
      { front: "Self-Settled vs. Third-Party Trusts (Asset Protection)", back: "THIRD-PARTY spendthrift trust: beneficiary's creditors generally CANNOT reach trust assets (subject to alimony, child support, government claims). SELF-SETTLED: traditional rule — creditors CAN reach (you can't shield from your own creditors). EXCEPTIONS: 17+ states now permit limited asset protection self-settled trusts (Delaware, Nevada, South Dakota etc.)." },
    ],
    matching: [
      { term: "Pour-over will", def: "Will pours residue into existing living trust" },
      { term: "Spendthrift trust", def: "Beneficiary's interest not assignable; creditors blocked" },
      { term: "Constructive trust", def: "Equitable remedy for unjust enrichment" },
      { term: "Resulting trust", def: "Implied when express trust fails or purpose accomplished" },
      { term: "Per stirpes", def: "Each branch of family takes equal share at first level" },
      { term: "Per capita with rep.", def: "Equal shares at first generation with takers" },
      { term: "Ademption", def: "Specific gift fails because property no longer in estate" },
      { term: "Abatement", def: "Reduction of gifts to pay debts/expenses" },
      { term: "Cy pres", def: "Save failing charitable trust with similar purpose" },
      { term: "Pretermitted heir", def: "Statutory protection for omitted child" },
      { term: "Elective share", def: "Spouse's right to take against the will" },
      { term: "Holographic will", def: "Handwritten will signed without witnesses" },
    ],
    mcq: [
      {
        q: "Testator's will leaves '$10,000 to my niece Sarah.' Sarah predeceases testator, leaving two children. State has a typical anti-lapse statute. The $10,000:",
        choices: [
          "Lapses and falls to the residuary.",
          "Passes to Sarah's two children under anti-lapse.",
          "Passes to Sarah's estate.",
          "Passes by intestacy.",
        ],
        answer: 1,
        explain: "Anti-lapse statutes typically save gifts to specified relatives (niece is usually covered as a descendant of testator's grandparents) by passing the gift to the deceased beneficiary's issue.",
      },
      {
        q: "Settlor creates a revocable trust naming herself as trustee and lifetime beneficiary, with remainder to her son at her death. Settlor's creditor seeks to reach trust assets during settlor's lifetime. The creditor:",
        choices: [
          "Cannot reach trust assets — trust is separate entity.",
          "Can reach trust assets — revocable trusts don't protect from settlor's creditors.",
          "Can reach only the income.",
          "Must wait until settlor dies.",
        ],
        answer: 1,
        explain: "While a revocable living trust avoids probate and provides incapacity planning, it provides NO ASSET PROTECTION during settlor's lifetime. Because settlor can revoke and take property back, creditors can reach trust assets to the same extent as if settlor owned them outright.",
      },
      {
        q: "Testator's will leaves '$100,000 to my husband if he survives me by 30 days.' Husband survives by 20 days, then dies. The gift:",
        choices: [
          "Passes to husband's estate.",
          "Lapses — survivorship condition not met.",
          "Passes to husband's heirs.",
          "Passes by intestacy as if husband never existed.",
        ],
        answer: 1,
        explain: "Express survivorship conditions are strictly enforced. Husband had to survive testator by 30 days — only survived 20. The condition fails, the gift lapses, and (assuming no anti-lapse for spouse or that the will specifies) passes through the residuary or by intestacy.",
      },
      {
        q: "A is named trustee of a trust holding 50% of XYZ Corp stock. A's brother is CEO of XYZ. A purchases more XYZ stock for the trust without telling beneficiaries. The CEO's compensation has been controversial. A has:",
        choices: [
          "Acted prudently as a trustee.",
          "Breached duty of loyalty due to conflict of interest, regardless of outcome.",
          "Acted properly if investment was profitable.",
          "Acted properly as long as he disclosed eventually.",
        ],
        answer: 1,
        explain: "Trustee's duty of loyalty prohibits self-dealing and conflicts of interest STRICTLY — 'no further inquiry' rule traditionally barred such transactions regardless of fairness. Modern UTC allows some conflicts if disclosed and consented to, but undisclosed conflict like this is breach.",
      },
    ],
    issues: [
      { fact: "Testator signs a will in front of one witness, then later asks a second person to sign acknowledging the first witness's signature.", spot: ["Witness requirements — contemporaneous attestation", "Acknowledgment as alternative", "Substantial compliance / harmless error doctrine"] },
      { fact: "Childless decedent's will leaves everything to charity; surviving spouse was estranged but never divorced.", spot: ["Spousal elective share", "Calculation of augmented estate", "Validity of disinheritance attempts"] },
      { fact: "Testator devises 'my Tesla' to son. Before death, testator trades Tesla for a Rivian.", spot: ["Ademption by extinction", "Modern softening — replacement property", "UPC § 2-606 substitute gift provisions"] },
    ],
  },

  secured: {
    name: "Secured Transactions",
    short: "Article 9",
    section: "MEE",
    icon: Layers,
    color: "#6B6B6B",
    flashcards: [
      { front: "Article 9 Scope", back: "Applies to transactions creating a SECURITY INTEREST in PERSONAL PROPERTY or fixtures by contract. Includes: consensual liens, consignments, sales of accounts/chattel paper/instruments. EXCLUDES: real estate mortgages (separate law), statutory liens, judgment liens." },
      { front: "Attachment — 3 Requirements", back: "Security interest ATTACHES (enforceable against debtor) when ALL three occur: (1) VALUE given by creditor (any consideration), (2) DEBTOR HAS RIGHTS in collateral (or power to transfer), (3) SECURITY AGREEMENT authenticated by debtor (description of collateral) OR creditor takes POSSESSION/CONTROL." },
      { front: "Perfection — Methods", back: "(1) FILING financing statement (UCC-1) — for most collateral; central state filing. (2) POSSESSION (pledge) — only goods, instruments, money, tangible chattel paper. (3) CONTROL — deposit accounts (only method), investment property, electronic chattel paper, letter-of-credit rights. (4) AUTOMATIC — PMSI in consumer goods. (5) NOTATION on certificate of title — vehicles." },
      { front: "Financing Statement Requirements", back: "(1) Name of DEBTOR (correct legal name — driver's license name for individuals in most states; safe harbor rules). (2) Name of SECURED PARTY. (3) Indication of COLLATERAL (general description OK — 'all assets' acceptable). Filed centrally with Secretary of State (fixtures: local). Effective 5 years; CONTINUATION statement within last 6 months." },
      { front: "Priority — General Rules", back: "(1) PERFECTED beats UNPERFECTED. (2) Among perfected: FIRST TO FILE OR PERFECT wins (whichever earlier). (3) Among unperfected: FIRST TO ATTACH wins. (4) BUYER IN ORDINARY COURSE takes FREE of security interest created by the seller, even if perfected & buyer knows." },
      { front: "PMSI — Purchase Money Security Interest", back: "Definition: secured party finances debtor's acquisition of collateral. PRIORITY: (1) PMSI IN GOODS (non-inventory): super-priority if perfected within 20 DAYS of debtor's possession. (2) PMSI IN INVENTORY: must PERFECT BEFORE debtor receives possession AND give NOTICE to prior perfected secured parties. (3) PMSI IN CONSUMER GOODS: automatically perfected (no filing needed)." },
      { front: "Default — Remedies", back: "(1) REPOSSESSION: self-help allowed if without BREACH OF PEACE (no force, no entry over objection, no breaking and entering). (2) DISPOSE of collateral by commercially reasonable PUBLIC or PRIVATE SALE. (3) Apply proceeds: expenses → secured obligation → junior interests → debtor (surplus). (4) DEFICIENCY: pursue debtor (after proper sale; presumption of zero deficiency if improperly conducted). (5) ACCEPTANCE in satisfaction (strict foreclosure)." },
      { front: "Sale & Notice Requirements", back: "(1) Commercially REASONABLE manner (method, time, place, terms). (2) NOTICE: to debtor, secondary obligors, other secured parties of record. Reasonable time (10 days safe harbor for non-consumer). Content: debtor's name, description of collateral, sale method, time/place (public) or time after which (private). Consumer goods: additional content requirements." },
      { front: "Proceeds — Tracking & Continuation", back: "Security interest CONTINUES in any IDENTIFIABLE PROCEEDS of collateral disposition (§ 9-315). Perfection continues for 20 DAYS after attachment in proceeds, then automatic perfection continues IF: (1) proceeds are CASH or (2) original perfection covers type of proceeds in same office. Otherwise refile in 21 days." },
      { front: "Fixtures — Special Rules", back: "FIXTURE: goods so attached to real estate they become part of realty. Article 9 governs SI in fixtures. FIXTURE FILING (in real estate records) gives PRIORITY over conflicting real estate interests for PMSI (if filed within 20 days of fixture attachment) AND over prior real estate interests (with conditions). Without fixture filing, real estate interests usually win." },
      { front: "Agricultural Liens & Special Collateral", back: "AGRICULTURAL LIEN: statutory non-consensual lien on farm products. Article 9 applies to perfection & priority. ACCOUNTS, CHATTEL PAPER, PAYMENT INTANGIBLES: sales of these (not loans secured by them) also covered by Article 9. CONSIGNMENTS: covered unless excluded by 9-102(a)(20) tests (consignor's interest perfected as PMSI in inventory)." },
      { front: "Accessions & Commingled Goods", back: "ACCESSION: goods physically united with other goods (new tires on truck). Security interest in accessions has same priority as if separate, EXCEPT subordinate to interest in WHOLE perfected before accession occurred (limited rules in 9-335). COMMINGLED: SI continues in product/mass; priority by ratio of value contributed." },
      { front: "Default — Consumer Goods Protections", back: "Stricter rules: (1) STRICT FORECLOSURE (accept in satisfaction) — debtor must consent if 60%+ of cash price paid; otherwise creditor must dispose. (2) Notice content & timing: more specific requirements. (3) Mandatory deficiency calculations. (4) Rebuttable presumption of zero deficiency if creditor violates rules. (5) Statutory damages." },
      { front: "Accounts & Chattel Paper", back: "ACCOUNTS: rights to payment for goods/services NOT evidenced by instrument. Perfect by FILING only (no possession). CHATTEL PAPER: record evidencing both a monetary obligation AND security interest (auto loans, lease-purchase agreements). Perfect by FILING or POSSESSION. Buyer of chattel paper in ordinary course has priority over earlier SI (9-330)." },
    ],
    matching: [
      { term: "PMSI", def: "Purchase-money security interest — secures price of collateral" },
      { term: "After-acquired property clause", def: "Lien attaches to property debtor acquires later" },
      { term: "Future advances clause", def: "Same collateral secures later loans" },
      { term: "Buyer in ordinary course", def: "Takes free of seller's security interest in inventory" },
      { term: "Fixture filing", def: "Local filing — gives priority over real estate interests" },
      { term: "Proceeds", def: "What's received on sale/exchange of collateral" },
      { term: "Control (deposit account)", def: "Only method to perfect security interest in deposit acct" },
      { term: "Authentication", def: "Sign or use process indicating intent to authenticate" },
      { term: "Accession", def: "Goods physically united with other goods" },
      { term: "Chattel paper", def: "Record of obligation + security interest in goods" },
    ],
    mcq: [
      {
        q: "Bank lends Dealer $100,000, taking a security interest in 'all inventory now owned or hereafter acquired,' and files a financing statement. Dealer sells a TV from inventory to Customer, a consumer. Customer:",
        choices: [
          "Takes subject to the bank's security interest because it was perfected.",
          "Takes free of the security interest as a buyer in ordinary course.",
          "Takes subject only if she knew of the security interest.",
          "Takes subject because TVs are consumer goods.",
        ],
        answer: 1,
        explain: "UCC § 9-320(a): a buyer in ordinary course of business takes free of a security interest created by the buyer's seller, even if perfected and even if the buyer knows of it. This rule is essential to keep commerce flowing.",
      },
      {
        q: "On June 1, Bank A files a financing statement for 'all equipment now owned or hereafter acquired' against Debtor. On July 1, Seller sells new equipment to Debtor on credit, retaining a PMSI; Seller files on July 10 (within 20 days of Debtor receiving the equipment). Priority in the new equipment:",
        choices: [
          "Bank A — first to file.",
          "Seller — PMSI super-priority for non-inventory if perfected within 20 days.",
          "Equal — both perfected.",
          "Bank A only as to first-to-file order.",
        ],
        answer: 1,
        explain: "PMSI in non-inventory goods (here, equipment) has SUPER-PRIORITY over conflicting earlier filings IF perfected within 20 days of debtor's receipt. UCC § 9-324(a). Seller wins because the PMSI was timely perfected.",
      },
      {
        q: "Bank perfects a security interest in Debtor's equipment by filing. Debtor sells the equipment to Buyer for cash, then immediately deposits the cash in his bank account. The bank's interest in the cash deposit:",
        choices: [
          "Lost — no security interest in deposit accounts.",
          "Continues automatically as identifiable proceeds for 20 days, then must be perfected.",
          "Continues forever automatically.",
          "Lost the moment cash was deposited.",
        ],
        answer: 1,
        explain: "UCC § 9-315: SI continues in identifiable proceeds. Perfection in proceeds continues for 20 days. After 20 days, continues automatically only if proceeds are CASH proceeds and the original perfection covers them, OR if the SP files for them. Deposit account proceeds need CONTROL to remain perfected.",
      },
      {
        q: "Bank's security interest in Debtor's equipment is perfected by filing. Debtor defaults. Bank repossesses the equipment in the middle of the night by sneaking into Debtor's garage through an unlocked door. The repossession is:",
        choices: [
          "Valid because the door was unlocked.",
          "Invalid — entering private property is breach of peace under § 9-609.",
          "Valid as self-help repossession.",
          "Valid because Bank had a perfected interest.",
        ],
        answer: 1,
        explain: "UCC § 9-609 allows self-help repossession WITHOUT BREACH OF PEACE. Entry onto private property (even through unlocked doors) is generally considered a breach of peace. Bank must use judicial process or peaceful means. Violation can lead to damages and tort liability.",
      },
      {
        q: "After default, Bank disposes of repossessed collateral. Bank fails to send notice of disposition to Debtor or other secured parties of record. Sale proceeds are less than debt. Bank sues for deficiency. The likely result:",
        choices: [
          "Bank recovers full deficiency.",
          "Bank recovers nothing — deficiency entirely barred.",
          "Bank recovers reduced amount; rebuttable presumption that proper sale would have covered debt.",
          "Bank must hold a new sale.",
        ],
        answer: 2,
        explain: "UCC § 9-626 — when secured party fails to comply with disposition rules, REBUTTABLE PRESUMPTION that proper disposition would have produced proceeds equal to debt. Bank must rebut by showing what proceeds would have been. Some states have absolute bar rule; modern UCC adopts presumption approach.",
      },
    ],
    issues: [
      { fact: "Bank perfects a security interest in equipment; debtor later moves to another state without notifying the bank.", spot: ["Continued perfection across state lines", "4-month grace period (§ 9-316)", "Re-perfection required in new state"] },
      { fact: "Lender's financing statement misspells debtor's last name (Johnson as Jonson).", spot: ["Sufficiency of debtor name", "Safe harbor — search using state's standard method", "Effect of misleading errors"] },
      { fact: "Seller takes PMSI in inventory but fails to give notice to prior inventory financer before debtor receives the goods.", spot: ["PMSI in inventory special rules", "Notice requirement to prior secured parties", "Loss of PMSI super-priority"] },
    ],
  },
};

const SECTIONS = {
  MBE: { name: "Multistate Bar Exam", description: "200 multiple-choice questions across 7 subjects.", weight: "50%" },
  MEE: { name: "Multistate Essay Exam", description: "6 essays. Tests MBE subjects plus 5 additional fields.", weight: "30%" },
  MPT: { name: "Multistate Performance Test", description: "2 practical lawyering tasks. No memorization — pure skill.", weight: "20%" },
};

const MPT_GUIDE = {
  name: "Multistate Performance Test",
  short: "MPT",
  section: "MPT",
  icon: BookOpen,
  color: "#3B6064",
  overview: "The MPT is unique: you're given a 'closed universe' — a File (facts) and a Library (legal authorities). No outside knowledge needed. Tests skills, not memory.",
  taskTypes: [
    { task: "Objective memorandum", what: "Analyze a legal issue for a supervising attorney. Neutral, predictive tone." },
    { task: "Persuasive brief", what: "Argument to a court. Marshal facts and law in your client's favor; address adverse authority." },
    { task: "Client letter", what: "Explain legal posture in plain English. Match sophistication to recipient." },
    { task: "Demand letter / Opinion letter", what: "Practical correspondence. Tone matters as much as content." },
    { task: "Discovery plan", what: "Outline what evidence to gather and how." },
    { task: "Closing argument", what: "Narrative organization around themes; weave facts into story." },
  ],
  strategy: [
    "Read the TASK MEMO first — it tells you what to write and what format.",
    "Skim the FILE (facts), then the LIBRARY (cases/statutes). Outline before writing.",
    "Budget time: ~45 min reading & outlining, ~45 min writing (90-min task).",
    "Cite to the materials. Quote sparingly. Graders want analysis, not regurgitation.",
    "Always address counterarguments — that's where the points live.",
    "Follow the format requested precisely. A letter is not a memo. A brief is not a memo.",
    "Use headings and topic sentences aggressively. Make it easy to grade.",
  ],
};

// ============================================================================
// COMPONENTS
// ============================================================================

const Logo = ({ size = 32 }) => (
  <svg viewBox="0 0 64 64" width={size} height={size} style={{ display: "block" }}>
    <defs>
      <linearGradient id="sharkgrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1B3A4B" />
        <stop offset="100%" stopColor="#0D2231" />
      </linearGradient>
    </defs>
    <path d="M5 36 Q20 18 38 22 L52 14 L48 28 L58 32 L48 36 L52 50 L38 42 Q20 46 5 36 Z" fill="url(#sharkgrad)" />
    <rect x="28" y="30" width="14" height="3" fill="#D2691E" transform="rotate(-15 35 31)" />
    <rect x="38" y="26" width="8" height="6" fill="#D2691E" transform="rotate(-15 42 29)" rx="1" />
    <circle cx="44" cy="28" r="1.5" fill="#F5EBD8" />
  </svg>
);

// Color tokens
const C = {
  bg: "#0A1620",
  bgDeep: "#050D14",
  surface: "rgba(245, 235, 216, 0.04)",
  surfaceHi: "rgba(245, 235, 216, 0.07)",
  border: "rgba(245, 235, 216, 0.10)",
  borderHi: "rgba(245, 235, 216, 0.18)",
  ink: "#F5EBD8",
  inkMute: "rgba(245, 235, 216, 0.65)",
  inkSubtle: "rgba(245, 235, 216, 0.45)",
  accent: "#D2691E",
  accentDeep: "#B8551A",
  success: "#7BAB7E",
  err: "#C84B31",
};

function Header({ onHome, currentSubject }) {
  return (
    <header style={{
      borderBottom: `1px solid ${C.border}`,
      background: "rgba(10, 22, 32, 0.92)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      position: "sticky", top: 0, zIndex: 50,
    }}>
      <div style={{
        maxWidth: 1180, margin: "0 auto", padding: "14px 28px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <button onClick={onHome} style={{
          background: "none", border: "none", color: C.ink,
          display: "flex", alignItems: "center", gap: 12, cursor: "pointer", padding: 0,
        }}>
          <Logo size={34} />
          <div style={{ textAlign: "left" }}>
            <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, fontWeight: 900, letterSpacing: "-0.025em", lineHeight: 1 }}>
              BarShark
            </div>
            <div style={{ fontSize: 9, letterSpacing: "0.3em", textTransform: "uppercase", color: C.accent, marginTop: 4, fontWeight: 600 }}>
              Pass without law school
            </div>
          </div>
        </button>
        {currentSubject && (
          <button onClick={onHome} style={{
            background: "transparent", border: `1px solid ${C.borderHi}`, color: C.inkMute,
            padding: "8px 14px", borderRadius: 2, cursor: "pointer",
            display: "flex", alignItems: "center", gap: 8,
            fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600,
            transition: "all 0.15s ease",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.color = C.ink; e.currentTarget.style.borderColor = C.accent; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = C.inkMute; e.currentTarget.style.borderColor = C.borderHi; }}
          >
            <ArrowLeft size={14} /> All Subjects
          </button>
        )}
      </div>
    </header>
  );
}

function Home({ onSelectSubject, progress }) {
  const sectionOrder = ["MBE", "MEE", "MPT"];
  const subjectsBySection = useMemo(() => {
    const map = { MBE: [], MEE: [], MPT: [] };
    Object.entries(SUBJECTS).forEach(([key, val]) => map[val.section].push({ key, ...val }));
    map.MPT.push({ key: "mpt", ...MPT_GUIDE });
    return map;
  }, []);

  const totalCards = Object.values(SUBJECTS).reduce((a, s) => a + s.flashcards.length, 0);
  const totalMCQ = Object.values(SUBJECTS).reduce((a, s) => a + (s.mcq?.length || 0), 0);
  const studied = Object.values(progress).reduce((a, p) => a + (p.studied?.length || 0), 0);

  return (
    <div>
      {/* HERO */}
      <section style={{ padding: "96px 28px 72px", maxWidth: 1180, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.6fr) minmax(0, 1fr)", gap: 56, alignItems: "center" }}>
          <div>
            <div style={{
              fontSize: 10, letterSpacing: "0.45em", textTransform: "uppercase",
              color: C.accent, marginBottom: 20, fontWeight: 700,
            }}>
              Est. 2026 · A study companion for the brave
            </div>
            <h1 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(52px, 8vw, 96px)",
              lineHeight: 0.92, margin: 0, color: C.ink,
              fontWeight: 900, letterSpacing: "-0.035em",
            }}>
              Skip law school.<br />
              <em style={{ color: C.accent, fontWeight: 400, fontStyle: "italic" }}>Still pass the bar.</em>
            </h1>
            <p style={{
              fontSize: 18, lineHeight: 1.65, color: C.inkMute,
              maxWidth: 560, marginTop: 32, fontFamily: "Georgia, serif",
            }}>
              Four states let you sit for the bar without a JD. This is your study companion for all three exam sections — MBE, MEE, and MPT — built as games, not lectures.
            </p>
            <div style={{ display: "flex", gap: 48, marginTop: 44 }}>
              <Stat label="Subjects" value={Object.keys(SUBJECTS).length + 1} />
              <Stat label="Flashcards" value={totalCards} />
              <Stat label="MCQ Bank" value={totalMCQ} />
              <Stat label="Mastered" value={studied} accent />
            </div>
          </div>
          <div style={{ position: "relative", height: 320, display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div style={{
              position: "absolute", width: 300, height: 300, borderRadius: "50%",
              background: "radial-gradient(circle, rgba(210, 105, 30, 0.22), transparent 70%)",
            }} />
            <Logo size={220} />
          </div>
        </div>
      </section>

      {/* SECTIONS */}
      {sectionOrder.map((section, idx) => (
        <section key={section} style={{ padding: "12px 28px 64px", maxWidth: 1180, margin: "0 auto" }}>
          <div style={{
            display: "flex", alignItems: "baseline", justifyContent: "space-between",
            marginBottom: 28, borderBottom: `1px solid ${C.border}`, paddingBottom: 18,
          }}>
            <div>
              <div style={{ fontSize: 10, letterSpacing: "0.4em", color: C.accent, textTransform: "uppercase", fontWeight: 700, marginBottom: 6 }}>
                {`Section ${["I", "II", "III"][idx]} · ${SECTIONS[section].weight}`}
              </div>
              <h2 style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 42, margin: 0, color: C.ink,
                fontWeight: 900, letterSpacing: "-0.025em", lineHeight: 1,
              }}>
                {SECTIONS[section].name}
              </h2>
            </div>
            <p style={{
              fontFamily: "Georgia, serif", color: C.inkSubtle,
              maxWidth: 340, fontSize: 14, lineHeight: 1.55,
              textAlign: "right", fontStyle: "italic", margin: 0,
            }}>
              {SECTIONS[section].description}
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
            {subjectsBySection[section].map((s) => (
              <SubjectCard key={s.key} subject={s} onClick={() => onSelectSubject(s.key)} progress={progress[s.key]} />
            ))}
          </div>
        </section>
      ))}

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${C.border}`, padding: "32px 28px", textAlign: "center", marginTop: 48 }}>
        <div style={{ fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: C.inkSubtle }}>
          BarShark · Not legal advice · Study smart, not just hard
        </div>
      </footer>
    </div>
  );
}

function Stat({ label, value, accent }) {
  return (
    <div>
      <div style={{
        fontFamily: "'Playfair Display', Georgia, serif",
        fontSize: 46, fontWeight: 900, color: accent ? C.accent : C.ink,
        lineHeight: 1, letterSpacing: "-0.025em",
      }}>
        {value}
      </div>
      <div style={{
        fontSize: 9, letterSpacing: "0.3em", textTransform: "uppercase",
        color: C.inkSubtle, marginTop: 8, fontWeight: 600,
      }}>
        {label}
      </div>
    </div>
  );
}

function SubjectCard({ subject, onClick, progress }) {
  const Icon = subject.icon;
  const studiedCount = progress?.studied?.length || 0;
  const total = subject.flashcards?.length || 0;
  const pct = total ? Math.round((studiedCount / total) * 100) : 0;

  return (
    <button
      onClick={onClick}
      style={{
        background: C.surface,
        border: `1px solid ${C.border}`,
        borderLeft: `3px solid ${subject.color}`,
        padding: 22, cursor: "pointer", textAlign: "left",
        color: C.ink, transition: "all 0.18s ease",
        borderRadius: 2, position: "relative", overflow: "hidden",
        fontFamily: "inherit", display: "flex", flexDirection: "column",
        minHeight: 156,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = C.surfaceHi;
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.borderLeftWidth = "5px";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = C.surface;
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderLeftWidth = "3px";
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <Icon size={22} color={subject.color} strokeWidth={1.5} />
        {pct > 0 && (
          <div style={{ fontSize: 9, letterSpacing: "0.2em", color: C.accent, textTransform: "uppercase", fontWeight: 700 }}>
            {pct}% mastered
          </div>
        )}
      </div>
      <div style={{
        fontFamily: "'Playfair Display', Georgia, serif",
        fontSize: 20, fontWeight: 700, lineHeight: 1.15,
        letterSpacing: "-0.015em", flex: 1,
      }}>
        {subject.name}
      </div>
      <div style={{ fontSize: 11, color: C.inkSubtle, marginTop: 10, letterSpacing: "0.05em" }}>
        {subject.flashcards ? `${subject.flashcards.length} cards · ${subject.mcq?.length || 0} questions` : "Strategy guide"}
      </div>
      {pct > 0 && (
        <div style={{ marginTop: 12, height: 2, background: "rgba(245, 235, 216, 0.08)", borderRadius: 1, overflow: "hidden" }}>
          <div style={{ width: `${pct}%`, height: "100%", background: C.accent, transition: "width 0.4s" }} />
        </div>
      )}
    </button>
  );
}

// ============================================================================
// SUBJECT VIEW
// ============================================================================

function SubjectView({ subjectKey, onBack, progress, setProgress }) {
  const isMPT = subjectKey === "mpt";
  const subject = isMPT ? MPT_GUIDE : SUBJECTS[subjectKey];
  const [mode, setMode] = useState("flashcards");

  if (isMPT) {
    return <MPTGuide subject={subject} />;
  }

  const modes = [
    { id: "flashcards", label: "Flashcards", icon: Layers, count: subject.flashcards.length },
    { id: "matching", label: "Matching", icon: Shuffle, count: subject.matching.length },
    { id: "mcq", label: "Practice", icon: Target, count: subject.mcq.length },
    { id: "issues", label: "Issue Spotting", icon: Search, count: subject.issues.length },
  ];

  const updateProgress = (key, fn) => {
    setProgress((prev) => {
      const subjProg = prev[subjectKey] || { studied: [], scores: {} };
      return { ...prev, [subjectKey]: fn(subjProg) };
    });
  };

  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "56px 28px 100px" }}>
      {/* Subject Header */}
      <div style={{ marginBottom: 40, display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20 }}>
        <div>
          <div style={{
            fontSize: 10, letterSpacing: "0.4em", color: C.accent,
            textTransform: "uppercase", marginBottom: 12, fontWeight: 700,
          }}>
            {subject.section} · {subject.short || subject.name}
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(40px, 5vw, 60px)", margin: 0, color: C.ink,
            fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1,
          }}>
            {subject.name}
          </h1>
        </div>
        <div style={{
          width: 64, height: 64, borderRadius: "50%",
          background: `${subject.color}22`,
          border: `1px solid ${subject.color}66`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <subject.icon size={28} color={subject.color} strokeWidth={1.5} />
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 0, marginBottom: 36, borderBottom: `1px solid ${C.border}`, overflowX: "auto" }}>
        {modes.map((m) => {
          const Icon = m.icon;
          const active = mode === m.id;
          return (
            <button key={m.id} onClick={() => setMode(m.id)} style={{
              background: "none", border: "none",
              padding: "14px 22px", color: active ? C.accent : C.inkSubtle,
              borderBottom: active ? `2px solid ${C.accent}` : "2px solid transparent",
              marginBottom: -1, cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
              fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase",
              fontFamily: "Georgia, serif", fontWeight: 700, whiteSpace: "nowrap",
              transition: "color 0.15s ease",
            }}>
              <Icon size={14} /> {m.label}
              <span style={{ fontSize: 10, opacity: 0.6, fontWeight: 400 }}>{m.count}</span>
            </button>
          );
        })}
      </div>

      {mode === "flashcards" && <FlashcardsGame subject={subject} subjectKey={subjectKey} progress={progress[subjectKey]} updateProgress={updateProgress} />}
      {mode === "matching" && <MatchingGame subject={subject} />}
      {mode === "mcq" && <MCQGame subject={subject} subjectKey={subjectKey} progress={progress[subjectKey]} updateProgress={updateProgress} />}
      {mode === "issues" && <IssueSpotting subject={subject} />}
    </div>
  );
}

// ============================================================================
// FLASHCARDS
// ============================================================================

function FlashcardsGame({ subject, subjectKey, progress, updateProgress }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [order, setOrder] = useState(() => subject.flashcards.map((_, i) => i));

  useEffect(() => {
    setIdx(0); setFlipped(false);
    setOrder(subject.flashcards.map((_, i) => i));
  }, [subject.name, subject.flashcards]);

  const card = subject.flashcards[order[idx]];
  const studied = progress?.studied || [];
  const isStudied = studied.includes(order[idx]);

  const next = () => { setFlipped(false); setIdx((i) => (i + 1) % order.length); };
  const prev = () => { setFlipped(false); setIdx((i) => (i - 1 + order.length) % order.length); };
  const shuffle = () => {
    const shuffled = [...order].sort(() => Math.random() - 0.5);
    setOrder(shuffled); setIdx(0); setFlipped(false);
  };
  const markKnown = () => {
    if (!isStudied) {
      updateProgress(subjectKey, (p) => ({ ...p, studied: [...(p.studied || []), order[idx]] }));
    }
    next();
  };

  // Keyboard
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key === " ") { e.preventDefault(); setFlipped((f) => !f); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
    // eslint-disable-next-line
  }, [order.length]);

  return (
    <div>
      {/* Meta bar */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        marginBottom: 20, gap: 16, flexWrap: "wrap",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, fontWeight: 700, color: C.ink, letterSpacing: "-0.01em" }}>
            <span style={{ color: C.accent }}>{String(idx + 1).padStart(2, "0")}</span>
            <span style={{ color: C.inkSubtle, margin: "0 4px" }}>/</span>
            <span style={{ color: C.inkMute }}>{String(order.length).padStart(2, "0")}</span>
          </div>
          <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: C.inkSubtle, fontWeight: 600 }}>
            {studied.length} mastered · {Math.round(studied.length / order.length * 100)}%
          </div>
        </div>
        <button onClick={shuffle} style={{
          background: "transparent", border: `1px solid ${C.border}`,
          color: C.inkMute, padding: "8px 14px", cursor: "pointer",
          fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase",
          display: "flex", alignItems: "center", gap: 6, borderRadius: 2, fontWeight: 600,
        }}>
          <Shuffle size={12} /> Shuffle
        </button>
      </div>

      {/* Progress bar */}
      <div style={{ height: 2, background: "rgba(245, 235, 216, 0.06)", marginBottom: 28, borderRadius: 1, overflow: "hidden" }}>
        <div style={{
          width: `${((idx + 1) / order.length) * 100}%`, height: "100%",
          background: C.accent, transition: "width 0.3s ease",
        }} />
      </div>

      {/* Card */}
      <div
        onClick={() => setFlipped((f) => !f)}
        style={{ perspective: 1600, cursor: "pointer", height: 380, marginBottom: 28 }}
      >
        <div style={{
          position: "relative", width: "100%", height: "100%",
          transformStyle: "preserve-3d",
          transition: "transform 0.65s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}>
          {/* Front */}
          <div style={{
            position: "absolute", width: "100%", height: "100%",
            backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
            background: "linear-gradient(135deg, rgba(245, 235, 216, 0.06), rgba(245, 235, 216, 0.02))",
            border: `1px solid ${subject.color}55`, borderLeft: `4px solid ${subject.color}`,
            padding: "32px 56px", display: "flex", alignItems: "center", justifyContent: "center",
            borderRadius: 4, overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: 18, left: 24, fontSize: 9, letterSpacing: "0.35em", color: subject.color, textTransform: "uppercase", fontWeight: 700 }}>
              Term
            </div>
            <div style={{ position: "absolute", top: 18, right: 24, fontSize: 9, letterSpacing: "0.25em", color: C.inkSubtle, textTransform: "uppercase", fontWeight: 600 }}>
              Tap to flip · or [space]
            </div>
            <h3 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(26px, 3.6vw, 38px)",
              margin: 0, color: C.ink, fontWeight: 700, textAlign: "center",
              lineHeight: 1.15, letterSpacing: "-0.015em", maxWidth: 720,
            }}>
              {card.front}
            </h3>
            {isStudied && (
              <div style={{
                position: "absolute", bottom: 18, right: 24,
                display: "flex", alignItems: "center", gap: 6,
                fontSize: 9, letterSpacing: "0.25em", color: C.success,
                textTransform: "uppercase", fontWeight: 700,
              }}>
                <Check size={12} /> Mastered
              </div>
            )}
          </div>
          {/* Back */}
          <div style={{
            position: "absolute", width: "100%", height: "100%",
            backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: `linear-gradient(135deg, ${subject.color}, ${shadeColor(subject.color, -30)})`,
            padding: "40px 56px", display: "flex", alignItems: "center", justifyContent: "center",
            borderRadius: 4, overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: 18, left: 24, fontSize: 9, letterSpacing: "0.35em", color: "rgba(245, 235, 216, 0.85)", textTransform: "uppercase", fontWeight: 700 }}>
              Rule
            </div>
            <p style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(14px, 1.55vw, 17px)",
              margin: 0, color: C.ink, textAlign: "left", lineHeight: 1.6,
              maxWidth: 760,
            }}>
              {card.back}
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: "flex", justifyContent: "center", gap: 12, alignItems: "center" }}>
        <IconBtn onClick={prev} label="Previous"><ChevronLeft size={18} /></IconBtn>
        <button onClick={markKnown} style={{
          background: isStudied ? "transparent" : C.accent,
          border: isStudied ? `1px solid ${C.success}` : "none",
          color: isStudied ? C.success : C.ink, padding: "13px 28px",
          cursor: "pointer", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase",
          fontWeight: 700, borderRadius: 2, display: "flex", alignItems: "center", gap: 8,
          minWidth: 220, justifyContent: "center", transition: "all 0.15s ease",
        }}>
          {isStudied ? <><Check size={14} /> Mastered · Next</> : <>Mark Mastered →</>}
        </button>
        <IconBtn onClick={next} label="Next"><ChevronRight size={18} /></IconBtn>
      </div>
    </div>
  );
}

function IconBtn({ children, onClick, label }) {
  return (
    <button onClick={onClick} aria-label={label} style={{
      background: C.surface, border: `1px solid ${C.border}`,
      color: C.ink, width: 44, height: 44, cursor: "pointer", borderRadius: 2,
      display: "flex", alignItems: "center", justifyContent: "center",
      transition: "all 0.15s ease",
    }}
      onMouseEnter={(e) => { e.currentTarget.style.background = C.surfaceHi; e.currentTarget.style.borderColor = C.accent; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = C.surface; e.currentTarget.style.borderColor = C.border; }}
    >{children}</button>
  );
}

function shadeColor(hex, percent) {
  const num = parseInt(hex.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) + amt;
  const G = ((num >> 8) & 0x00FF) + amt;
  const B = (num & 0x0000FF) + amt;
  const clamp = (v) => Math.max(0, Math.min(255, v));
  return "#" + (0x1000000 + clamp(R) * 0x10000 + clamp(G) * 0x100 + clamp(B)).toString(16).slice(1);
}

// ============================================================================
// MATCHING GAME
// ============================================================================

function MatchingGame({ subject }) {
  const [terms, setTerms] = useState([]);
  const [defs, setDefs] = useState([]);
  const [selected, setSelected] = useState({ term: null, def: null });
  const [matched, setMatched] = useState([]);
  const [wrong, setWrong] = useState([]);
  const [moves, setMoves] = useState(0);

  const init = () => {
    const ts = subject.matching.map((p, i) => ({ ...p, id: i })).sort(() => Math.random() - 0.5);
    const ds = subject.matching.map((p, i) => ({ ...p, id: i })).sort(() => Math.random() - 0.5);
    setTerms(ts); setDefs(ds);
    setMatched([]); setSelected({ term: null, def: null }); setMoves(0); setWrong([]);
  };

  useEffect(() => { init(); /* eslint-disable-next-line */ }, [subject.name]);

  const handleSelect = (type, id) => {
    if (matched.includes(id)) return;
    const newSelected = { ...selected, [type]: id };
    setSelected(newSelected);
    if (newSelected.term !== null && newSelected.def !== null) {
      setMoves((m) => m + 1);
      if (newSelected.term === newSelected.def) {
        setMatched((prev) => [...prev, newSelected.term]);
        setSelected({ term: null, def: null });
      } else {
        setWrong([newSelected.term, newSelected.def]);
        setTimeout(() => { setSelected({ term: null, def: null }); setWrong([]); }, 700);
      }
    }
  };

  const complete = matched.length === subject.matching.length;
  const accuracy = moves > 0 ? Math.round((matched.length / moves) * 100) : 100;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
          <Stat label="Matched" value={`${matched.length}/${subject.matching.length}`} />
          <Stat label="Attempts" value={moves} />
          <Stat label="Accuracy" value={`${accuracy}%`} accent={accuracy === 100 && moves > 0} />
        </div>
        <button onClick={init} style={{
          background: "transparent", border: `1px solid ${C.border}`, color: C.inkMute,
          padding: "8px 14px", cursor: "pointer", fontSize: 10, letterSpacing: "0.15em",
          textTransform: "uppercase", display: "flex", alignItems: "center", gap: 6,
          borderRadius: 2, fontWeight: 600,
        }}>
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {complete && (
        <div style={{
          background: `linear-gradient(135deg, ${C.accent}, ${C.accentDeep})`,
          color: C.ink, padding: 24, marginBottom: 28, borderRadius: 4,
          display: "flex", alignItems: "center", gap: 18,
        }}>
          <Trophy size={32} />
          <div>
            <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, fontWeight: 700, letterSpacing: "-0.01em" }}>
              All matched.
            </div>
            <div style={{ fontSize: 13, opacity: 0.9 }}>
              Solved in {moves} attempts {moves === subject.matching.length && <strong style={{ marginLeft: 8 }}>· Flawless run</strong>}
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
        <div>
          <div style={{ fontSize: 9, letterSpacing: "0.35em", color: subject.color, textTransform: "uppercase", marginBottom: 14, fontWeight: 700 }}>
            Terms
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {terms.map((t) => (
              <MatchTile
                key={`t-${t.id}`}
                text={t.term}
                onClick={() => handleSelect("term", t.id)}
                selected={selected.term === t.id}
                matched={matched.includes(t.id)}
                wrong={wrong.includes(t.id) && selected.term === t.id}
                color={subject.color}
              />
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 9, letterSpacing: "0.35em", color: subject.color, textTransform: "uppercase", marginBottom: 14, fontWeight: 700 }}>
            Definitions
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {defs.map((d) => (
              <MatchTile
                key={`d-${d.id}`}
                text={d.def}
                onClick={() => handleSelect("def", d.id)}
                selected={selected.def === d.id}
                matched={matched.includes(d.id)}
                wrong={wrong.includes(d.id) && selected.def === d.id}
                color={subject.color}
                small
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MatchTile({ text, onClick, selected, matched, wrong, color, small }) {
  let bg = C.surface;
  let border = `1px solid ${C.border}`;
  let textColor = C.ink;
  let opacity = 1;
  if (matched) { bg = "rgba(123, 171, 126, 0.08)"; border = `1px solid rgba(123, 171, 126, 0.3)`; textColor = C.inkSubtle; opacity = 0.65; }
  else if (wrong) { bg = "rgba(200, 75, 49, 0.18)"; border = `1px solid ${C.err}`; }
  else if (selected) { bg = `${color}25`; border = `1px solid ${color}`; }

  return (
    <button onClick={onClick} disabled={matched} style={{
      background: bg, border, color: textColor, opacity,
      padding: small ? "13px 16px" : "15px 18px",
      cursor: matched ? "default" : "pointer", textAlign: "left",
      fontFamily: small ? "Georgia, serif" : "'Playfair Display', Georgia, serif",
      fontSize: small ? 13 : 15, fontWeight: small ? 400 : 600, lineHeight: 1.4,
      borderRadius: 2, transition: "all 0.15s ease",
      textDecoration: matched ? "line-through" : "none",
    }}>
      {text}
    </button>
  );
}

// ============================================================================
// MCQ GAME
// ============================================================================

function MCQGame({ subject, subjectKey, progress, updateProgress }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showExplain, setShowExplain] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    setIdx(0); setSelected(null); setShowExplain(false);
    setStreak(0); setBestStreak(0); setScore({ correct: 0, total: 0 });
  }, [subject.name]);

  const q = subject.mcq[idx];

  const choose = (i) => {
    if (showExplain) return;
    setSelected(i);
    setShowExplain(true);
    const correct = i === q.answer;
    setScore((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
    setStreak((s) => {
      const newS = correct ? s + 1 : 0;
      setBestStreak((b) => Math.max(b, newS));
      return newS;
    });
  };

  const next = () => {
    setSelected(null); setShowExplain(false);
    setIdx((i) => (i + 1) % subject.mcq.length);
  };

  const pct = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, fontWeight: 700, color: C.ink, letterSpacing: "-0.01em" }}>
          <span style={{ color: C.accent }}>{String(idx + 1).padStart(2, "0")}</span>
          <span style={{ color: C.inkSubtle, margin: "0 6px" }}>/</span>
          <span style={{ color: C.inkMute }}>{String(subject.mcq.length).padStart(2, "0")}</span>
        </div>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          {streak > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: C.accent, fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              <Flame size={14} /> {streak} streak
            </div>
          )}
          <div style={{ fontSize: 12, color: C.inkMute, letterSpacing: "0.05em" }}>
            Score: <strong style={{ color: C.ink, fontSize: 14 }}>{score.correct}/{score.total}</strong> {score.total > 0 && <span style={{ color: C.accent, marginLeft: 6 }}>({pct}%)</span>}
          </div>
        </div>
      </div>

      <div style={{
        background: C.surface, border: `1px solid ${C.border}`,
        borderLeft: `4px solid ${subject.color}`, padding: 32, borderRadius: 4, marginBottom: 24,
      }}>
        <div style={{ fontSize: 9, letterSpacing: "0.35em", color: subject.color, textTransform: "uppercase", marginBottom: 14, fontWeight: 700 }}>
          Fact Pattern
        </div>
        <p style={{ fontFamily: "Georgia, serif", fontSize: 17, lineHeight: 1.65, color: C.ink, margin: 0 }}>{q.q}</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
        {q.choices.map((c, i) => {
          const isCorrect = i === q.answer;
          const isSelected = i === selected;
          let bg = C.surface;
          let border = `1px solid ${C.border}`;
          let icon = null;
          if (showExplain) {
            if (isCorrect) { bg = "rgba(123, 171, 126, 0.08)"; border = `1px solid ${C.success}`; icon = <Check size={18} color={C.success} />; }
            else if (isSelected) { bg = "rgba(200, 75, 49, 0.08)"; border = `1px solid ${C.err}`; icon = <X size={18} color={C.err} />; }
          }
          return (
            <button key={i} onClick={() => choose(i)} disabled={showExplain} style={{
              background: bg, border, color: C.ink,
              padding: "16px 20px", cursor: showExplain ? "default" : "pointer",
              textAlign: "left", display: "flex", gap: 14, alignItems: "flex-start",
              fontFamily: "Georgia, serif", fontSize: 15, lineHeight: 1.55,
              borderRadius: 2, transition: "all 0.15s ease",
            }}
              onMouseEnter={(e) => { if (!showExplain) { e.currentTarget.style.background = C.surfaceHi; e.currentTarget.style.borderColor = subject.color; } }}
              onMouseLeave={(e) => { if (!showExplain) { e.currentTarget.style.background = C.surface; e.currentTarget.style.borderColor = C.border; } }}
            >
              <div style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: subject.color, fontWeight: 700,
                minWidth: 24, fontSize: 16,
              }}>
                {String.fromCharCode(65 + i)}.
              </div>
              <div style={{ flex: 1 }}>{c}</div>
              {icon && <div style={{ flexShrink: 0, marginTop: 2 }}>{icon}</div>}
            </button>
          );
        })}
      </div>

      {showExplain && (
        <div style={{
          background: selected === q.answer ? "rgba(123, 171, 126, 0.06)" : "rgba(200, 75, 49, 0.06)",
          border: `1px solid ${selected === q.answer ? "rgba(123, 171, 126, 0.3)" : "rgba(200, 75, 49, 0.3)"}`,
          padding: 24, marginBottom: 24, borderRadius: 4,
        }}>
          <div style={{
            fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase",
            color: selected === q.answer ? C.success : C.err,
            marginBottom: 10, fontWeight: 700,
          }}>
            {selected === q.answer ? "Correct" : `Correct answer: ${String.fromCharCode(65 + q.answer)}`}
          </div>
          <p style={{ fontFamily: "Georgia, serif", fontSize: 15, lineHeight: 1.65, color: C.ink, margin: 0 }}>
            {q.explain}
          </p>
        </div>
      )}

      {showExplain && (
        <div style={{ textAlign: "center" }}>
          <button onClick={next} style={{
            background: C.accent, border: "none", color: C.ink,
            padding: "13px 32px", cursor: "pointer", fontSize: 11,
            letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700,
            borderRadius: 2, display: "inline-flex", alignItems: "center", gap: 8,
            transition: "background 0.15s ease",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = C.accentDeep; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = C.accent; }}
          >
            Next Question <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// ISSUE SPOTTING
// ============================================================================

function IssueSpotting({ subject }) {
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => { setIdx(0); setRevealed(false); }, [subject.name]);

  const issue = subject.issues[idx];
  const next = () => { setRevealed(false); setIdx((i) => (i + 1) % subject.issues.length); };

  return (
    <div>
      <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, fontWeight: 700, color: C.ink, letterSpacing: "-0.01em", marginBottom: 24 }}>
        <span style={{ color: C.accent }}>{String(idx + 1).padStart(2, "0")}</span>
        <span style={{ color: C.inkSubtle, margin: "0 6px" }}>/</span>
        <span style={{ color: C.inkMute }}>{String(subject.issues.length).padStart(2, "0")}</span>
        <span style={{ fontSize: 11, letterSpacing: "0.2em", color: C.inkSubtle, textTransform: "uppercase", fontWeight: 600, marginLeft: 16, fontFamily: "Georgia, serif" }}>
          Pattern · Spot the issues
        </span>
      </div>

      <div style={{
        background: "linear-gradient(135deg, rgba(245, 235, 216, 0.06), transparent)",
        border: `1px solid ${C.border}`, borderLeft: `4px solid ${subject.color}`,
        padding: 44, borderRadius: 4, marginBottom: 28, minHeight: 180,
      }}>
        <div style={{ fontSize: 9, letterSpacing: "0.4em", color: subject.color, textTransform: "uppercase", marginBottom: 18, fontWeight: 700 }}>
          Fact Pattern
        </div>
        <p style={{
          fontFamily: "Georgia, serif", fontSize: 22, lineHeight: 1.5,
          color: C.ink, margin: 0, fontStyle: "italic",
        }}>
          "{issue.fact}"
        </p>
      </div>

      {!revealed ? (
        <div style={{ textAlign: "center" }}>
          <p style={{
            color: C.inkMute, fontFamily: "Georgia, serif",
            fontStyle: "italic", marginBottom: 24, fontSize: 15,
          }}>
            Take a moment. What issues do you see? When you're ready —
          </p>
          <button onClick={() => setRevealed(true)} style={{
            background: subject.color, border: "none", color: C.ink,
            padding: "14px 36px", cursor: "pointer", fontSize: 11,
            letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, borderRadius: 2,
          }}>
            Reveal Issues
          </button>
        </div>
      ) : (
        <>
          <div style={{
            background: "rgba(210, 105, 30, 0.06)",
            border: `1px solid rgba(210, 105, 30, 0.3)`,
            padding: 28, borderRadius: 4, marginBottom: 28,
          }}>
            <div style={{ fontSize: 9, letterSpacing: "0.35em", color: C.accent, textTransform: "uppercase", fontWeight: 700, marginBottom: 18 }}>
              Issues to spot
            </div>
            <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
              {issue.spot.map((s, i) => (
                <li key={i} style={{
                  padding: "12px 0",
                  borderBottom: i < issue.spot.length - 1 ? `1px solid rgba(210, 105, 30, 0.15)` : "none",
                  display: "flex", alignItems: "center", gap: 14,
                  fontFamily: "Georgia, serif", fontSize: 16, color: C.ink, lineHeight: 1.4,
                }}>
                  <Award size={16} color={C.accent} style={{ flexShrink: 0 }} />{s}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ textAlign: "center" }}>
            <button onClick={next} style={{
              background: C.accent, border: "none", color: C.ink,
              padding: "13px 32px", cursor: "pointer", fontSize: 11,
              letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700,
              borderRadius: 2, display: "inline-flex", alignItems: "center", gap: 8,
            }}>
              Next Pattern <ChevronRight size={16} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// ============================================================================
// MPT GUIDE
// ============================================================================

function MPTGuide({ subject }) {
  return (
    <div style={{ maxWidth: 880, margin: "0 auto", padding: "56px 28px 100px" }}>
      <div style={{ marginBottom: 44 }}>
        <div style={{ fontSize: 10, letterSpacing: "0.4em", color: C.accent, textTransform: "uppercase", marginBottom: 12, fontWeight: 700 }}>
          {subject.section} · Strategy
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "clamp(40px, 5vw, 60px)", margin: 0, color: C.ink,
          fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1,
        }}>
          {subject.name}
        </h1>
        <p style={{
          fontFamily: "Georgia, serif", fontSize: 19, lineHeight: 1.6,
          color: C.inkMute, marginTop: 24, fontStyle: "italic",
        }}>
          {subject.overview}
        </p>
      </div>

      <section style={{ marginBottom: 56 }}>
        <h2 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 26, color: C.ink, fontWeight: 700,
          letterSpacing: "-0.015em", marginBottom: 22,
          borderBottom: `1px solid ${subject.color}`, paddingBottom: 12,
        }}>
          Task types you'll see
        </h2>
        <div style={{ display: "grid", gap: 10 }}>
          {subject.taskTypes.map((t, i) => (
            <div key={i} style={{
              background: C.surface, borderLeft: `3px solid ${subject.color}`,
              padding: "18px 22px", borderRadius: 2,
            }}>
              <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 17, fontWeight: 700, color: C.ink, marginBottom: 4, letterSpacing: "-0.01em" }}>
                {t.task}
              </div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 14, color: C.inkMute, lineHeight: 1.55 }}>
                {t.what}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 26, color: C.ink, fontWeight: 700,
          letterSpacing: "-0.015em", marginBottom: 22,
          borderBottom: `1px solid ${subject.color}`, paddingBottom: 12,
        }}>
          Strategy
        </h2>
        <ol style={{ margin: 0, padding: 0, listStyle: "none" }}>
          {subject.strategy.map((s, i) => (
            <li key={i} style={{
              fontFamily: "Georgia, serif", fontSize: 16, color: C.ink,
              lineHeight: 1.65, padding: "18px 0 18px 64px", position: "relative",
              borderBottom: i < subject.strategy.length - 1 ? `1px solid ${C.border}` : "none",
            }}>
              <span style={{
                position: "absolute", left: 0, top: 16,
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 28, fontWeight: 900, color: subject.color,
                letterSpacing: "-0.025em",
              }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {s}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

// ============================================================================
// ROOT
// ============================================================================

export default function App() {
  const [subjectKey, setSubjectKey] = useState(null);
  const [progress, setProgress] = useState({});

  return (
    <div style={{
      minHeight: "100vh",
      background: `radial-gradient(ellipse 80% 50% at 50% 0%, #102438 0%, ${C.bg} 50%, ${C.bgDeep} 100%)`,
      color: C.ink,
      fontFamily: "Georgia, serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        button { font-family: inherit; }
        ::selection { background: ${C.accent}; color: ${C.bgDeep}; }
        ::-webkit-scrollbar { width: 10px; height: 10px; }
        ::-webkit-scrollbar-track { background: ${C.bg}; }
        ::-webkit-scrollbar-thumb { background: rgba(245, 235, 216, 0.15); border-radius: 5px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(245, 235, 216, 0.25); }
      `}</style>

      {/* Grain overlay */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", opacity: 0.035, zIndex: 1,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
      }} />

      <div style={{ position: "relative", zIndex: 2 }}>
        <Header onHome={() => setSubjectKey(null)} currentSubject={subjectKey} />
        {subjectKey === null
          ? <Home onSelectSubject={setSubjectKey} progress={progress} />
          : <SubjectView subjectKey={subjectKey} onBack={() => setSubjectKey(null)} progress={progress} setProgress={setProgress} />
        }
      </div>
    </div>
  );
}
