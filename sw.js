const VERSION="aefcb1dcc599dbca47aceeea";const FILES=["_astro/Album.7F7A6cVT.js","_astro/Base.DzHFJkRa.css","_astro/Base.astro_astro_type_script_index_0_lang.CFCuBjpe.js","_astro/Draggable.BUygMrDc.js","_astro/GameHost.CR-kXGYH.js","_astro/History.CnA1BsNN.js","_astro/Home.CD4Tr9zO.js","_astro/PageSound.5xVw-Ua5.js","_astro/PageSound.BgieauZ3.js","_astro/PetRoom.BeiBMGR4.js","_astro/View.B-KVeoG5.js","_astro/View.B1lYwHQy.js","_astro/View.B4rhcNIf.js","_astro/View.BIsEjrei.js","_astro/View.CY8A4Xco.js","_astro/View.CqL-D6Dw.js","_astro/View.D2okMjyf.js","_astro/View.DhipA9fv.js","_astro/View.DmCBf-jx.js","_astro/View.LMMxznLr.js","_astro/View.bgliujkg.js","_astro/View.fFEYWic1.js","_astro/ciencias.Bk6IfQ48.js","_astro/client.D6PV77Qi.js","_astro/core.DMAGzl_i.js","_astro/createLucideIcon.BgrqBr-s.js","_astro/distancias.Cu2MeXGl.js","_astro/esm.vt-Rb2hO.js","_astro/ingenio.BqAD9c7o.js","_astro/ingles.I5Gm63bJ.js","_astro/jsx-runtime.CgW-TI1f.js","_astro/lengua.DkH2ySmY.js","_astro/litros.YYEU4LPG.js","_astro/notes.BNQbSB0E.js","_astro/nunito-cyrillic-ext-wght-normal.D4X5GqEv.woff2","_astro/nunito-cyrillic-wght-normal.CY6AOgYE.woff2","_astro/nunito-latin-ext-wght-normal.CXYtwYOx.woff2","_astro/nunito-latin-wght-normal.BzFMHfZw.woff2","_astro/nunito-vietnamese-wght-normal.U01xdrZh.woff2","_astro/pesos.BsJ_qceF.js","_astro/preload-helper.R6uAtw3o.js","_astro/progress.eMfmOaJF.js","_astro/react.DQwbazD8.js","_astro/rolldown-runtime.DRW34idl.js","_astro/sound.BoB14Okt.js","_astro/stickers.DpJNCzrr.js","_astro/url.CWE27etO.js","_astro/useRounds.TZ0mNNgR.js","_astro/vida.CxuaHurp.js","adultos/","album/","dice-180.png","dice-192.png","dice-512.png","historial/","","juegos/agua/","juegos/alcancia/","juegos/banderas/","juegos/calendario/","juegos/chef/","juegos/cuerpo/","juegos/detective/","juegos/distancias/","juegos/escucha/","juegos/frases/","juegos/habitats/","juegos/historias/","juegos/huerta/","juegos/kiosco/","juegos/laberinto/","juegos/litros/","juegos/melodias/","juegos/memoria/","juegos/notas/","juegos/palabras/","juegos/patrones/","juegos/pesos/","juegos/planetas/","juegos/provincias/","juegos/reciclaje/","juegos/reloj/","juegos/reparto/","juegos/robot/","juegos/rompecabezas/","juegos/silabas/","juegos/simon/","juegos/sopa/","juegos/sudoku/","juegos/supermercado/","juegos/tangram/","juegos/vial/","juegos/vocabulario/","manifest.webmanifest","mascota/"];
// VERSION and FILES are emitted by offlineBuild after all game chunks exist.
const scope = self.registration.scope;
const prefix = `aprendiendo-jugando:${scope}:`;
const cacheId = prefix + VERSION;
const urls = FILES.map((path) => new URL(path, scope).href);
const known = new Set(urls);
async function download() {
	const cache = await caches.open(cacheId);
	await cache.addAll(urls.map((url) => new Request(url, { cache: "reload" })));
}
self.addEventListener("install", (event) => event.waitUntil(download()));
// Let the previous release finish in open tabs before replacing its assets.
self.addEventListener("activate", (event) =>
	event.waitUntil(
		(async () => {
			for (const key of await caches.keys()) {
				if (key.startsWith(prefix) && key !== cacheId) await caches.delete(key);
			}
			await self.clients.claim();
		})(),
	),
);
self.addEventListener("message", (event) => {
	if (event.data !== "check-offline") return;
	event.waitUntil(
		(async () => {
			const port = event.ports[0];
			try {
				const cache = await caches.open(cacheId);
				const saved = new Set((await cache.keys()).map((req) => req.url));
				if (!urls.every((url) => saved.has(url))) await download();
				port.postMessage(true);
			} catch {
				port.postMessage(false);
			}
		})(),
	);
});
self.addEventListener("fetch", (event) => {
	const req = event.request;
	if (req.method !== "GET" || !req.url.startsWith(scope)) return;
	const url = new URL(req.url);
	url.search = "";
	url.hash = "";
	if (req.mode === "navigate") {
		url.pathname = url.pathname.replace(/\/index\.html$/, "/");
		if (!url.pathname.endsWith("/")) url.pathname += "/";
	}
	if (!known.has(url.href)) return;
	event.respondWith(
		caches.match(url.href, { cacheName: cacheId, ignoreVary: true }).then((hit) => hit ?? fetch(req)),
	);
});
