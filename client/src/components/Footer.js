
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import WhatsAppWidget from "react-whatsapp-chat-widget";
import "react-whatsapp-chat-widget/index.css";

const Footer = () => {
  return (
    <>
      <footer>
        <div className="container">
          <div className="row justify-content-center py-4">

            {/* Logo Section */}
            <div className="col-md-4 ps-4 mx-auto text-center">
              <span>
                <img
                  src="/assets/gurehadvocates.png"
                  className="img-fluid logo-image me-1"
                  alt="Gureh and Company Advocates logo"
                  width="50"
                  height="50"
                />

                <img
                  src="/assets/component.png"
                  className="img-fluid px-0 logo-text"
                  alt="Gureh and Company Advocates"
                  width="150"
                  height="100"
                />
              </span>

              <p className="content pt-3 px-3">
                Gureh & Company Advocates provides professional
                legal guidance and representation to individuals,
                businesses and corporate clients. We are committed
                to protecting our clients' interests through
                professional integrity, practical advice and
                effective legal solutions.
              </p>
            </div>

            {/* Contact Section */}
            <div className="col-md-4 text-center">
              <h6 className="pb-2">Contact Us</h6>

              <div className="d-flex align-items-center justify-content-center flex-column">
                <span className="d-flex align-items-center">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="contact-icon"
                  />
                  <a
                    href="mailto:asha@gurehadvocates.com"
                    className="fw-light px-2 text-decoration-none"
                  >
                    asha@gurehadvocates.com
                  </a>
                </span>
              </div>

              <div className="mt-3 d-flex align-items-center justify-content-center flex-column">
                <span className="d-flex align-items-center">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="contact-icon"
                  />
                  <span className="px-2 fw-light">
                    Rehema House, 7th Floor,
                    <br />
                    Nairobi, Kenya
                  </span>
                </span>
              </div>

              {/* Phone Number */}
              <div className="mt-3 d-flex align-items-center justify-content-center flex-column">
                <span className="d-flex align-items-center">
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="contact-icon"
                  />
                  <a
                    href="tel:+254710700325"
                    className="px-2 fw-light text-decoration-none"
                  >
                    0710 700 325
                  </a>
                </span>
              </div>
            </div>

            {/* Office Hours */}
            <div className="col-md-4 text-center mt-4 mt-md-0">
              <h6 className="pb-2">Office Hours</h6>

              <p className="fw-light">
                Monday – Friday
                <br />
                By Appointment
              </p>

              <a href="/sitemap.xml" className="">
                Sitemap
              </a>
            </div>

          </div>
        </div>

        {/* Copyright */}
        <div>
          <div className="bg-dark d-flex align-items-center justify-content-center">
            <hr />
            <p className="copyright mb-0">
              © {new Date().getFullYear()} Gureh & Company Advocates.
              All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Chat Widget */}
      <WhatsAppWidget
        phoneNo="254710700325"
        position="right"
        widgetWidth="300px"
        widgetWidthMobile="260px"
        autoOpen={false}
        messageBox
        headerTitle="Gureh & Company Advocates"
        headerCaption="Typically replies within 24 hours"
        iconSize="50"
        iconColor="#ffffff"
        iconBgColor="#B69A63"
      />
    </>
  );
};

export default Footer;
