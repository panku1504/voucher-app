import { useVoucher } from "../context/VoucherContext";
import { useNavigate } from "react-router-dom";

export default function VoucherList() {
  const { vouchers } = useVoucher();
  const navigate = useNavigate();

  const getDebit = (rows) => {
    return rows
      .filter((r) => r.type === "Debit")
      .reduce((sum, r) => sum + Number(r.amount || 0), 0);
  };

  const getCredit = (rows) => {
    return rows
      .filter((r) => r.type === "Credit")
      .reduce((sum, r) => sum + Number(r.amount || 0), 0);
  };

  return (
    <div>
      <h2>Voucher List</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Narration</th>
            <th>Total Debit</th>
            <th>Total Credit</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {vouchers.map((v) => (
            <tr key={v.id}>

              {/* DATE */}
              <td>
                {v.rows.map((r, i) => (
                  <div key={i}>{r.date || "N/A"}</div>
                ))}
              </td>

              <td>{v.meta?.type || "Payment"}</td>

              <td>
                {v.rows.map((r, i) => (
                  <div key={i}>{r.narration}</div>
                ))}
              </td>

              <td>{getDebit(v.rows)}</td>
              <td>{getCredit(v.rows)}</td>

              <td>
                <button onClick={() => navigate(`/edit/${v.id}`)}>
                  Edit
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}