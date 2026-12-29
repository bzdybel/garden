/** Skrypt Umami z BaseLayout; może go nie być (bloker reklam, brak sieci), stąd `?` */
interface Window {
  umami?: { track: (event: string, data?: Record<string, string | number | boolean>) => void };
}
