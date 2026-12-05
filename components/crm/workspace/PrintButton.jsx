"use client";
export default function PrintButton() {
  return (
    <button className="cw-primary" onClick={() => window.print()}>
      Print / save as PDF
    </button>
  );
}
