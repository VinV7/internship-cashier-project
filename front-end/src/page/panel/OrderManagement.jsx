// Main Imports
import { useEffect, useState } from "react";
import getMenus from "../../api/getMenu";

// Components
import ManageMenuCard from "../../components/ManageMenuCard";
import MenuTypeButton from "../../components/MenuTypeButton";
import MenuConfigurationSidePanel from "../../components/MenuConfigurationSidePanel";

// Test Datas
// const menus = [
//   {
//     name: "Nasi Goreng",
//     price: 35000,
//     foodtype: "Main Dish",
//     stock: 25,
//     extras: [
//       {
//         title: "Spice Level",
//         extrasType: "Single Choice",
//         items: [
//           { label: "Tidak Pedas", price: 0 },
//           { label: "Pedas Sedang", price: 0 },
//           { label: "Pedas Banget", price: 0 },
//         ],
//       },
//       {
//         title: "Add-ons",
//         extrasType: "Multiple Choices",
//         items: [
//           { label: "Telur", price: 5000 },
//           { label: "Sosis", price: 7000 },
//           { label: "Keju", price: 8000 },
//         ],
//       },
//     ],
//   },
//   {
//     name: "Bakso",
//     price: 10000,
//     foodtype: "Main Dish",
//     stock: 18,
//     extras: [
//       {
//         title: "Noodle Type",
//         extrasType: "Single Choice",
//         items: [
//           { label: "Bihun", price: 0 },
//           { label: "Mie Kuning", price: 0 },
//         ],
//       },
//       {
//         title: "Extra Toppings",
//         extrasType: "Multiple Choices",
//         items: [
//           { label: "Bakso Urat", price: 5000 },
//           { label: "Pangsit", price: 4000 },
//           { label: "Telur", price: 5000 },
//         ],
//       },
//     ],
//   },
//   {
//     name: "French Fries",
//     price: 18000,
//     foodtype: "Snacks",
//     stock: 30,
//     extras: [
//       {
//         title: "Seasoning",
//         extrasType: "Single Choice",
//         items: [
//           { label: "Original", price: 0 },
//           { label: "BBQ", price: 2000 },
//           { label: "Cheese", price: 3000 },
//         ],
//       },
//       {
//         title: "Dipping Sauce",
//         extrasType: "Multiple Choices",
//         items: [
//           { label: "Tomato Sauce", price: 0 },
//           { label: "Mayonnaise", price: 2000 },
//           { label: "Cheese Sauce", price: 4000 },
//         ],
//       },
//     ],
//   },
//   {
//     name: "Chicken Nuggets",
//     price: 22000,
//     foodtype: "Snacks",
//     stock: 20,
//     extras: [
//       {
//         title: "Portion",
//         extrasType: "Single Choice",
//         items: [
//           { label: "6 Pieces", price: 0 },
//           { label: "10 Pieces", price: 12000 },
//         ],
//       },
//       {
//         title: "Sauce",
//         extrasType: "Multiple Choices",
//         items: [
//           { label: "BBQ", price: 0 },
//           { label: "Sweet Chili", price: 0 },
//           { label: "Cheese", price: 3000 },
//         ],
//       },
//     ],
//   },
//   {
//     name: "Chocolate Lava Cake",
//     price: 28000,
//     foodtype: "Desserts",
//     stock: 12,
//     extras: [
//       {
//         title: "Ice Cream",
//         extrasType: "Single Choice",
//         items: [
//           { label: "Vanilla", price: 0 },
//           { label: "Chocolate", price: 0 },
//           { label: "None", price: 0 },
//         ],
//       },
//       {
//         title: "Extra Toppings",
//         extrasType: "Multiple Choices",
//         items: [
//           { label: "Whipped Cream", price: 3000 },
//           { label: "Chocolate Syrup", price: 2000 },
//           { label: "Almonds", price: 4000 },
//         ],
//       },
//     ],
//   },
//   {
//     name: "Cheesecake",
//     price: 32000,
//     foodtype: "Desserts",
//     stock: 10,
//     extras: [
//       {
//         title: "Sauce",
//         extrasType: "Single Choice",
//         items: [
//           { label: "Strawberry", price: 0 },
//           { label: "Blueberry", price: 0 },
//           { label: "Chocolate", price: 0 },
//         ],
//       },
//       {
//         title: "Extras",
//         extrasType: "Multiple Choices",
//         items: [
//           { label: "Whipped Cream", price: 3000 },
//           { label: "Oreo Crumbs", price: 3000 },
//         ],
//       },
//     ],
//   },
//   {
//     name: "Iced Matcha Latte",
//     price: 26000,
//     foodtype: "Drinks",
//     stock: 35,
//     extras: [
//       {
//         title: "Sugar Level",
//         extrasType: "Single Choice",
//         items: [
//           { label: "0%", price: 0 },
//           { label: "50%", price: 0 },
//           { label: "100%", price: 0 },
//         ],
//       },
//       {
//         title: "Add-ons",
//         extrasType: "Multiple Choices",
//         items: [
//           { label: "Boba", price: 5000 },
//           { label: "Coffee Jelly", price: 4000 },
//           { label: "Extra Matcha", price: 6000 },
//         ],
//       },
//     ],
//   },
//   {
//     name: "Lemon Tea",
//     price: 15000,
//     foodtype: "Drinks",
//     stock: 40,
//     extras: [
//       {
//         title: "Temperature",
//         extrasType: "Single Choice",
//         items: [
//           { label: "Hot", price: 0 },
//           { label: "Cold", price: 0 },
//         ],
//       },
//       {
//         title: "Extras",
//         extrasType: "Multiple Choices",
//         items: [
//           { label: "Honey", price: 3000 },
//           { label: "Extra Lemon", price: 2000 },
//           { label: "Mint Leaves", price: 2000 },
//         ],
//       },
//     ],
//   },
// ];

function MenuManagementPanel({menus}) {
  const [activeBtn, setActiveBtn] = useState("all");
  const [activateEdit, setActivateEdit] = useState(false);
  const [menuToEdit, setMenuToEdit] = useState({});
  const [isMakingNewMenu, setisMakingNewMenu] = useState(null);
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    setMenu(menus);
  }, [])

  const filteredMenus =
    activeBtn === "all"
      ? menus
      : menus.filter((menu) => menu.foodtype.toLowerCase() === activeBtn);

  return (
    <main className="flex min-h-0">
      <MenuConfigurationSidePanel
        checkActive={activateEdit}
        onCloseBtn={() => setActivateEdit(false)}
        menuToEdit={menuToEdit}
        makeNewMenu={isMakingNewMenu}
      />
      <div className="flex flex-1 flex-col min-h-0 bg-slate-200">
        <div className="flex place-items-center justify-between w-full h-22 px-5 bg-white border-b border-neutral-300 ">
          <h1 className="font-outfit text-2xl font-medium">
            Menu Management Panel
          </h1>
          <div
            className="newMenuBtn group flex w-48 h-14 bg-zinc-800 rounded-xl justify-center place-items-center hover:bg-zinc-700 cursor-pointer"
            onClick={() => {
              setActivateEdit(true);
              setMenuToEdit({});
              setisMakingNewMenu(true)
            }}
          >
            <p className="font-outfit text-2xl text-white group-hover:text-neutral-100">
              Add new Menu
            </p>
          </div>
        </div>
        <div className="menuCategoryTopBar w-full h-14 p-4 bg-white border-b border-neutral-300 flex place-items-center">
          <MenuTypeButton
            menuType="All"
            active={activeBtn === "all"}
            onClick={() => setActiveBtn("all")}
          />
          <MenuTypeButton
            menuType="Main Dish"
            active={activeBtn === "main dish"}
            onClick={() => setActiveBtn("main dish")}
          />
          <MenuTypeButton
            menuType="Snacks"
            active={activeBtn === "snacks"}
            onClick={() => setActiveBtn("snacks")}
          />
          <MenuTypeButton
            menuType="Desserts"
            active={activeBtn === "desserts"}
            onClick={() => setActiveBtn("desserts")}
          />
          <MenuTypeButton
            menuType="Drinks"
            active={activeBtn === "drinks"}
            onClick={() => setActiveBtn("drinks")}
          />
        </div>
        <div className="flex-1 min-h-0 px-5 py-5 overflow-y-auto">
          {filteredMenus.map((menus, i) => (
            <ManageMenuCard
              key={i}
              id={menus.id}
              name={menus.name}
              price={menus.price}
              foodtype={menus.foodtype}
              stock={menus.stock}
              extras={menus.extras}
              onEditBtnClick={() => {
                setActivateEdit(true);
                setMenuToEdit(menus);
                setisMakingNewMenu(null);
              }}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default MenuManagementPanel;
