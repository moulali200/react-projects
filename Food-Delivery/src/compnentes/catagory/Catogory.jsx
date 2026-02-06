import { MdBorderAll } from "react-icons/md";
import { MdFreeBreakfast } from "react-icons/md";
import { TbSoupFilled } from "react-icons/tb";
import { GiNoodles } from "react-icons/gi";
import { MdFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { FaHamburger } from "react-icons/fa";

const Categories = [
    {
        id : 1,
        name : "All",
        image : <MdBorderAll className="text-green-500 h-20 w-20"/>,
    },
    {
        id : 2,
        name : "Breakfast",
        image : <MdFreeBreakfast className="text-green-500 h-20 w-20"/>,
    },
    {
        id : 3,
        name : "Soups",
        image : <TbSoupFilled className="text-green-500 h-20 w-20" />,
    },
    {
        id : 4,
        name : "Pasta",
        image : <GiNoodles className="text-green-500 h-20 w-20" />,
    },
    {
        id : 5,
        name : "Main course",
        image : <MdFoodBank className="text-green-500 h-20 w-20" />,
    },
    {
        id : 6,
        name : "Pizza",
        image : <GiFullPizza className="text-green-500 h-20 w-20" />,
    },
    {
        id : 7,
        name : "Burger",
        image : <FaHamburger className="text-green-500 h-20 w-20" />,
    },
]

export default Categories