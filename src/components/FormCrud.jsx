import React, { useState, useEffect } from "react";
import { crudApi } from "../service/crudApi";

const FormCrud = ({ model, fields, theme, config = {}, onSuccess, editRow, onEditComplete }) => {
  if (!theme) return null;

  const { layout = "cards", align = "left" } = config;

  const [form, setForm] = useState({});

  // reset form saat model berganti
  useEffect(() => {
    setForm({});
  }, [model]);

  // patch form saat editRow berubah
  useEffect(() => {
    if (editRow) {
      setForm(editRow);
    } else {
      setForm({});
    }
  }, [editRow]);

  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const addData = async () => {
    try {
      await crudApi.create(model, form);
      onSuccess?.();
      setForm({});
      onEditComplete?.(); // pastikan editRow di parent direset
    } catch (err) {
      console.error("[FormCrud] Add error:", err);
    }
  };

  const updateData = async () => {
    if (!editRow?.id) return;
    try {
      await crudApi.update(model, editRow.id, form);
      onSuccess?.();
      setForm({});
      onEditComplete?.(); // reset editRow di parent
    } catch (err) {
      console.error("[FormCrud] Update error:", err);
    }
  };

  const inputType = (type) => {
    if (!type) return "text";
    if (type.includes("Long") || type.includes("Integer")) return "number";
    if (type.includes("Date")) return "datetime-local";
    return "text";
  };

  const alignClass = align === "center" ? "text-center" : "text-left";

  const cardStyle =
    layout === "cards"
      ? { backgroundColor: theme.colors.card_bg, color: theme.colors.card_text }
      : {};

  return (
    <div className="p-6 rounded-xl space-y-4" style={cardStyle}>
      <h3
        className={`text-xl font-semibold mb-4 ${alignClass}`}
        style={{ color: theme.colors.primary, fontFamily: theme.font.heading }}
      >
        {model} Form
      </h3>

      {fields?.map((f) => (
        <div key={f.name} className="flex flex-col gap-1">
          <label style={{ color: theme.colors.card_text }}>{f.name}</label>
          <input
            className="border rounded px-3 py-2"
            type={inputType(f.type)}
            value={form[f.name] || ""}
            onChange={(e) => handleChange(f.name, e.target.value)}
            style={{
              backgroundColor: theme.colors.input_bg || "#fff",
              color: theme.colors.input_text || "#000",
              borderColor: theme.colors.primary,
            }}
          />
        </div>
      ))}

      <div className="flex gap-2">
        {/* Tombol Add */}
        <button
          type="button"
          className="px-4 py-2 rounded"
          style={{ backgroundColor: "#28a745", color: "#fff" }}
          onClick={addData}
        >
          Add
        </button>

        {/* Tombol Update/Edit hanya muncul jika ada editRow */}
        {editRow?.id && (
          <button
            type="button"
            className="px-4 py-2 rounded"
            style={{ backgroundColor: "#FFA500", color: "#fff" }}
            onClick={updateData}
          >
            Update
          </button>
        )}
      </div>
    </div>
  );
};

export default FormCrud;