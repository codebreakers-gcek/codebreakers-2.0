import type Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function registerLenis(instance: Lenis | null) {
  activeLenis = instance;
}

export function getLenis(): Lenis | null {
  return activeLenis;
}

export function pauseLenis() {
  activeLenis?.stop();
}

export function resumeLenis() {
  activeLenis?.start();
}
