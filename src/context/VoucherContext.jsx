import { createContext, useContext, useState } from "react";

const VoucherContext = createContext();

export const VoucherProvider = ({ children }) => {
  const [vouchers, setVouchers] = useState([]);

  const addVoucher = (voucher) => {
    setVouchers([...vouchers, { ...voucher, id: Date.now() }]);
  };

  const updateVoucher = (id, updated) => {
    setVouchers(vouchers.map(v => v.id === id ? { ...v, ...updated } : v));
  };

  const deleteVoucher = (id) => {
    setVouchers(vouchers.filter(v => v.id !== id));
  };

  return (
    <VoucherContext.Provider value={{ vouchers, addVoucher, updateVoucher, deleteVoucher }}>
      {children}
    </VoucherContext.Provider>
  );
};

export const useVoucher = () => useContext(VoucherContext);