import VoucherForm from "../components/VoucherForm";
import { useVoucher } from "../context/VoucherContext";
import { useNavigate } from "react-router-dom";

export default function CreateVoucher() {
  const { addVoucher } = useVoucher();
  const navigate = useNavigate();

  const handleSubmit = (rows) => {
    addVoucher({ rows });
    navigate("/vouchers");
  };

  return (
    <div>
      <VoucherForm onSubmit={handleSubmit} />
    </div>
  );
}