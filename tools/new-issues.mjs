// More issue-spotting patterns: three per subject.
export default {
  conlaw: [
    { fact: "The President, citing a labor emergency, orders federal agents to take over the nation's largest port after Congress rejected a bill that would have allowed it.", spot: ["Youngstown: power at its lowest ebb against the will of Congress", "No inherent emergency power to seize private property", "Takings Clause if the seizure stands"] },
    { fact: "A city bans all door-to-door leafleting, but exempts leaflets about upcoming city elections.", spot: ["Content-based restriction: strict scrutiny", "Long-recognized right to canvass door to door", "Less restrictive alternatives, such as honoring no-solicitation signs"] },
    { fact: "A state denies unemployment benefits to anyone who has lived in the state for less than one year.", spot: ["Right to interstate travel", "Durational residency requirement: strict scrutiny", "Privileges or Immunities Clause (Saenz v. Roe)"] },
  ],
  contracts: [
    { fact: "A caterer signs a contract containing the clause: 'Client may cancel at any time for any reason without liability.'", spot: ["Illusory promise", "Lack of consideration", "A notice requirement or duty of good faith may save it"] },
    { fact: "A buyer accepts delivery of 500 chairs, then discovers three weeks later that the frames are cracked.", spot: ["Revocation of acceptance for substantial impairment", "Notice to the seller within a reasonable time", "Breach of the implied warranty of merchantability"] },
    { fact: "A homeowner tells a roofer: 'I'll pay you $9,000 if you finish my roof by Friday.' The roofer starts work Tuesday; the owner cancels Wednesday.", spot: ["Offer for a unilateral contract", "Offer becomes irrevocable once performance begins", "Mere preparation vs. beginning performance"] },
  ],
  crimlaw: [
    { fact: "A man asks a hit man to kill his business partner. The hit man refuses and calls the police.", spot: ["Solicitation is complete when the request is made", "No conspiracy: there was no agreement", "No attempt: no substantial step"] },
    { fact: "Police with an arrest warrant for a suspect enter his cousin's house, without a search warrant, to look for him, and find the cousin's drugs.", spot: ["An arrest warrant does not authorize entry into a third party's home (Steagald)", "The cousin's standing to challenge the search", "Exclusionary rule; exigency or consent exceptions"] },
    { fact: "A store clerk hands a customer a $50 bill in change instead of a $5. The customer notices at once, says nothing, and leaves.", spot: ["Larceny by knowingly keeping mistakenly delivered property", "Intent to permanently deprive at the moment of receipt", "Contrast: discovering the mistake only later"] },
  ],
  evidence: [
    { fact: "A police report records a bystander's statement: 'The red car ran the light.' The plaintiff offers the report in a civil suit.", spot: ["Hearsay within hearsay", "Public records exception covers the officer's own observations", "The bystander's statement needs its own exception"] },
    { fact: "On cross-examination, a witness is asked about a statement she made to a friend that contradicts her testimony. She denies it, and counsel calls the friend.", spot: ["Prior inconsistent statement used to impeach", "Extrinsic evidence allowed if she had a chance to explain and the matter is not collateral", "Not substantive evidence: the statement was not under oath"] },
    { fact: "A prosecutor offers a lab analyst's sworn certificate that a seized powder was cocaine, without calling the analyst.", spot: ["Confrontation Clause: the certificate is testimonial (Melendez-Diaz)", "The analyst must testify unless unavailable and previously cross-examined", "A hearsay exception does not cure a confrontation violation"] },
  ],
  property: [
    { fact: "A landlord changes the locks on a tenant who is two months behind on rent, with the tenant's furniture still inside.", spot: ["Self-help eviction is barred in most states", "The landlord must use the judicial eviction process", "Tenant's damages for wrongful eviction and conversion"] },
    { fact: "A deed conveys land 'to the Town so long as it is used as a public park.' Thirty years later the Town builds a parking garage on it.", spot: ["Fee simple determinable", "Possibility of reverter: title returns automatically to the grantor or heirs", "Not subject to the Rule Against Perpetuities"] },
    { fact: "For 12 years a neighbor has driven across the corner of an owner's lot to reach the road, without asking. The prescriptive period is 10 years.", spot: ["Easement by prescription", "Open, continuous and adverse use", "A right to use, not title to the strip"] },
  ],
  torts: [
    { fact: "A grocery store employee mops an aisle and leaves no warning sign. A shopper slips ten minutes later.", spot: ["Duty to a business invitee: reasonable care, inspect and warn", "Respondeat superior for the employee's negligence", "The shopper's comparative fault"] },
    { fact: "A newspaper publishes a private citizen's medical diagnosis, which is true, without her consent.", spot: ["Public disclosure of private facts", "Truth is not a defense", "Newsworthiness and First Amendment limits"] },
    { fact: "A driver swerves to avoid a child who darts into the road and hits a parked car.", spot: ["Sudden emergency doctrine", "Reasonable person under the circumstances", "No help if the driver's own negligence created the emergency"] },
  ],
  civpro: [
    { fact: "A defendant served with a federal complaint does nothing for 60 days.", spot: ["Entry of default by the clerk (Rule 55(a))", "Default judgment: by the clerk for a sum certain, otherwise by the court", "Setting aside for good cause; Rule 60(b)"] },
    { fact: "A plaintiff sues in a federal district where neither party lives and where nothing happened. The defendant answers without mentioning venue.", spot: ["Improper venue", "Waiver by leaving the defense out of the first response (Rule 12(h))", "Transfer under § 1406 had it been raised"] },
    { fact: "A company expecting a lawsuit wipes the laptops of the employees involved.", spot: ["Duty to preserve once litigation is reasonably anticipated", "Spoliation of electronically stored information (Rule 37(e))", "An adverse inference requires intent to deprive"] },
  ],
  buslaw: [
    { fact: "A corporation's majority shareholder, who also controls the board, has the company sell its best asset to another company he owns.", spot: ["Controlling shareholder's duty of loyalty", "Self-dealing: entire fairness review", "Derivative suit by the minority shareholders"] },
    { fact: "A purchasing agent is fired, but the next day orders goods on credit from a long-time supplier who has not heard of the firing.", spot: ["Lingering apparent authority", "The principal's need to notify third parties", "The former agent's liability to the principal"] },
    { fact: "Two of three partners vote to admit a new partner over the third's objection.", spot: ["Admitting a partner requires unanimous consent", "Ordinary business matters need only a majority", "A transferee of a partner's interest gets distributions only"] },
  ],
  family: [
    { fact: "A father who is $20,000 behind on child support asks the court to cancel the arrears because he lost his job last year.", spot: ["No retroactive modification of support already due", "Prospective modification on a substantial change in circumstances", "Enforcement: contempt, wage withholding"] },
    { fact: "A grandmother seeks court-ordered weekend visits over the objection of the child's fit mother.", spot: ["A parent's fundamental right to direct a child's upbringing (Troxel)", "Special weight to a fit parent's decision", "The state statute's standing and harm requirements"] },
    { fact: "After eight years of living together unmarried, one partner claims half of the house titled in the other's name.", spot: ["No marital property rights for cohabitants", "Express or implied contract (Marvin)", "Unjust enrichment and constructive trust"] },
  ],
  trusts: [
    { fact: "A testator crosses out '$5,000' in his signed will and writes '$10,000' above it in pen, initialing the change.", spot: ["Partial revocation by physical act", "The increase is a new gift that needs will formalities", "Dependent relative revocation may restore the $5,000"] },
    { fact: "A settlor declares aloud, 'I hold my lake house in trust for my niece,' but signs nothing.", spot: ["A trust of land requires a writing (Statute of Frauds)", "Intent, property and beneficiary are otherwise present", "Constructive trust to prevent unjust enrichment"] },
    { fact: "A trustee invests the entire trust fund in the stock of one start-up company, which fails.", spot: ["Prudent investor rule", "Duty to diversify", "Surcharge for the loss"] },
  ],
  secured: [
    { fact: "A lender has a perfected security interest in a restaurant's oven. The restaurant trades the oven to a dealer for a newer one.", spot: ["The security interest continues in the old oven unless the sale was authorized", "Proceeds: the new oven", "The dealer is not a buyer in the ordinary course, because the restaurant does not sell ovens"] },
    { fact: "A financing statement is filed in 2021 and nothing more is filed. In 2027 another creditor files against the same collateral.", spot: ["A financing statement lapses after five years", "A continuation statement must be filed in the last six months", "After lapse the interest is unperfected and loses priority"] },
    { fact: "A bank repossesses a debtor's truck from his driveway at 3 a.m. while he shouts at the tow driver to stop.", spot: ["Self-help repossession is allowed only without a breach of the peace", "The debtor's objection at the scene", "Remedies: damages and possible loss of the deficiency"] },
  ],
  conflicts: [
    { fact: "A contract signed in State A, to be performed in State B, contains no choice-of-law clause.", spot: ["First Restatement: place of making for validity, place of performance for performance", "Second Restatement § 188: most significant relationship", "Contacts: negotiation, performance, subject matter, the parties' domiciles"] },
    { fact: "A federal court in a diversity case must decide which state's tort law applies.", spot: ["Klaxon: use the forum state's choice-of-law rules", "Erie: state substantive law", "Effect of a § 1404 transfer (Van Dusen)"] },
    { fact: "A defendant who never appeared in State A is sued in State B on the State A default judgment.", spot: ["Full faith and credit requires jurisdiction in the first court", "Collateral attack on personal jurisdiction is allowed after a default", "No relitigation of the merits"] },
  ],
};
