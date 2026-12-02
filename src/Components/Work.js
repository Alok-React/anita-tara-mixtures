import React from "react";
import PickMeals from "../Assets/pick-meals-image.png";
import ChooseMeals from "../Assets/choose-image.png";
import DeliveryMeals from "../Assets/delivery-image.png";

const Work = () => {
  const workInfoData = [
    {
      image: PickMeals,
      title: "Pick Meals",
      text: "Explore our curated range of natural blends, spice mixes, and wellness mixtures, and choose the flavors you want for the week.",
    },
    {
      image: ChooseMeals,
      title: "Choose How Often",
      text: "Order single packs anytime, or schedule regular deliveries so you never run out of your favorite blends ",
    },
    {
      image: DeliveryMeals,
      title: "Fast Deliveries",
      text: "Freshly packed to seal in flavor and shipped straight to your door right on schedule.",
    },
  ];
  return (
    <div className="work-section-wrapper">
      <div className="work-section-top">
        <p className="primary-subheading">Work</p>
        <h1 className="primary-heading">How It Works</h1>
        <p className="primary-text">
          Select your favorite Anita & Tara mixtures, add them to your fresh ingredients, and cook or brew
          in minutes. We take care of the sourcing, prep, and blending so you get peak freshness with
          zero hassle.
        </p>
      </div>
      <div className="work-section-bottom">
        {workInfoData.map((data) => (
          <div className="work-section-info" key={data.title}>
            <div className="info-boxes-img-container">
              <img src={data.image} alt="" />
            </div>
            <h2>{data.title}</h2>
            <p>{data.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Work;