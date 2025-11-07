import { useEffect, useState } from "react";
import { EMPTY_TEMPLATE } from "../utils/templateSchema";

export function useTemplateData() {
  const [data, setData] = useState(() => {
    try { return JSON.parse(localStorage.getItem("templateData")) || EMPTY_TEMPLATE; }
    catch { return EMPTY_TEMPLATE; }
  });
  useEffect(() => localStorage.setItem("templateData", JSON.stringify(data)), [data]);
  return { data, setData };
}
