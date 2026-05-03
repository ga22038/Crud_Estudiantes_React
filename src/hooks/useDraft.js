import { useCallback, useState } from "react";
import {
  clearDraftStorage,
  getDraftStorage,
  saveDraftStorage,
} from "../services/storageService.js";

export function useDraft() {
  const [draft, setDraft] = useState(() => getDraftStorage());

  const saveDraft = useCallback((nextDraft) => {
    setDraft(nextDraft);
    saveDraftStorage(nextDraft);
  }, []);

  const clearDraft = useCallback(() => {
    setDraft(null);
    clearDraftStorage();
  }, []);

  return {
    draft,
    saveDraft,
    clearDraft,
  };
}
