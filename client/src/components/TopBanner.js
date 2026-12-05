
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";

const TopBanner = () => {
  return (
    <div className="banner w-100 py-2">
      <div className="container">
        <div className="row d-sm-flex flex-column flex-md-row justify-content-between align-items-center">

          {/* Office Location */}
          <div className="col col-md-6 col-sm-12 text-center mb-md-0">
            <FontAwesomeIcon
              icon={faLocationDot}
              className="banner-icon pe-2"
              size="1x"
            />
            Rehema House, 7th Floor, Nairobi, Kenya
          </div>

          {/* Email Address */}
          <div className="col col-md-6 col-sm-12 text-center mb-md-0">
            <FontAwesomeIcon
              icon={faEnvelope}
              className="banner-icon pe-2"
              size="1x"
            />
            <a
              href="mailto:asha@gurehadvocates.com"
              className="text-decoration-none"
            >
              asha@gurehadvocates.com
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TopBanner;
