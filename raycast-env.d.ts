/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `search-items` command */
  export type SearchItems = ExtensionPreferences & {}
  /** Preferences accessible in the `search-arcs` command */
  export type SearchArcs = ExtensionPreferences & {}
  /** Preferences accessible in the `search-quests` command */
  export type SearchQuests = ExtensionPreferences & {}
  /** Preferences accessible in the `event-timers` command */
  export type EventTimers = ExtensionPreferences & {}
  /** Preferences accessible in the `traders` command */
  export type Traders = ExtensionPreferences & {}
  /** Preferences accessible in the `open-map` command */
  export type OpenMap = ExtensionPreferences & {}
  /** Preferences accessible in the `blueprints` command */
  export type Blueprints = ExtensionPreferences & {}
}

declare namespace Preferences {
  namespace Widgets {
    export type UpcomingEvents = ExtensionPreferences & {
  /** Map - Only show events on this map */
  "map": "all" | "Dam" | "Spaceport" | "Buried City" | "Blue Gate" | "Stella Montis" | "Riven Tides" | "Pendola Pass"
}
    export type NextEvent = ExtensionPreferences & {
  /** Map - Only count down to events on this map */
  "map": "all" | "Dam" | "Spaceport" | "Buried City" | "Blue Gate" | "Stella Montis" | "Riven Tides" | "Pendola Pass"
}
    export type ErmalOffers = ExtensionPreferences & {}
    export type BlueprintProgress = ExtensionPreferences & {}
  }
}

declare namespace Arguments {
  /** Arguments passed to the `search-items` command */
  export type SearchItems = {}
  /** Arguments passed to the `search-arcs` command */
  export type SearchArcs = {}
  /** Arguments passed to the `search-quests` command */
  export type SearchQuests = {}
  /** Arguments passed to the `event-timers` command */
  export type EventTimers = {}
  /** Arguments passed to the `traders` command */
  export type Traders = {}
  /** Arguments passed to the `open-map` command */
  export type OpenMap = {}
  /** Arguments passed to the `blueprints` command */
  export type Blueprints = {}
}

