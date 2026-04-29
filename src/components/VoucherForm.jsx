import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./voucher.css";

export default function VoucherForm({ onSubmit, initialData = [] }) {
  const navigate = useNavigate();

  const [rows, setRows] = useState([
    {
      date: "",
      account: "",
      narration: "On Account",
      amount: "",
      tds: "No",
      type: "Debit",
    },
  ]);

  useEffect(() => {
    if (initialData?.length) {
      setRows(initialData);
    }
  }, [initialData]);

  const handleChange = (i, field, value) => {
    const updated = [...rows];
    updated[i][field] = value;
    setRows(updated);
  };

  const addRow = () => {
    setRows([
      ...rows,
      {
        date: "",
        account: "",
        narration: "",
        amount: "",
        tds: "No",
        type: "Debit",
      },
    ]);
  };

  const removeRow = (i) => {
    setRows(rows.filter((_, index) => index !== i));
  };

  return (
    <div className="voucher-container">

      {/* HEADER */}
      <div className="voucher-header">
        <button onClick={() => navigate("/vouchers")}>Show All</button>
        <button onClick={addRow}>Add Row</button>
        <button onClick={() => navigate("/")}>Create Account</button>

        <h3>Voucher Entry</h3>

        <button onClick={() => onSubmit(rows)}>Save</button>
      </div>

      {/* TABLE */}
      <table className="voucher-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Account</th>
            <th>Narration</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>

              {/* DATE */}
              <td>
                <input
                  type="date"
                  value={row.date}
                  onChange={(e) =>
                    handleChange(i, "date", e.target.value)
                  }
                />
              </td>

              <td>
                <input
                  value={row.account}
                  onChange={(e) =>
                    handleChange(i, "account", e.target.value)
                  }
                />
              </td>

              <td>
                <input
                  value={row.narration}
                  onChange={(e) =>
                    handleChange(i, "narration", e.target.value)
                  }
                />
              </td>

              <td>
                <input
                  value={row.amount}
                  onChange={(e) =>
                    handleChange(i, "amount", e.target.value)
                  }
                />
              </td>

              <td>
                <select
                  value={row.type}
                  onChange={(e) =>
                    handleChange(i, "type", e.target.value)
                  }
                >
                  <option>Debit</option>
                  <option>Credit</option>
                </select>
              </td>

              <td>
                <button onClick={addRow}>+</button>
                <button onClick={() => removeRow(i)}>X</button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}