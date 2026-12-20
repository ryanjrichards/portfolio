"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      data-rum-action="checklist_printed"
      className="no-print px-4 py-2 rounded bg-racing-700 text-white text-sm font-medium hover:bg-racing-800 dark:bg-tan-400 dark:text-racing-950 dark:hover:bg-tan-300 transition-colors cursor-pointer"
    >
      Print or save as PDF
    </button>
  );
}
