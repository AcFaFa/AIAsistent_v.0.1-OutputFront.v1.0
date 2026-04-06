import React, { useEffect, useState } from "react";
import { crudApi } from "../service/crudApi";
import FormCrud from "./FormCrud";

const TableCrud = ({ theme, config = {} }) => {
  if (!theme) return null;

  const { layout = "cards", align = "left", title = "Dynamic CRUD" } = config;

  const [models, setModels] = useState([]);
  const [selected, setSelected] = useState(null);
  const [data, setData] = useState([]);
const [editRow, setEditRow] = useState(null);

  // --- fetch model metadata ---
  useEffect(() => {
    crudApi.getModels().then((res) => {
        if (Array.isArray(res)) {
        // urutkan alphabetically berdasarkan model
        const sortedModels = res.sort((a, b) => a.model.localeCompare(b.model));
        setModels(sortedModels);
        } else {
        setModels([]);
        }
    });
    }, []);
    
// --- auto-load data ketika user memilih model ---
useEffect(() => {
  if (selected) {
    loadData(selected.model); // panggil API untuk model yang dipilih
  }
}, [selected]); // dependency: selected berubah → loadData jalan


  // --- load data dari API ---
  const loadData = async (model) => {
    try {
        const data = await crudApi.getAll(model); // d pasti array
        console.log("[TableCrud]123123:", data);
        setData(data);
    } catch (err) {
        console.error("[TableCrud] Load data error:", err);
        setData([]); 
    }
};

  const deleteRow = async (id) => {
  try {
    await crudApi.remove(selected.model, id);
    // hapus row dari state secara lokal supaya langsung hilang
    setData((prev) => prev.filter((row) => row.id !== id));
  } catch (err) {
    console.error("[TableCrud] Delete row error:", err);
  }
};

  const cardStyle =
    layout === "cards"
      ? { backgroundColor: theme.colors.card_bg, color: theme.colors.card_text }
      : {};

  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <section className="space-y-6">
      {/* TITLE */}
      <h2
        className={`text-2xl font-bold ${alignClass}`}
        style={{ color: theme.colors.primary, fontFamily: theme.font.heading }}
      >
        {title}
      </h2>

      {/* SELECT MODEL */}
      <select
        className="border rounded px-3 py-2"
        style={{
          backgroundColor: theme.colors.card_bg,
          color: theme.colors.card_text,
          borderColor: theme.colors.primary,
        }}
        onChange={(e) =>
          setSelected(models.find((m) => m.model === e.target.value))
        }
      >
        <option value="">Select model</option>
        {models.map((m) => (
          <option
            key={m.model}
            value={m.model}
            style={{
              backgroundColor: theme.colors.card_bg,
              color: theme.colors.card_text,
            }}
          >
            {m.model}
          </option>
        ))}
      </select>

      {selected && (
        <>
          {/* FORM */}
          <FormCrud
            model={selected.model}
            fields={selected.fields}
            theme={theme}
            config={config}
            onSuccess={() => loadData(selected.model)}
            editRow={editRow} // pass data yang mau diedit
            onEditComplete={() => setEditRow(null)} // reset setelah edit selesai
          />

          {/* TABLE */}
          <div className="p-6 rounded-xl overflow-x-auto" style={cardStyle}>
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {selected.fields.map((f) => (
                    <th key={f.name} className="border p-2">
                      {f.name}
                    </th>
                  ))}
                  <th className="border p-2">Action</th>
                </tr>
              </thead>
              <tbody>
          {(data ?? []).map((row, i) => (
            <tr key={i}>
              {selected.fields.map((f) => (
                <td key={f.name} className="border p-2">
                  {row[f.name]}
                </td>
              ))}
              <td className="border p-2 flex gap-2">
                <button
                  onClick={() => setEditRow(row)} // set data untuk diedit
                  className="px-3 py-1 rounded"
                  style={{ backgroundColor: "#FFA500", color: "#fff" }} // oranye untuk edit
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteRow(row.id)}
                  className="px-3 py-1 rounded"
                  style={{ backgroundColor: theme.colors.primary, color: "#fff" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan={selected.fields.length + 1} className="border p-2 text-center">
                No data available
              </td>
            </tr>
          )}
        </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
};

export default TableCrud;