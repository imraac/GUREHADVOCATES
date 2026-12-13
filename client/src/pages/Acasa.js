
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faFileCircleCheck,
  faCommentsDollar,
  faGavel,
} from "@fortawesome/free-solid-svg-icons";

const Acasa = () => {
  return (
    <>
      <div className="home-page">
        <Helmet>
          <title>
            Gureh & Company Advocates | Trusted Legal Counsel in Kenya
          </title>

          <meta
            name="description"
            content="Gureh & Company Advocates is a Nairobi-based boutique law firm providing legal counsel and effective representation in corporate law, commercial law, conveyancing, real estate, litigation and other legal matters."
          />

          <meta
            name="keywords"
            content="Gureh Advocates, law firm Nairobi, Kenyan lawyers, corporate law, commercial law, conveyancing, real estate law, legal consultancy Kenya"
          />

          <meta
            property="og:title"
            content="Gureh & Company Advocates"
          />

          <meta
            property="og:description"
            content="Trusted Counsel. Effective Representation."
          />

          <meta
            property="og:type"
            content="website"
          />
        </Helmet>

        {/* HERO SECTION */}

        <div className="container-fluid">
          <div className="row">
            <div className="hero-section">
              <div className="hero-overlay"></div>

              <div className="text-container d-flex flex-column justify-content-start align-items-start pt-6 slide">

                <div className="text-1 fs-2 pb-3">
                  GUREH & COMPANY
                </div>

                <div className="text-2 fs-4">
                  ADVOCATES
                  <span className="fw-bold">
                    <br />
                    NAIROBI, KENYA
                  </span>
                </div>

                <div className="text-3 fst-italic fw-light">
                  "Trusted Counsel. Effective Representation."
                </div>

              </div>

              {/* DESKTOP BUTTONS */}

              <div className="horizontal-btn d-none d-md-flex justify-content-center align-items-end w-100 h-100">

                <div className="col flex-grow-1">
                  <Link to="/contact">
                    <button
                      id="horizontal1"
                      className="btn btn-outline-dark btn-lg type-button p-4 w-100 fw-bold"
                      aria-label="Book a consultation"
                    >
                      <span className="p-3">
                        <FontAwesomeIcon icon={faCalendarCheck} />
                      </span>
                      Book Consultation
                    </button>
                  </Link>
                </div>

                <div className="col flex-grow-1">
                  <Link to="/practice-areas">
                    <button
                      className="btn btn-lg btn-outline-dark type-button p-4 w-100 fw-bold"
                      aria-label="Explore our legal services"
                    >
                      <span className="p-3">
                        <FontAwesomeIcon icon={faFileCircleCheck} />
                      </span>
                      Our Services
                    </button>
                  </Link>
                </div>

                <div className="col flex-grow-1">
                  <Link to="/contact">
                    <button
                      className="btn btn-lg btn-outline-dark type-button p-4 w-100 fw-bold"
                      aria-label="Contact our firm"
                    >
                      <span className="p-3">
                        <FontAwesomeIcon icon={faCommentsDollar} />
                      </span>
                      Contact Us
                    </button>
                  </Link>
                </div>

              </div>
            </div>

            {/* MOBILE BUTTONS */}

            <div className="mobile-btn d-md-none d-flex justify-content-between pt-2">

              <Link to="/contact">
                <button
                  id="small"
                  className="btn btn-outline-dark type-button p-2 mb-1 btn-md me-1"
                >
                  <FontAwesomeIcon icon={faCalendarCheck} />
                  <span className="ms-2">Consultation</span>
                </button>
              </Link>

              <Link to="/practice-areas">
                <button
                  className="btn btn-outline-dark type-button p-2 mb-1 btn-md me-1"
                >
                  <FontAwesomeIcon icon={faFileCircleCheck} />
                  <span className="ms-2">Services</span>
                </button>
              </Link>

              <Link to="/contact">
                <button
                  className="btn btn-outline-dark type-button p-2 btn-md"
                >
                  <FontAwesomeIcon icon={faCommentsDollar} />
                  <span className="ms-2">Contact</span>
                </button>
              </Link>

            </div>
          </div>
        </div>


        {/* INTRODUCTION SECTION */}

        <section className="card py-5 px-3 border-0">
          <div className="row">

            <div className="col-lg-7">
              <div className="card-body">

                <h6 className="guide-text mb-4">
                  WELCOME TO GUREH & COMPANY ADVOCATES
                </h6>

                <h5 className="lh-base text-center pb-4">
                  Trusted Legal Counsel. Effective Representation.
                </h5>

                <p className="text-separator fw-normal">
                  At Gureh & Company Advocates, we are committed to
                  providing professional legal services tailored to
                  the needs of individuals, businesses, investors and
                  corporate clients.

                  <br />

                  <span className="ms-4"></span>
                  Based in Nairobi, Kenya, our firm offers practical
                  legal solutions, strategic guidance and effective
                  representation across a broad range of legal
                  disciplines.

                  <br />

                  <span className="ms-4"></span>
                  We believe in professional integrity, clear
                  communication and building lasting relationships
                  founded on trust. Our focus is to understand each
                  client's needs and provide appropriate legal
                  guidance to help them make informed decisions.
                </p>

              </div>
            </div>

            <div className="col-lg-5 d-flex align-items-center justify-content-center">
              <div>
                <img
                  src="/assets/law-justice.webp"
                  className="intro-img img-fluid d-block rounded-2"
                  alt="Legal scales of justice representing Gureh and Company Advocates"
                  style={{ maxHeight: "300px" }}
                />
              </div>
            </div>

          </div>
        </section>


        {/* PRACTICE AREAS */}

        <div className="">
          <div className="row">

            <div className="col">
              <div className="services-section">

                <div className="services-overlay"></div>

                <div className="services-content container mt-3">

                  <h6 className="guide-text">
                    OUR LEGAL EXPERTISE
                  </h6>

                  <h5 className="lh-base text-center pb-3">
                    Our Practice Areas
                  </h5>

                  <div className="row mt-3 gx-3 flex-column flex-md-row">

                    {/* CORPORATE AND COMMERCIAL */}

                    <div className="col-md-6">

                      <h5 className="color text-center pb-4">
                        Corporate & Commercial Law
                      </h5>

                      <div className="d-flex align-items-center">
                        <img
                          src="/assets/corporate-law.jpg"
                          className="barou img-fluid mx-auto d-block rounded-2"
                          alt="Corporate and commercial legal services"
                          width="150"
                          height="150"
                        />
                      </div>

                      <p className="pt-4 px-2">
                        We provide legal guidance to businesses,
                        companies, investors and entrepreneurs on
                        corporate transactions, commercial agreements,
                        business structures, regulatory compliance
                        and corporate governance.

                        Our objective is to help clients navigate
                        commercial challenges while protecting
                        their legal and business interests.
                      </p>

                      <div className="py-3 text-center">
                        <Link to="/practice-areas">
                          <button
                            type="button"
                            className="btn btn-outline-dark mb-4"
                          >
                            Explore Services
                          </button>
                        </Link>
                      </div>

                    </div>


                    {/* CONVEYANCING AND REAL ESTATE */}

                    <div className="col-md-6">

                      <h5 className="color text-center pb-4">
                        Conveyancing & Real Estate Law
                      </h5>

                      <div className="d-flex align-items-center">
                        <img
                          src="/assets/Conveyancing.jpg"
                          className="unpir img-fluid mx-auto d-block rounded-2"
                          alt="Real estate and property legal services"
                          width="150"
                          height="150"
                        />
                      </div>

                      <p className="pt-4 px-2">
                        We offer legal assistance in property
                        transactions, conveyancing, property
                        acquisitions and disposals, title
                        investigations, leases and property-related
                        agreements.

                        We are committed to helping clients navigate
                        property transactions with clarity,
                        diligence and appropriate legal protection.
                      </p>

                      <div className="py-3 text-center">
                        <Link to="/practice-areas">
                          <button
                            type="button"
                            className="btn btn-outline-dark mb-4"
                          >
                            Explore Services
                          </button>
                        </Link>
                      </div>

                    </div>

                  </div>


                  {/* OTHER PRACTICE AREAS */}

                  <div className="row mt-3 mb-4">

                    <div className="col-md-12 text-center">
                      <h5 className="color pb-3">
                        Additional Legal Services
                      </h5>
                    </div>

                    <div className="col-md-6">
                      <ul className="my-list">
                        <li>Family Law</li>
                        <li>Civil Litigation & Dispute Resolution</li>
                        <li>Succession & Probate</li>
                        <li>Employment & Labour Law</li>
                      </ul>
                    </div>

                    <div className="col-md-6">
                      <ul className="my-list">
                        <li>Immigration Law</li>
                        <li>Legal Consultancy & Advisory</li>
                        <li>Corporate Governance</li>
                        <li>Commercial Legal Advisory</li>
                      </ul>
                    </div>

                    <div className="col-12 text-center py-3">
                      <Link to="/practice-areas">
                        <button
                          type="button"
                          className="btn btn-outline-dark"
                        >
                          View All Practice Areas
                        </button>
                      </Link>
                    </div>

                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>


        {/* ABOUT US */}

        <section className="card py-4 px-3 border-0">

          <div className="row">

            <div className="col-lg-7">
              <div className="card-body">

                <p className="guide-text mb-4">
                  ABOUT OUR FIRM
                </p>

                <h5 className="lh-base text-center pb-4">
                  Who We Are
                </h5>

                <p className="text-separator fw-normal">

                  Gureh & Company Advocates is a Nairobi-based
                  boutique law firm dedicated to delivering
                  professional legal services and effective
                  representation.

                  <br />

                  <span className="ms-4"></span>
                  We understand that every client, business and
                  legal matter presents unique circumstances.
                  That is why we take a considered and practical
                  approach to understanding legal challenges
                  and identifying appropriate solutions.

                  <br />

                  <span className="ms-4"></span>
                  Our practice is guided by professional integrity,
                  confidentiality, accountability and a commitment
                  to delivering quality legal services.

                  <br />

                  <span className="ms-4"></span>
                  We aim to build enduring client relationships
                  through responsive communication, sound legal
                  advice and dedicated representation.

                </p>

              </div>
            </div>

            <div className="col-lg-5 d-flex align-items-center justify-content-center">
              <div>
                <img
                  src="/assets/about-us.webp"
                  className="intro-img img-fluid d-block rounded-2"
                  alt="Professional legal consultation"
                  style={{ maxHeight: "300px" }}
                />
              </div>
            </div>

          </div>

        </section>


        {/* OUR APPROACH */}

        <section className="recommendation p-3 bg-image m-3 px-0">

          <h6 className="guide-text">
            WHY CHOOSE GUREH & COMPANY
          </h6>

          <div className="container d-flex flex-column justify-content-center align-items-center">

            <h5 className="h-50 lh-base text-center pb-4">
              Our Approach to Legal Practice
            </h5>

          </div>

          <div className="row mt-4 flex-column flex-md-row mb-3">

            <div className="col col-md-7 order-md-2">

              <ul className="my-list">

                <li>
                  Professional integrity and ethical legal practice.
                </li>

                <li>
                  Client-focused legal solutions and representation.
                </li>

                <li>
                  Practical and commercially informed legal advice.
                </li>

                <li>
                  Clear, responsive and transparent communication.
                </li>

                <li>
                  Attention to detail and commitment to quality.
                </li>

                <li>
                  Confidentiality and respect for client interests.
                </li>

                <li>
                  Strategic thinking and effective dispute resolution.
                </li>

              </ul>

            </div>

            <div className="col col-md-5 order-md-2 mt-5">

              <div className="square container d-flex flex-column justify-content-center align-items-center py-5 w-50 border border-white border-4 fw-bold">

                <div>
                  <FontAwesomeIcon icon={faGavel} size="2x" />
                </div>

                <div>G&C</div>

                <div>
                  ADVOCATES
                </div>

                <div>
                  TRUST & INTEGRITY
                </div>

              </div>

            </div>

          </div>

        </section>


        {/* CONTACT SECTION */}

        <section className="card py-5 px-3 border-0">

          <div className="container text-center">

            <h6 className="guide-text mb-4">
              LET US ASSIST YOU
            </h6>

            <h5 className="lh-base pb-3">
              Need Professional Legal Guidance?
            </h5>

            <p className="text-separator">
              Whether you are a business seeking legal advisory,
              an investor navigating a property transaction,
              or an individual requiring legal representation,
              Gureh & Company Advocates is ready to assist.
            </p>

            <div className="py-3">

              <Link to="/contact">
                <button
                  type="button"
                  className="btn btn-outline-dark btn-lg"
                >
                  Schedule a Consultation
                </button>
              </Link>

            </div>

            <p className="mt-3">
              <strong>Visit Our Office</strong>
              <br />
              Rehema House, 7th Floor,
              <br />
              Nairobi, Kenya.
            </p>

            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:asha@gurehadvocates.com">
                info@gurehadvocates.com
              </a>
            </p>

            <p>
              <strong>Website:</strong>{" "}
              <a
                href="https://gurehadvocates.com"
                target="_blank"
                rel="noreferrer"
              >
                gurehadvocates.com
              </a>
            </p>

          </div>

        </section>

      </div>
    </>
  );
};

export default Acasa;
