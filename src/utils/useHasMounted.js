import React from "react";

/** True only after the first client paint — keeps SSR and hydration markup aligned. */
export default function useHasMounted() {
  const [hasMounted, setHasMounted] = React.useState(false);

  React.useEffect(() => {
    setHasMounted(true);
  }, []);

  return hasMounted;
}
