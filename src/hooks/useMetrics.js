import { useEffect, useMemo, useState } from "react";
import { computeMetricsFallback } from "../utils/studentHelpers.js";

const EMPTY_METRICS = {
  total: 0,
  porEstado: {},
  porCarrera: {},
  promedioGeneral: 0,
  mayoresEdad: 0,
  conUbicacion: 0,
};

export function useMetrics(students) {
  const fallbackMetrics = useMemo(() => computeMetricsFallback(students), [students]);
  const [metrics, setMetrics] = useState(EMPTY_METRICS);
  const [workerUnavailable, setWorkerUnavailable] = useState(false);

  useEffect(() => {
    if (workerUnavailable) {
      return undefined;
    }

    let isMounted = true;

    try {
      const worker = new Worker(new URL("../workers/studentMetrics.worker.js", import.meta.url), {
        type: "module",
      });

      worker.onmessage = (event) => {
        if (isMounted) {
          setMetrics(event.data);
        }
      };

      worker.postMessage(students);

      return () => {
        isMounted = false;
        worker.terminate();
      };
    } catch (error) {
      console.error("No fue posible iniciar el Web Worker.", error);
      window.setTimeout(() => {
        if (isMounted) {
          setWorkerUnavailable(true);
        }
      }, 0);

      return () => {
        isMounted = false;
      };
    }
  }, [students, workerUnavailable]);

  return workerUnavailable ? fallbackMetrics : metrics;
}
