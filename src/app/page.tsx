import Image from "next/image"; 

import Catgoriseslider from "./Catgoriseslider/Catgoriseslider";
import Mainslider from "./Mainslider/Mainslider";
import CategoriesPage from "./categories/page";
import BrandsPage from "./brands/page";
import Products from "./product/page";

export default function Home() {
  return (
<>
<Mainslider/>
<Catgoriseslider/>
<Products />
<CategoriesPage/>
<BrandsPage/>
</>
  );
}
