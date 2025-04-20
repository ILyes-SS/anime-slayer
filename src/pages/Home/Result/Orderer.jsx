import React, { useState, useEffect } from "react";
import { order } from "../../../data/constants";
import { ArrowDownUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const Orderer = ({ setSearchParams, searchParams }) => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const currentOrder = order.find(
      (o) =>
        o.col === searchParams.get("order") &&
        o.asc === (searchParams.get("asc") === "true")
    );
    setSelectedOrder(currentOrder);
  }, [searchParams]);

  return (
    <>
      <button onClick={() => setShowModal(true)}>
        <ArrowDownUp
          className="hover:cursor-pointer"
          size={18}
          color="#6B7280"
        />
      </button>
      <AnimatePresence>
        {showModal ? (
          <>
            {/* Overlay */}
            <div
              className="fixed inset-0 bg-black opacity-50 backdrop-blur-sm z-40"
              onClick={() => setShowModal(false)} // Close modal when clicking outside
            ></div>

            {/* Modal */}
            <motion.form
              initial={{ x: "80dvw" }}
              animate={{ x: 0 }}
              exit={{ x: "80dvw" }}
              transition={{ type: "spring", duration: 0.5 }}
              className="z-50 fixed min-w-[200px] p-4 bg-[#262E39] top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2"
              onSubmit={(e) => {
                e.preventDefault();
                setSearchParams((prevParams) => {
                  const newParams = new URLSearchParams(prevParams);
                  newParams.set("order", selectedOrder.col);
                  newParams.set("asc", selectedOrder.asc.toString());
                  return newParams;
                });
                setShowModal(false);
                return;
              }}
            >
              {order.map((order) => {
                return (
                  <div key={order.name} className=" p-2">
                    <label
                      htmlFor={order.name}
                      className="gap-2 flex items-center"
                    >
                      <span className="medium-text text-center">
                        {order.name}
                      </span>
                      <input
                        className=" hover:cursor-pointer  scale-100"
                        type="radio"
                        name="order"
                        value={order.col}
                        checked={
                          selectedOrder &&
                          order.col === selectedOrder.col &&
                          order.asc === selectedOrder.asc
                        }
                        onChange={() => setSelectedOrder(order)}
                        required
                      />
                    </label>
                  </div>
                );
              })}
              <button
                className="hover:cursor-pointer text-blue-400"
                onClick={() => {
                  setSearchParams((prevParams) => {
                    const newParams = new URLSearchParams(prevParams);
                    newParams.delete("asc");
                    newParams.delete("order");
                    return newParams;
                  });
                  setShowModal(false);
                  return;
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="hover:cursor-pointer ml-5 text-blue-400"
              >
                OK
              </button>
            </motion.form>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
};

export default Orderer;
