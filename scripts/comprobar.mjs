// Control de calidad antes de publicar: compila la web y revisa contenido y enlaces.
// Uso: npm run comprobar. Termina con error si hay algo que impida publicar.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

const errores = [];
const avisos = [];
const archivos = (dir, ext) =>
  readdirSync(dir, { recursive: true }).map((f) => join(dir, f)).filter((f) => f.endsWith(ext));

// 1. Contenido: campos obligatorios y valores admitidos en cada tipo de ficha.
const REGLAS = [
  { ruta: /^src\/novedades\//, campos: ["title", "date"] },
  { ruta: /^src\/directo\/eventos\//, campos: ["title", "date", "estado"], estados: ["proximamente", "abierto", "cerrado", "finalizado"] },
  { ruta: /^src\/directo\/descargas\//, campos: ["title", "categoria", "resumen"], categorias: ["Mods, datapacks y texturas", "Mapas y schems", "Programas de ayuda", "Otros"] },
  { ruta: /^src\/merch\//, campos: ["title", "date", "estado"], estados: ["proximamente", "abierto", "cerrado", "en_produccion", "enviado", "archivado"] },
  { ruta: /^src\/historias\/[^/]+\/leer\//, campos: ["title", "orden"] },
  { ruta: /^src\/historias\/[^/]+\/wiki\//, campos: ["title", "categoria"], categorias: ["Personajes", "Lugares", "Facciones", "Cronología", "Otros"] },
];
const vacio = (v) => v === undefined || v === null || v === "";

for (const archivo of archivos("src", ".md")) {
  let ficha;
  try {
    ficha = matter(readFileSync(archivo, "utf8"), {}); // el {} evita la caché interna
  } catch (e) {
    errores.push(`${archivo}: la cabecera no se puede leer (${e.reason || e.message})`);
    continue;
  }
  const { data, content } = ficha;
  const regla = REGLAS.find((r) => r.ruta.test(archivo));
  for (const c of regla?.campos ?? ["title"]) if (vacio(data[c])) errores.push(`${archivo}: falta "${c}"`);
  if (regla?.estados && data.estado && !regla.estados.includes(data.estado)) errores.push(`${archivo}: estado no válido "${data.estado}"`);
  if (regla?.categorias && data.categoria && !regla.categorias.includes(data.categoria)) errores.push(`${archivo}: categoría no válida "${data.categoria}"`);
  if (data.estado === "abierto") {
    if (vacio(data.cierre)) avisos.push(`${archivo}: está abierto pero no tiene fecha de cierre`);
    else if (new Date(data.cierre) < new Date()) avisos.push(`${archivo}: está abierto pero el plazo ya ha pasado`);
  }
  if (/por escribir|por detallar/i.test(content)) avisos.push(`${archivo}: texto pendiente`);
}

// 2. Compilación limpia, igual que en producción.
if (!errores.length) {
  rmSync("_site", { recursive: true, force: true });
  try {
    execFileSync("npx", ["eleventy", "--quiet"], { stdio: "pipe", env: { ...process.env, PATH_PREFIX: "/" } });
  } catch (e) {
    errores.push(`La web no compila:\n${e.stderr || e.stdout}`);
  }
}

// 3. Enlaces internos, archivos y anclas de la web ya compilada.
if (existsSync("_site")) {
  const externos = new Set();
  for (const pagina of archivos("_site", ".html")) {
    const html = readFileSync(pagina, "utf8");
    for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (url.includes("framerusercontent.com")) externos.add(url);
      if (!url.startsWith("/") || url.startsWith("//")) continue;
      const [ruta, ancla] = url.split("#");
      let destino = join("_site", decodeURIComponent(ruta.split("?")[0]));
      if (existsSync(destino) && statSync(destino).isDirectory()) destino = join(destino, "index.html");
      if (!existsSync(destino)) errores.push(`${pagina}: enlace roto ${url}`);
      else if (ancla && !readFileSync(destino, "utf8").includes(`id="${ancla}"`)) errores.push(`${pagina}: no existe la sección ${url}`);
    }
  }
  if (externos.size) avisos.push(`${externos.size} archivos se siguen cargando desde Framer`);
}

for (const a of avisos) console.log(`AVISO  ${a}`);
for (const e of errores) console.error(`ERROR  ${e}`);
console.log(`\n${errores.length} errores, ${avisos.length} avisos`);
process.exit(errores.length ? 1 : 0);
