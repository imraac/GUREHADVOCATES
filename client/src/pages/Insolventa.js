
import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";

const Insolventa = () => {
  return (
    <>
      <div className="insolventa-page">
        <Helmet>
          <title>
            Corporate & Commercial Legal Services | Gureh & Company Advocates
          </title>

          <meta
            name="description"
            content="Gureh & Company Advocates provides corporate and commercial legal services in Kenya, including company formation, corporate governance, commercial contracts, business restructuring, debt recovery and legal advisory."
          />

          <meta
            name="keywords"
            content="Corporate lawyers Nairobi, commercial law Kenya, company registration Kenya, business legal advisory, debt recovery lawyers Nairobi, Gureh Advocates"
          />
        </Helmet>

        <div>
          <h6 className="guide-text ms-3 mt-4">
            CORPORATE & COMMERCIAL SERVICES
          </h6>

          <div className="container py-5">
            <h5 className="fw-bold text-center pb-1">
              Corporate & Commercial Legal Services
            </h5>

            <h6 className="fw-bold subtitle lh-lg text-center px-5 pb-5">
              Practical legal guidance for businesses, companies,
              entrepreneurs and investors. We assist with business
              transactions, corporate matters, contractual obligations
              and legal compliance.
            </h6>

            <div className="card">
              <div className="insolvency card-img-top2"></div>

              <div className="card-body">
                <div className="card-text text-white py-5">
                  <ul className="my-list pt-3">

                    <li>
                      <strong>Company Formation and Registration</strong>
                      <br />
                      Legal assistance with company incorporation,
                      business registration, preparation of incorporation
                      documents and related corporate formalities.
                    </li>

                    <br />

                    <li>
                      <strong>Corporate Governance and Compliance</strong>
                      <br />
                      Guidance on corporate governance, statutory
                      obligations, company records, resolutions and
                      regulatory compliance.
                    </li>

                    <br />

                    <li>
                      <strong>Business Restructuring and Reorganisation</strong>
                      <br />
                      Legal advisory on corporate restructuring,
                      changes in shareholding, capital restructuring,
                      mergers, acquisitions and business reorganisation.
                    </li>

                    <br />

                    <li>
                      <strong>Commercial Contracts and Agreements</strong>
                      <br />
                      Drafting, reviewing and advising on commercial
                      contracts, partnership agreements, service
                      agreements, supply agreements and other
                      business-related documents.
                    </li>

                    <br />

                    <li>
                      <strong>Debt Recovery and Credit Management</strong>
                      <br />
                      Legal assistance in the recovery of outstanding
                      debts through demand letters, payment negotiations,
                      appropriate court proceedings and enforcement
                      processes where applicable.
                    </li>

                    <br />

                    <li>
                      <strong>Corporate and Commercial Disputes</strong>
                      <br />
                      Legal advice and representation in disputes
                      involving contractual obligations, shareholders,
                      partnerships, commercial transactions and
                      business relationships.
                    </li>

                    <br />

                    <li>
                      <strong>Company Resolutions and Documentation</strong>
                      <br />
                      Preparation and review of board resolutions,
                      shareholder resolutions, corporate notices,
                      company agreements and other corporate documents.
                    </li>

                    <br />

                    <li>
                      <strong>Legal Notices and Correspondence</strong>
                      <br />
                      Drafting and reviewing formal legal notices,
                      demand letters, responses, correspondence and
                      other legal communications for individuals
                      and businesses.
                    </li>

                    <br />

                    <li>
                      <strong>Business Transactions and Negotiations</strong>
                      <br />
                      Legal support in commercial transactions,
                      negotiations, contractual arrangements and
                      business dealings.
                    </li>

                    <br />

                    <li>
                      <strong>Insolvency and Business Recovery Advisory</strong>
                      <br />
                      Legal guidance on applicable insolvency,
                      restructuring and business recovery options,
                      subject to the relevant laws and circumstances
                      of each matter.
                    </li>

                    <br />

                    <li>
                      <strong>General Corporate Legal Advisory</strong>
                      <br />
                      Ongoing legal guidance on business operations,
                      corporate obligations, commercial risks and
                      the application of relevant laws and regulations.
                    </li>

                  </ul>
                </div>

                <Link to="/contact" className="link">
                  <button
                    className="btn btn-outline-dark my-4"
                    type="button"
                    aria-label="Request a consultation"
                  >
                    Request a Consultation
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Insolventa;
