import raw2026 from "../../data/feriados-chile-2026.json";
import raw2027 from "../../data/feriados-chile-2027.json";
import type { HolidaysData } from "@/types/holidays";

/**
 * Datasets individuales por año, ordenados cronológicamente. Se importan de
 * forma estática (compilados en el bundle en build time), por lo que no
 * dependen de ningún fetch en runtime ni de configuración de basePath.
 *
 * Para agregar un nuevo año basta con añadir data/feriados-<pais>-<anio>.json
 * (mismo esquema) e incluirlo en este arreglo.
 */
export const holidaysByYear: HolidaysData[] = [
  raw2026 as unknown as HolidaysData,
  raw2027 as unknown as HolidaysData,
].sort((a, b) => a.anio - b.anio);

export const availableYears: number[] = holidaysByYear.map((d) => d.anio);

export const yearsLabel: string =
  availableYears.length > 1 ? `${availableYears[0]}–${availableYears.at(-1)}` : String(availableYears[0]);

const latest = holidaysByYear.at(-1)!;

/**
 * Vista unificada de todos los años disponibles para los componentes y hooks
 * de la aplicación.
 */
export const holidaysData: HolidaysData = {
  ...latest,
  notas: `Feriados oficiales de ${latest.pais} para ${yearsLabel}. Un feriado 'irrenunciable' obliga al cierre del comercio (los trabajadores no pueden ser requeridos para prestar servicios ese día, salvo excepciones legales).`,
  feriadosGenerales: holidaysByYear.flatMap((d) => d.feriadosGenerales),
  feriadosEspecificos: holidaysByYear.flatMap((d) => d.feriadosEspecificos),
};
