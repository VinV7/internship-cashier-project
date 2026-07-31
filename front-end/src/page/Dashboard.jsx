// Main Imports
import { useState, useEffect } from "react";
import getMenus from "../api/getMenu";

// Components
import SidebarButton from "../components/SidebarButton";
import { Cutleries, ShoppingCart, HistoryIcon } from "../components/SVGs";

// Panels
import OrderPanel from "./panel/Order";
import MenuManagementPanel from "./panel/OrderManagement";
import OrderHistoryPanel from "./panel/OrderHistory";

function Dashboard() {
  const [activePanel, setActivePanel] = useState("order");
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    try {
      async function loadData() {
        const data = await getMenus();
        setMenus(data);
        console.log(data)
      }
      
      loadData();
    } catch (err) {
      console.error(err);
    }
  }, []);

  return (
    <main className="flex h-screen">
      <div className="sidebar w-2xs min-w-2xs h-screen min-h-screen bg-zinc-900 border-r border-neutral-800">
        <div className="text-logo w-full h-42 text-center py-9 border-b border-neutral-800">
          <p className="font-garamond text-5xl text-white">MamaSuka</p>
          <p className="font-garamond text-4xl text-yellow-500">.Co</p>
          <p className="font-garamond font-thin text-sm text-neutral-500">
            Authentic Indonesian Food Since 1945
          </p>
        </div>
        <div className="w-full px-5 py-2">
          <SidebarButton
            svgLogo={<Cutleries className="w-5 h-5 text-white" />}
            btnName="Orders"
            active={activePanel === "order"}
            onClick={() => setActivePanel("order")}
          />
          <SidebarButton
            svgLogo={<ShoppingCart className="w-5 h-5" />}
            btnName="Menu Management"
            active={activePanel === "menuManagement"}
            onClick={() => setActivePanel("menuManagement")}
          />
          <SidebarButton 
            svgLogo={<HistoryIcon className="w-5 h-5"/>}
            btnName="Order History"
            active={activePanel === "orderHitory"}
            onClick={() => setActivePanel("orderHistory")}
          />
        </div>
      </div>
      <div className={activePanel === "order" ? "flex flex-1 flex-col min-h-0" : "hidden"}>
        <OrderPanel menus={menus}/>
      </div>
      <div className={activePanel === "menuManagement" ? "flex flex-1 flex-col min-h-0" : "hidden"}>
        <MenuManagementPanel menus={menus}/>
      </div>
      <div className={activePanel === "orderHistory" ? "flex flex-1 flex-col min-h-0" : "hidden"}> 
        <OrderHistoryPanel/>
      </div>
    </main>
  );
}

export default Dashboard;
