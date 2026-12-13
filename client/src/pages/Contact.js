
import React from "react";
import { Helmet } from "react-helmet";

import ContactForm from "../components/ContactForm";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faPhone,
  faEnvelope,
  faLocationDot,
  faClock,
} from "@fortawesome/free-solid-svg-icons";

export const Contact = () => {
  const officeAddress =
    "Eco Bank Towers, 11th Floor, Muindi Mbingu Street, Nairobi, Kenya";

  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=Eco+Bank+Towers%2C+Muindi+Mbingu+Street%2C+Nairobi%2C+Kenya";

  return (
    <div className="contact-page">

      <Helmet>
        <title>
          Contact Us | Gureh & Company Advocates | Nairobi, Kenya
        </title>

        <meta
          name="description"
          content="Contact Gureh & Company Advocates in Nairobi, Kenya, for professional legal advice, consultation and representation. Visit our offices at Eco Bank Towers, 11th Floor, Muindi Mbingu Street, Nairobi."
        />

        <meta
          name="keywords"
          content="Contact Gureh Advocates, lawyers Nairobi, legal consultation Kenya, law firm Nairobi"
        />
      </Helmet>

      <section>

        <h6 className="guide-text ms-3 mt-4">
          GET IN TOUCH
        </h6>

        {/* CONTACT INFORMATION */}

        <div className="container-lg bg-light my-5 shadow">

          <div className="contact-info text-center py-5">

            <div className="row no-gutters">

              {/* OFFICE LOCATION */}

              <div className="col-lg-3 col-md-6 col-12 border-end border-1">

                <div className="contact-inner">

                  <div className="info-i">
                    <FontAwesomeIcon
                      icon={faLocationDot}
                      size="2x"
                      className="law-icon pb-3"
                    />
                  </div>

                  <h5>Our Office</h5>

                  <p>
                    Eco Bank Towers,
                    <br />
                    11th Floor,
                    <br />
                    Muindi Mbingu Street,
                    <br />
                    Nairobi, Kenya.
                  </p>

                </div>

              </div>

              {/* WORKING HOURS */}

              <div className="col-lg-3 col-md-6 col-12 border-end border-1">

                <div className="contact-inner">

                  <div className="info-i">
                    <FontAwesomeIcon
                      icon={faClock}
                      size="2x"
                      className="law-icon pb-3"
                    />
                  </div>

                  <h5>Office Hours</h5>

                  <p>
                    Monday – Friday
                    <br />
                    By Appointment
                  </p>

                </div>

              </div>

              {/* EMAIL */}

              <div className="col-lg-3 col-md-6 col-12 border-end border-1">

                <div className="contact-inner">

                  <div className="info-i">
                    <FontAwesomeIcon
                      icon={faEnvelope}
                      size="2x"
                      className="law-icon pb-3"
                    />
                  </div>

                  <h5>Email Us</h5>

                  <p>
                    <a href="mailto:info@gurehadvocates.com">
                      info@gurehadvocates.com
                    </a>
                  </p>

                </div>

              </div>

              {/* PHONE */}

              <div className="col-lg-3 col-md-6 col-12">

                <div className="contact-inner">

                  <div className="info-i">
                    <FontAwesomeIcon
                      icon={faPhone}
                      size="2x"
                      className="law-icon pb-3"
                    />
                  </div>

                  <h5>Call Us</h5>

                  <p>
                    Contact our office by email
                    <br />
                    or through our enquiry form.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* CONTACT FORM AND INTRODUCTION */}

        <div className="container-lg">

          <div className="row g-5">

            {/* CONTACT TEXT */}

            <div className="col-sm-6 order-sm-first">

              <div className="contact-text d-flex flex-column">

                <h5 className="lh-base text-center pb-4">
                  How Can We Assist You?
                </h5>

                <p>
                  At Gureh & Company Advocates, we understand that
                  every legal matter requires careful attention,
                  professional guidance and a considered approach.
                </p>

                <p>
                  Whether you require assistance with corporate
                  and commercial matters, property transactions,
                  family law, litigation or any other legal issue,
                  our team is ready to hear from you.
                </p>

                <p>
                  Please complete the enquiry form with details
                  of your legal requirements. Our office will
                  review your enquiry and get in touch with you.
                </p>

                <p>
                  We are committed to professional integrity,
                  confidentiality and effective client service.
                </p>

                {/* OFFICE ADDRESS */}

                <div className="mt-4">

                  <h6 className="fw-bold">
                    Visit Our Office
                  </h6>

                  <p>
                    Gureh & Company Advocates
                    <br />
                    Eco Bank Towers, 11th Floor
                    <br />
                    Muindi Mbingu Street,
                    <br />
                    Nairobi, Kenya.
                  </p>

                </div>

                {/* EMAIL */}

                <div className="mt-2">

                  <h6 className="fw-bold">
                    Email Enquiries
                  </h6>

                  <p>
                    <a href="mailto:info@gurehadvocates.com">
                      info@gurehadvocates.com
                    </a>
                  </p>

                </div>

                {/* MAP LINK */}

                <div className="mt-2">

                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FontAwesomeIcon
                      icon={faLocationDot}
                      className="me-2"
                    />

                    Get Directions to Our Office
                  </a>

                </div>

              </div>

            </div>

            {/* CONTACT FORM */}

            <div className="col-sm-6">

              <ContactForm />

            </div>

          </div>

        </div>

        {/* GOOGLE MAP */}

        <div className="container-lg my-5">

          <h5 className="text-center fw-bold pb-3">
            Find Our Office
          </h5>

          <div className="ratio ratio-16x9 shadow">

            <iframe
              title="Gureh and Company Advocates Office Location"
              src="https://maps.google.com/maps?q=Eco%20Bank%20Towers%2C%20Muindi%20Mbingu%20Street%2C%20Nairobi%2C%20Kenya&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Contact;
