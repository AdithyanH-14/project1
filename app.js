const vehicles = [
  {
    name: "Toyota Camry Hybrid",
    brand: "Toyota",
    model: "Camry",
    variant: "XSE Hybrid",
    year: 2026,
    category: "Car",
    price: "$34,800",
    country: "Japan",
    fuel: "Hybrid",
    transmission: "eCVT",
    engine: "2.5L hybrid inline-4",
    horsepower: "225 hp",
    torque: "163 lb-ft",
    mileage: "51 mpg",
    topSpeed: "135 mph",
    range: "686 miles",
    safety: "5-star",
    warranty: "3 yr / 36,000 mi",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80",
    features: ["Adaptive cruise", "Lane tracing", "Wireless CarPlay", "Panoramic camera"],
    pros: ["Excellent economy", "Quiet cabin", "Strong reliability"],
    cons: ["No manual option", "Conservative handling"]
  },
  {
    name: "Tesla Model Y",
    brand: "Tesla",
    model: "Model Y",
    variant: "Long Range AWD",
    year: 2026,
    category: "EV",
    price: "$44,990",
    country: "USA",
    fuel: "Electric",
    transmission: "Single-speed",
    engine: "Dual electric motors",
    horsepower: "384 hp",
    torque: "376 lb-ft",
    mileage: "122 MPGe",
    topSpeed: "135 mph",
    range: "330 miles",
    safety: "5-star",
    warranty: "4 yr / 50,000 mi",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=900&q=80",
    features: ["Autopilot", "Glass roof", "Supercharging", "OTA updates"],
    pros: ["Fast charging network", "Strong range", "Minimal interior"],
    cons: ["Touchscreen-heavy controls", "Firm ride"]
  },
  {
    name: "Ford F-150",
    brand: "Ford",
    model: "F-150",
    variant: "Lariat 4x4",
    year: 2026,
    category: "Truck",
    price: "$57,400",
    country: "USA",
    fuel: "Petrol",
    transmission: "10-speed automatic",
    engine: "3.5L EcoBoost V6",
    horsepower: "400 hp",
    torque: "500 lb-ft",
    mileage: "22 mpg",
    topSpeed: "107 mph",
    range: "570 miles",
    safety: "5-star",
    warranty: "3 yr / 36,000 mi",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1605893477799-b99e3b8b93fe?auto=format&fit=crop&w=900&q=80",
    features: ["Pro Power onboard", "Tow tech", "360 camera", "Trailer assist"],
    pros: ["Huge capability", "Smart work features", "Many trims"],
    cons: ["Gets expensive", "Large city footprint"]
  },
  {
    name: "BMW X5",
    brand: "BMW",
    model: "X5",
    variant: "xDrive40i",
    year: 2026,
    category: "SUV",
    price: "$67,500",
    country: "Germany",
    fuel: "Petrol",
    transmission: "8-speed automatic",
    engine: "3.0L turbo inline-6",
    horsepower: "375 hp",
    torque: "398 lb-ft",
    mileage: "25 mpg",
    topSpeed: "130 mph",
    range: "520 miles",
    safety: "5-star",
    warranty: "4 yr / 50,000 mi",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
    features: ["Air suspension", "Curved display", "Parking assistant", "Premium audio"],
    pros: ["Refined powertrain", "Luxury cabin", "Sharp handling"],
    cons: ["Options add up", "Complex infotainment"]
  },
  {
    name: "Mercedes-Benz eActros",
    brand: "Mercedes-Benz",
    model: "eActros",
    variant: "LongHaul",
    year: 2026,
    category: "Truck",
    price: "$210,000",
    country: "Germany",
    fuel: "Electric",
    transmission: "Single-speed",
    engine: "Dual electric axle motors",
    horsepower: "536 hp",
    torque: "High instant torque",
    mileage: "Fleet dependent",
    topSpeed: "56 mph",
    range: "310 miles",
    safety: "Fleet safety suite",
    warranty: "Custom fleet plan",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=80",
    features: ["Megawatt charging ready", "Fleet telematics", "Active brake assist", "Low noise"],
    pros: ["Zero tailpipe emissions", "Strong urban logistics fit", "Low noise"],
    cons: ["Charging infrastructure needed", "High initial cost"]
  },
  {
    name: "Honda Gold Wing",
    brand: "Honda",
    model: "Gold Wing",
    variant: "Tour DCT",
    year: 2026,
    category: "Motorcycle",
    price: "$29,700",
    country: "Japan",
    fuel: "Petrol",
    transmission: "7-speed DCT",
    engine: "1833cc flat-six",
    horsepower: "125 hp",
    torque: "125 lb-ft",
    mileage: "42 mpg",
    topSpeed: "140 mph",
    range: "230 miles",
    safety: "ABS + airbag option",
    warranty: "3 yr unlimited mi",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80",
    features: ["Apple CarPlay", "Touring storage", "Electric screen", "DCT"],
    pros: ["Supreme comfort", "Smooth engine", "Touring tech"],
    cons: ["Heavy", "Premium price"]
  }
];

const grid = document.querySelector("#vehicle-grid");
const searchInput = document.querySelector("#vehicle-search");
const categoryFilter = document.querySelector("#category-filter");
const fuelFilter = document.querySelector("#fuel-filter");
const compareList = document.querySelector("#compare-list");
const dialog = document.querySelector("#vehicle-dialog");
const detailTarget = document.querySelector("#vehicle-details");
const searchStatus = document.querySelector("#search-status");
const suggestionList = document.querySelector("#vehicle-suggestions");
const searchPreview = document.querySelector("#search-results-preview");
const vehicleSection = document.querySelector("#vehicles");
const vehicleSectionTitle = document.querySelector("#vehicle-section-title");
const vehicleSectionCopy = document.querySelector("#vehicle-section-copy");
const selected = new Set();
let currentResults = vehicles;

function renderVehicles() {
  if (!grid) return;
  const query = (searchInput?.value || "").trim().toLowerCase();
  const category = categoryFilter?.value || "all";
  const fuel = fuelFilter?.value || "all";
  const filtered = vehicles.filter((vehicle) => {
    const haystack = Object.values(vehicle).flat().join(" ").toLowerCase();
    return haystack.includes(query)
      && (category === "all" || vehicle.category === category)
      && (fuel === "all" || vehicle.fuel === fuel);
  });
  currentResults = filtered;

  if (searchStatus) {
    const activeFilters = [
      query ? `"${searchInput.value.trim()}"` : "",
      category !== "all" ? category : "",
      fuel !== "all" ? fuel : ""
    ].filter(Boolean).join(" + ");
    searchStatus.textContent = `${filtered.length} vehicle${filtered.length === 1 ? "" : "s"} found${activeFilters ? ` for ${activeFilters}` : ""}.`;
  }

  if (vehicleSectionTitle && vehicleSectionCopy) {
    vehicleSectionTitle.textContent = query || category !== "all" || fuel !== "all"
      ? "Search results"
      : "Explore detailed vehicle profiles";
    vehicleSectionCopy.textContent = filtered.length
      ? "Matching vehicles are shown below. Open Details for full specifications or add vehicles to Compare."
      : "No matching vehicles found. Try a broader brand, fuel type, category, or price search.";
  }

  if (searchPreview) {
    searchPreview.innerHTML = filtered.slice(0, 3).map((vehicle) => `
      <button class="preview-result" type="button" data-details="${vehicle.name}">
        <strong>${vehicle.name}</strong>
        <span>${vehicle.brand} • ${vehicle.category} • ${vehicle.fuel} • ${vehicle.price}</span>
      </button>
    `).join("") || `<div class="preview-result"><strong>No matches</strong><span>Try Tesla, Toyota, BMW, Electric, SUV, Truck, or Petrol.</span></div>`;
  }

  grid.innerHTML = filtered.map((vehicle, index) => `
    <article class="vehicle-card" style="animation-delay:${index * 70}ms">
      <img src="${vehicle.image}" alt="${vehicle.name}">
      <div class="vehicle-card-content">
        <h3>${vehicle.name}</h3>
        <div class="meta-row">
          <span class="pill">${vehicle.brand}</span>
          <span class="pill">${vehicle.category}</span>
          <span class="pill">${vehicle.fuel}</span>
        </div>
        <div class="price">${vehicle.price}</div>
        <div class="rating-row">
          <span>${vehicle.horsepower}</span>
          <span>${vehicle.mileage}</span>
          <span>${vehicle.rating} stars</span>
        </div>
        <div class="card-actions">
          <button class="button primary" type="button" data-details="${vehicle.name}">Details</button>
          <button class="button ghost" type="button" data-compare="${vehicle.name}">${selected.has(vehicle.name) ? "Selected" : "Compare"}</button>
        </div>
      </div>
    </article>
  `).join("") || `<p>No matching vehicles found. Try a different search or filter.</p>`;
}

function resetSearch() {
  if (searchInput) searchInput.value = "";
  if (categoryFilter) categoryFilter.value = "all";
  if (fuelFilter) fuelFilter.value = "all";
  renderVehicles();
  searchInput?.focus();
}

function runSearchAndShowResults() {
  renderVehicles();
  if (currentResults.length === 1) {
    showDetails(currentResults[0].name);
    return;
  }
  vehicleSection?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderCompare() {
  if (!compareList) return;
  const rows = [...selected].map((name) => vehicles.find((vehicle) => vehicle.name === name)).filter(Boolean);
  if (!rows.length) {
    compareList.textContent = "No vehicles selected yet.";
    return;
  }
  compareList.innerHTML = `
    <table>
      <thead><tr><th>Vehicle</th><th>Price</th><th>Power</th><th>Mileage</th><th>Fuel</th><th>Safety</th><th>Rating</th></tr></thead>
      <tbody>
        ${rows.map((vehicle) => `<tr><td>${vehicle.name}</td><td>${vehicle.price}</td><td>${vehicle.horsepower}</td><td>${vehicle.mileage}</td><td>${vehicle.fuel}</td><td>${vehicle.safety}</td><td>${vehicle.rating}</td></tr>`).join("")}
      </tbody>
    </table>
  `;
}

function showDetails(name) {
  const vehicle = vehicles.find((item) => item.name === name);
  if (!vehicle || !dialog || !detailTarget) return;
  detailTarget.innerHTML = `
    <div class="detail-hero">
      <img src="${vehicle.image}" alt="${vehicle.name}">
      <div>
        <p class="eyebrow">${vehicle.brand} ${vehicle.year}</p>
        <h2>${vehicle.name}</h2>
        <p>${vehicle.variant} from ${vehicle.country}. Includes gallery placeholder, 360 view placeholder, video-ready profile, expert notes, pros, cons, and specification table.</p>
        <ul class="detail-list">
          <li><strong>Model</strong><br>${vehicle.model}</li>
          <li><strong>Variant</strong><br>${vehicle.variant}</li>
          <li><strong>Category</strong><br>${vehicle.category}</li>
          <li><strong>Price</strong><br>${vehicle.price}</li>
          <li><strong>Top Speed</strong><br>${vehicle.topSpeed}</li>
          <li><strong>Range</strong><br>${vehicle.range}</li>
        </ul>
      </div>
    </div>
    <h3>Specifications</h3>
    <table>
      <tbody>
        <tr><th>Engine / Motor</th><td>${vehicle.engine}</td></tr>
        <tr><th>Power</th><td>${vehicle.horsepower}</td></tr>
        <tr><th>Torque</th><td>${vehicle.torque}</td></tr>
        <tr><th>Transmission</th><td>${vehicle.transmission}</td></tr>
        <tr><th>Fuel Economy</th><td>${vehicle.mileage}</td></tr>
        <tr><th>Safety Rating</th><td>${vehicle.safety}</td></tr>
        <tr><th>Warranty</th><td>${vehicle.warranty}</td></tr>
        <tr><th>Features</th><td>${vehicle.features.join(", ")}</td></tr>
        <tr><th>Pros</th><td>${vehicle.pros.join(", ")}</td></tr>
        <tr><th>Cons</th><td>${vehicle.cons.join(", ")}</td></tr>
      </tbody>
    </table>
  `;
  dialog.showModal();
}

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  localStorage.setItem("vehiclehub-theme", next);
  document.querySelector("[data-theme-toggle]").textContent = next === "light" ? "Dark" : "Light";
}

document.documentElement.dataset.theme = localStorage.getItem("vehiclehub-theme") || "dark";
document.querySelector("[data-theme-toggle]")?.addEventListener("click", toggleTheme);
document.querySelector("[data-theme-toggle]")?.replaceChildren(document.createTextNode(document.documentElement.dataset.theme === "light" ? "Dark" : "Light"));

if (suggestionList) {
  const suggestions = new Set();
  vehicles.forEach((vehicle) => {
    [vehicle.name, vehicle.brand, vehicle.model, vehicle.variant, vehicle.category, vehicle.fuel, vehicle.country, vehicle.price].forEach((value) => suggestions.add(value));
  });
  suggestionList.innerHTML = [...suggestions].sort().map((value) => `<option value="${value}"></option>`).join("");
}

searchInput?.addEventListener("input", renderVehicles);
searchInput?.addEventListener("search", renderVehicles);
searchInput?.addEventListener("keyup", (event) => {
  if (event.key === "Enter") runSearchAndShowResults();
});
categoryFilter?.addEventListener("input", renderVehicles);
categoryFilter?.addEventListener("change", renderVehicles);
fuelFilter?.addEventListener("input", renderVehicles);
fuelFilter?.addEventListener("change", renderVehicles);
document.querySelector("[data-run-search]")?.addEventListener("click", runSearchAndShowResults);
document.querySelector("[data-clear-search]")?.addEventListener("click", resetSearch);

document.addEventListener("click", (event) => {
  const detailsButton = event.target.closest("[data-details]");
  const compareButton = event.target.closest("[data-compare]");
  if (detailsButton) showDetails(detailsButton.dataset.details);
  if (compareButton) {
    const name = compareButton.dataset.compare;
    if (selected.has(name)) selected.delete(name);
    else if (selected.size < 4) selected.add(name);
    renderVehicles();
    renderCompare();
  }
});

document.querySelector("[data-close-dialog]")?.addEventListener("click", () => dialog.close());
document.querySelector("[data-clear-compare]")?.addEventListener("click", () => {
  selected.clear();
  renderVehicles();
  renderCompare();
});

document.querySelector("[data-voice-search]")?.addEventListener("click", () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition || !searchInput) {
    alert("Voice search is not available in this browser.");
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.onresult = (event) => {
    searchInput.value = event.results[0][0].transcript;
    renderVehicles();
  };
  recognition.start();
});

document.querySelector("[data-newsletter]")?.addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Thanks for subscribing to VehicleHub updates.");
  event.target.reset();
});

renderVehicles();
renderCompare();
