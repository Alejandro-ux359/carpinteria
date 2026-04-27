// convert-images.mjs
import sharp from "sharp";
import { readdir, stat, access } from "fs/promises";
import { join, extname, basename } from "path";

// Carpetas donde están tus imágenes
const carpetas = [
  "public/banner",
  "public/logo",
  "public/products",
];

// Calidad WebP (75 es buena calidad y mucho menos peso)
const calidad = 75;

// Verificar si un archivo ya existe
async function archivoExiste(ruta) {
  try {
    await access(ruta);
    return true;
  } catch {
    return false;
  }
}

async function convertirCarpeta(carpeta) {
  const archivos = await readdir(carpeta);

  for (const archivo of archivos) {
    const rutaOriginal = join(carpeta, archivo);
    const extension = extname(archivo).toLowerCase();

    // Solo convertir PNG, JPG, JPEG
    if (![".png", ".jpg", ".jpeg"].includes(extension)) {
      console.log(`⏭️  Saltando (no es PNG/JPG): ${archivo}`);
      continue;
    }

    // Nombre del archivo WebP resultante
    const nombreSinExt = basename(archivo, extension);
    const rutaWebP = join(carpeta, `${nombreSinExt}.webp`);

    // Si ya existe el WebP, saltar
    if (await archivoExiste(rutaWebP)) {
      console.log(`⏭️  Ya existe: ${nombreSinExt}.webp`);
      continue;
    }

    // Obtener tamaño original
    const infoOriginal = await stat(rutaOriginal);
    const tamanoOriginal = (infoOriginal.size / 1024 / 1024).toFixed(2);

    // Convertir a WebP
    await sharp(rutaOriginal)
      .webp({ quality: calidad })
      .toFile(rutaWebP);

    // Obtener tamaño del WebP
    const infoWebP = await stat(rutaWebP);
    const tamanoWebP = (infoWebP.size / 1024 / 1024).toFixed(2);

    const ahorro = ((1 - infoWebP.size / infoOriginal.size) * 100).toFixed(0);

    console.log(
      `✅ ${archivo} → ${nombreSinExt}.webp  |  ${tamanoOriginal} MB → ${tamanoWebP} MB  |  -${ahorro}%`
    );
  }
}

// Convertir SVG con imágenes embebidas a WebP (desktop + mobile)
async function convertirSVGs() {
  const svgArchivos = [
    { ruta: "public/banner/bannerHome.svg", anchoDesktop: 1920, anchoMobile: 640 },
    { ruta: "public/banner/bannerSimple.svg", anchoDesktop: 1920, anchoMobile: 640 },
    { ruta: "public/logo/logomf.svg", anchoDesktop: 200, anchoMobile: 100 },
  ];

  console.log("🖼️  Convirtiendo SVG con imágenes embebidas...\n");

  for (const { ruta, anchoDesktop, anchoMobile } of svgArchivos) {
    const nombreSinExt = ruta.replace(".svg", "");

    for (const [sufijo, ancho] of [["", anchoDesktop], ["-mobile", anchoMobile]]) {
      const rutaWebP = `${nombreSinExt}${sufijo}.webp`;

      if (await archivoExiste(rutaWebP)) {
        console.log(`⏭️  Ya existe: ${rutaWebP}`);
        continue;
      }

      try {
        await sharp(ruta)
          .resize(ancho)
          .webp({ quality: 75 })
          .toFile(rutaWebP);

        const info = await stat(rutaWebP);
        const tamano = (info.size / 1024).toFixed(1);
        console.log(`✅ ${rutaWebP}  |  ${tamano} KB`);
      } catch (err) {
        console.log(`❌ Error con ${ruta}: ${err.message}`);
      }
    }
  }

  console.log("");
}


async function main() {
  console.log("🔄 Convirtiendo imágenes a WebP...\n");

  for (const carpeta of carpetas) {
    console.log(`📁 Procesando: ${carpeta}`);
    await convertirCarpeta(carpeta);
    console.log("");
  }

  await convertirSVGs();

  console.log("✅ ¡Conversión completada!");
}

main().catch(console.error);
