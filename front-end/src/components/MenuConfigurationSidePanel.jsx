// Main Imports
import { useState, useEffect } from "react";
import makeOrEditMenu from "../api/makeOrEditMenu";

// Components
import { CloseBtn, AddIcon, RemoveIcon } from "./SVGs";

function MenuConfigurationSidePanel({
  checkActive,
  onCloseBtn,
  makeNewMenu,
  menuToEdit,
}) {
  const [foodId, setFoodId] = useState("");
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [price, setPrice] = useState(0);
  const [foodtype, setFoodType] = useState("");
  const [extras, setExtras] = useState([]);
  const [stock, setStock] = useState(0);

  useEffect(() => {
    setFoodId(menuToEdit.id ?? "");
    setName(menuToEdit.name ?? "");
    setPrice(menuToEdit.price ?? 0);
    setFoodType(menuToEdit.foodtype ?? "");
    setExtras(menuToEdit.extras ?? []);
    setStock(menuToEdit.stock ?? 0);
  }, [menuToEdit]);

  const increaseStock = () => {
    setStock((prev) => prev + 1);
  };

  const decreaseStock = () => {
    setStock((prev) => Math.max(0, prev - 1));
  };

  const handleSubmit = async () => {
    const finalResult = {
      id: foodId,
      name: name,
      price: price,
      foodtype: foodtype,
      stock: stock,
      extras: extras,
    };

    try {
      const response = await makeOrEditMenu(finalResult);

      console.log("Success : ", response);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      className={
        checkActive ? "absolute inset-0 flex h-full" : "hidden absolute inset-0"
      }
    >
      <div className="w-200 bg-black/40"></div>

      <div className="flex flex-1 flex-col overflow-hidden bg-white">
        <div className="flex items-center justify-between w-full h-24 px-8 border-b border-neutral-300">
          <div>
            <h2 className="font-outfit text-lg font-light text-neutral-600">
              {makeNewMenu ? "NEW MENU" : "EDIT MENU"}
            </h2>
            <h1 className="font-outfit text-xl">
              {menuToEdit !== {} ? menuToEdit.name : "Make a New Menu"}
            </h1>
          </div>

          <button
            type="button"
            onClick={onCloseBtn}
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-neutral-100 transition group"
          >
            <CloseBtn className="w-8 h-8 text-neutral-500 group-hover:text-neutral-800 transition" />
          </button>
        </div>

        <div className="flex-1 px-8 py-3 overflow-y-auto">
          <h2 className="font-outfit text-md font-medium text-neutral-500">
            Menu Information | Required
          </h2>

          <form id="menuForm" className="my-4">
            <div>
              <h3 className="mb-1 font-outfit text-sm font-light">Nama Menu</h3>
              <input
                type="text"
                placeholder="Contoh: Nasi Goreng Spesial"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full h-12 px-4 rounded-2xl border border-slate-300 bg-slate-100 text-slate-800 placeholder:text-slate-500 outline-none transition focus:bg-white focus:border-gray-500"
              />
            </div>

            <div className="flex my-4 gap-4">
              <div>
                <h3 className="mb-1 font-outfit text-sm font-light">
                  Kategori
                </h3>
                <select
                  required
                  value={foodtype}
                  onChange={(e) => setFoodType(e.target.value)}
                  className="w-full h-12 px-4 rounded-2xl border border-[#C9D6E5] bg-[#EEF4FB] outline-none focus:border-[#4A8FE7]"
                >
                  <option value="">Select Category</option>
                  <option value="Main Dish">Main Dish</option>
                  <option value="Snacks">Snacks</option>
                  <option value="Desserts">Desserts</option>
                  <option value="Drinks">Drinks</option>
                </select>
              </div>

              <div className="flex-1">
                <h3 className="mb-1 font-outfit text-sm font-light">
                  Harga (Rp)
                </h3>
                <input
                  type="text"
                  placeholder="e.g 35000"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                  className="w-full h-12 px-4 rounded-2xl border border-slate-300 bg-slate-100 text-slate-800 placeholder:text-slate-500 outline-none transition focus:bg-white focus:border-gray-500"
                />
              </div>
            </div>

            <div className="my-4">
              <h3 className="mb-1 font-outfit text-sm font-light">Stock</h3>

              <div className="flex items-center justify-between w-full h-12 px-4 rounded-2xl border border-slate-300 bg-slate-100">
                <button
                  type="button"
                  onClick={decreaseStock}
                  className="flex items-center justify-center w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 transition"
                >
                  <RemoveIcon className="w-4 h-4 text-white" />
                </button>

                <span className="font-outfit text-lg font-medium">{stock}</span>

                <button
                  type="button"
                  onClick={increaseStock}
                  className="flex items-center justify-center w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 transition"
                >
                  <AddIcon className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
            <div className="flex my-4 justify-between">
              <h2 className="font-outfit text-md font-medium text-neutral-500">
                Extras | Optional
              </h2>
              <div
                className="flex place-items-center hover:border-b-1 hover:border-b-blue-950 cursor-pointer"
                onClick={() =>
                  setExtras([
                    ...extras,
                    {
                      id: "",
                      title: "",
                      food_id: foodId,
                      extrasType: "",
                      items: [{ id: "", label: "", price: 0 }],
                    },
                  ])
                }
              >
                <AddIcon className="w-4 h-4 text-blue-950" />
                <span className="font-outfit text-md mx-1 text-blue-950 font-light">
                  Add Extras
                </span>
              </div>
            </div>
            {extras.map((extras_items, i) => {
              return (
                <div className="mb-5">
                  <div className="flex place-items-center justify-between w-full h-12 px-4 rounded-t-lg border-1 border-slate-300 bg-slate-100 ">
                    <input
                      type="text"
                      placeholder="Extras Group Name"
                      value={extras_items.title}
                      onChange={(e) =>
                        setExtras((prev) =>
                          prev.map((extra, index) =>
                            index === i
                              ? {
                                  ...extra,
                                  title: e.target.value,
                                }
                              : extra,
                          ),
                        )
                      }
                      className="w-55 h-8 px-2 bg-white rounded-xl border-1 border-slate-400"
                    />
                    <select
                      required
                      value={extras_items.extrasType}
                      onChange={(e) =>
                        setExtras((prev) =>
                          prev.map((extra, index) =>
                            index === i
                              ? {
                                  ...extra,
                                  extrasType: e.target.value,
                                }
                              : extra,
                          ),
                        )
                      }
                      className="h-8 px-4 rounded-xl border border-slate-400 bg-white outline-none focus:border-[#4A8FE7] text-sm font-light text-neutral-800"
                    >
                      <option value="Single Choice">Single Choice</option>
                      <option value="Multiple Choices">Multiple Choices</option>
                    </select>
                    <div
                      onClick={() =>
                        setExtras((prev) =>
                          prev.filter((extras_items, index) => index !== i),
                        )
                      }
                    >
                      <CloseBtn className="w-3 h-3 text-neutral-500 hover:text-red-800 transition" />
                    </div>
                  </div>
                  {extras_items.items.map((item, j) => (
                    <div className="flex items-center justify-between w-full h-14 px-4 border-x border-b border-slate-300 bg-white">
                      <input
                        type="text"
                        value={item.label}
                        onChange={(e) =>
                          setExtras((prev) =>
                            prev.map((extra, extraIndex) =>
                              extraIndex === i
                                ? {
                                    ...extra,
                                    items: extra.items.map(
                                      (option, optionIndex) =>
                                        optionIndex === j
                                          ? {
                                              ...option,
                                              label: e.target.value,
                                            }
                                          : option,
                                    ),
                                  }
                                : extra,
                            ),
                          )
                        }
                        className="w-64 h-10 px-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-700 placeholder:text-slate-400 outline-none transition-colors focus:border-slate-500"
                      />

                      <div className="flex items-center overflow-hidden rounded-xl border border-slate-300 bg-white transition-colors focus-within:border-slate-500">
                        <span className="flex items-center h-10 px-3 bg-slate-100 border-r border-slate-300 text-sm font-medium text-slate-500">
                          Rp
                        </span>

                        <input
                          type="number"
                          value={item.price}
                          onChange={(e) =>
                            setExtras((prev) =>
                              prev.map((extra, extraIndex) =>
                                extraIndex === i
                                  ? {
                                      ...extra,
                                      items: extra.items.map(
                                        (option, optionIndex) =>
                                          optionIndex === j
                                            ? {
                                                ...option,
                                                price: Number(e.target.value),
                                              }
                                            : option,
                                      ),
                                    }
                                  : extra,
                              ),
                            )
                          }
                          className="w-36 h-10 px-3 bg-white text-right text-sm text-slate-700 outline-none"
                        />
                      </div>
                    </div>
                  ))}
                  <div
                    className="flex place-items-center w-full h-12 px-4 rounded-b-lg border-1 border-slate-300 bg-slate-100 group hover:bg-slate-200 cursor-pointer"
                    onClick={() =>
                      setExtras((prev) =>
                        prev.map((extra, index) =>
                          index === i
                            ? {
                                ...extra,
                                items: [
                                  ...extra.items,
                                  { id: "", label: "", price: 0 },
                                ],
                              }
                            : extra,
                        ),
                      )
                    }
                  >
                    <AddIcon className="w-5 h-5 text-blue-950" />
                    <span className="font-outfit text-md mx-2 text-blue-950 font-light pointer-default">
                      Add Options
                    </span>
                  </div>
                </div>
              );
            })}
          </form>
        </div>

        <div className="flex w-full h-24 p-5 border-t border-neutral-300">
          <button
            onClick={() => {
              handleSubmit();
              setTimeout(() => {
                window.location.reload();
              }, 2000);
            }}
            className="w-full h-full rounded-full bg-zinc-900 text-white font-outfit font-light text-xl hover:bg-zinc-800 hover:text-neutral-200 transition"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

export default MenuConfigurationSidePanel;
