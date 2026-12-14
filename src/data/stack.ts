// The technical stack, drawn by the Expertise section as five layers from
// what users see (L5) down to the device itself (L1), numbered up from the
// hardware like OSI layers. Tool names read the same in both languages, so
// they live here rather than in i18n.

export type LayerId = "L5" | "L4" | "L3" | "L2" | "L1";

// A tool is its name, or an i18n key when the name differs by language.
export type Tool = string | { i18n: string };

export interface Layer {
  id: LayerId;
  tools: Tool[];
}

export const LAYERS: Layer[] = [
  { id: "L5", tools: ["React", "Vue", "Nuxt", "Astro", "Tailwind"] },
  { id: "L4", tools: ["Falcon", "SQLAlchemy", "SQLite"] },
  { id: "L3", tools: ["Python", "Docker"] },
  { id: "L2", tools: [{ i18n: "expertise.tools.embeddedLinux" }, "ITxPT", "AVMS", "MQTT", "SNMP", "FTP", "Avahi / Zeroconf", "GNSS"] },
  { id: "L1", tools: ["EEPROM", "Watchdog"] },
];

// Testing and AI tooling aren't layers: they apply to all of them.
export const QUALITY = {
  tools: ["pytest", "Jenkins"],
};

export const AI = {
  tools: ["Claude Code", { i18n: "expertise.tools.aiAgents" }] as Tool[],
};

export const TEAM = {
  tools: ["Git", "GitHub", "Bitbucket", "Jira", "Confluence"],
};
