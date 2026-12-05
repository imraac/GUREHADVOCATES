
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

const Info = () => {
  return (
    <div className="info">
      <Helmet>
        <title>
          Useful Information | Gureh & Company Advocates | Nairobi, Kenya
        </title>
        <meta
          name="description"
          content="Find useful information about legal consultations, legal fees, property transactions, corporate services, dispute resolution and other legal matters at Gureh & Company Advocates."
        />
        <meta
          name="keywords"
          content="Legal information Kenya, legal fees Nairobi, property law Kenya, corporate law, Gureh Advocates"
        />
      </Helmet>

      <div>
        <h6 className="guide-text ms-3 mt-4">USEFUL INFORMATION</h6>

        <div className="container py-5">
          <div id="accordion" className="accordion">

            {/* 1. Legal Fees */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingOne">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseOne"
                  aria-expanded="false"
                  aria-controls="collapseOne"
                >
                  LEGAL FEES AND PROFESSIONAL CHARGES
                </button>
              </h2>

              <div
                id="collapseOne"
                className="accordion-collapse collapse"
                aria-labelledby="headingOne"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <h5>How Legal Fees Are Determined</h5>

                  <p>
                    Legal fees depend on the nature, complexity and scope of
                    the legal services required. At Gureh & Company Advocates,
                    professional fees are determined in accordance with the
                    applicable laws and regulations governing advocates in
                    Kenya.
                  </p>

                  <p>
                    Depending on the nature of the engagement, the fee
                    arrangement may include:
                  </p>

                  <ul>
                    <li>Fixed professional fees;</li>
                    <li>Hourly-based fees, where appropriate;</li>
                    <li>Fees based on the nature and scope of the transaction;</li>
                    <li>Retainer arrangements for ongoing legal services;</li>
                    <li>Other lawful and agreed fee arrangements.</li>
                  </ul>

                  <h5>Factors Considered</h5>

                  <p>
                    The applicable professional fees may take into account:
                  </p>

                  <ul>
                    <li>The nature and complexity of the matter;</li>
                    <li>The time and work required;</li>
                    <li>The value and importance of the subject matter;</li>
                    <li>The level of responsibility involved;</li>
                    <li>Applicable legal fee regulations.</li>
                  </ul>

                  <p>
                    The proposed scope of work and applicable fees will be
                    communicated to the client before the engagement proceeds.
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Legal Consultations */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingTwo">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTwo"
                  aria-expanded="false"
                  aria-controls="collapseTwo"
                >
                  LEGAL CONSULTATIONS
                </button>
              </h2>

              <div
                id="collapseTwo"
                className="accordion-collapse collapse"
                aria-labelledby="headingTwo"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <h5>Requesting a Consultation</h5>

                  <p>
                    A legal consultation provides an opportunity to discuss
                    your legal concerns, understand the available options
                    and receive guidance on the appropriate next steps.
                  </p>

                  <p>
                    Clients seeking legal assistance may contact our office
                    by email or submit an enquiry through the website.
                  </p>

                  <h5>Preparing for Your Consultation</h5>

                  <p>
                    To help us understand your matter, you may be requested
                    to provide:
                  </p>

                  <ul>
                    <li>A brief explanation of your legal concern;</li>
                    <li>Relevant agreements, letters or correspondence;</li>
                    <li>Supporting documents relating to your matter;</li>
                    <li>Any relevant dates or deadlines.</li>
                  </ul>

                  <p>
                    The information provided will help the office assess
                    the nature of your enquiry and determine the appropriate
                    assistance required.
                  </p>
                </div>
              </div>
            </div>

            {/* 3. Corporate and Commercial */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingThree">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                  CORPORATE AND COMMERCIAL LAW
                </button>
              </h2>

              <div
                id="collapseThree"
                className="accordion-collapse collapse"
                aria-labelledby="headingThree"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <h5>Legal Support for Businesses</h5>

                  <p>
                    Businesses operate within a legal and regulatory
                    environment that requires proper documentation,
                    compliance and effective management of legal risks.
                  </p>

                  <p>
                    Corporate and commercial legal matters may include:
                  </p>

                  <ul>
                    <li>Company formation and business registration;</li>
                    <li>Corporate governance and compliance;</li>
                    <li>Commercial contracts and agreements;</li>
                    <li>Business transactions and negotiations;</li>
                    <li>Shareholder and partnership matters;</li>
                    <li>Corporate restructuring and advisory services.</li>
                  </ul>

                  <p>
                    Proper legal guidance can help businesses understand
                    their obligations, manage contractual relationships
                    and address potential legal risks.
                  </p>
                </div>
              </div>
            </div>

            {/* 4. Conveyancing */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingFour">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseFour"
                  aria-expanded="false"
                  aria-controls="collapseFour"
                >
                  CONVEYANCING AND REAL ESTATE
                </button>
              </h2>

              <div
                id="collapseFour"
                className="accordion-collapse collapse"
                aria-labelledby="headingFour"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <h5>Property Transactions</h5>

                  <p>
                    Buying, selling, transferring or leasing property
                    involves legal documentation and procedures that
                    should be carefully reviewed before a transaction
                    is completed.
                  </p>

                  <p>
                    Property-related legal matters may involve:
                  </p>

                  <ul>
                    <li>Sale and purchase agreements;</li>
                    <li>Property ownership and title searches;</li>
                    <li>Land transfers and registration;</li>
                    <li>Lease agreements and tenancy matters;</li>
                    <li>Property due diligence;</li>
                    <li>Landlord and tenant disputes.</li>
                  </ul>

                  <p>
                    Clients are encouraged to seek appropriate legal
                    assistance before signing property agreements or
                    making significant payments towards a transaction.
                  </p>
                </div>
              </div>
            </div>

            {/* 5. Dispute Resolution */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingFive">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseFive"
                  aria-expanded="false"
                  aria-controls="collapseFive"
                >
                  CIVIL LITIGATION AND DISPUTE RESOLUTION
                </button>
              </h2>

              <div
                id="collapseFive"
                className="accordion-collapse collapse"
                aria-labelledby="headingFive"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <h5>Understanding Legal Disputes</h5>

                  <p>
                    Legal disputes may arise from contractual relationships,
                    property transactions, business dealings and other
                    personal or commercial matters.
                  </p>

                  <p>
                    Depending on the circumstances, dispute resolution
                    may involve:
                  </p>

                  <ul>
                    <li>Negotiation between the parties;</li>
                    <li>Mediation and alternative dispute resolution;</li>
                    <li>Preparation and review of legal documents;</li>
                    <li>Court proceedings and litigation;</li>
                    <li>Enforcement of legal rights and court orders.</li>
                  </ul>

                  <p>
                    The appropriate approach depends on the facts,
                    applicable law and objectives of the parties involved.
                    Early legal guidance may help clarify available
                    options and relevant deadlines.
                  </p>
                </div>
              </div>
            </div>

            {/* 6. Family Law */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingSix">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseSix"
                  aria-expanded="false"
                  aria-controls="collapseSix"
                >
                  FAMILY LAW
                </button>
              </h2>

              <div
                id="collapseSix"
                className="accordion-collapse collapse"
                aria-labelledby="headingSix"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <h5>Legal Matters Relating to Families</h5>

                  <p>
                    Family-related legal matters often require careful
                    consideration, confidentiality and an understanding
                    of the rights and responsibilities of the parties.
                  </p>

                  <p>
                    These matters may include:
                  </p>

                  <ul>
                    <li>Marriage and matrimonial matters;</li>
                    <li>Divorce and separation proceedings;</li>
                    <li>Child custody and parental responsibility;</li>
                    <li>Maintenance and financial support;</li>
                    <li>Division of matrimonial property;</li>
                    <li>Family-related dispute resolution.</li>
                  </ul>

                  <p>
                    Each family matter is different and should be
                    considered according to its individual circumstances
                    and the applicable laws of Kenya.
                  </p>
                </div>
              </div>
            </div>

            {/* 7. Succession and Probate */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingSeven">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseSeven"
                  aria-expanded="false"
                  aria-controls="collapseSeven"
                >
                  SUCCESSION AND PROBATE
                </button>
              </h2>

              <div
                id="collapseSeven"
                className="accordion-collapse collapse"
                aria-labelledby="headingSeven"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <h5>Estate Administration</h5>

                  <p>
                    Succession concerns the legal process of dealing
                    with a person's estate following their death.
                    It involves identifying estate assets, determining
                    beneficiaries and administering the estate in
                    accordance with applicable law.
                  </p>

                  <p>
                    Succession and probate matters may involve:
                  </p>

                  <ul>
                    <li>Preparation and review of wills;</li>
                    <li>Applications for grants of representation;</li>
                    <li>Probate and letters of administration;</li>
                    <li>Estate administration and distribution;</li>
                    <li>Inheritance and beneficiary disputes;</li>
                    <li>Transmission of inherited property.</li>
                  </ul>

                  <p>
                    Proper documentation and compliance with the relevant
                    legal procedures are important when administering
                    an estate.
                  </p>
                </div>
              </div>
            </div>

            {/* 8. Employment and Labour */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingEight">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseEight"
                  aria-expanded="false"
                  aria-controls="collapseEight"
                >
                  EMPLOYMENT AND LABOUR LAW
                </button>
              </h2>

              <div
                id="collapseEight"
                className="accordion-collapse collapse"
                aria-labelledby="headingEight"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <h5>Workplace Legal Matters</h5>

                  <p>
                    Employment relationships involve legal rights and
                    obligations for both employers and employees.
                    Understanding these responsibilities is important
                    in maintaining fair and lawful workplace practices.
                  </p>

                  <p>
                    Employment-related legal matters may include:
                  </p>

                  <ul>
                    <li>Employment contracts and workplace policies;</li>
                    <li>Termination and redundancy matters;</li>
                    <li>Unfair dismissal disputes;</li>
                    <li>Workplace disciplinary proceedings;</li>
                    <li>Employment benefits and contractual obligations;</li>
                    <li>Employment dispute resolution.</li>
                  </ul>

                  <p>
                    Employers and employees should seek appropriate
                    guidance when dealing with employment disputes
                    or interpreting their legal obligations.
                  </p>
                </div>
              </div>
            </div>

            {/* 9. Immigration */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingNine">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseNine"
                  aria-expanded="false"
                  aria-controls="collapseNine"
                >
                  IMMIGRATION LAW
                </button>
              </h2>

              <div
                id="collapseNine"
                className="accordion-collapse collapse"
                aria-labelledby="headingNine"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <h5>Immigration and Residency Matters</h5>

                  <p>
                    Immigration matters involve legal requirements
                    governing entry, residence and employment of
                    foreign nationals in Kenya.
                  </p>

                  <p>
                    Depending on the circumstances, immigration-related
                    assistance may involve:
                  </p>

                  <ul>
                    <li>Work permit applications;</li>
                    <li>Residence permit matters;</li>
                    <li>Special passes and related applications;</li>
                    <li>Immigration compliance;</li>
                    <li>Review of immigration documentation;</li>
                    <li>General immigration legal advisory.</li>
                  </ul>

                  <p>
                    Immigration requirements may vary depending on
                    nationality, purpose of stay and the relevant
                    immigration category.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Contact CTA */}
          <div className="text-center mt-5">
            <h4>Need Legal Assistance?</h4>
            <p>
              Contact Gureh & Company Advocates to discuss your
              legal requirements and arrange a consultation.
            </p>

            <Link to="/contact" className="btn">
              Contact Our Office
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Info;
