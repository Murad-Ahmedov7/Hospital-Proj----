



import PopularCategories from "./PopularCategories";
import MostLikedProducts from "./MostLikedProducts";
import FeaturedProducts from "./FeaturedProducts";
import { categories, slides } from "../../data/data";
import { useState } from "react";


export default function Pharmacy() {



  return (
    <div className="bg-gradient-to-bl w-screen h-screen ">

      <PopularCategories categories={categories}/>

      <MostLikedProducts slides={slides}/>

      <FeaturedProducts slides={slides}/>


    </div>
)
}