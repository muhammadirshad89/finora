import type { TemplateId } from "./types";

/** Visual tokens shared by the HTML preview (via CSS classes) and the PDF renderer. */
export interface TemplateTheme {
  font: "sans" | "serif";
  accent: [number, number, number];   // 0-255
  header: "bar" | "plain" | "band" | "centered" | "boxed";
  table: "striped" | "lines" | "filled" | "rules" | "boxed";
  titleCase: "upper" | "normal";
}
export const THEMES: Record<TemplateId, TemplateTheme> = {
  modern:    { font: "sans",  accent: [29, 78, 216],  header: "bar",      table: "striped", titleCase: "upper" },
  minimal:   { font: "sans",  accent: [55, 65, 81],   header: "plain",    table: "lines",   titleCase: "normal" },
  corporate: { font: "sans",  accent: [11, 31, 58],   header: "band",     table: "filled",  titleCase: "upper" },
  elegant:   { font: "serif", accent: [154, 123, 79], header: "centered", table: "rules",   titleCase: "normal" },
  classic:   { font: "sans",  accent: [0, 0, 0],      header: "boxed",    table: "boxed",   titleCase: "upper" },
};
