import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { fileURLToPath } from "url";

export default defineConfig({
	plugins: [react(), tailwindcss()],
	// Deux pages : l'accueil et le guide, chacune avec son titre et sa description pour Google.
	build: { rollupOptions: { input: { main: "index.html", guide: "guide.html" } } },
	resolve: {
		alias: {
			"@": path.resolve(
				path.dirname(fileURLToPath(import.meta.url)),
				"./src"
			),
		},
	},
});
