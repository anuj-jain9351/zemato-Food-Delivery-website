import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { TbSoupFilled } from "react-icons/tb";
import { CiBowlNoodles } from "react-icons/ci";
import { MdOutlineFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
                            
export const Categories = [ 
  { id: 1, name: "All", icon: TiThSmallOutline },
  { id: 2, name: "breakfast", icon: MdOutlineFreeBreakfast },
  { id: 3, name: "soups", icon: TbSoupFilled },
  { id: 4, name: "pasta", icon: CiBowlNoodles },
  { id: 5, name: "main_course", icon: MdOutlineFoodBank },
  { id: 6, name: "pizza", icon: GiFullPizza },
  { id: 7, name: "burger", icon: GiHamburger },
];

export default Categories;