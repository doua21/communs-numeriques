// Lit REUSE.toml : une entrée par annotation, avec ses motifs de chemins compilés.
import { readFile } from "node:fs/promises";
import { parse } from "smol-toml";

// Glob REUSE → expression régulière : « ** » traverse les dossiers, « * » non.
function motif(glob) {
  const echappe = glob.replace(/[.+^${}()|[\]\\]/g, "\\$&");
  const regex = echappe
    .replace(/\*\*/g, "\u0000")
    .replace(/\*/g, "[^/]*")
    .replace(/\u0000/g, ".*");
  return new RegExp(`^${regex}$`);
}

export default async function () {
  const texte = await readFile(new URL("../../REUSE.toml", import.meta.url), "utf8");
  const { annotations } = parse(texte);
  return annotations.map((a) => {
    const chemins = [].concat(a.path);
    return {
      chemins,
      motifs: chemins.map(motif),
      auteurs: [].concat(a["SPDX-FileCopyrightText"]),
      licence: a["SPDX-License-Identifier"],
    };
  });
}
