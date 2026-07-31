// Main Imports
import { useState } from "react";
import deleteMenu from "../api/deleteMenu";

// Components
import MenuExtrasSection from "./MenuExtrasSection";

function ManageMenuCard({
  id,
  name,
  price,
  foodtype,
  stock,
  extras,
  onEditBtnClick,
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const formatRupiah = (value) => {
    return `Rp ${value.toLocaleString("id-ID")}`;
  };

  return (
    <div className="flex flex-col w-full mb-5 bg-white rounded-xl border border-neutral-200">
      <div className="menuNameContainer flex w-full h-20 px-2 border-b-1 border-neutral-300">
        <div className="flex flex-col justify-center w-124 h-full border-r-1 border-neutral-300 px-2">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="font-outfit text-2xl">{name}</h1>

            <span className="px-2 py-0.5 text-xs font-medium text-purple-600 bg-purple-50 rounded-full">
              {foodtype}
            </span>

            {stock === 0 && (
              <span className="px-2 py-0.5 text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-full">
                Menu Unavailable
              </span>
            )}
          </div>
          <h2 className="font-outfit text-lg">{formatRupiah(price)}</h2>
        </div>
        <div className="flex-1 flex px-2 justify-between items-center">
          <div className="stock flex flex-col justify-center w-18 h-full text-center ">
            <h1 className="text-md font-medium">Stock</h1>
            <h2 className="text-xl">{stock}</h2>
          </div>
          <div className="flex gap-2">
            <button
              className="px-4 py-2 text-sm font-medium border border-neutral-300 rounded-full hover:bg-neutral-300 transition cursor-pointer"
              onClick={onEditBtnClick}
            >
              Edit
            </button>
            <button
              onClick={() => {
                if (confirmDelete) {
                  deleteMenu(id);

                  setTimeout(() => {
                    window.location.reload();
                  }, 2000);
                } else {
                  setConfirmDelete(true);
                }
              }}
              className={
                confirmDelete === true
                  ? "px-4 py-2 text-sm font-medium text-white rounded-full bg-red-500 hover:bg-red-800 hover:text-white transition cursor-pointer"
                  : "px-4 py-2 text-sm font-medium text-rose-500 border border-rose-200 rounded-full hover:bg-red-500 hover:text-white transition cursor-pointer"
              }
            >
              {confirmDelete === true ? "Confirm Delete?" : "Delete"}
            </button>
          </div>
        </div>
      </div>

      {extras ? (
        <div className="flex w-full px-4 py-4 gap-10">
          {extras.map((extra) => (
            <MenuExtrasSection
              key={extra.title}
              title={extra.title}
              extrasType={extra.extrasType}
              items={extra.items}
            />
          ))}
        </div>
      ) : (
        ""
      )}
    </div>
  );
}

export default ManageMenuCard;
