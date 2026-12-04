// Visuels fabriqués à partir des modèles (_date, _chiffres, _texte, _photo).
// Chaque clé donne le nom du fichier PNG produit.
module.exports = {
  // ---------- Dates ----------
  date_1962: { modele: "date", date: "Juillet 1962", texte: "Premier pétrole exporté depuis l'île de Das",
    sous: "Gisement d'Umm Shaif, découvert en 1958 · Destination : le Japon", source: "The National (Abou Dhabi), 2022" },
  date_opep: { modele: "date", date: "1er mai 2026", texte: "Les Émirats quittent l'OPEP et l'OPEP+",
    sous: "Décision annoncée le 28 avril 2026", source: "Reuters ; Al Jazeera, avril 2026" },
  date_guerre: { modele: "date", date: "Mars 2026", texte: "Le détroit d'Ormuz est bloqué",
    sous: "Guerre entre les États-Unis, Israël et l'Iran, déclenchée le 28 février 2026", source: "Encyclopædia Britannica ; Fortune, mars 2026" },

  // ---------- Encadrés chiffrés ----------
  encadre_barakah: { modele: "chiffres", titre: "Centrale nucléaire de Barakah", sous: "Premier site nucléaire du monde arabe · Abou Dhabi",
    chiffres: [ { n: "4", t: "réacteurs coréens APR-1400<br>(mis en service 2020-2024)" }, { n: "5,6", u: "GW", t: "de puissance installée" },
      { n: "25", u: "%", t: "de l'électricité du pays<br>(jusqu'à)" } ],
    source: "World Nuclear Association ; ENEC" },
  bulle_reserves: { modele: "chiffres", titre: "Le pétrole émirien", sous: "Des réserves parmi les plus importantes du monde",
    chiffres: [ { n: "111", u: "Mds", t: "de barils de réserves prouvées (2023)" }, { n: "≈ 95", u: "%", t: "de ces réserves se trouvent<br>dans l'émirat d'Abou Dhabi" },
      { n: "4,85", u: "Mb/j", t: "capacité de production<br>d'ADNOC (2024)" } ],
    source: "EIA (Energy Information Administration) ; S&P Global" },
  encadre_population: { modele: "chiffres", titre: "Un pays d'immigrés", sous: "Population des Émirats arabes unis, 2024",
    chiffres: [ { n: "≈ 11", u: "millions", t: "d'habitants" }, { n: "≈ 88", u: "%", t: "d'étrangers" },
      { n: "≈ 1,3", u: "million", t: "de citoyens émiriens" } ],
    source: "Centre fédéral de la statistique (FCSC), via Gulf News ; estimations" },
  encadre_co2: { modele: "chiffres", titre: "Émissions de CO₂ par habitant", sous: "En tonnes par an",
    chiffres: [ { n: "20", u: "t", t: "Émirats arabes unis (2024)" }, { n: "4,7", u: "t", t: "moyenne mondiale (2023)" },
      { n: "× 4", t: "plus de quatre fois<br>la moyenne mondiale" } ],
    source: "Our World in Data ; Global Carbon Project" },
  encadre_24h: { modele: "chiffres", titre: "Du soleil jour et nuit", sous: "Projet Masdar et EWEC à Abou Dhabi · mise en service prévue en 2027",
    chiffres: [ { n: "5,2", u: "GW", t: "de panneaux solaires" }, { n: "19", u: "GWh", t: "de batteries de stockage" },
      { n: "1", u: "GW", t: "d'électricité fournie<br>24 heures sur 24" } ],
    source: "Masdar ; PV Magazine, janvier 2025" },
  encadre_net_zero: { modele: "chiffres", titre: "Objectif neutralité carbone", sous: "Une première dans le Golfe",
    chiffres: [ { n: "2021", t: "annonce de l'objectif,<br>le 7 octobre" }, { n: "2050", t: "neutralité carbone visée" },
      { n: "COP28", t: "accueillie à Dubaï<br>en décembre 2023" } ],
    source: "WAM (agence de presse émirienne) ; Bloomberg, octobre 2021" },

  // ---------- Textes ----------
  problematique: { modele: "texte", sur: "Problématique",
    texte: "Peut-on être à la fois <em>une puissance pétrolière</em> et <em>un champion de la transition énergétique</em> ?" },
  citation_cop28: { modele: "texte", sur: "Accord final de la COP28 · Dubaï, décembre 2023",
    citation: "Transitioning away from fossil fuels in energy systems, in a just, orderly and equitable manner",
    traduction: "« S'éloigner des énergies fossiles dans les systèmes énergétiques, de manière juste, ordonnée et équitable. »<br><b style='color:var(--jaune)'>Aucune date. Aucun calendrier.</b>",
    source: "CCNUCC, Bilan mondial, décision 1/CMA.5, §28" },
  schema_dernier_baril: { modele: "texte", sur: "La logique émirienne",
    texte: "Tant que le monde aura besoin de pétrole…<br><em>autant que ce soit le nôtre.</em>" },

  // ---------- Photos (Wikimedia Commons, licences libres) ----------
  photo_cop28: { modele: "photo", fichier: "cop28.jpg", lieu: "COP28, Expo City Dubaï, décembre 2023", credit: "AIEA (IAEA Imagebank), CC BY 2.0 / Wikimedia Commons" },
  photo_al_jaber: { modele: "photo", fichier: "al_jaber.jpg", lieu: "", portrait: true, position: "center 30%", cartouche: ["Sultan Al Jaber", "Président de la COP28 (2023)<br>PDG d'ADNOC, la compagnie pétrolière nationale"], credit: "Arctic Circle, CC BY 2.0 / Wikimedia Commons" },
  photo_solaire: { modele: "photo", fichier: "shams.jpg", lieu: "Centrale solaire Shams 1, Abou Dhabi", credit: "Masdar, CC BY-SA 2.0 / Wikimedia Commons" },
  photo_dubai: { modele: "photo", fichier: "dubai.jpg", lieu: "Dubaï, Émirats arabes unis", credit: "Robert Bock, CC0 / Wikimedia Commons" },
  photo_masdar_city: { modele: "photo", fichier: "masdar_city.jpg", lieu: "Masdar City, Abou Dhabi (2022)", credit: "Renek78, CC BY-SA 4.0 / Wikimedia Commons" },
  photo_barakah: { modele: "photo", fichier: "barakah.jpg", lieu: "Centrale nucléaire de Barakah", credit: "Wikiemirati, CC BY-SA 4.0 / Wikimedia Commons" },
  photo_fujairah: { modele: "photo", fichier: "fujairah.jpg", lieu: "Réservoirs de pétrole, port de Fujaïrah", credit: "Jpbowen, CC BY-SA 4.0 / Wikimedia Commons" },
};
