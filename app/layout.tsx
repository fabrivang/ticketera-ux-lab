import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "./globals.css";
export const metadata = {
  title: "Pulso — Agenda de Córdoba",
  description: "Laboratorio de experiencias para descubrir eventos en Córdoba.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
