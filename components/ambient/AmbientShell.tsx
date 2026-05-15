import { AmbientBackground } from "./AmbientBackground";
import { GridLayer } from "./GridLayer";

/**
 * Mounts every ambient layer at the body root. Keep this thin — both
 * children handle their own lifecycle and pause on hidden tabs.
 */
export function AmbientShell() {
  return (
    <>
      <GridLayer />
      <AmbientBackground />
    </>
  );
}
