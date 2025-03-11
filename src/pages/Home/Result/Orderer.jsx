import React, { useState } from "react";
import { order } from "../../../data/constants";
import { ArrowDownUp } from "lucide-react";

const Orderer = ({ setSearchParams, searchParams }) => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button onClick={() => setShowModal(true)}>
        <ArrowDownUp size={20} />
      </button>
      {showModal ? (
        <form
          className="absolute p-4 bg-white top-[50%] left-[50%]"
          onSubmit={(e) => {
            e.preventDefault();
            setSearchParams({
              ...searchParams,
              order: selectedOrder.col,
              asc: selectedOrder.asc.toString(),
            });
            setShowModal(false);
            return;
          }}
        >
          {order.map((order) => {
            return (
              <div key={order.name} className=" p-2">
                <label htmlFor={order.name} className="gap-2 flex items-center">
                  <span className="medium-text text-center">{order.name}</span>
                  <input
                    className=" hover:cursor-pointer  scale-100"
                    type="radio"
                    name="order"
                    value={order.col}
                    selected={order == selectedOrder}
                    onChange={() => setSelectedOrder(order)}
                    required
                  />
                </label>
              </div>
            );
          })}
          <button type="submit" className=" text-blue-600">
            OK
          </button>
        </form>
      ) : null}
    </>
  );
};

export default Orderer;
