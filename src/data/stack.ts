// The technical stack, drawn by the Expertise section as five layers from
// what users see (L5) down to the device itself (L1), numbered up from the
// hardware like OSI layers. Tool names read the same in both languages, so
// they live here rather than in i18n.

export type LayerId = "L5" | "L4" | "L3" | "L2" | "L1";

export interface Layer {
  id: LayerId;
  tools: string[];
}

export const LAYERS: Layer[] = [
  { id: "L5", tools: ["React", "Vue", "Nuxt", "Astro", "Tailwind"] },
  { id: "L4", tools: ["Falcon", "SQLAlchemy", "SQLite"] },
  { id: "L3", tools: ["Python", "Docker", "FTP"] },
  { id: "L2", tools: ["Linux / ARM", "Avahi / Zeroconf", "ITxPT", "MQTT", "SNMP"] },
  { id: "L1", tools: ["EEPROM", "/dev/watchdog", "GNSS"] },
];

// Testing and AI tooling aren't layers: they apply to all of them.
export const QUALITY = {
  tools: ["pytest", "Jenkins"],
};

export const AI = {
  tools: ["Claude Code", "Skills", "Subagents"],
};
