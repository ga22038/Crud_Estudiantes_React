import { startTransition, useState } from "react";
import {
  clearFiltersStorage,
  getFiltersStorage,
  saveFiltersStorage,
} from "../services/storageService.js";

const DEFAULT_FILTERS = {
  search: "",
  career: "",
  status: "",
};

export function useFilters() {
  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    ...getFiltersStorage(),
  }));

  function updateFilter(name, value) {
    startTransition(() => {
      setFilters((currentFilters) => {
        const nextFilters = {
          ...currentFilters,
          [name]: value,
        };

        saveFiltersStorage(nextFilters);
        return nextFilters;
      });
    });
  }

  function resetFilters() {
    startTransition(() => {
      setFilters(DEFAULT_FILTERS);
      clearFiltersStorage();
    });
  }

  return {
    filters,
    updateFilter,
    resetFilters,
  };
}
