import { useParams, useNavigate } from "react-router-dom";
import { useVoucher } from "../context/VoucherContext";
import VoucherForm from "../components/VoucherForm";

export default function EditVoucher() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { vouchers, updateVoucher } = useVoucher();

  const voucher = vouchers.find(v => v.id === Number(id));

  if (!voucher) return <p>Voucher not found</p>;

  const handleSubmit = (rows) => {
    updateVoucher(voucher.id, { rows });
    navigate("/vouchers");
  };

  return (
    <div>
      <h2>Edit Voucher</h2>
      <VoucherForm initialData={voucher.rows} onSubmit={handleSubmit} />
    </div>
  );
}