const HQ = { name: "Traffic HQ", lat: 12.9724, lng: 77.5946 };

const VEHICLE_WIDTH = {
  two_wheeler: 0.8,
  scooter: 0.8,
  bike: 0.8,
  motor_cycle: 0.8,
  moped: 0.75,
  auto: 1.3,
  passenger_auto: 1.3,
  goods_auto: 1.35,
  car: 1.8,
  cab: 1.8,
  maxi_cab: 1.95,
  lcv: 2.3,
  lgv: 2.3,
  van: 2.2,
  bus: 2.6,
  private_bus: 2.6,
  bus_bmtc_ksrtc: 2.6,
  truck: 2.7
};

const VIOLATION_WEIGHT = {
  wrong_parking: 1.0,
  no_parking: 1.0,
  footpath: 0.82,
  parking_on_footpath: 0.82,
  junction: 1.55,
  parking_near_road_crossing: 1.55,
  parking_near_traffic_light_or_zebra_cross: 1.5,
  bus_stop: 1.38,
  parking_near_bustop_school_hospital_etc: 1.38,
  double_parked: 1.28,
  double_parking: 1.28,
  commercial_spillover: 1.16,
  parking_in_a_main_road: 1.42,
  parking_opposite_to_another_parked_vehicle: 1.2,
  wrong_side: 1.22,
  defective_number_plate: 0.55,
  refuse_to_go_for_hire: 0.5,
  unknown: 1.0
};

const DEMO_HOTSPOTS = [
  {
    id: "HS-01",
    name: "Indiranagar 100 Feet Road",
    area: "Indiranagar commercial arterial",
    lat: 12.9784,
    lng: 77.6408,
    criticality: 1.46,
    violations: 184,
    approved: 154,
    rejected: 18,
    unverified: 12,
    avgClearMins: 23,
    peak: ["evening", "afternoon"],
    violationMix: { no_parking: 68, junction: 36, double_parked: 48, bus_stop: 32 },
    vehicleMix: { two_wheeler: 78, car: 66, auto: 18, lcv: 16, bus: 6 },
    repeatOffenders: 18,
    effort: 2.2,
    offenderVehicles: ["KA03MN9142", "KA05HR2210", "KA01MJ7780"]
  },
  {
    id: "HS-02",
    name: "KR Market approach",
    area: "Market and bus interchange",
    lat: 12.9607,
    lng: 77.5767,
    criticality: 1.58,
    violations: 211,
    approved: 162,
    rejected: 35,
    unverified: 14,
    avgClearMins: 28,
    peak: ["morning", "afternoon"],
    violationMix: { commercial_spillover: 72, bus_stop: 44, junction: 52, no_parking: 43 },
    vehicleMix: { two_wheeler: 84, car: 46, auto: 32, lcv: 34, bus: 15 },
    repeatOffenders: 24,
    effort: 2.6,
    offenderVehicles: ["KA02AB4501", "KA04LC2088", "KA01C7792"]
  },
  {
    id: "HS-03",
    name: "Silk Board junction",
    area: "Signal junction and arterial merge",
    lat: 12.9177,
    lng: 77.6238,
    criticality: 1.72,
    violations: 142,
    approved: 123,
    rejected: 10,
    unverified: 9,
    avgClearMins: 31,
    peak: ["morning", "evening"],
    violationMix: { junction: 62, double_parked: 36, no_parking: 28, bus_stop: 16 },
    vehicleMix: { two_wheeler: 41, car: 58, auto: 15, lcv: 19, bus: 9 },
    repeatOffenders: 13,
    effort: 2.1,
    offenderVehicles: ["KA51TS6112", "KA03JR4419", "KA05MG3328"]
  },
  {
    id: "HS-04",
    name: "Marathahalli bridge",
    area: "Bridge landing near IT corridor",
    lat: 12.9569,
    lng: 77.7011,
    criticality: 1.55,
    violations: 158,
    approved: 118,
    rejected: 24,
    unverified: 16,
    avgClearMins: 26,
    peak: ["evening"],
    violationMix: { no_parking: 52, double_parked: 42, junction: 38, bus_stop: 26 },
    vehicleMix: { two_wheeler: 49, car: 73, auto: 12, lcv: 18, bus: 6 },
    repeatOffenders: 16,
    effort: 2.4,
    offenderVehicles: ["KA53P9011", "KA01NC7104", "KA05KM2994"]
  },
  {
    id: "HS-05",
    name: "MG Road and Brigade Road",
    area: "CBD shopping and metro zone",
    lat: 12.9757,
    lng: 77.6067,
    criticality: 1.5,
    violations: 171,
    approved: 139,
    rejected: 21,
    unverified: 11,
    avgClearMins: 21,
    peak: ["evening", "night"],
    violationMix: { no_parking: 64, footpath: 26, double_parked: 44, junction: 37 },
    vehicleMix: { two_wheeler: 89, car: 56, auto: 15, lcv: 7, bus: 4 },
    repeatOffenders: 21,
    effort: 2.0,
    offenderVehicles: ["KA01MR8080", "KA03HX1160", "KA04FA4412"]
  },
  {
    id: "HS-06",
    name: "Majestic bus terminal edge",
    area: "Transit hub frontage",
    lat: 12.9767,
    lng: 77.5713,
    criticality: 1.62,
    violations: 167,
    approved: 126,
    rejected: 30,
    unverified: 11,
    avgClearMins: 24,
    peak: ["morning", "evening", "night"],
    violationMix: { bus_stop: 58, no_parking: 52, commercial_spillover: 31, double_parked: 26 },
    vehicleMix: { two_wheeler: 54, car: 42, auto: 38, lcv: 17, bus: 16 },
    repeatOffenders: 19,
    effort: 2.5,
    offenderVehicles: ["KA02MM1420", "KA01B5566", "KA05ET7719"]
  },
  {
    id: "HS-07",
    name: "Koramangala 5th Block",
    area: "Restaurants and late evening demand",
    lat: 12.9346,
    lng: 77.6205,
    criticality: 1.24,
    violations: 126,
    approved: 101,
    rejected: 15,
    unverified: 10,
    avgClearMins: 18,
    peak: ["evening", "night"],
    violationMix: { no_parking: 48, footpath: 28, double_parked: 34, commercial_spillover: 16 },
    vehicleMix: { two_wheeler: 72, car: 39, auto: 8, lcv: 5, bus: 2 },
    repeatOffenders: 15,
    effort: 1.4,
    offenderVehicles: ["KA01HP7004", "KA05NL1818", "KA03PB2190"]
  },
  {
    id: "HS-08",
    name: "Whitefield ITPL gate",
    area: "IT park access road",
    lat: 12.9879,
    lng: 77.7377,
    criticality: 1.38,
    violations: 138,
    approved: 105,
    rejected: 20,
    unverified: 13,
    avgClearMins: 25,
    peak: ["morning", "evening"],
    violationMix: { no_parking: 50, bus_stop: 25, double_parked: 34, junction: 29 },
    vehicleMix: { two_wheeler: 43, car: 67, auto: 9, lcv: 14, bus: 5 },
    repeatOffenders: 12,
    effort: 2.3,
    offenderVehicles: ["KA53EW2120", "KA03KC9099", "KA05FH3131"]
  },
  {
    id: "HS-09",
    name: "Hebbal flyover service road",
    area: "Airport corridor merge",
    lat: 13.0358,
    lng: 77.597,
    criticality: 1.68,
    violations: 113,
    approved: 96,
    rejected: 8,
    unverified: 9,
    avgClearMins: 30,
    peak: ["morning", "evening"],
    violationMix: { junction: 42, no_parking: 34, double_parked: 21, bus_stop: 16 },
    vehicleMix: { two_wheeler: 29, car: 48, auto: 9, lcv: 18, bus: 9 },
    repeatOffenders: 11,
    effort: 1.9,
    offenderVehicles: ["KA04ER1209", "KA01MD7701", "KA51TT9912"]
  },
  {
    id: "HS-10",
    name: "Jayanagar 4th Block",
    area: "Shopping complex and bus stop",
    lat: 12.9299,
    lng: 77.5833,
    criticality: 1.32,
    violations: 121,
    approved: 93,
    rejected: 18,
    unverified: 10,
    avgClearMins: 20,
    peak: ["afternoon", "evening"],
    violationMix: { no_parking: 45, footpath: 22, bus_stop: 30, commercial_spillover: 24 },
    vehicleMix: { two_wheeler: 66, car: 37, auto: 11, lcv: 5, bus: 2 },
    repeatOffenders: 14,
    effort: 1.5,
    offenderVehicles: ["KA05MS4308", "KA01LY8881", "KA03HA4040"]
  },
  {
    id: "HS-11",
    name: "Yeshwanthpur station road",
    area: "Rail station and goods movement",
    lat: 13.0285,
    lng: 77.5408,
    criticality: 1.44,
    violations: 117,
    approved: 82,
    rejected: 25,
    unverified: 10,
    avgClearMins: 27,
    peak: ["morning", "afternoon"],
    violationMix: { commercial_spillover: 30, bus_stop: 26, no_parking: 36, double_parked: 25 },
    vehicleMix: { two_wheeler: 38, car: 35, auto: 14, lcv: 24, bus: 6 },
    repeatOffenders: 17,
    effort: 2.0,
    offenderVehicles: ["KA04LG4420", "KA02AD7710", "KA05KW2022"]
  },
  {
    id: "HS-12",
    name: "BTM Layout 16th Main",
    area: "Narrow mixed-use corridor",
    lat: 12.9166,
    lng: 77.6101,
    criticality: 1.2,
    violations: 96,
    approved: 76,
    rejected: 12,
    unverified: 8,
    avgClearMins: 17,
    peak: ["evening", "night"],
    violationMix: { no_parking: 40, footpath: 24, double_parked: 22, junction: 10 },
    vehicleMix: { two_wheeler: 61, car: 27, auto: 5, lcv: 2, bus: 1 },
    repeatOffenders: 9,
    effort: 1.2,
    offenderVehicles: ["KA05ND3310", "KA03MC1910", "KA01QH0202"]
  }
];

const state = {
  hotspots: structuredClone(DEMO_HOTSPOTS),
  shift: "evening",
  units: 2,
  strategy: "impact",
  selectedId: "HS-01",
  source: "Demo approvals",
  metadata: null,
  map: null,
  markers: new Map(),
  routeLine: null
};

const dom = {
  dataMode: document.getElementById("dataMode"),
  coverageMetric: document.getElementById("coverageMetric"),
  gainMetric: document.getElementById("gainMetric"),
  confidenceMetric: document.getElementById("confidenceMetric"),
  shiftSelect: document.getElementById("shiftSelect"),
  unitRange: document.getElementById("unitRange"),
  unitValue: document.getElementById("unitValue"),
  csvInput: document.getElementById("csvInput"),
  csvStatus: document.getElementById("csvStatus"),
  resetData: document.getElementById("resetData"),
  priorityList: document.getElementById("priorityList"),
  queueCount: document.getElementById("queueCount"),
  detailRank: document.getElementById("detailRank"),
  detailConfidence: document.getElementById("detailConfidence"),
  detailName: document.getElementById("detailName"),
  detailArea: document.getElementById("detailArea"),
  detailDelay: document.getElementById("detailDelay"),
  detailYield: document.getElementById("detailYield"),
  detailOffenders: document.getElementById("detailOffenders"),
  detailPeak: document.getElementById("detailPeak"),
  detailReason: document.getElementById("detailReason"),
  routeList: document.getElementById("routeList"),
  routeDistance: document.getElementById("routeDistance"),
  targetedMinutes: document.getElementById("targetedMinutes"),
  baselineMinutes: document.getElementById("baselineMinutes"),
  targetedBar: document.getElementById("targetedBar"),
  baselineBar: document.getElementById("baselineBar"),
  offenderTable: document.getElementById("offenderTable"),
  labelShare: document.getElementById("labelShare"),
  highConfidenceCount: document.getElementById("highConfidenceCount"),
  confidenceSource: document.getElementById("confidenceSource"),
  modelPRAucDock: document.getElementById("modelPRAucDock"),
  labelSource: document.getElementById("labelSource"),
  modelType: document.getElementById("modelType"),
  mlPRAuc: document.getElementById("mlPRAuc"),
  mlF1: document.getElementById("mlF1"),
  mlTestRows: document.getElementById("mlTestRows"),
  mlSignals: document.getElementById("mlSignals"),
  mapFallback: document.getElementById("mapFallback"),
  lastUpdated: document.getElementById("lastUpdated"),
  coverageLabel: document.getElementById("coverageLabel")
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function sumValues(object) {
  return Object.values(object || {}).reduce((total, value) => total + Number(value || 0), 0);
}

function formatInt(value) {
  return Math.round(value).toLocaleString("en-IN");
}

function formatOne(value) {
  return Number(value).toLocaleString("en-IN", { maximumFractionDigits: 1 });
}

function titleize(value) {
  return String(value || "")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (match) => match.toUpperCase());
}

function normalizeKey(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
}

function getPeakMultiplier(hotspot) {
  if (state.shift === "all") return 1.06;
  return hotspot.peak.includes(state.shift) ? 1.35 : 0.72;
}

function weightedVehicleWidth(vehicleMix) {
  const total = sumValues(vehicleMix);
  if (!total) return 1.45;
  return Object.entries(vehicleMix).reduce((acc, [type, count]) => {
    return acc + (VEHICLE_WIDTH[normalizeKey(type)] || 1.55) * Number(count || 0);
  }, 0) / total;
}

function weightedSeverity(violationMix) {
  const total = sumValues(violationMix);
  if (!total) return 1;
  return Object.entries(violationMix).reduce((acc, [type, count]) => {
    return acc + (VIOLATION_WEIGHT[normalizeKey(type)] || VIOLATION_WEIGHT.unknown) * Number(count || 0);
  }, 0) / total;
}

function computeMetrics(hotspot) {
  const reports = hotspot.approved + hotspot.rejected + hotspot.unverified;
  const labelConfidence = reports ? (hotspot.approved + hotspot.unverified * 0.35) / reports : 0.62;
  const confidence = Number.isFinite(Number(hotspot.mlConfidence))
    ? Number(hotspot.mlConfidence)
    : labelConfidence;
  const width = weightedVehicleWidth(hotspot.vehicleMix);
  const severity = weightedSeverity(hotspot.violationMix);
  const peakMultiplier = getPeakMultiplier(hotspot);
  const obstructionHours = hotspot.violations * width * (hotspot.avgClearMins / 60);
  const delayMinutes = obstructionHours * severity * hotspot.criticality * peakMultiplier * 8.4;
  const repeatBonus = 1 + clamp(hotspot.repeatOffenders * 0.012, 0, 0.26);
  const officerHours = Math.max(0.8, hotspot.effort || 1.6);
  const priority = (delayMinutes * confidence * repeatBonus) / officerHours;

  return {
    ...hotspot,
    confidence,
    confidencePct: Math.round(confidence * 100),
    width,
    severity,
    peakMultiplier,
    obstructionHours,
    delayMinutes,
    officerHours,
    priority,
    routeScore: scoreForStrategy(priority, delayMinutes, confidence, hotspot.repeatOffenders)
  };
}

function scoreForStrategy(priority, delayMinutes, confidence, repeatOffenders) {
  if (state.strategy === "confidence") {
    return delayMinutes * confidence;
  }
  if (state.strategy === "offenders") {
    return priority * (1 + repeatOffenders / 18);
  }
  return priority;
}

function getRankedHotspots() {
  return state.hotspots.map(computeMetrics).sort((a, b) => b.routeScore - a.routeScore);
}

function impactClass(metric, ranked) {
  const top = ranked[0]?.routeScore || 1;
  const ratio = metric.routeScore / top;
  if (ratio >= 0.68) return "high";
  if (ratio >= 0.38) return "medium";
  return "low";
}

function markerSize(metric, ranked) {
  const top = ranked[0]?.routeScore || 1;
  return Math.round(28 + clamp(metric.routeScore / top, 0.2, 1) * 30);
}

function haversine(a, b) {
  const toRad = (value) => (value * Math.PI) / 180;
  const radiusKm = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * radiusKm * Math.asin(Math.sqrt(h));
}

function nearestNeighbor(points) {
  const remaining = [...points];
  const route = [];
  let current = HQ;
  let distance = 0;

  while (remaining.length) {
    let bestIndex = 0;
    let bestDistance = Number.POSITIVE_INFINITY;
    remaining.forEach((point, index) => {
      const candidateDistance = haversine(current, point);
      if (candidateDistance < bestDistance) {
        bestDistance = candidateDistance;
        bestIndex = index;
      }
    });
    const next = remaining.splice(bestIndex, 1)[0];
    distance += bestDistance;
    route.push(next);
    current = next;
  }

  return { route, distance };
}

function getCoverageCount() {
  return clamp(state.units * 2, 1, state.hotspots.length);
}

function getCoverage(ranked) {
  const top = ranked.slice(0, getCoverageCount());
  const targeted = top.reduce((sum, hotspot) => sum + hotspot.delayMinutes * hotspot.confidence, 0);
  const citywideAverage =
    ranked.reduce((sum, hotspot) => sum + hotspot.delayMinutes * hotspot.confidence, 0) /
    Math.max(1, ranked.length);
  const baseline = citywideAverage * top.length * 0.82;
  return { top, targeted, baseline: Math.max(1, baseline) };
}

function initMap() {
  if (!window.L) {
    dom.mapFallback.classList.remove("hidden");
    document.getElementById("map").classList.add("hidden");
    return;
  }

  state.map = L.map("map", {
    zoomControl: false,
    attributionControl: false
  }).setView([12.9716, 77.5946], 11);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(state.map);

  L.control.zoom({ position: "bottomright" }).addTo(state.map);
}

function updateMap(ranked, selected) {
  if (!state.map) {
    renderFallbackMap(ranked);
    return;
  }

  const rankedById = new Map(ranked.map((hotspot, index) => [hotspot.id, { hotspot, index }]));
  for (const [id, marker] of state.markers.entries()) {
    if (!rankedById.has(id)) {
      marker.remove();
      state.markers.delete(id);
    }
  }

  ranked.forEach((hotspot, index) => {
    const size = markerSize(hotspot, ranked);
    const markerHtml = `<div class="hotspot-marker ${impactClass(hotspot, ranked)}" style="width:${size}px;height:${size}px">${index + 1}</div>`;
    const icon = L.divIcon({
      html: markerHtml,
      className: "",
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2]
    });

    let marker = state.markers.get(hotspot.id);
    if (!marker) {
      marker = L.marker([hotspot.lat, hotspot.lng], { icon }).addTo(state.map);
      marker.on("click", () => {
        state.selectedId = hotspot.id;
        render();
      });
      state.markers.set(hotspot.id, marker);
    } else {
      marker.setLatLng([hotspot.lat, hotspot.lng]);
      marker.setIcon(icon);
    }

    marker.bindTooltip(`${index + 1}. ${hotspot.name}<br>${formatInt(hotspot.delayMinutes)} congestion-min`, {
      direction: "top",
      offset: [0, -8]
    });
    marker.setZIndexOffset(hotspot.id === selected.id ? 1000 : 200 - index);
  });

  const { top } = getCoverage(ranked);
  const { route } = nearestNeighbor(top);
  const routeLatLngs = route.map((point) => [point.lat, point.lng]);
  if (state.routeLine) state.routeLine.remove();
  if (routeLatLngs.length) {
    state.routeLine = L.polyline(routeLatLngs, {
      color: "#2459d6",
      weight: 4,
      opacity: 0.82,
      dashArray: "7 7"
    }).addTo(state.map);
  }
}

function renderFallbackMap(ranked) {
  dom.mapFallback.innerHTML = "";
  dom.mapFallback.classList.remove("hidden");
  document.getElementById("map").classList.add("hidden");

  const minLat = Math.min(...ranked.map((h) => h.lat));
  const maxLat = Math.max(...ranked.map((h) => h.lat));
  const minLng = Math.min(...ranked.map((h) => h.lng));
  const maxLng = Math.max(...ranked.map((h) => h.lng));

  ranked.forEach((hotspot) => {
    const x = ((hotspot.lng - minLng) / (maxLng - minLng || 1)) * 78 + 11;
    const y = (1 - (hotspot.lat - minLat) / (maxLat - minLat || 1)) * 76 + 12;
    const button = document.createElement("button");
    button.className = "fallback-hotspot";
    button.style.left = `${x}%`;
    button.style.top = `${y}%`;
    button.style.setProperty("--size", `${markerSize(hotspot, ranked)}px`);
    button.style.setProperty("--color", hotspot.routeScore / ranked[0].routeScore > 0.68 ? "#c84734" : "#d18a19");
    button.title = hotspot.name;
    button.addEventListener("click", () => {
      state.selectedId = hotspot.id;
      render();
    });
    dom.mapFallback.appendChild(button);
  });
}

function renderPriorityList(ranked) {
  dom.priorityList.innerHTML = "";
  ranked.forEach((hotspot, index) => {
    const button = document.createElement("button");
    button.className = `priority-card${hotspot.id === state.selectedId ? " active" : ""}`;
    button.type = "button";
    button.innerHTML = `
      <span class="rank-badge">${index + 1}</span>
      <span class="priority-main">
        <strong>${hotspot.name}</strong>
        <span>${titleize(hotspot.area)} | ${hotspot.confidencePct}% valid</span>
      </span>
      <span class="priority-score">
        <strong>${formatInt(hotspot.routeScore)}</strong>
        <span>score</span>
      </span>
    `;
    button.addEventListener("click", () => {
      state.selectedId = hotspot.id;
      render();
    });
    dom.priorityList.appendChild(button);
  });
  dom.queueCount.textContent = `${ranked.length} hotspots`;
}

function renderDetail(ranked) {
  const selected = ranked.find((hotspot) => hotspot.id === state.selectedId) || ranked[0];
  state.selectedId = selected.id;
  const rank = ranked.findIndex((hotspot) => hotspot.id === selected.id) + 1;
  const primaryViolation = Object.entries(selected.violationMix).sort((a, b) => b[1] - a[1])[0]?.[0] || "no_parking";
  const primaryVehicle = Object.entries(selected.vehicleMix).sort((a, b) => b[1] - a[1])[0]?.[0] || "car";

  dom.detailRank.textContent = `Rank #${rank}`;
  dom.detailConfidence.textContent = `${selected.confidencePct}% valid`;
  dom.detailName.textContent = selected.name;
  dom.detailArea.textContent = titleize(selected.area);
  dom.detailDelay.textContent = `${formatInt(selected.delayMinutes)} min`;
  dom.detailYield.textContent = `${formatInt(selected.priority)}/hr`;
  dom.detailOffenders.textContent = String(selected.repeatOffenders);
  dom.detailPeak.textContent = selected.peak.map(titleize).join(", ");
  const confidencePhrase = Number.isFinite(Number(selected.mlConfidence))
    ? `The ML validity model gives this hotspot ${selected.confidencePct}% report confidence`
    : `The label-derived confidence is ${selected.confidencePct}%`;
  dom.detailReason.textContent = `${formatInt(selected.violations)} reports, ${titleize(primaryViolation)} dominates, ${titleize(primaryVehicle)} obstruction is common, and the ${state.shift === "all" ? "full-day" : titleize(state.shift)} window applies a ${formatOne(selected.peakMultiplier)}x peak factor. ${confidencePhrase}.`;

  return selected;
}

function renderRoute(ranked) {
  const { top } = getCoverage(ranked);
  const { route, distance } = nearestNeighbor(top);
  dom.routeList.innerHTML = "";
  route.slice(0, 8).forEach((hotspot) => {
    const li = document.createElement("li");
    li.textContent = hotspot.name;
    dom.routeList.appendChild(li);
  });
  dom.routeDistance.textContent = `${formatOne(distance)} km`;
}

function renderSimulator(ranked) {
  const coverage = getCoverage(ranked);
  const gain = coverage.targeted / coverage.baseline;
  const maxValue = Math.max(coverage.targeted, coverage.baseline);
  dom.targetedMinutes.textContent = `${formatInt(coverage.targeted)} congestion-min`;
  dom.baselineMinutes.textContent = `${formatInt(coverage.baseline)} congestion-min`;
  dom.targetedBar.style.width = `${(coverage.targeted / maxValue) * 100}%`;
  dom.baselineBar.style.width = `${(coverage.baseline / maxValue) * 100}%`;
  dom.coverageMetric.textContent = `${coverage.top.length} hotspots`;
  dom.gainMetric.textContent = `${formatOne(gain)}x`;
  dom.coverageLabel.textContent = `${state.units} units`;
}

function renderOffenders(ranked) {
  const offenderMap = new Map();
  ranked.forEach((hotspot) => {
    if (Array.isArray(hotspot.offenderDetails) && hotspot.offenderDetails.length) {
      hotspot.offenderDetails.forEach((detail) => {
        const vehicle = detail.vehicle;
        if (!vehicle) return;
        const existing = offenderMap.get(vehicle) || {
          vehicle,
          hits: 0,
          localHits: 0,
          zone: hotspot.name
        };
        existing.hits = Math.max(existing.hits, Number(detail.hits || 0));
        existing.localHits = Math.max(existing.localHits, Number(detail.localHits || 0));
        existing.zone = detail.zone || hotspot.name;
        offenderMap.set(vehicle, existing);
      });
      return;
    }

    (hotspot.offenderVehicles || []).forEach((vehicle, index) => {
      const existing = offenderMap.get(vehicle) || {
        vehicle,
        hits: Math.max(2, hotspot.repeatOffenders - index * 4),
        localHits: Math.max(1, hotspot.repeatOffenders - index * 4),
        zone: hotspot.name
      };
      existing.hits = Math.max(existing.hits, Math.max(2, hotspot.repeatOffenders - index * 4));
      offenderMap.set(vehicle, existing);
    });
  });

  const offenders = [...offenderMap.values()].sort((a, b) => b.hits - a.hits).slice(0, 7);
  dom.offenderTable.innerHTML = "";
  offenders.forEach((offender) => {
    const action = offender.hits >= 25 ? "Tow watch" : offender.hits >= 10 ? "Escalate fine" : "Warning";
    const actionClass = offender.hits >= 25 ? "tow" : offender.hits >= 10 ? "escalate" : "";
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${offender.vehicle}</td>
      <td>${offender.hits}${offender.localHits ? ` (${offender.localHits} here)` : ""}</td>
      <td>${offender.zone}</td>
      <td><span class="action-pill ${actionClass}">${action}</span></td>
    `;
    dom.offenderTable.appendChild(tr);
  });
}

function renderModelStats(ranked) {
  const computedTotals = ranked.reduce(
    (acc, hotspot) => {
      acc.approved += hotspot.approved;
      acc.rejected += hotspot.rejected;
      acc.unverified += hotspot.unverified;
      return acc;
    },
    { approved: 0, rejected: 0, unverified: 0 }
  );
  const totals = state.metadata?.statusCounts || computedTotals;
  const labeled = (totals.approved || 0) + (totals.rejected || 0);
  const all = labeled + (totals.unverified || 0);
  const highConfidence = ranked.filter((hotspot) => hotspot.confidence >= 0.78).length;
  const avgConfidence = ranked.reduce((sum, hotspot) => sum + hotspot.confidence, 0) / ranked.length;
  const metrics = state.metadata?.modelMetrics || null;
  const source = state.metadata?.confidenceSource || "Label confidence fallback";
  const signals = metrics?.topSignals?.length
    ? metrics.topSignals.slice(0, 3).map((item) => item.signal).join(", ")
    : "approved/rejected labels";

  dom.confidenceMetric.textContent = `${Math.round(avgConfidence * 100)}% avg`;
  dom.labelShare.textContent = `${Math.round((labeled / Math.max(1, all)) * 100)}% labeled`;
  dom.highConfidenceCount.textContent = `${highConfidence}/${ranked.length}`;
  dom.confidenceSource.textContent = source.replace("Supervised ", "");
  dom.modelPRAucDock.textContent = metrics ? metrics.prAuc.toFixed(3) : "--";
  dom.labelSource.textContent = state.source;
  dom.modelType.textContent = metrics?.modelType || "Validity score fallback";
  dom.mlPRAuc.textContent = metrics ? metrics.prAuc.toFixed(3) : "--";
  dom.mlF1.textContent = metrics ? metrics.f1.toFixed(3) : "--";
  dom.mlTestRows.textContent = metrics ? formatInt(metrics.testRows) : "--";
  dom.mlSignals.textContent = metrics
    ? `Trained on approved vs rejected/duplicate reports. Strongest signals: ${signals}.`
    : "Using label ratios until an uploaded CSV is scored by the model.";
}

async function loadOfficialDataset() {
  try {
    const response = await fetch("official_hotspots.json?v=1", { cache: "no-store" });
    if (!response.ok) return;
    const payload = await response.json();
    if (!Array.isArray(payload.hotspots) || !payload.hotspots.length) return;

    state.hotspots = payload.hotspots;
    state.metadata = payload.metadata || null;
    state.selectedId = payload.hotspots[0].id;
    state.source = "Official organizer labels";
    dom.dataMode.textContent = "Official CSV";
    dom.csvStatus.textContent = `${formatInt(payload.metadata?.totalRows || payload.hotspots.length)} rows condensed to ${payload.hotspots.length} hotspots`;
    render();
  } catch (error) {
    dom.csvStatus.textContent = "Using localized demo feed";
  }
}

function render() {
  const ranked = getRankedHotspots();
  if (!ranked.length) return;
  const selected = renderDetail(ranked);
  renderPriorityList(ranked);
  renderRoute(ranked);
  renderSimulator(ranked);
  renderOffenders(ranked);
  renderModelStats(ranked);
  updateMap(ranked, selected);
  dom.unitValue.textContent = `${state.units} ${state.units === 1 ? "unit" : "units"}`;
  dom.lastUpdated.textContent = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

function parseCSV(text) {
  const rows = [];
  let current = "";
  let row = [];
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];
    if (char === '"' && quoted && next === '"') {
      current += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(current);
      current = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(current);
      if (row.some((value) => value.trim() !== "")) rows.push(row);
      row = [];
      current = "";
    } else {
      current += char;
    }
  }

  row.push(current);
  if (row.some((value) => value.trim() !== "")) rows.push(row);
  if (rows.length < 2) return [];

  const headers = rows[0].map(normalizeKey);
  return rows.slice(1).map((values) => {
    const record = {};
    headers.forEach((header, index) => {
      record[header] = values[index]?.trim() || "";
    });
    return record;
  });
}

function pick(record, keys) {
  for (const key of keys) {
    const normalized = normalizeKey(key);
    if (record[normalized] !== undefined && record[normalized] !== "") return record[normalized];
  }
  return "";
}

function numberFrom(record, keys, fallback = 0) {
  const value = Number(pick(record, keys));
  return Number.isFinite(value) ? value : fallback;
}

function classifyStatus(status) {
  const value = normalizeKey(status);
  if (/approved|valid|accepted|true|yes/.test(value)) return "approved";
  if (/rejected|invalid|false|no|noise/.test(value)) return "rejected";
  return "unverified";
}

function inferShift(timestamp) {
  const hourMatch = String(timestamp || "").match(/\b([01]?\d|2[0-3]):/);
  if (!hourMatch) return "all";
  const hour = Number(hourMatch[1]);
  if (hour >= 6 && hour < 11) return "morning";
  if (hour >= 11 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 22) return "evening";
  return "night";
}

function inferCriticality(text) {
  const value = normalizeKey(text);
  let score = 1.12;
  if (/junction|signal|circle|flyover|bridge|merge/.test(value)) score += 0.36;
  if (/metro|bus|station|terminal|market/.test(value)) score += 0.25;
  if (/arterial|main|ring|corridor|road/.test(value)) score += 0.14;
  if (/school|hospital/.test(value)) score += 0.1;
  return clamp(score, 1.05, 1.75);
}

function bump(object, key, count = 1) {
  const normalized = normalizeKey(key || "unknown");
  object[normalized] = (object[normalized] || 0) + count;
}

function splitViolations(value) {
  const parts = String(value || "no_parking")
    .split(/[;|]/)
    .map(normalizeKey)
    .filter(Boolean);
  return parts.length ? parts : ["no_parking"];
}

function hotspotsFromRecords(records) {
  const hasHotspotRows = records.some((record) => pick(record, ["violations", "violation_count", "count"]));
  if (hasHotspotRows) {
    const hotspots = records
      .map((record, index) => {
        const lat = numberFrom(record, ["lat", "latitude"], Number.NaN);
        const lng = numberFrom(record, ["lng", "lon", "longitude"], Number.NaN);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
        const name = pick(record, ["name", "hotspot", "location", "area", "address"]) || `Uploaded hotspot ${index + 1}`;
        const violations = numberFrom(record, ["violations", "violation_count", "count"], 1);
        const approved = numberFrom(record, ["approved", "valid", "accepted"], Math.round(violations * 0.72));
        const rejected = numberFrom(record, ["rejected", "invalid", "noise"], Math.round(violations * 0.14));
        const unverified = Math.max(0, violations - approved - rejected);
        return {
          id: `UP-${index + 1}`,
          name,
          area: pick(record, ["area", "ward", "road_type", "location"]) || name,
          lat,
          lng,
          criticality: numberFrom(record, ["criticality", "road_weight"], inferCriticality(name)),
          violations,
          approved,
          rejected,
          unverified,
          avgClearMins: numberFrom(record, ["avg_clear_mins", "clearance_minutes", "duration"], 22),
          peak: [normalizeKey(pick(record, ["peak", "shift", "time_window"])) || "all"],
          violationMix: { [normalizeKey(pick(record, ["violation_type", "violation"]) || "no_parking")]: violations },
          vehicleMix: { [normalizeKey(pick(record, ["vehicle_type", "vehicle"]) || "car")]: violations },
          repeatOffenders: numberFrom(record, ["repeat_offenders", "offenders"], 0),
          effort: numberFrom(record, ["effort", "officer_hours"], 1.8),
          offenderVehicles: String(pick(record, ["vehicle_numbers", "vehicle_number", "plate"]))
            .split(/[;| ]/)
            .filter(Boolean)
            .slice(0, 3)
        };
      })
      .filter(Boolean);
    return hotspots;
  }

  const groups = new Map();
  const vehicleGlobal = new Map();

  records.forEach((record) => {
    const lat = numberFrom(record, ["lat", "latitude"], Number.NaN);
    const lng = numberFrom(record, ["lng", "lon", "longitude"], Number.NaN);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;

    const key = `${lat.toFixed(3)},${lng.toFixed(3)}`;
    const name = pick(record, ["location", "area", "address", "road", "place"]) || `Cluster ${key}`;
    const vehicleType = normalizeKey(pick(record, ["vehicle_type", "vehicle", "vehicle_category"]) || "car");
    const vehicleNumber = pick(record, ["vehicle_number", "plate", "registration_number", "reg_no"]);
    const status = classifyStatus(pick(record, ["status", "label", "validation", "decision", "approved"]));
    const shift = inferShift(pick(record, ["timestamp", "time", "date_time", "created_at"]));

    if (!groups.has(key)) {
      groups.set(key, {
        id: `CL-${groups.size + 1}`,
        name,
        area: name,
        lat,
        lng,
        criticality: inferCriticality(name),
        violations: 0,
        approved: 0,
        rejected: 0,
        unverified: 0,
        avgClearMins: 22,
        peakCounts: {},
        peak: ["all"],
        violationMix: {},
        vehicleMix: {},
        offenderCounts: new Map(),
        repeatOffenders: 0,
        effort: 1.6,
        offenderVehicles: []
      });
    }

    const group = groups.get(key);
    group.violations += 1;
    group[status] += 1;
    bump(group.vehicleMix, vehicleType);
    splitViolations(pick(record, ["violation_type", "violation", "violations", "offence"])).forEach((violation) => {
      bump(group.violationMix, violation);
    });
    if (shift !== "all") bump(group.peakCounts, shift);
    if (vehicleNumber) {
      group.offenderCounts.set(vehicleNumber, (group.offenderCounts.get(vehicleNumber) || 0) + 1);
      vehicleGlobal.set(vehicleNumber, (vehicleGlobal.get(vehicleNumber) || 0) + 1);
    }
  });

  return [...groups.values()].map((group) => {
    const peak = Object.entries(group.peakCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([key]) => key);
    const offenderVehicles = [...group.offenderCounts.entries()]
      .filter(([, count]) => count > 1)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([vehicle]) => vehicle);

    return {
      ...group,
      peak: peak.length ? peak : ["all"],
      repeatOffenders: offenderVehicles.length,
      offenderVehicles: offenderVehicles.length ? offenderVehicles : ["No repeats yet"],
      effort: clamp(1 + group.violations / 85 + offenderVehicles.length * 0.08, 0.9, 3.2)
    };
  });
}

function handleCSV(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const records = parseCSV(String(reader.result || ""));
    const hotspots = hotspotsFromRecords(records).filter((hotspot) => hotspot.violations > 0);
    if (!hotspots.length) {
      dom.csvStatus.textContent = "No usable lat/lng rows found";
      return;
    }
    state.hotspots = hotspots;
    state.selectedId = hotspots[0].id;
    state.source = "Uploaded labels";
    state.metadata = null;
    dom.dataMode.textContent = "Uploaded CSV";
    dom.csvStatus.textContent = `${hotspots.length} hotspots loaded`;
    render();
  };
  reader.readAsText(file);
}

function bindEvents() {
  dom.shiftSelect.addEventListener("change", (event) => {
    state.shift = event.target.value;
    render();
  });
  dom.unitRange.addEventListener("input", (event) => {
    state.units = Number(event.target.value);
    render();
  });
  document.querySelectorAll(".segment").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".segment").forEach((node) => node.classList.remove("active"));
      button.classList.add("active");
      state.strategy = button.dataset.strategy;
      render();
    });
  });
  dom.csvInput.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (file) handleCSV(file);
  });
  dom.resetData.addEventListener("click", () => {
    state.hotspots = structuredClone(DEMO_HOTSPOTS);
    state.selectedId = "HS-01";
    state.source = "Demo approvals";
    state.metadata = null;
    dom.dataMode.textContent = "Demo feed";
    dom.csvStatus.textContent = "Using localized demo feed";
    dom.csvInput.value = "";
    render();
  });
}

window.ParkPulse = {
  parseCSV,
  hotspotsFromRecords,
  computeMetrics,
  getRankedHotspots
};

initMap();
bindEvents();
render();
loadOfficialDataset();
