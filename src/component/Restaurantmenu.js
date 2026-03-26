import React from "react";
import Shimmer from "./shimmer";
import { useParams } from "react-router-dom";
import useRestraunantMenu from "../utils/useRestraunantMenu";
import CategoryAccordion from "./CategoryAccordion";

const Restaurantmenu = () => {
  const { resid } = useParams();

  // console.log(resid);

//   useEffect(() => {
//     fetchMenu();
//   }, []);

//   const fetchMenu = async () => {
//     // const data = await fetch()

//     // const data = resList;
//     // setResInfo(data)

//     const data = resList.filter(
//       (restaurant) => restaurant.data.id === resid
//     );

//      console.log(data,"data of restaurant menu");
//      setResInfo(data );
//   };
   
    const resInfo = useRestraunantMenu(resid);

  if (resInfo === null) return <Shimmer />;

  const { name, slugs, cuisines, address, maxDeliveryTime } = resInfo[0].data;

console.log(resInfo[0].menu, "resInfo of restaurant menu");

  const sampleCategories = [
    {
      title: "Recommended",
      items: [
        {
          name: "Butter Chicken",
          description: "Tender chicken in creamy tomato sauce with butter and cream",
          price: 320,
        },
        {
          name: "Paneer Tikka",
          description: "Grilled paneer cubes marinated in yogurt and spices",
          price: 280,
        },
      ],
    },
    {
      title: "Ice Cream",
      items: [
        {
          name: "Vanilla Ice Cream",
          description: "Creamy vanilla flavored ice cream",
          price: 150,
        },
        {
          name: "Chocolate Ice Cream",
          description: "Rich and smooth chocolate ice cream",
          price: 180,
        },
        {
          name: "Strawberry Ice Cream",
          description: "Fruity strawberry flavored ice cream",
          price: 160,
        },
      ],
    },
    {
      title: "Smoothies",
      items: [
        {
          name: "Mango Smoothie",
          description: "Refreshing mango pulp with yogurt and milk",
          price: 120,
        },
        {
          name: "Banana Smoothie",
          description: "Creamy banana blend with cold milk",
          price: 100,
        },
        {
          name: "Mixed Fruit Smoothie",
          description: "Blend of strawberry, mango, and banana",
          price: 140,
        },
      ],
    },
  ];

  return (
    <div className="menu">
      <h1 className="font-bold py-4 text-lg">{name}</h1>
      <h2>{slugs.restaurant}</h2>
      <ul>
        <li>{cuisines.join(", ")}</li>
        <li>{address}</li>
        <li>{maxDeliveryTime} mins</li>
      </ul>
      <div className="mt-6">
        <h2 className="text-2xl font-bold mb-4">Menu</h2>
        <CategoryAccordion categories={sampleCategories} />
      </div>
    </div>
  );
};

export default Restaurantmenu;
