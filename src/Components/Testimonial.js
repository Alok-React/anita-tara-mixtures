import React from "react";
import ProfilePic from "../Assets/alok-singh-image.png";
import { AiFillStar } from "react-icons/ai";

const Testimonial = () => {
  return (
    <div className="work-section-wrapper">
      <div className="work-section-top">
        <p className="primary-subheading">Testimonial</p>
        <h1 className="primary-heading">What They Are Saying</h1>
        <p className="primary-text">
          Hear from customers who have made Anita & Tara Mixtures a daily staple—saving hours
          on kitchen prep while enjoying fresh, wholesome flavor in every dish.
        </p>
      </div>
      <div className="testimonial-section-bottom">
        <img src={ProfilePic} alt="" />
        <p>
          " Anita & Tara Mixtures completely changed my weeknight cooking. Having all the prep
          and spice blending already done lets me put a fresh, 
          homemade meal on the table in half the time."
        </p>
        <div className="testimonials-stars-container">
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
        </div>
        <h2>Anita & Tara</h2>
      </div>
    </div>
  );
};

export default Testimonial;