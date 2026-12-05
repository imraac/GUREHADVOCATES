
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faGavel,
  faScaleBalanced,
  faBuilding,
  faPeopleLine,
  faBriefcase,
  faScroll,
  faHouse,
  faFileContract,
  faPassport,
} from "@fortawesome/free-solid-svg-icons";

const Avocatura = () => {
  return (
    <>
      <div className="avocatura">

        <Helmet>
          <title>
            Practice Areas | Gureh & Company Advocates | Nairobi, Kenya
          </title>

          <meta
            name="description"
            content="Explore the legal services offered by Gureh & Company Advocates, including corporate and commercial law, conveyancing, real estate, family law, litigation, succession, employment and immigration law in Kenya."
          />

          <meta
            name="keywords"
            content="Gureh Advocates, corporate law Kenya, commercial lawyers Nairobi, conveyancing lawyers, real estate law, family law, litigation, succession and probate"
          />
        </Helmet>

        {/* PAGE INTRODUCTION */}

        <div>

          <h6 className="guide-text ms-3 mt-4">
            OUR LEGAL SERVICES
          </h6>

          <div className="pt-4 text-center">

            <h5 className="fw-bold text-center pb-1">
              Our Practice Areas
            </h5>

            <h6 className="fw-bold subtitle lh-lg text-center px-5 pb-4">
              Comprehensive legal counsel and effective representation
              tailored to individuals, businesses, investors and
              corporate clients.
            </h6>

          </div>


          {/* PRACTICE AREA CARDS */}

          <div className="row g-5 px-5 pt-4">

            {/* CORPORATE & COMMERCIAL LAW */}

            <div className="col-lg-4 col-md-6 col-sm-12">

              <div className="card h-100">

                <div className="business card-img-top">
                  <div className="overlay"></div>
                </div>

                <div className="card-body text-center text-white py-4">

                  <FontAwesomeIcon
                    icon={faBuilding}
                    size="2x"
                    className="law-icon pb-3"
                  />

                  <h6 className="card-title pb-2">
                    CORPORATE & COMMERCIAL LAW
                  </h6>

                  <p className="card-text mx-1">
                    We provide strategic legal guidance to businesses,
                    companies, investors and entrepreneurs. Our services
                    include company formation, corporate governance,
                    commercial agreements, business transactions,
                    regulatory compliance and general corporate advisory.

                    We help businesses navigate legal complexities
                    and protect their commercial interests.
                  </p>

                </div>
              </div>
            </div>


            {/* CONVEYANCING & REAL ESTATE */}

            <div className="col-lg-4 col-md-6 col-sm-12">

              <div className="card h-100">

                <div className="civil card-img-top">
                  <div className="overlay"></div>
                </div>

                <div className="card-body text-center text-white py-4">

                  <FontAwesomeIcon
                    icon={faHouse}
                    size="2x"
                    className="law-icon pb-3"
                  />

                  <h6 className="card-title pb-2">
                    CONVEYANCING & REAL ESTATE LAW
                  </h6>

                  <p className="card-text mx-1">
                    We offer legal assistance in property transactions,
                    conveyancing, property acquisitions and disposals,
                    title searches and due diligence, lease agreements
                    and property-related legal documentation.

                    Our focus is to facilitate secure transactions
                    and protect our clients' property interests.
                  </p>

                </div>
              </div>
            </div>


            {/* CIVIL LITIGATION */}

            <div className="col-lg-4 col-md-6 col-sm-12">

              <div className="card h-100">

                <div className="executare card-img-top">
                  <div className="overlay"></div>
                </div>

                <div className="card-body text-center text-white py-4">

                  <FontAwesomeIcon
                    icon={faScaleBalanced}
                    size="2x"
                    className="law-icon pb-3"
                  />

                  <h6 className="card-title pb-2">
                    CIVIL LITIGATION & DISPUTE RESOLUTION
                  </h6>

                  <p className="card-text mx-1">
                    We provide legal representation and advisory
                    services in civil disputes, contractual claims,
                    commercial disagreements and other contentious
                    matters.

                    We assist clients in evaluating disputes,
                    pursuing appropriate remedies and exploring
                    suitable dispute resolution mechanisms.
                  </p>

                </div>
              </div>
            </div>


            {/* FAMILY LAW */}

            <div className="col-lg-4 col-md-6 col-sm-12">

              <div className="card h-100">

                <div className="family card-img-top">
                  <div className="overlay"></div>
                </div>

                <div className="card-body text-center text-white py-4">

                  <FontAwesomeIcon
                    icon={faPeopleLine}
                    size="2x"
                    className="pb-3 law-icon"
                  />

                  <h6 className="card-title pb-2">
                    FAMILY LAW
                  </h6>

                  <p className="card-text mx-1">
                    We advise and represent clients in family-related
                    legal matters, including divorce, matrimonial
                    property disputes, child custody, parental
                    responsibility, maintenance and related family
                    law proceedings.

                    We approach sensitive matters with professionalism,
                    confidentiality and care.
                  </p>

                </div>
              </div>
            </div>


            {/* EMPLOYMENT & LABOUR LAW */}

            <div className="col-lg-4 col-md-6 col-sm-12">

              <div className="card h-100">

                <div className="labor card-img-top">
                  <div className="overlay"></div>
                </div>

                <div className="card-body text-center text-white py-4">

                  <FontAwesomeIcon
                    icon={faBriefcase}
                    size="2x"
                    className="law-icon pb-3"
                  />

                  <h6 className="card-title pb-2">
                    EMPLOYMENT & LABOUR LAW
                  </h6>

                  <p className="card-text mx-1">
                    We provide legal advice on employment contracts,
                    workplace policies, labour relations, disciplinary
                    matters, termination of employment, employment
                    disputes and employee rights.

                    We support both employers and employees in
                    understanding and addressing their legal
                    obligations and interests.
                  </p>

                </div>
              </div>
            </div>


            {/* SUCCESSION & PROBATE */}

            <div className="col-lg-4 col-md-6 col-sm-12">

              <div className="card h-100">

                <div className="criminal card-img-top">
                  <div className="overlay"></div>
                </div>

                <div className="card-body text-center text-white py-4">

                  <FontAwesomeIcon
                    icon={faScroll}
                    size="2x"
                    className="law-icon pb-3"
                  />

                  <h6 className="card-title pb-2">
                    SUCCESSION & PROBATE
                  </h6>

                  <p className="card-text mx-1">
                    We assist clients with succession planning,
                    administration of estates, probate applications,
                    grants of representation, estate distribution
                    and succession-related disputes.

                    We provide guidance to beneficiaries, personal
                    representatives and families navigating
                    succession matters.
                  </p>

                </div>
              </div>
            </div>


            {/* IMMIGRATION LAW */}

            <div className="col-lg-4 col-md-6 col-sm-12">

              <div className="card h-100">

                <div className="executare card-img-top">
                  <div className="overlay"></div>
                </div>

                <div className="card-body text-center text-white py-4">

                  <FontAwesomeIcon
                    icon={faPassport}
                    size="2x"
                    className="law-icon pb-3"
                  />

                  <h6 className="card-title pb-2">
                    IMMIGRATION LAW
                  </h6>

                  <p className="card-text mx-1">
                    We provide legal guidance on immigration matters,
                    including work permits, residence applications,
                    immigration compliance, citizenship matters
                    and related legal documentation.

                    We assist individuals, professionals and
                    businesses navigating Kenya's immigration
                    requirements.
                  </p>

                </div>
              </div>
            </div>


            {/* LEGAL CONSULTANCY */}

            <div className="col-lg-4 col-md-6 col-sm-12">

              <div className="card h-100">

                <div className="business card-img-top">
                  <div className="overlay"></div>
                </div>

                <div className="card-body text-center text-white py-4">

                  <FontAwesomeIcon
                    icon={faGavel}
                    size="2x"
                    className="law-icon pb-3"
                  />

                  <h6 className="card-title pb-2">
                    LEGAL CONSULTANCY & ADVISORY
                  </h6>

                  <p className="card-text mx-1">
                    We offer professional legal opinions, contract
                    reviews, legal risk assessments, regulatory
                    guidance and advisory services to individuals,
                    companies and organisations.

                    Our approach focuses on practical legal
                    solutions that support informed decision-making.
                  </p>

                </div>
              </div>
            </div>


            {/* COMMERCIAL AGREEMENTS */}

            <div className="col-lg-4 col-md-6 col-sm-12">

              <div className="card h-100">

                <div className="labor card-img-top">
                  <div className="overlay"></div>
                </div>

                <div className="card-body text-center text-white py-4">

                  <FontAwesomeIcon
                    icon={faFileContract}
                    size="2x"
                    className="law-icon pb-3"
                  />

                  <h6 className="card-title pb-2">
                    CONTRACTS & COMMERCIAL AGREEMENTS
                  </h6>

                  <p className="card-text mx-1">
                    We assist with drafting, reviewing and negotiating
                    commercial contracts, service agreements,
                    partnership arrangements, lease agreements
                    and other legal instruments.

                    We aim to ensure that contractual arrangements
                    clearly reflect our clients' interests and
                    legal obligations.
                  </p>

                </div>
              </div>
            </div>

          </div>


          {/* ADDITIONAL SERVICES */}

          <div className="container py-4">

            <p className="more-services py-4">

              <strong>
                OUR COMMITMENT
              </strong>

              <br /><br />

              At Gureh & Company Advocates, we are committed to
              providing professional, practical and client-focused
              legal services. Whether you require corporate legal
              advisory, assistance with a property transaction,
              representation in a dispute or guidance on a personal
              legal matter, we approach every engagement with
              diligence, integrity and professionalism.

              <br /><br />

              <strong>
                Trusted Counsel. Effective Representation.
              </strong>

            </p>

          </div>


          {/* CONSULTATION CALL TO ACTION */}

          <div className="container text-center py-5">

            <h5 className="fw-bold pb-3">
              Need Legal Assistance?
            </h5>

            <p className="subtitle lh-lg">
              Speak with our team about your legal requirements
              and how we may assist you.
            </p>

            <Link to="/contact">
              <button
                type="button"
                className="btn btn-outline-dark btn-lg mt-3"
              >
                Request a Consultation
              </button>
            </Link>

          </div>

        </div>
      </div>
    </>
  );
};

export default Avocatura;
