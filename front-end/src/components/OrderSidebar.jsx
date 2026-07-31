// Main Imports
import { useState, useEffect } from "react";

// Components
import { AddIcon, RemoveIcon } from "./SVGs";
import ExtrasCheckbox from "./OrderExtrasItemsCheckboxes";

function OrderCard({
  selectedMenu,
  setSelectedMenu,
  onClickAdd,
  onClickRemove,
}) {
  const formatRupiah = (price) => `Rp ${Number(price).toLocaleString("id-ID")}`;

  return (
    <div className="border-1 h-min-0 p-5 mb-5 rounded-2xl border-neutral-300">
      <div className="flex flex-1 justify-between w-full h-min-0 mb-5 ">
        <div className="menuInfo flex flex-col justify-center">
          <span className="font-outfit text-xl">{selectedMenu.name}</span>
          <span className="font-outfit text-md">
            {formatRupiah(selectedMenu.price)}
          </span>
        </div>
        <div className="flex place-items-center">
          <div className="flex items-center gap-2">
            <button
              onClick={onClickRemove}
              className="flex items-center justify-center w-8 h-8 rounded-full text-neutral-600 hover:bg-neutral-300 active:scale-95 transition-all duration-150"
            >
              <RemoveIcon className="w-5 h-5" />
            </button>
            <span className="min-w-8 text-center font-outfit text-base font-semibold text-neutral-800 select-none">
              {selectedMenu.quantity}
            </span>
            <button
              onClick={onClickAdd}
              className="flex items-center justify-center w-8 h-8 rounded-full text-neutral-600 hover:bg-neutral-300 active:scale-95 transition-all duration-150"
            >
              <AddIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      <div className="w-full">
        <ExtrasCheckbox
          menuExtras={selectedMenu.extras}
          menu={selectedMenu}
          setSelectedMenu={setSelectedMenu}
        />
      </div>
    </div>
  );
}

export default OrderCard;
