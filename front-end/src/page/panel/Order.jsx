// Main Imports
import { useState, useEffect } from "react";
import calculateOrder from "../../utils/calculateOrder";
import orderMenu from "../../api/orderMenu";

// Components
import MenuTypeButton from "../../components/MenuTypeButton";
import MenuCard from "../../components/OrderPanelMenuCard";
import OrderCard from "../../components/OrderSidebar";

function OrderPanel({ menus }) {
  const [menu, setMenu] = useState([]);
  const [activeBtn, setActiveBtn] = useState("all");
  const [panelOpen, setPanelOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState([]);
  const [total, setTotal] = useState(0);
  const [clickPay, setClickPay] = useState(false);
  const [result, setResult] = useState([]);

  useEffect(() => {
    setMenu(menus ?? []);
    console.log(menu);
  }, [menus]);

  useEffect(() => {
    console.log(selectedMenu);
  }, [selectedMenu]);

  useEffect(() => {
    let response = calculateOrder(selectedMenu);
    setResult(response['selected_menu']);
    setTotal(response["total"]);
  }, [selectedMenu]);

  useEffect(() => {
    const hasSelectedMenu = selectedMenu.some((item) => item.quantity > 0);

    setPanelOpen(hasSelectedMenu);
  }, [selectedMenu]);

  const formatRupiah = (price) => `Rp ${Number(price).toLocaleString("id-ID")}`;

  const filteredMenus =
    activeBtn === "all"
      ? menu
      : menu.filter((m) => m.foodtype.toLowerCase() === activeBtn);

  return (
    <div className="flex flex-col flex-1 w-full min-h-0 bg-slate-700">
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
      <div className="flex flex-1 min-h-0 bg-white">
        <div className="flex-1 grid grid-cols-3 gap-4 p-5 min-h-0 overflow-y-auto">
          {filteredMenus.map((menu) => (
            <MenuCard
              key={menu.id}
              menu={menu}
              onClick={() => {
                setPanelOpen(true);

                setSelectedMenu((prev) => {
                  const existing = prev.find((item) => item.id === menu.id);

                  if (existing) {
                    return prev.map((item) =>
                      item.id === menu.id
                        ? {
                            ...item,
                            quantity: item.quantity + 1,
                          }
                        : item,
                    );
                  }

                  return [
                    ...prev,
                    {
                      ...menu,
                      quantity: 1,
                      selectedExtras: {},
                    },
                  ];
                });
              }}
            />
          ))}
        </div>
        <div
          className={`
            overflow-hidden
            transition-all duration-300 ease-in-out
            ${panelOpen ? "w-120" : "w-0"}`}
        >
          <div
            className={`
                flex flex-col h-full bg-neutral-100 border-l border-neutral-300
                transition-transform duration-300 ease-in-out h-min-0 overflow-y-auto
                ${panelOpen ? "translate-x-0" : "translate-x-full"}`}
          >
            <div className="flex-1 overflow-y-auto p-5">
              {selectedMenu.map((menu) =>
                menu.quantity !== 0 ? (
                  <OrderCard
                    key={menu.id}
                    selectedMenu={menu}
                    setSelectedMenu={setSelectedMenu}
                    onClickAdd={() => {
                      setSelectedMenu((prev) =>
                        prev.map((item) =>
                          item.id === menu.id
                            ? {
                                ...item,
                                quantity: Math.min(
                                  menu.stock,
                                  item.quantity + 1,
                                ),
                              }
                            : item,
                        ),
                      );
                    }}
                    onClickRemove={() => {
                      setSelectedMenu((prev) =>
                        prev.map((item) =>
                          item.id === menu.id
                            ? {
                                ...item,
                                quantity: Math.max(0, item.quantity - 1),
                              }
                            : item,
                        ),
                      );
                    }}
                  />
                ) : null,
              )}
            </div>
            <div className="h-46 border-t border-neutral-300 bg-white p-5 flex flex-col justify-between">
              <div className="flex flex-col mb-2">
                <span className="text-sm font-medium text-neutral-500">
                  Total (+10% Tax)
                </span>

                <span className="text-sm font-bold text-neutral-900">
                  {formatRupiah(total)}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  className={`w-full h-12 rounded-xl text-lg font-semibold transition-all duration-200 ${
                    clickPay
                      ? "bg-green-500 text-white"
                      : "bg-yellow-500 hover:bg-yellow-600 active:scale-[0.98] text-white cursor-pointer"
                  }`}
                  onClick={() => {
                    setClickPay(true);
                    console.log(result);
                    orderMenu(result);
                    setTimeout(() => {
                      setClickPay(false);
                      setSelectedMenu([]);
                      window.location.reload();
                    }, 2000);
                  }}
                >
                  {clickPay ? "✓ Order Paid" : "Confirm Payment"}
                </button>

                <button
                  onClick={() => {
                    setSelectedMenu([]);
                    setPanelOpen(false);
                    setClickPay(false);
                  }}
                  className="w-full h-12 rounded-xl border border-neutral-300 text-neutral-700 font-medium hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default OrderPanel;
