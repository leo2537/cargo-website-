#!/usr/bin/env node
/**
 * Download assets from CARGOarchitecture website
 * Run: node scripts/download-assets.mjs
 */

import { createWriteStream, mkdirSync, existsSync } from "fs";
import { pipeline } from "stream/promises";
import path from "path";
import https from "https";

const BASE = "https://cargoarchitecture.ca/wp-content/uploads";
const OUT = "public/images";

const assets = [
  // Featured project images (homepage)
  {
    url: `${BASE}/2024/09/CARGOarchitecture-Realisation-Commercial-5e-ETAGE-36-1200x819.jpg`,
    out: "projects/5e-etage.jpg",
  },
  {
    url: `${BASE}/2024/09/CARGOarchitecture-Realisation-JDHM-EXT-1Px-05-1200x800.jpg`,
    out: "projects/jdhm.jpg",
  },
  {
    url: `${BASE}/2024/09/CARGOarchitecture-Realisation-Multi-Elevation-1_1-1200x798.jpg`,
    out: "projects/quartier-elevation-1.jpg",
  },
  {
    url: `${BASE}/2024/09/CARGOarchitecture-Realisation-Residentiel-Villa-Boreale-1-1200x800.jpg`,
    out: "projects/villa-boreale.jpg",
  },
  // All project images
  {
    url: `${BASE}/2025/04/Cargoarchitecture-Multi-Residentielle-La-cour-app-01-2-1200x675.jpg`,
    out: "projects/la-cour.jpg",
  },
  {
    url: `${BASE}/2025/05/CARGOarchitecture_Quartier-Elevation-3.1-1200x675.jpg`,
    out: "projects/quartier-elevation-3.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture-Ellipse-Appartement-01-1200x675.jpg`,
    out: "projects/ellipse.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture_HLM_St-Tite-des-Caps-01-1200x675.webp`,
    out: "projects/hlm-st-tite.webp",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture_Logement-Henri-Bourassa-01-1200x675.jpg`,
    out: "projects/henri-bourassa.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture_Studio-Makusham-04-1200x675.jpg`,
    out: "projects/studio-makusham.jpg",
  },
  {
    url: `${BASE}/2025/05/CARGOarchitecture-Quartier-Elevation-2_EXT-01_.jpg`,
    out: "projects/quartier-elevation-2.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture_Odanak-Salle-11-17-ans-01-1200x675.jpg`,
    out: "projects/odanak.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture-Vallee-Bras-Du-nord-Pavillon-nautique-01-1200x623.jpg`,
    out: "projects/vallee-nautique.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture-Vallee-Bras-Du-nord-Pavillon-Sanitaire-01-1200x675.webp`,
    out: "projects/vallee-sanitaire.webp",
  },
  {
    url: `${BASE}/2025/06/CARGOarchitecture_Realisation_Emergence-2.1-EXT-1200x675.jpg`,
    out: "projects/emergence-2.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture-Cocite-Levis-Le-Littora-01.1-1200x1200.jpg`,
    out: "projects/le-littora.jpg",
  },
  {
    url: `${BASE}/2026/01/CARGOarchitecture-Residentiel-Villa-Du-Cap-01-1200x675.jpg`,
    out: "projects/villa-du-cap.jpg",
  },
  {
    url: `${BASE}/2025/09/CARGOarchitecte-Realisation-Emergence-Phase-1-EXT02-1200x1654.jpg`,
    out: "projects/emergence-1.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture-Quartier-CoCite-Lancrage-01-1200x1680.jpg`,
    out: "projects/lancrage.jpg",
  },
  {
    url: `${BASE}/2025/07/CARGOarchitecture-Residentiel-Refuge-du-lac-1-1-1200x900.jpg`,
    out: "projects/refuge-du-lac.jpg",
  },
  {
    url: `${BASE}/2025/05/CargoArchitecture-Delice-de-lhetriere_01-1200x800.jpg`,
    out: "projects/delices-hetriere.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture-Commercial-Immo-Pharma-02-EXT.jpg`,
    out: "projects/immo-pharma.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture_Cietech_Quadrilatere-Numerique-01-1200x675.jpg`,
    out: "projects/cietech.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture_Concours_Innoparc-Levis-Le-ciel-04-1200x675.jpg`,
    out: "projects/le-ciel.jpg",
  },
  {
    url: `${BASE}/2025/05/CARGOarchitecture-Kocina-2-1200x1799.jpg`,
    out: "projects/kocina.jpg",
  },
  {
    url: `${BASE}/2025/07/CARGOarchitecture-Must-Societe-Ext-09-3-1200x1031.jpg`,
    out: "projects/must.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture-Multi-residentiel-la-sapiniere-01-1200x675.jpg`,
    out: "projects/la-sapiniere.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture-developpement-Ernest-Gagnon-02-1200x675.jpg`,
    out: "projects/ernest-gagnon.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture_Residentiel_Alec-Cabins-05.jpg`,
    out: "projects/alecs-cabin.jpg",
  },
  {
    url: `${BASE}/2025/11/CARGOarchitecture_Residentiel_K-HOUSE-01.jpg`,
    out: "projects/k-house.jpg",
  },
  {
    url: `${BASE}/2025/04/CARGOarchitecture_Centre-a-Nous_EXT_1Px_DaveTremblay_01-1200x800.jpg`,
    out: "projects/centre-a-nous.jpg",
  },
  {
    url: `${BASE}/2025/07/CARGOarchitecture-Refuge-Saint-Guillaume-2-1200x675.jpg`,
    out: "projects/refuge-st-guillaume.jpg",
  },
  {
    url: `${BASE}/2025/05/CargoArchitecture-Realisation-Charpentes-Montmorency_001-1200x800.jpg`,
    out: "projects/charpentes-montmorency.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture_Residentiel_Arago-Spot-01-1-1-1200x800.webp`,
    out: "projects/arago-spot.webp",
  },
  {
    url: `${BASE}/2025/05/Cargo-Architecture-Realisation-Le-Campe-1.jpg`,
    out: "projects/le-campe.jpg",
  },
  {
    url: `${BASE}/2025/05/Cargo-Architecture-Realisation-Villa-PDG-04-1200x675.jpg`,
    out: "projects/villa-pdg.jpg",
  },
  {
    url: `${BASE}/2025/05/Cargo-Architecture-Realisation-Villa-Alpine-01-1200x675.jpg`,
    out: "projects/villa-alpine.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture-Residentiel-Sarahs-House-01-1200x830.jpg`,
    out: "projects/sarahs-house.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture-Le-737_01-1200x703.jpg`,
    out: "projects/le-737.jpg",
  },
  {
    url: `${BASE}/2025/08/Images-KROW-1200x635.jpg`,
    out: "projects/oikopolis.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture-Incubateur-St-Raymond-01-1200x558.jpg`,
    out: "projects/incubateur-st-raymond.jpg",
  },
  {
    url: `${BASE}/2025/05/CargoArchitecture-Realisation-Stross_1-1200x675.jpg`,
    out: "projects/structure-stross.jpg",
  },
  // Team photos
  {
    url: `${BASE}/2024/09/CARGOarchitecture-A-Propos-Equipe-CARGO-CBG-600x900.jpg`,
    out: "team/cbg.jpg",
  },
  {
    url: `${BASE}/2024/09/CARGOarchitecture-A-Propos-Equipe-CARGO-NH-600x900.jpg`,
    out: "team/nh.jpg",
  },
  {
    url: `${BASE}/2024/09/CARGOarchitecture-A-Propos-Equipe-CARGO-GM-600x900.jpg`,
    out: "team/gm.jpg",
  },
  {
    url: `${BASE}/2024/09/CARGOarchitecture-A-Propos-Equipe-CARGO-GDM-600x900.jpg`,
    out: "team/gdm.jpg",
  },
  {
    url: `${BASE}/2024/09/CARGOarchitecture-A-Propos-Equipe-CARGO-JPL-600x900.jpg`,
    out: "team/jpl.jpg",
  },
  {
    url: `${BASE}/2024/09/CARGOarchitecture-A-Propos-Equipe-CARGO-KL-600x900.jpg`,
    out: "team/kl.jpg",
  },
  {
    url: `${BASE}/2025/02/CARGOarchitecture-A-Propos-Equipe-CARGO-AF-600x900.jpg`,
    out: "team/af.jpg",
  },
  {
    url: `${BASE}/2024/09/CARGOarchitecture-A-Propos-Equipe-CARGO-FC-600x900.jpg`,
    out: "team/fc.jpg",
  },
  {
    url: `${BASE}/2024/09/CARGOarchitecture-A-Propos-Equipe-CARGO-SC-600x900.jpg`,
    out: "team/sc.jpg",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture-A-Propos-Equipe-CARGO-ZG-600x900.webp`,
    out: "team/zg.webp",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture-A-Propos-Equipe-CARGO-YXW-600x900.webp`,
    out: "team/yxw.webp",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture-A-Propos-Equipe-CARGO-HG-600x900.webp`,
    out: "team/hg.webp",
  },
  {
    url: `${BASE}/2025/08/CARGOarchitecture-A-Propos-Equipe-CARGO-Equipe.webp`,
    out: "team/equipe.webp",
  },
  // About page images
  {
    url: `${BASE}/2024/09/JDHM-EXT-1Px-DaveTremblay-03-1200x1200.jpg`,
    out: "about/jdhm-ext.jpg",
  },
  {
    url: `${BASE}/2024/09/CARGOarchitecture-About-Design-Design-Expo-Interieur-2.jpg`,
    out: "about/design-expo.jpg",
  },
  {
    url: `${BASE}/2024/09/CARGOarchitecture-A-Propos-Service-Cietech-EXT_3-1-1200x1200.jpg`,
    out: "about/cietech-ext.jpg",
  },
  {
    url: `${BASE}/2025/02/CARGOarchitecture-A-RPOPOS-SECTION-VIDEO-ATELIER-scaled.jpg`,
    out: "about/atelier.jpg",
  },
  // Culture images
  {
    url: `${BASE}/2025/02/CARGOarchitecture-Bureau-Architecture-scaled.jpg`,
    out: "culture/bureau.jpg",
  },
];

async function download(url, outPath) {
  const fullOut = path.join(OUT, outPath);
  const dir = path.dirname(fullOut);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  if (existsSync(fullOut)) {
    console.log(`  skip (exists): ${outPath}`);
    return;
  }
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        download(res.headers.location, outPath).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        console.error(`  FAIL ${res.statusCode}: ${outPath}`);
        res.resume();
        resolve();
        return;
      }
      const file = createWriteStream(fullOut);
      pipeline(res, file)
        .then(() => {
          console.log(`  ok: ${outPath}`);
          resolve();
        })
        .catch(reject);
    }).on("error", reject);
  });
}

// Download in batches of 4
async function downloadBatch(items) {
  for (let i = 0; i < items.length; i += 4) {
    const batch = items.slice(i, i + 4);
    await Promise.all(batch.map((a) => download(a.url, a.out)));
  }
}

console.log(`Downloading ${assets.length} assets to ${OUT}/...`);
downloadBatch(assets)
  .then(() => console.log("Done."))
  .catch(console.error);
