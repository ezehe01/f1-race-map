import Map from "https://js.arcgis.com/4.31/@arcgis/core/Map.js";
import MapView from "https://js.arcgis.com/4.31/@arcgis/core/views/MapView.js";
import Graphic from "https://js.arcgis.com/4.31/@arcgis/core/Graphic.js";
import FeatureLayer from "https://js.arcgis.com/4.31/@arcgis/core/layers/FeatureLayer.js";
import * as reactiveUtils from "https://js.arcgis.com/4.31/@arcgis/core/core/reactiveUtils.js";
import Expand from "https://js.arcgis.com/4.31/@arcgis/core/widgets/Expand.js";
import Legend from "https://js.arcgis.com/4.31/@arcgis/core/widgets/Legend.js";
import BasemapGallery from "https://js.arcgis.com/4.31/@arcgis/core/widgets/BasemapGallery.js";
import LayerList from "https://js.arcgis.com/4.31/@arcgis/core/widgets/LayerList.js";
import { races2026 } from "./race-data.js";

const DEFAULT_BASEMAP = "streets-night-vector";
const FOCUS_BASEMAP = "satellite";
const DEFAULT_CENTER = [20, 10];
const DEFAULT_ZOOM = 1.5;
const CIRCUIT_ZOOM = 15;
const CIRCUIT_OVERLAY_MIN_ZOOM = 14;
const CIRCUITS_LAYER_URL = "https://services2.arcgis.com/yL7v93RXrxlqkeDx/arcgis/rest/services/F1_World_Championship_Circuits/FeatureServer/0";
let focusRequestId = 0;
const raceByName = new globalThis.Map(races2026.map((race) => [race.name, race]));
let hasActiveCircuitSelection = false;
let userWantsTravelRoutes = false;

const circuitOverlayLayer = new FeatureLayer({
  url: CIRCUITS_LAYER_URL,
  title: "Official Circuit Layout",
  visible: false,
  definitionExpression: "1=0",
  renderer: {
    type: "simple",
    symbol: {
      type: "simple-line",
      color: [225, 6, 0, 235],
      width: 2.6
    },
    label: "Circuit layout"
  }
});

const travelRouteGraphics = races2026.slice(0, -1).map((race, index) => {
  const nextRace = races2026[index + 1];
  return new Graphic({
    geometry: {
      type: "polyline",
      paths: [[[race.lon, race.lat], [nextRace.lon, nextRace.lat]]]
    },
    attributes: {
      ObjectID: index + 1,
      fromRound: race.round,
      toRound: nextRace.round
    }
  });
});

const travelRouteLayer = new FeatureLayer({
  title: "Race Travel Routes",
  source: travelRouteGraphics,
  objectIdField: "ObjectID",
  fields: [
    { name: "ObjectID", type: "oid" },
    { name: "fromRound", type: "integer" },
    { name: "toRound", type: "integer" }
  ],
  geometryType: "polyline",
  spatialReference: { wkid: 4326 },
  visible: false,
  renderer: {
    type: "simple",
    symbol: {
      type: "simple-line",
      color: [200, 200, 200, 120],
      width: 1.2,
      style: "dash"
    },
    label: "Travel route"
  }
});

const raceGraphics = races2026.map((race, index) => {
  return new Graphic({
    geometry: {
      type: "point",
      longitude: race.lon,
      latitude: race.lat
    },
    attributes: {
      ObjectID: index + 1,
      name: race.name,
      round: race.round,
      popupMarkup: buildPopupMarkup(race)
    }
  });
});

const raceLayer = new FeatureLayer({
  title: "2026 Race Venues",
  source: raceGraphics,
  objectIdField: "ObjectID",
  fields: [
    { name: "ObjectID", type: "oid" },
    { name: "name", type: "string" },
    { name: "round", type: "integer" },
    { name: "popupMarkup", type: "string" }
  ],
  geometryType: "point",
  spatialReference: { wkid: 4326 },
  renderer: {
    type: "simple",
    symbol: {
      type: "simple-marker",
      color: "#e10600",
      size: 12,
      outline: {
        color: "#ffffff",
        width: 1.5
      }
    },
    label: "Grand Prix venue"
  },
  labelingInfo: [
    {
      symbol: {
        type: "text",
        color: [255, 255, 255],
        font: {
          size: 11,
          weight: "bold",
          family: "sans-serif"
        },
        haloColor: [0, 0, 0],
        haloSize: 0.8
      },
      labelPlacement: "center-center",
      labelExpression: "{round}"
    }
  ],
  popupTemplate: {
    title: "{name}",
    content: "{popupMarkup}"
  }
});

const map = new Map({
  basemap: DEFAULT_BASEMAP,
  layers: [travelRouteLayer, raceLayer, circuitOverlayLayer]
});

const view = new MapView({
  container: "viewDiv",
  map,
  center: DEFAULT_CENTER,
  zoom: DEFAULT_ZOOM,
  constraints: {
    minZoom: 2
  },
  popup: {
    autoPanEnabled: false,
    dockEnabled: true,
    dockOptions: {
      buttonEnabled: true,
      breakpoint: false,
      position: "bottom-right"
    }
  }
});

const legend = new Legend({
  view,
  layerInfos: [
    {
      layer: raceLayer,
      title: "2026 Race Venues"
    },
    {
      layer: circuitOverlayLayer,
      title: "Official Circuit Layout"
    }
  ]
});

const layerList = new LayerList({
  view,
  listItemCreatedFunction: (event) => {
    const item = event.item;
    item.panel = {
      content: "legend",
      open: false
    };
  }
});

const basemapGallery = new BasemapGallery({ view });
const resetViewButton = document.createElement("button");
resetViewButton.type = "button";
resetViewButton.className = "esri-widget esri-widget--button esri-interactive f1-reset-button";
resetViewButton.title = "Reset map view";
resetViewButton.setAttribute("aria-label", "Reset map view");
resetViewButton.innerHTML = "<span class=\"esri-icon-globe\" aria-hidden=\"true\"></span>";

view.ui.add(
  new Expand({
    view,
    content: legend,
    expanded: false
  }),
  "top-right"
);

view.ui.add(
  new Expand({
    view,
    content: basemapGallery,
    expanded: false
  }),
  "top-left"
);

view.ui.add(
  new Expand({
    view,
    content: layerList,
    expanded: false
  }),
  "top-left"
);

view.ui.add(resetViewButton, "top-left");

resetViewButton.addEventListener("click", async () => {
  focusRequestId += 1;
  map.basemap = DEFAULT_BASEMAP;
  view.popup.close();
  hasActiveCircuitSelection = false;
  circuitOverlayLayer.definitionExpression = "1=0";
  syncLayerVisibility();

  try {
    await view.goTo(
      {
        center: DEFAULT_CENTER,
        zoom: DEFAULT_ZOOM
      },
      {
        duration: 1000,
        easing: "ease-in-out"
      }
    );
  } catch (error) {
    if (error?.name !== "AbortError") {
      console.error("Unable to reset map view:", error);
    }
  }
});

function escapeSql(value) {
  return String(value).replaceAll("'", "''");
}

function buildCircuitDefinitionExpression(race) {
  const escapedCircuit = escapeSql(race.circuit);
  const escapedLocation = escapeSql(race.location);

  return [
    `Name = '${escapedCircuit}'`,
    `Name LIKE '%${escapedLocation}%'`,
    `Location = '${escapedLocation}'`
  ].join(" OR ");
}

function syncLayerVisibility() {
  const showCircuitOverlay = hasActiveCircuitSelection && view.zoom >= CIRCUIT_OVERLAY_MIN_ZOOM;
  const hideForCircuitZoom = view.zoom >= CIRCUIT_OVERLAY_MIN_ZOOM && hasActiveCircuitSelection;
  circuitOverlayLayer.visible = showCircuitOverlay;
  travelRouteLayer.visible = userWantsTravelRoutes && !isAtCircuitZoom;
  raceLayer.visible = !showCircuitOverlay;
}

reactiveUtils.watch(
  () => travelRouteLayer.visible,
  (newVisible) => {
    userWantsTravelRoutes = newVisible;
  }
);

reactiveUtils.watch(
  () => view.zoom,
  () => {
    syncLayerVisibility();
  }
);

async function focusVenue(selectedFeature) {
  const requestId = ++focusRequestId;

  if (map.basemap?.id !== FOCUS_BASEMAP) {
    map.basemap = FOCUS_BASEMAP;
  }

  if (requestId !== focusRequestId) {
    return;
  }

  const raceName = selectedFeature.attributes?.name;
  const race = raceByName.get(raceName);
  if (race) {
    hasActiveCircuitSelection = true;
    circuitOverlayLayer.definitionExpression = buildCircuitDefinitionExpression(race);
    syncLayerVisibility();
  }

  try {
    await view.goTo(
      {
        target: selectedFeature.geometry,
        zoom: CIRCUIT_ZOOM
      },
      {
        duration: 1400,
        easing: "ease-in-out"
      }
    );

    if (view.zoom < CIRCUIT_ZOOM - 0.5) {
      view.zoom = CIRCUIT_ZOOM;
    }
  } catch (error) {
    if (error?.name !== "AbortError") {
      console.error("Unable to focus race venue:", error);
    }
  }
}

reactiveUtils.watch(
  () => view.popup.selectedFeature,
  async (selectedFeature) => {
    if (!selectedFeature || selectedFeature.layer !== raceLayer || !selectedFeature.geometry) {
      return;
    }

    await focusVenue(selectedFeature);
  }
);

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildWinnerCards(race) {
  return race.winners
    .filter((entry) => Number.isFinite(entry.year) && entry.year >= race.inauguralYear)
    .map((entry) => {
      const statusClass = entry.team === "Not Held" ? " is-muted" : "";
      return `
        <li class="winner-card${statusClass}">
          <span class="winner-year">${escapeHtml(entry.year)}</span>
          <div class="winner-meta">
            <span class="winner-name">${escapeHtml(entry.winner)}</span>
            <span class="winner-team">${escapeHtml(entry.team)}</span>
          </div>
        </li>`;
    })
    .join("");
}

function buildPopupMarkup(race) {
  return `
    <article class="race-popup" style="--race-primary:${race.theme.primary};--race-secondary:${race.theme.secondary};--race-accent:${race.theme.accent};">
      <header class="race-popup__hero">
        <div class="race-popup__eyebrow">
          <span class="round-pill">Round ${escapeHtml(race.round)}</span>
          <span class="date-pill">${escapeHtml(race.dateRange)}</span>
        </div>
        <h2>${escapeHtml(race.name)}</h2>
        <p>${escapeHtml(race.blurb)}</p>
      </header>

      <section class="race-popup__grid">
        <div class="popup-panel popup-panel--details">
          <h3>Track Details</h3>
          <dl class="detail-grid">
            <div>
              <dt>Location</dt>
              <dd>${escapeHtml(race.location)}, ${escapeHtml(race.country)}</dd>
            </div>
            <div>
              <dt>Circuit</dt>
              <dd>${escapeHtml(race.circuit)}</dd>
            </div>
            <div>
              <dt>Inaugural Year</dt>
              <dd>${escapeHtml(race.inauguralYear)}</dd>
            </div>
          </dl>
        </div>

        <div class="popup-panel">
          <h3>Past 5 Winners</h3>
          <ul class="winner-list">
            ${buildWinnerCards(race)}
          </ul>
        </div>
      </section>
    </article>`;
}

