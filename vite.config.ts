import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

declare const process: { cwd(): string; env: Record<string, string | undefined> };

/** Vercel'in çalıştırdığı api/ dosyalarını `npm run dev` sırasında da çalıştırır. */
function localApi(): Plugin {
  return {
    name: 'local-api',
    apply: 'serve',
    configureServer(server) {
      Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), ['TOSLA_', 'SITE_URL']));
      server.middlewares.use(async (req: any, res: any, next: (error?: unknown) => void) => {
        const name = /^\/api\/([a-z-]+)(?:\?|$)/.exec(req.url ?? '')?.[1];
        if (!name) return next();
        try {
          const handler = (await server.ssrLoadModule(`/api/${name}.ts`))[req.method];
          if (!handler) {
            res.statusCode = 405;
            return res.end();
          }
          const chunks: Uint8Array[] = [];
          for await (const chunk of req) chunks.push(chunk);
          const response: Response = await handler(
            new Request(`http://${req.headers.host}${req.url}`, {
              method: req.method,
              headers: { 'content-type': req.headers['content-type'] ?? '' },
              body: req.method === 'GET' ? undefined : new Blob(chunks as BlobPart[]),
            }),
          );
          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(new Uint8Array(await response.arrayBuffer()));
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApi()],
});
