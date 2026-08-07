"use client";

import { useDesignerStore, useSelectedElement } from "@/store/useDesignerStore";
import { ELEMENT_LABELS } from "@/types";
import { Settings2, X } from "lucide-react";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-500">{label}</label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-sm text-gray-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

function TextInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <input
      className={inputClass}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function NumberInput({
  value,
  onChange,
  min = 0,
  max = 500,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <input
      type="number"
      className={inputClass}
      value={value}
      min={min}
      max={max}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}

function ColorInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="color"
        value={value.startsWith("#") ? value : "#000000"}
        onChange={(e) => onChange(e.target.value)}
        className="h-8 w-9 shrink-0 cursor-pointer rounded-md border border-gray-200 bg-white p-0.5"
      />
      <input
        className={inputClass}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function SelectInput({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      className={inputClass}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function PropertyPanel() {
  const selected = useSelectedElement();
  const updateElement = useDesignerStore((s) => s.updateElement);
  const selectElement = useDesignerStore((s) => s.selectElement);

  if (!selected) {
    return (
      <aside className="flex h-full w-80 shrink-0 flex-col border-l border-gray-200 bg-white">
        <div className="flex items-center gap-2 border-b border-gray-100 px-4 py-3.5">
          <Settings2 className="h-4 w-4 text-gray-400" />
          <span className="text-sm font-semibold text-gray-700">Properties</span>
        </div>
        <div className="flex flex-1 items-center justify-center px-6 text-center text-sm text-gray-400">
          Select an element on the canvas to edit its properties.
        </div>
      </aside>
    );
  }

  const props = selected.props;
  const set = (patch: Record<string, any>) => updateElement(selected.id, patch);

  return (
    <aside className="flex h-full w-80 shrink-0 flex-col border-l border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3.5">
        <div className="flex items-center gap-2">
          <Settings2 className="h-4 w-4 text-blue-600" />
          <span className="text-sm font-semibold text-gray-700">
            {ELEMENT_LABELS[selected.type]}
          </span>
        </div>
        <button
          onClick={() => selectElement(null)}
          type="button"
          className="text-gray-400 hover:text-gray-600"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex flex-col gap-4">
          {selected.type === "text" && (
            <>
              <Field label="Content">
                <textarea
                  className={inputClass}
                  rows={3}
                  value={props.content}
                  onChange={(e) => set({ content: e.target.value })}
                />
              </Field>
              <Field label="Font size (px)">
                <NumberInput value={props.fontSize} onChange={(v) => set({ fontSize: v })} />
              </Field>
              <Field label="Font weight">
                <SelectInput
                  value={props.fontWeight}
                  onChange={(v) => set({ fontWeight: v })}
                  options={[
                    { value: "normal", label: "Normal" },
                    { value: "medium", label: "Medium" },
                    { value: "600", label: "Semibold" },
                    { value: "bold", label: "Bold" },
                  ]}
                />
              </Field>
              <Field label="Color">
                <ColorInput value={props.color} onChange={(v) => set({ color: v })} />
              </Field>
              <Field label="Alignment">
                <SelectInput
                  value={props.align}
                  onChange={(v) => set({ align: v })}
                  options={[
                    { value: "left", label: "Left" },
                    { value: "center", label: "Center" },
                    { value: "right", label: "Right" },
                  ]}
                />
              </Field>
            </>
          )}

          {selected.type === "heading" && (
            <>
              <Field label="Content">
                <TextInput value={props.content} onChange={(v) => set({ content: v })} />
              </Field>
              <Field label="Level">
                <SelectInput
                  value={props.level}
                  onChange={(v) => set({ level: v })}
                  options={[
                    { value: "h1", label: "H1" },
                    { value: "h2", label: "H2" },
                    { value: "h3", label: "H3" },
                  ]}
                />
              </Field>
              <Field label="Font size (px)">
                <NumberInput value={props.fontSize} onChange={(v) => set({ fontSize: v })} />
              </Field>
              <Field label="Font weight">
                <SelectInput
                  value={props.fontWeight}
                  onChange={(v) => set({ fontWeight: v })}
                  options={[
                    { value: "normal", label: "Normal" },
                    { value: "600", label: "Semibold" },
                    { value: "bold", label: "Bold" },
                  ]}
                />
              </Field>
              <Field label="Color">
                <ColorInput value={props.color} onChange={(v) => set({ color: v })} />
              </Field>
              <Field label="Alignment">
                <SelectInput
                  value={props.align}
                  onChange={(v) => set({ align: v })}
                  options={[
                    { value: "left", label: "Left" },
                    { value: "center", label: "Center" },
                    { value: "right", label: "Right" },
                  ]}
                />
              </Field>
            </>
          )}

          {selected.type === "button" && (
            <>
              <Field label="Text">
                <TextInput value={props.text} onChange={(v) => set({ text: v })} />
              </Field>
              <Field label="Background color">
                <ColorInput
                  value={props.backgroundColor}
                  onChange={(v) => set({ backgroundColor: v })}
                />
              </Field>
              <Field label="Text color">
                <ColorInput value={props.textColor} onChange={(v) => set({ textColor: v })} />
              </Field>
              <Field label="Border radius (px)">
                <NumberInput
                  value={props.borderRadius}
                  onChange={(v) => set({ borderRadius: v })}
                />
              </Field>
              <Field label="Padding (px)">
                <NumberInput value={props.padding} onChange={(v) => set({ padding: v })} />
              </Field>
              <Field label="Alignment">
                <SelectInput
                  value={props.align}
                  onChange={(v) => set({ align: v })}
                  options={[
                    { value: "left", label: "Left" },
                    { value: "center", label: "Center" },
                    { value: "right", label: "Right" },
                  ]}
                />
              </Field>
            </>
          )}

          {selected.type === "image" && (
            <>
              <Field label="Image URL">
                <TextInput value={props.src} onChange={(v) => set({ src: v })} />
              </Field>
              <Field label="Width (%)">
                <NumberInput value={props.width} onChange={(v) => set({ width: v })} max={100} />
              </Field>
              <Field label="Height (px)">
                <NumberInput value={props.height} onChange={(v) => set({ height: v })} max={800} />
              </Field>
              <Field label="Border radius (px)">
                <NumberInput
                  value={props.borderRadius}
                  onChange={(v) => set({ borderRadius: v })}
                />
              </Field>
            </>
          )}

          {selected.type === "divider" && (
            <>
              <Field label="Color">
                <ColorInput value={props.color} onChange={(v) => set({ color: v })} />
              </Field>
              <Field label="Thickness (px)">
                <NumberInput value={props.thickness} onChange={(v) => set({ thickness: v })} max={20} />
              </Field>
            </>
          )}

          {selected.type === "spacer" && (
            <Field label="Height (px)">
              <NumberInput value={props.height} onChange={(v) => set({ height: v })} max={400} />
            </Field>
          )}

          {(selected.type === "container" ||
            selected.type === "section" ||
            selected.type === "twoColumn") && (
            <>
              <Field label="Padding (px)">
                <NumberInput value={props.padding} onChange={(v) => set({ padding: v })} />
              </Field>
              <Field label="Margin (px)">
                <NumberInput value={props.margin} onChange={(v) => set({ margin: v })} />
              </Field>
              <Field label="Background color">
                <ColorInput
                  value={props.backgroundColor}
                  onChange={(v) => set({ backgroundColor: v })}
                />
              </Field>
              {selected.type === "twoColumn" && (
                <Field label="Column gap (px)">
                  <NumberInput value={props.gap} onChange={(v) => set({ gap: v })} />
                </Field>
              )}
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
