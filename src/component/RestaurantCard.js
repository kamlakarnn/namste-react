import React from "react";
import resList from "../utils/mockData";
import { IMG_CDN_URL } from "../utils/constant";

const RestaurantCard = (props) => {
  const { resData } = props;

  if (!resData?.data) return null;

  const { name, cuisines, avgRating, costForTwo, deliveryTime } = resData?.data;

  return (
    <div className="m-4 p-4 w-[200] shadow-lg rounded-md backdrop:first-line:" style={{ backgroundColor: "#fof0f0" }}>
      <img className="res-logo wi-full h-full object-cover " src={IMG_CDN_URL} alt="biryani" />

      <h3 className="font-bold py-4 text-lg">{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{avgRating} stars</h4>
      <h4>₹{costForTwo / 100} FOR TWO</h4>
      <h4>{deliveryTime} minutes</h4>
    </div>
  );
};
//higher order component is function which takes a coponent as an argument and return new component.
export const withPromotedLable = (RestaurantCard) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-black text-white m-2 p-2 rounded-lg">Promoted</label>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;
