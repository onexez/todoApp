import { useCallback } from "react";

const useCombinedRefs = (firstRef, secondRef) => {
  return useCallback(
    (node) => {
      [firstRef, secondRef].forEach((ref) => {
        if (!ref) {
          return;
        }

        if (typeof ref === "function") {
          ref(node);
        } else {
          ref.current = node;
        }
      });
    },
    [firstRef, secondRef],
  );
};

export default useCombinedRefs;
