// Built-in topics: plate tectonics, rock cycle and geologic time, weather and climate, solar system, stars and cosmology.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path, ellipse } = FG;
  const PI = Math.PI;
  const rad = (d) => (d * PI) / 180;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "plate-tectonics",
      subject: "Earth and Space Science",
      stage: "High school",
      title: "Plate Tectonics, Earthquakes and Earth's Interior",
      keywords: ["plate tectonics", "continental drift", "earthquakes", "volcanoes", "seafloor spreading", "earth's layers", "earth's interior", "subduction", "mid-ocean ridge", "seismic waves", "richter scale", "magnitude", "tectonic plates", "plate boundaries", "geology"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Earth has layers: a thin **crust**, a thick rocky **mantle** ($\\approx2900\\ \\text{km}$), a liquid **outer core**, and a solid **inner core**. The crust and uppermost mantle form the rigid **lithosphere**, broken into **tectonic plates** that float on the softer mantle below.",
        "Plates move a few centimeters per year, driven by heat from Earth's interior. Where they meet, most earthquakes and volcanoes occur.",
        "**Alfred Wegener** proposed continental drift in $1912$. The mechanism was found later: **seafloor spreading** and plate tectonics.",
      ],
      key: [
        "**Divergent boundaries:** plates move apart, and new crust forms (mid-ocean ridges, rift valleys).",
        "**Convergent boundaries:** plates collide. An oceanic plate **subducts** under a continental or older oceanic plate, forming trenches, volcanoes, and mountains. Two continents colliding make mountain ranges like the Himalayas.",
        "**Transform boundaries:** plates slide past each other (the San Andreas Fault), producing earthquakes.",
        "**Earthquakes** release stored strain. The **focus** is where rock breaks, and the **epicenter** is the point on the surface above it.",
        "**Magnitude:** each whole step is about $10\\times$ the shaking amplitude and about $32\\times$ the energy.",
      ],
      theory: [
        "**Convection.** Heat from Earth's core and radioactive decay drives slow circulation in the mantle, and slab pull at subduction zones is a major force moving plates.",
        "**Seismic waves.** P (primary) waves are compressional and travel through solids and liquids. S (secondary) waves are shear waves and travel only through solids.",
        "**The rock record.** Oceanic crust is young (under about $200$ million years) and continental crust is old (up to about $4$ billion years), because oceanic crust is recycled at subduction zones.",
        "**Hot spots.** Volcanic chains like Hawaii form as a plate moves over a fixed plume of hot mantle.",
      ],
      proofs: [
        "**Fit of the continents.** The coasts of South America and Africa fit together, and matching rock types, mountain belts, and fossils (the reptile *Mesosaurus*) appear on both sides of the Atlantic.",
        "**Magnetic stripes.** As new crust forms at a ridge it records Earth's magnetic field. Symmetric bands of normal and reversed polarity on both sides of the ridge show the seafloor spreading outward.",
        "**Evidence that the outer core is liquid.** S waves do not pass through the core, leaving an S-wave shadow zone. Only a liquid fails to carry shear waves.",
        "**Spreading rate.** At $2.5\\ \\text{cm/yr}$ the Atlantic, about $5000\\ \\text{km}$ wide, took $\\frac{5\\times10^6\\ \\text{m}}{0.025\\ \\text{m/yr}}=2\\times10^8$ years, about $200$ million years, to open.",
        "**Magnitude arithmetic.** Energy scales as $10^{1.5M}$, so each step is $10^{1.5}\\approx32$ times the energy. A magnitude $7$ quake releases about $32^2\\approx1000$ times the energy of a magnitude $5$.",
        "**Plate boundaries and quakes.** Maps of earthquakes and volcanoes trace out the plate boundaries, such as the Pacific \"Ring of Fire\", supporting the theory.",
      ],
      example: [
        "A plate moving $5\\ \\text{cm/yr}$ travels $50\\ \\text{km}$ in a million years.",
        "The Himalayas rise where the Indian plate collides with the Eurasian plate.",
        "The San Andreas Fault in California is a transform boundary where the Pacific and North American plates slide past each other.",
      ],
      mistakes: [
        "Thinking the continents move through the ocean floor. The plates carry the continents with them.",
        "Believing a magnitude $7$ quake is only slightly stronger than a magnitude $6$. It is about $32$ times the energy.",
        "Confusing the focus (underground) with the epicenter (on the surface).",
      ],
      formulas: [
        "energy $\\propto10^{1.5M}$",
        "each magnitude step: $10\\times$ amplitude, $32\\times$ energy",
        "divergent: apart; convergent: together; transform: sliding",
        "distance $=\\text{rate}\\times\\text{time}$",
      ],
      deep: {
        intro: [
          "**Layers by composition.** Crust (thin and light), mantle (silicate rock), and core (iron and nickel).",
          "**Layers by behavior.** The rigid lithosphere sits above the weak, flowing **asthenosphere**.",
          "**Why plates move so slowly.** About as fast as fingernails grow, yet over millions of years that builds whole oceans and mountain ranges.",
        ],
        key: [
          "**Locating an earthquake:** the gap in arrival time between P and S waves gives the distance to the epicenter, and three stations pin down the location by triangulation.",
          "**Tsunamis** are giant ocean waves, often caused by undersea earthquakes that suddenly lift or drop the seafloor.",
          "**Volcano types:** shield volcanoes erupt runny lava gently, and stratovolcanoes erupt explosively.",
        ],
        example: [
          "**Triangulation.** Circles drawn around three seismic stations, with radii from the P-S time gaps, meet at the epicenter.",
          "**Ring of Fire.** About $90\\%$ of earthquakes occur around the Pacific, where oceanic plates subduct.",
          "**Hawaii.** The islands get older to the northwest as the Pacific plate moves over a hot spot.",
        ],
        mistakes: [
          "Thinking earthquakes only happen at plate boundaries. Intraplate quakes happen too, though rarely.",
          "Assuming tsunamis are caused by wind. They come from sudden seafloor displacement.",
          "Mixing up S and P waves: P arrive first.",
        ],
        formulas: [
          "P waves arrive first and pass through liquids",
          "S waves arrive second and cannot pass through liquids",
          "$\\Delta t_{S-P}\\propto$ distance",
        ],
      },
      quiz: [
        mc("Basics", "Earth's tectonic plates move", "a few centimeters per year", ["several meters per day", "not at all", "a kilometer per year"], "About as fast as fingernails grow."),
        mc("Basics", "Which layer of Earth is liquid?", "the outer core", ["the crust", "the mantle", "the inner core"], "Evidence: S waves do not pass through it."),
        mc("Key ideas", "At a divergent boundary, plates", "move apart and new crust forms", ["collide", "slide past each other", "stop moving"], "Mid-ocean ridges."),
        mc("Key ideas", "A magnitude $7$ earthquake releases about how much more energy than a magnitude $6$?", "$32$ times", ["$2$ times", "$10$ times", "$1000$ times"], "$10^{1.5}$ per step."),
        mc("Worked examples", "A plate moving $5\\ \\text{cm/yr}$ travels how far in a million years?", "$50\\ \\text{km}$", ["$5\\ \\text{km}$", "$500\\ \\text{km}$", "$5000\\ \\text{km}$"], "$0.05\\ \\text{m}\\times10^6$."),
        mc("Worked examples", "The Himalayas formed by", "a continent-continent collision", ["a hot spot", "seafloor spreading", "a transform fault"], "India colliding with Eurasia."),
        mc("Worked examples", "A magnitude $7$ quake compared with a magnitude $5$ releases about", "$1000$ times the energy", ["$100$ times", "$2$ times", "$10$ times"], "$32^2$.", true),
        mc("Theory and evidence", "Symmetric magnetic stripes on the seafloor show", "seafloor spreading", ["mountain building", "volcano chains", "tides"], "New crust records the field and moves outward."),
        mc("Theory and evidence", "S waves cannot pass through the outer core because it is", "liquid", ["too hot", "solid", "too thin"], "Liquids do not carry shear waves."),
        mc("Theory and evidence", "Oceanic crust is younger than continental crust because", "it is recycled at subduction zones", ["it is lighter", "it is thinner", "it is hotter"], "It sinks back into the mantle.", true),
        mc("Common mistakes", "Continents move because", "the plates carrying them move", ["they plow through the ocean floor", "tides push them", "the Moon pulls them"], "Plates include both crust types."),
        mc("Common mistakes", "The epicenter is", "the point on the surface above the focus", ["where the rock breaks underground", "the strongest shaking only", "the plate boundary"], "The focus is underground."),
        mc("Common mistakes", "Which seismic wave arrives first?", "P wave", ["S wave", "surface wave", "tsunami"], "P waves are faster.", true),
        mc("Quick reference", "At a transform boundary plates", "slide past each other", ["collide", "separate", "melt"], "Example: the San Andreas Fault."),
        mc("Quick reference", "Each magnitude step multiplies shaking amplitude by", "$10$", ["$2$", "$32$", "$100$"], "And energy by about $32$."),
      ],
    },
    {
      id: "rock-cycle-geologic-time",
      subject: "Earth and Space Science",
      stage: "High school",
      title: "The Rock Cycle, Fossils and Geologic Time",
      keywords: ["rock cycle", "igneous rock", "sedimentary rock", "metamorphic rock", "fossils", "geologic time", "radiometric dating", "half-life", "carbon dating", "relative dating", "superposition", "geologic time scale", "weathering", "erosion", "minerals"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Rocks change form over time in the **rock cycle**. **Igneous** rocks form when molten rock cools, **sedimentary** rocks form when sediments are compacted and cemented, and **metamorphic** rocks form when heat and pressure change existing rock without melting it.",
        "**Weathering** breaks rock down, **erosion** carries the pieces away, and **deposition** drops them, building layers called **strata**.",
        "Earth is about $4.54$ billion years old. Scientists use the order of layers (**relative dating**) and radioactive decay (**absolute dating**) to build the **geologic time scale**.",
      ],
      key: [
        "**Igneous:** intrusive rocks cool slowly underground into large crystals (granite), and extrusive rocks cool quickly at the surface into small crystals or glass (basalt, obsidian).",
        "**Relative dating:** by the **law of superposition**, in undisturbed layers the oldest is at the bottom. A feature that cuts across layers is younger than the layers it cuts.",
        "**Radiometric dating:** unstable isotopes decay at a fixed rate. After one **half-life** half remains: $N=N_0\\left(\\tfrac12\\right)^{t/T}$.",
        "**Fossils** are preserved remains or traces of past life, found mostly in sedimentary rock. **Index fossils** (widespread, short-lived species) help match rock layers.",
        "**Common isotopes:** carbon-14 ($T=5730$ years) dates organic material up to about $50{,}000$ years, and uranium-238 ($T=4.47$ billion years) dates ancient rocks.",
      ],
      theory: [
        "**Uniformitarianism.** The processes we see today (erosion, deposition, volcanism) also shaped the past, given enough time.",
        "**Why sedimentary rock holds fossils.** Gentle burial and compaction preserve organisms, while the heat of igneous and metamorphic processes destroys them.",
        "**Mass extinctions** mark boundaries in the time scale. The end-Cretaceous extinction $66$ million years ago, linked to an asteroid impact, ended the non-bird dinosaurs.",
        "**Unconformities** are gaps in the rock record where erosion removed layers or deposition paused.",
      ],
      proofs: [
        "**Dating by half-lives.** If a sample has $25\\%$ of its original parent isotope, $\\left(\\frac12\\right)^2=\\frac14$ remains, so two half-lives have passed.",
        "**A carbon-14 age.** A bone with $12.5\\%$ of its original carbon-14 has gone through $3$ half-lives: $3\\times5730=17{,}190$ years.",
        "**Solving for age.** From $N=N_0\\left(\\tfrac12\\right)^{t/T}$, $t=T\\,\\frac{\\ln(N_0/N)}{\\ln2}$.",
        "**Scale of deep time.** Squeeze Earth's history into one day: modern humans ($\\approx300{,}000$ years) appear only about $6$ seconds before midnight.",
        "**Cross-checking.** Different isotope pairs and layers that agree in age, such as lava flows above and below a fossil bed, give confidence in the dates.",
        "**Superposition in a canyon.** The Grand Canyon's rim layers are younger than the layers at the bottom, matching their radiometric ages.",
      ],
      example: [
        "Granite forms from slowly cooled magma, limestone forms from shells compacted on a seafloor, and heating limestone makes marble.",
        "A fossil trilobite in a layer that lies below a layer containing dinosaur bones is older than the dinosaurs.",
        "After $17{,}190$ years (three half-lives) of carbon-14, only $\\frac18$ of the original remains.",
      ],
      mistakes: [
        "Using carbon-14 to date rocks millions of years old. It has decayed away by then; other isotopes are used.",
        "Assuming the rock cycle runs in a fixed order. Any rock type can become any other.",
        "Thinking half-life means half the time. After two half-lives a quarter remains, not zero.",
      ],
      formulas: [
        "$N=N_0\\left(\\tfrac12\\right)^{t/T}$",
        "$t=T\\frac{\\ln(N_0/N)}{\\ln2}$",
        "after $n$ half-lives: $\\left(\\tfrac12\\right)^n$ remains",
        "carbon-14: $T=5730$ years",
      ],
      deep: {
        intro: [
          "**Minerals.** Rocks are made of minerals: naturally occurring, solid, with a definite chemical composition and crystal structure.",
          "**Cycle drivers.** The Sun powers weathering and erosion, while Earth's internal heat powers melting and metamorphism.",
          "**Timeline highlights:** Earth forms about $4.54$ billion years ago, life begins by about $3.8$ billion, and complex animals appear about $540$ million years ago (the Cambrian).",
        ],
        key: [
          "**Sedimentary types:** clastic (from fragments, like sandstone), chemical (from precipitation, like rock salt), and organic (from living material, like coal).",
          "**Metamorphism** can be regional (mountain building) or contact (near hot magma), and creates foliated rocks like gneiss.",
          "**Eons and eras:** the time scale is divided into eons, eras, periods, and epochs, with the Phanerozoic (visible life) covering the last $541$ million years.",
        ],
        example: [
          "**Metamorphic series.** Shale becomes slate, then phyllite, then schist, then gneiss as heat and pressure increase.",
          "**Uranium.** Zircon crystals trap uranium but not lead, so the lead present measures the time since the crystal formed.",
          "**Coal.** Buried plant material turned into coal over millions of years, a sedimentary rock of organic origin.",
        ],
        mistakes: [
          "Thinking fossils are found in igneous rocks. Fossils almost always occur in sedimentary rock.",
          "Confusing weathering (breaking down in place) with erosion (moving material).",
          "Assuming the geologic time periods are equal in length. They are not.",
        ],
        formulas: [
          "shale $\\to$ slate $\\to$ schist $\\to$ gneiss",
          "Phanerozoic: last $541$ million years",
          "Earth: $4.54\\times10^9$ years old",
        ],
      },
      quiz: [
        mc("Basics", "Igneous rock forms when", "molten rock cools and solidifies", ["sediments are compacted", "rock is heated without melting", "fossils form"], "From magma or lava."),
        mc("Basics", "The law of superposition says that in undisturbed layers the oldest is", "at the bottom", ["at the top", "in the middle", "random"], "Layers are deposited on top of earlier ones."),
        mc("Key ideas", "Granite has large crystals because it", "cooled slowly underground", ["cooled quickly at the surface", "formed from sediment", "formed under pressure only"], "Slow cooling allows crystal growth."),
        mc("Key ideas", "After one half-life, the amount of parent isotope left is", "half", ["a quarter", "none", "all"], "$N=N_0\\left(\\frac12\\right)^{t/T}$."),
        mc("Worked examples", "A sample has $25\\%$ of its parent isotope left. How many half-lives have passed?", "$2$", ["$1$", "$4$", "$25$"], "$\\left(\\frac12\\right)^2=\\frac14$."),
        mc("Worked examples", "A bone with $12.5\\%$ of its original carbon-14 is about", "$17{,}190$ years old", ["$5730$ years old", "$57{,}300$ years old", "$1000$ years old"], "Three half-lives."),
        mc("Worked examples", "If Earth's history is a $24$-hour day, modern humans appear about", "$6$ seconds before midnight", ["$6$ hours before midnight", "at noon", "$6$ minutes before midnight"], "$\\frac{300{,}000}{4.54\\times10^9}\\times86{,}400$ s.", true),
        mc("Theory and evidence", "Fossils are most common in", "sedimentary rock", ["igneous rock", "metamorphic rock", "lava"], "Gentle burial preserves them."),
        mc("Theory and evidence", "Carbon-14 dating is suitable for", "organic material up to about $50{,}000$ years old", ["rocks millions of years old", "rocks billions of years old", "minerals only"], "It decays too fast for older samples."),
        mc("Theory and evidence", "An index fossil is useful because it", "lived a short time over a wide area", ["lived for billions of years", "is the largest fossil", "is found in granite"], "It matches layers across regions.", true),
        mc("Common mistakes", "Any rock type can become any other rock type in the rock cycle", "true", ["false", "true only for igneous", "true only underground"], "There is no fixed order."),
        mc("Common mistakes", "Weathering and erosion are", "different: erosion moves material", ["the same", "both melting processes", "both deposition"], "Weathering breaks down, erosion carries away."),
        mc("Common mistakes", "After two half-lives, the amount remaining is", "a quarter", ["none", "half", "an eighth"], "Not zero.", true),
        mc("Quick reference", "$N=$", "$N_0\\left(\\frac12\\right)^{t/T}$", ["$N_0-t/T$", "$N_0\\frac tT$", "$N_0e^{tT}$"], "Exponential decay by half-lives."),
        mc("Quick reference", "The age of Earth is about", "$4.54$ billion years", ["$4.54$ million years", "$45$ billion years", "$6000$ years"], "From radiometric dating of meteorites and rocks."),
      ],
    },
    {
      id: "weather-climate",
      subject: "Earth and Space Science",
      stage: "High school",
      title: "Weather, Climate and the Greenhouse Effect",
      keywords: ["weather", "climate", "greenhouse effect", "climate change", "global warming", "atmosphere", "air pressure", "wind", "fronts", "humidity", "clouds", "carbon dioxide", "energy balance", "coriolis effect", "meteorology"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Weather** is the state of the atmosphere at a place and time (temperature, wind, rain). **Climate** is the average weather over many years, usually $30$ or more.",
        "The Sun heats Earth unevenly: the tropics receive more energy than the poles. Warm air rises and cool air sinks, setting up winds and circulation.",
        "**Air pressure** is the weight of the air above. Wind blows from high pressure toward low pressure, and Earth's rotation bends its path (the **Coriolis effect**).",
      ],
      key: [
        "**Fronts:** a cold front (cold air pushing under warm air) brings sudden storms. A warm front brings gradual, steady rain.",
        "**Humidity and clouds:** warm air holds more water vapor. When air cools to its **dew point**, vapor condenses into clouds.",
        "**Greenhouse effect:** gases like $\\text{CO}_2$, methane, and water vapor absorb outgoing infrared radiation and re-emit some of it downward, warming the surface.",
        "**Energy balance:** Earth stays at a steady temperature when absorbed sunlight equals emitted infrared radiation.",
        "**Human influence:** burning fossil fuels has raised atmospheric $\\text{CO}_2$ from about $280$ ppm to over $420$ ppm.",
      ],
      theory: [
        "**Feedbacks.** Melting ice lowers reflectivity (**albedo**), which causes more warming (positive feedback). Warmer air holds more water vapor, a strong greenhouse gas, which amplifies warming.",
        "**Layers of the atmosphere:** troposphere (weather, $0$-$12$ km), stratosphere (ozone layer), mesosphere, thermosphere.",
        "**Weather versus climate models.** Weather cannot be predicted beyond about two weeks because of chaos, but climate averages can be projected.",
        "**Natural climate changes** (ice ages) come from orbital cycles, volcanic eruptions, and solar changes, but these do not explain the rapid warming since $1900$.",
      ],
      proofs: [
        "**Earth without a greenhouse effect.** Absorbed sunlight per area is $\\frac{(1-\\alpha)S}{4}=\\frac{0.7\\cdot1361}{4}\\approx238\\ \\text{W/m}^2$ (albedo $\\alpha=0.3$). Setting $\\sigma T^4=238$ gives $T\\approx255\\ \\text{K}=-18^\\circ\\text{C}$.",
        "**The actual temperature.** Earth's average surface temperature is about $+15^\\circ\\text{C}$, so the greenhouse effect warms the planet by about $33^\\circ\\text{C}$ and makes it habitable.",
        "**Why $\\text{CO}_2$ matters.** $\\text{CO}_2$ molecules absorb infrared at specific wavelengths. More $\\text{CO}_2$ makes the atmosphere more opaque to escaping heat, so the surface must warm to restore the energy balance.",
        "**Pressure falls with height.** Air pressure roughly halves every $5.5\\ \\text{km}$, so at the top of Everest ($8.8\\ \\text{km}$) it is about a third of sea level.",
        "**Water vapor and temperature.** Warm air holds about $7\\%$ more water vapor per $1^\\circ\\text{C}$ of warming, which is why a warming climate brings heavier downpours.",
        "**Evidence for human cause.** The extra $\\text{CO}_2$ has a distinct isotopic signature of fossil carbon, and its rise matches the growth in emissions.",
      ],
      example: [
        "A cold front passes: temperature drops quickly, winds shift, and thunderstorms may occur.",
        "Without any atmosphere Earth would average about $-18^\\circ\\text{C}$, while the greenhouse effect brings it to about $+15^\\circ\\text{C}$.",
        "A $5$-day heat wave is weather, but a trend of hotter summers over $30$ years is climate.",
      ],
      mistakes: [
        "Confusing weather with climate: a cold week does not disprove global warming.",
        "Thinking the greenhouse effect is entirely bad. Without it Earth would be frozen.",
        "Confusing the ozone hole (a stratospheric problem, UV) with the greenhouse effect (infrared absorption).",
      ],
      formulas: [
        "absorbed sunlight $=\\frac{(1-\\alpha)S}{4}$",
        "$\\sigma T^4=\\frac{(1-\\alpha)S}{4}$",
        "wind: high $\\to$ low pressure",
        "$7\\%$ more vapor per $^\\circ\\text{C}$",
      ],
      deep: {
        intro: [
          "**Air masses.** Large bodies of air with similar temperature and humidity, named for where they form (polar, tropical, continental, maritime).",
          "**Global circulation.** Hadley, Ferrel, and polar cells move heat from the equator toward the poles and create the trade winds and westerlies.",
          "**Seasons** come from Earth's $23.5^\\circ$ tilt, not its distance from the Sun.",
        ],
        key: [
          "**Reading a weather map:** lines of equal pressure (isobars) close together mean strong winds, and an \"H\" or \"L\" marks high or low pressure centers.",
          "**Storms:** thunderstorms need rising moist air, hurricanes need warm ocean water, and tornadoes form in severe thunderstorms with rotation.",
          "**Climate indicators:** temperature records, sea level, ice extent, and ocean heat content all show warming.",
        ],
        example: [
          "**Dew point.** If air at $25^\\circ\\text{C}$ has a dew point of $15^\\circ\\text{C}$, it must cool by $10^\\circ\\text{C}$ before clouds or dew form.",
          "**Albedo.** Fresh snow reflects about $80\\%$ of sunlight, while open ocean reflects only about $6\\%$.",
          "**CO₂ record.** Ice cores show $\\text{CO}_2$ stayed between $180$ and $300$ ppm for $800{,}000$ years before the recent rise.",
        ],
        mistakes: [
          "Assuming hurricanes form at any ocean temperature. They need warm water (about $26^\\circ\\text{C}$ or more).",
          "Reading closely spaced isobars as weak wind. Close spacing means strong wind.",
          "Thinking the Sun's changes explain recent warming. Solar output has been roughly flat.",
        ],
        formulas: [
          "dew point $=$ temperature where condensation starts",
          "albedo: snow $\\approx0.8$, ocean $\\approx0.06$",
          "$\\text{CO}_2$: $280\\to420$ ppm since $1750$",
        ],
      },
      quiz: [
        mc("Basics", "Climate is", "the average weather over many years", ["today's weather", "next week's forecast", "the temperature at noon"], "Usually $30$ years or more."),
        mc("Basics", "Wind blows from", "high pressure to low pressure", ["low pressure to high pressure", "east to west only", "the poles to the equator only"], "Pressure differences drive air."),
        mc("Key ideas", "A cold front typically brings", "sudden storms and a drop in temperature", ["gradual steady rain only", "clear warm weather", "no change"], "Cold air pushes under warm air."),
        mc("Key ideas", "The greenhouse effect is caused by gases that", "absorb and re-emit infrared radiation", ["reflect sunlight", "create ozone", "produce wind"], "They trap outgoing heat."),
        mc("Worked examples", "Without a greenhouse effect Earth would average about", "$-18^\\circ\\text{C}$", ["$+15^\\circ\\text{C}$", "$+50^\\circ\\text{C}$", "$0^\\circ\\text{C}$ exactly"], "From the energy balance."),
        mc("Worked examples", "A heat wave lasting a week is", "weather, not climate", ["climate, not weather", "a front", "an air mass only"], "Climate is a long-term average."),
        mc("Worked examples", "Air at $25^\\circ\\text{C}$ with a dew point of $15^\\circ\\text{C}$ must cool by", "$10^\\circ\\text{C}$ before clouds form", ["$25^\\circ\\text{C}$", "$40^\\circ\\text{C}$", "$5^\\circ\\text{C}$"], "To reach the dew point.", true),
        mc("Theory and evidence", "Melting ice causes more warming by", "lowering Earth's reflectivity", ["raising the albedo", "making ozone", "increasing wind"], "A positive feedback."),
        mc("Theory and evidence", "Warmer air holds", "more water vapor", ["less water vapor", "no water vapor", "the same water vapor"], "About $7\\%$ more per $^\\circ\\text{C}$."),
        mc("Theory and evidence", "Atmospheric $\\text{CO}_2$ has risen from about", "$280$ ppm to over $420$ ppm", ["$420$ to $280$ ppm", "$100$ to $150$ ppm", "$280$ to $300$ ppm"], "Since about $1750$.", true),
        mc("Common mistakes", "A single cold week", "does not disprove global warming", ["disproves global warming", "shows climate is cooling", "ends the greenhouse effect"], "Weather is not climate."),
        mc("Common mistakes", "Without the greenhouse effect, Earth would be", "frozen and uninhabitable", ["warmer", "unchanged", "much wetter"], "It is natural and essential."),
        mc("Common mistakes", "The ozone hole is", "different from the greenhouse effect", ["the same thing", "the cause of seasons", "a type of front"], "It concerns ultraviolet light in the stratosphere.", true),
        mc("Quick reference", "Seasons are caused by", "Earth's axial tilt", ["distance from the Sun", "the Moon", "ocean currents"], "A $23.5^\\circ$ tilt."),
        mc("Quick reference", "Air pressure with altitude", "decreases", ["increases", "stays the same", "oscillates"], "Less air above you."),
      ],
    },
    {
      id: "solar-system",
      subject: "Earth and Space Science",
      stage: "High school",
      title: "The Solar System, Seasons and the Moon",
      keywords: ["solar system", "planets", "the sun", "moon phases", "eclipses", "seasons", "astronomical unit", "asteroids", "comets", "gas giants", "terrestrial planets", "orbits", "moons", "astronomy", "earth's tilt"],
      theoryHeading: "Theory and evidence",
      intro: [
        "The **solar system** is the Sun and everything bound to it by gravity: eight planets, their moons, dwarf planets, asteroids, and comets. The Sun holds more than $99\\%$ of the mass.",
        "The four inner **terrestrial planets** (Mercury, Venus, Earth, Mars) are small and rocky. The four outer planets are the **gas giants** (Jupiter, Saturn) and **ice giants** (Uranus, Neptune).",
        "Distances are measured in **astronomical units** (AU): $1\\ \\text{AU}\\approx1.5\\times10^8\\ \\text{km}$ is the average Earth-Sun distance.",
      ],
      key: [
        "**Orbits** are ellipses, and planets farther out take longer to orbit (Kepler's third law: $T^2=a^3$ in years and AU).",
        "**Seasons** come from Earth's axial tilt of $23.5^\\circ$. When the Northern Hemisphere tilts toward the Sun it has summer, with more direct sunlight and longer days.",
        "**Moon phases** come from the changing view of the Moon's sunlit half as it orbits Earth every $27.3$ days (the cycle of phases takes $29.5$ days).",
        "**Eclipses:** a solar eclipse happens when the Moon passes between the Sun and Earth, and a lunar eclipse when Earth's shadow falls on the Moon.",
        "**Light-travel time:** sunlight takes about $8.3$ minutes to reach Earth.",
      ],
      theory: [
        "**Origin (nebular hypothesis).** The solar system formed about $4.6$ billion years ago from a collapsing cloud of gas and dust that flattened into a disk, with the Sun forming at the center and planets building up from the rest.",
        "**Why the layout.** Rocky material survived close to the hot Sun, while ices and gases collected far away, producing small rocky inner planets and giant outer planets.",
        "**Small bodies.** Asteroids are rocky leftovers in a belt between Mars and Jupiter, and comets are icy bodies from the outer solar system that grow tails near the Sun.",
        "**Tides** on Earth come mainly from the Moon's gravity, with spring tides at new and full Moon when the Sun and Moon line up.",
      ],
      proofs: [
        "**Seasons are due to tilt, not distance.** Earth is closest to the Sun in early January, during Northern Hemisphere winter. If distance caused seasons, January would be warm.",
        "**Light travel time.** $\\frac{1.496\\times10^{11}\\ \\text{m}}{3.0\\times10^8\\ \\text{m/s}}\\approx499\\ \\text{s}\\approx8.3$ minutes.",
        "**Scale model.** If the Sun were a $1\\ \\text{m}$ ball, Earth would be a $9\\ \\text{mm}$ bead about $107\\ \\text{m}$ away, and Neptune $3.2\\ \\text{km}$ away.",
        "**Why the Moon cycle takes $29.5$ days, not $27.3$.** In $27.3$ days the Moon completes one orbit relative to the stars, but Earth has moved around the Sun, so the Moon needs about $2.2$ more days to line up with the Sun again.",
        "**Why we see only one face of the Moon.** The Moon rotates once per orbit (tidal locking), so the same side always faces Earth.",
        "**Why eclipses are rare.** The Moon's orbit is tilted about $5^\\circ$ to Earth's, so the Sun, Earth, and Moon usually do not line up exactly.",
      ],
      example: [
        "Jupiter orbits at $5.2\\ \\text{AU}$, so $T=5.2^{3/2}\\approx11.9$ years.",
        "At the June solstice the Northern Hemisphere is tilted toward the Sun, with the longest day of the year.",
        "During a total solar eclipse, the Moon's shadow covers a narrow strip of Earth, and the Sun's corona becomes visible.",
      ],
      mistakes: [
        "Believing seasons are caused by Earth's distance from the Sun.",
        "Thinking phases are caused by Earth's shadow on the Moon. That is a lunar eclipse.",
        "Picturing planets as close together in diagrams. Real distances are vast compared with sizes.",
      ],
      formulas: [
        "$T^2=a^3$ (years, AU)",
        "$1\\ \\text{AU}\\approx1.496\\times10^8\\ \\text{km}$",
        "light time to Earth $\\approx8.3$ min",
        "Moon: sidereal month $27.3$ d, phase cycle $29.5$ d",
      ],
      deep: {
        intro: [
          "**Planet order from the Sun:** Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.",
          "**Dwarf planets** such as Pluto are round but have not cleared their orbits of other bodies.",
          "**Moons.** Earth has one, Mars two, Jupiter and Saturn dozens each, and some moons (Europa, Enceladus) may have liquid water oceans.",
        ],
        key: [
          "**Equinoxes and solstices:** at the equinoxes day and night are equal, at the solstices one hemisphere has its longest or shortest day.",
          "**Retrograde motion** is when a planet seems to move backward against the stars as Earth overtakes it, an effect of viewpoint.",
          "**Planet comparisons:** Venus is hottest ($465^\\circ$C) because of a thick $\\text{CO}_2$ atmosphere, and Mars is cold and dry with thin air.",
        ],
        example: [
          "**Phases.** A new Moon rises and sets with the Sun, and a full Moon rises at sunset.",
          "**Mars year.** At $1.52\\ \\text{AU}$, $T=1.52^{3/2}\\approx1.88$ Earth years.",
          "**Neptune.** At $30\\ \\text{AU}$, light from the Sun takes about $4$ hours to arrive.",
        ],
        mistakes: [
          "Assuming Venus is hottest because it is closest to the Sun. It is Mercury that is closest, and Venus is hotter due to the greenhouse effect.",
          "Thinking the Moon has a permanent dark side. All parts get sunlight, but one side is always turned away from Earth.",
          "Confusing the length of a day with the length of a year.",
        ],
        formulas: [
          "equinox: day = night",
          "$T=a^{3/2}$ (years, AU)",
          "Neptune light time $\\approx4$ h",
        ],
      },
      quiz: [
        mc("Basics", "The Sun contains about what fraction of the solar system's mass?", "more than $99\\%$", ["about half", "about $10\\%$", "about $1\\%$"], "Everything else is tiny by comparison."),
        mc("Basics", "Which of these is a gas giant?", "Jupiter", ["Mars", "Venus", "Mercury"], "Jupiter and Saturn."),
        mc("Key ideas", "Seasons are caused by", "Earth's axial tilt", ["Earth's distance from the Sun", "the Moon's gravity", "solar flares"], "A tilt of $23.5^\\circ$."),
        mc("Key ideas", "Moon phases are caused by", "our changing view of the Moon's sunlit half", ["Earth's shadow", "clouds", "the Moon's rotation stopping"], "As the Moon orbits Earth."),
        mc("Worked examples", "Jupiter ($5.2\\ \\text{AU}$) has an orbital period of about", "$12$ years", ["$5$ years", "$27$ years", "$1$ year"], "$5.2^{3/2}$."),
        mc("Worked examples", "Sunlight reaches Earth in about", "$8.3$ minutes", ["$8.3$ seconds", "$8.3$ hours", "instantly"], "$\\frac{1.5\\times10^{11}}{3\\times10^8}$ s."),
        mc("Worked examples", "In a scale model with a $1\\ \\text{m}$ Sun, Earth is a bead about", "$9\\ \\text{mm}$ across and $107\\ \\text{m}$ away", ["$1\\ \\text{m}$ across and $1\\ \\text{m}$ away", "$9\\ \\text{cm}$ across and $10\\ \\text{m}$ away", "$1\\ \\text{mm}$ across and $1\\ \\text{km}$ away"], "Space is mostly empty.", true),
        mc("Theory and evidence", "Earth is closest to the Sun in", "early January", ["June", "March", "September"], "So distance cannot cause the seasons."),
        mc("Theory and evidence", "We see only one side of the Moon because", "it is tidally locked", ["it does not rotate at all", "it is flat", "Earth blocks the other side"], "It rotates once per orbit."),
        mc("Theory and evidence", "The solar system formed from", "a collapsing cloud of gas and dust", ["a collision of two stars", "a comet impact", "the Moon"], "The nebular hypothesis.", true),
        mc("Common mistakes", "A lunar eclipse happens when", "Earth's shadow falls on the Moon", ["the Moon covers the Sun", "the Moon is new", "Mars passes behind"], "Moon phases are not eclipses."),
        mc("Common mistakes", "Venus is the hottest planet because of", "its thick $\\text{CO}_2$ atmosphere", ["being closest to the Sun", "its size", "its moons"], "A runaway greenhouse effect."),
        mc("Common mistakes", "Eclipses do not happen every month because", "the Moon's orbit is tilted", ["the Moon is too small", "Earth moves too fast", "the Sun turns off"], "The three bodies rarely line up.", true),
        mc("Quick reference", "$1\\ \\text{AU}$ is about", "$1.5\\times10^8\\ \\text{km}$", ["$1.5\\times10^6\\ \\text{km}$", "$10^{13}\\ \\text{km}$", "$384{,}000\\ \\text{km}$"], "The Earth-Sun distance."),
        mc("Quick reference", "Kepler's third law in years and AU:", "$T^2=a^3$", ["$T=a$", "$T^2=a^2$", "$T=a^2$"], "Valid for planets orbiting the Sun."),
      ],
    },
    {
      id: "stars-cosmology",
      subject: "Earth and Space Science",
      stage: "Undergraduate",
      title: "Stars, Galaxies and the Expanding Universe",
      keywords: ["stars", "stellar evolution", "hertzsprung-russell diagram", "hr diagram", "galaxies", "hubble's law", "big bang", "cosmology", "redshift", "cosmic microwave background", "black holes", "supernova", "nuclear fusion", "luminosity", "universe expansion"],
      theoryHeading: "Theory and evidence",
      intro: [
        "A **star** is a ball of gas held together by gravity and powered by **nuclear fusion**: in its core, hydrogen fuses into helium and releases energy.",
        "A star's **luminosity** (total power output) depends on its size and surface temperature: $L=4\\pi R^2\\sigma T^4$ (the Stefan-Boltzmann law).",
        "**Galaxies** are huge collections of stars, gas, and dust. Our galaxy, the Milky Way, has hundreds of billions of stars, and the universe holds hundreds of billions of galaxies.",
      ],
      key: [
        "**Life cycle:** stars form in gas clouds. Most of their life is on the **main sequence** (fusing hydrogen). Sun-like stars become red giants and then white dwarfs, and massive stars explode as supernovae, leaving neutron stars or black holes.",
        "**Hertzsprung-Russell (HR) diagram:** plots luminosity against temperature. Most stars lie along the main sequence, with giants above and white dwarfs below.",
        "**Hubble's law:** distant galaxies recede at speeds proportional to their distance, $v=H_0d$ with $H_0\\approx70\\ \\text{km/s/Mpc}$.",
        "**Redshift:** light from receding objects is stretched, $z=\\frac{\\Delta\\lambda}{\\lambda}$, and for small $z$, $v\\approx cz$.",
        "**Big Bang evidence:** the expansion itself, the cosmic microwave background (CMB), and the observed abundances of hydrogen and helium.",
      ],
      theory: [
        "**Mass determines fate.** A star's mass sets its lifetime: massive stars burn fast and die young (millions of years), while small red dwarfs live for trillions of years.",
        "**Where elements come from.** Hydrogen and helium formed in the Big Bang, heavier elements up to iron are made by fusion in stars, and heavier ones in supernovae and neutron-star collisions.",
        "**The CMB.** Radiation released about $380{,}000$ years after the Big Bang, stretched by expansion to a temperature of $2.725\\ \\text{K}$ and microwave wavelengths.",
        "**Dark matter and dark energy.** About $27\\%$ of the universe's content is dark matter (seen from its gravity) and about $68\\%$ is dark energy (driving accelerating expansion).",
      ],
      proofs: [
        "**Luminosity scaling.** A star with twice the radius and the same temperature has $L\\propto R^2$, so it is $4$ times as luminous. If its temperature doubles instead, $L\\propto T^4$ gives $16$ times.",
        "**Wien's law and color.** $\\lambda_{\\max}=\\frac{b}{T}$ with $b=2.898\\times10^{-3}\\ \\text{m K}$. For the Sun ($5800\\ \\text{K}$), $\\lambda_{\\max}\\approx500\\ \\text{nm}$, in the visible range.",
        "**Hubble's law example.** A galaxy at $100\\ \\text{Mpc}$ recedes at $70\\cdot100=7000\\ \\text{km/s}$.",
        "**Distance from redshift.** A galaxy with $z=0.1$ has $v\\approx0.1c=30{,}000\\ \\text{km/s}$, so $d=\\frac{30{,}000}{70}\\approx430\\ \\text{Mpc}$.",
        "**Age of the universe.** Running the expansion backward, $t\\approx\\frac1{H_0}$. With $H_0=70\\ \\text{km/s/Mpc}$ and $1\\ \\text{Mpc}=3.086\\times10^{19}\\ \\text{km}$, $t\\approx4.4\\times10^{17}\\ \\text{s}\\approx14$ billion years.",
        "**CMB temperature.** At $2.725\\ \\text{K}$ Wien's law gives a peak wavelength $\\frac{2.898\\times10^{-3}}{2.725}\\approx1\\ \\text{mm}$, in the microwave band, exactly what is observed.",
      ],
      example: [
        "A star $4$ times the radius of the Sun with the same temperature is $16$ times as luminous.",
        "Betelgeuse, a red supergiant, is cooler than the Sun but much more luminous because of its enormous size.",
        "Light from a distant galaxy is redshifted: a spectral line normally at $500\\ \\text{nm}$ observed at $550\\ \\text{nm}$ has $z=0.1$.",
      ],
      mistakes: [
        "Thinking the Big Bang was an explosion at a point in space. Space itself expanded everywhere.",
        "Thinking redshift means galaxies are moving through space away from us toward an edge. The space between them stretches.",
        "Assuming hotter stars are always more luminous. Size matters as well.",
      ],
      formulas: [
        "$L=4\\pi R^2\\sigma T^4$",
        "$\\lambda_{\\max}=\\frac{b}{T}$",
        "$v=H_0d$, $H_0\\approx70\\ \\text{km/s/Mpc}$",
        "$z=\\frac{\\Delta\\lambda}{\\lambda}\\approx\\frac vc$",
        "age $\\approx\\frac1{H_0}\\approx14$ Gyr",
      ],
      deep: {
        intro: [
          "**Distances.** A light-year ($9.46\\times10^{12}\\ \\text{km}$) is how far light travels in a year. The nearest star besides the Sun is $4.2$ light-years away.",
          "**Why stars shine.** In the Sun's core, about $600$ million tonnes of hydrogen fuse into helium every second, converting a small fraction of mass into energy ($E=mc^2$).",
          "**Looking back in time.** Because light takes time to travel, distant galaxies are seen as they were long ago.",
        ],
        key: [
          "**Spectra:** each element absorbs light at its own wavelengths, so the dark lines in a star's spectrum reveal its composition and motion.",
          "**Types of galaxies:** spiral, elliptical, and irregular.",
          "**Black holes** have gravity so strong that nothing, not even light, can escape from inside the event horizon.",
        ],
        example: [
          "**Main sequence lifetime.** The Sun lasts about $10$ billion years, while a star of $10$ solar masses lasts only about $20$ million years.",
          "**Chandrasekhar limit.** A white dwarf cannot exceed about $1.4$ solar masses without collapsing.",
          "**Schwarzschild radius.** A black hole of one solar mass has an event horizon only about $3\\ \\text{km}$ in radius.",
        ],
        mistakes: [
          "Thinking a light-year is a unit of time. It is a unit of distance.",
          "Assuming black holes suck in everything nearby. At a distance they pull like any object of the same mass.",
          "Believing the Sun will become a black hole. It is too small and will become a white dwarf.",
        ],
        formulas: [
          "$1\\ \\text{ly}=9.46\\times10^{12}\\ \\text{km}$",
          "white dwarf limit $\\approx1.4M_\\odot$",
          "$r_s=\\frac{2GM}{c^2}\\approx3\\ \\text{km}\\times\\frac{M}{M_\\odot}$",
        ],
      },
      quiz: [
        mc("Basics", "Stars are powered by", "nuclear fusion", ["chemical burning", "nuclear fission", "friction"], "Hydrogen fuses into helium."),
        mc("Basics", "Most stars, including the Sun, lie on the HR diagram's", "main sequence", ["white dwarf region only", "giant branch only", "none of it"], "While they fuse hydrogen."),
        mc("Key ideas", "Hubble's law says galaxies recede at a speed", "proportional to their distance", ["independent of distance", "inversely proportional to distance", "that is always zero"], "$v=H_0d$."),
        mc("Key ideas", "The cosmic microwave background is", "leftover radiation from the early universe", ["light from the Sun", "radio waves from Earth", "starlight from our galaxy"], "Released about $380{,}000$ years after the Big Bang."),
        mc("Worked examples", "A star with twice the radius and the same temperature is how many times as luminous?", "$4$", ["$2$", "$8$", "$16$"], "$L\\propto R^2$."),
        mc("Worked examples", "A galaxy at $100\\ \\text{Mpc}$ recedes at about", "$7000\\ \\text{km/s}$", ["$70\\ \\text{km/s}$", "$700\\ \\text{km/s}$", "$70{,}000\\ \\text{km/s}$"], "$70\\times100$."),
        mc("Worked examples", "A $500\\ \\text{nm}$ line observed at $550\\ \\text{nm}$ has redshift", "$z=0.1$", ["$z=0.5$", "$z=1$", "$z=0.01$"], "$\\frac{50}{500}$.", true),
        mc("Theory and evidence", "The age of the universe is about", "$14$ billion years", ["$4.6$ billion years", "$14$ million years", "$140$ billion years"], "From $\\frac1{H_0}$ and refined measurements."),
        mc("Theory and evidence", "Elements heavier than iron mostly form in", "supernovae and neutron-star collisions", ["the Big Bang", "the Sun's core", "planets"], "Extreme events."),
        mc("Theory and evidence", "The CMB peaks at microwave wavelengths because of", "its temperature of $2.725\\ \\text{K}$", ["its brightness", "Earth's atmosphere", "the Sun"], "Wien's law.", true),
        mc("Common mistakes", "The Big Bang was", "the expansion of space everywhere", ["an explosion at one point in space", "a collision of galaxies", "the birth of the Sun"], "There is no center."),
        mc("Common mistakes", "A light-year measures", "distance", ["time", "speed", "brightness"], "How far light travels in a year."),
        mc("Common mistakes", "The Sun will end its life as a", "white dwarf", ["black hole", "supernova", "neutron star"], "It is not massive enough for the others.", true),
        mc("Quick reference", "$L=$", "$4\\pi R^2\\sigma T^4$", ["$4\\pi R\\sigma T$", "$R^2T$", "$\\sigma RT^2$"], "The Stefan-Boltzmann law."),
        mc("Quick reference", "$z\\approx$", "$\\frac vc$", ["$vc$", "$\\frac cv$", "$v-c$"], "For small redshifts."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const layers = (() => {
    const cx = 170, cy = 125;
    let inner = circle(cx, cy, 110, "fg-fill-c") + circle(cx, cy, 100, "fg-fill-b") + circle(cx, cy, 62, "fg-fill-d") + circle(cx, cy, 30, "fg-fill-a");
    inner += circle(cx, cy, 110, "fg-ink") +
      line(cx + 30, cy - 5, 340, 190, "fg-grid") + text(345, 194, "inner core: solid iron-nickel", label("fg-t", "start", 11)) + text(345, 208, "radius ≈ 1220 km", label("fg-tm", "start", 10)) +
      line(cx + 55, cy - 30, 340, 150, "fg-grid") + text(345, 154, "outer core: liquid (S waves stop)", label("fg-t", "start", 11)) + text(345, 168, "to ≈ 3480 km radius", label("fg-tm", "start", 10)) +
      line(cx + 80, cy - 60, 340, 100, "fg-grid") + text(345, 104, "mantle: hot, slowly flowing rock", label("fg-t", "start", 11)) + text(345, 118, "≈ 2900 km thick", label("fg-tm", "start", 10)) +
      line(cx + 106, cy - 28, 340, 56, "fg-grid") + text(345, 60, "crust: 5–70 km thick", label("fg-t", "start", 11)) + text(345, 74, "(lithosphere = crust + upper mantle)", label("fg-tm", "start", 10)) + text(240, 244, "Earth's radius ≈ 6371 km (not to scale for the crust)", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A cross-section of Earth showing the thin crust, the thick mantle, the liquid outer core and the solid inner core", { w: 480, h: 256 });
  })();
  const boundaries = (() => {
    const panel = (x0, title, note, draw) => `<g transform="translate(${x0},0)">` + rect(0, 40, 150, 120, "fg-box", 4) + draw + text(75, 22, title, { cls: "fg-ta", size: 13 }) + text(75, 182, note, { cls: "fg-tm", size: 10 }) + "</g>";
    const div = rect(10, 80, 60, 30, "fg-fill-b", 2) + rect(80, 80, 60, 30, "fg-fill-b", 2) + arrow(60, 70, 20, 70, "fg-b") + arrow(90, 70, 130, 70, "fg-b") + path("M60,125 C70,120 80,120 90,125", "fg-d") + text(75, 148, "new crust", label("fg-tm", "middle", 10)) + path("M75,120 C75,100 75,95 75,85", "fg-c");
    const conv = rect(10, 80, 70, 30, "fg-fill-b", 2) + poly([[80, 90], [140, 70], [140, 110], [80, 110]], "fg-fill-a") + arrow(30, 70, 60, 70, "fg-b") + arrow(130, 62, 100, 66, "fg-b") + path("M70,112 L110,140", "fg-d") + text(100, 150, "subduction", label("fg-tm", "middle", 10)) + path("M110,64 L120,50 L130,64", "fg-ink");
    const trans = rect(10, 70, 60, 30, "fg-fill-b", 2) + rect(80, 100, 60, 30, "fg-fill-a", 2) + arrow(40, 62, 40, 50, "fg-b") + arrow(110, 138, 110, 150, "fg-b") + text(75, 150, "sliding", label("fg-tm", "middle", 10)) + line(75, 60, 75, 140, "fg-grid", true);
    return FG.svg(panel(10, "Divergent", "plates pull apart", div) + panel(165, "Convergent", "plates collide", conv) + panel(320, "Transform", "plates slide past", trans), "Three plate boundary types: divergent boundaries where plates pull apart, convergent boundaries where one plate subducts, and transform boundaries where plates slide past each other", { w: 480, h: 196 });
  })();
  FIGURES["plate-tectonics"] = [
    { section: "Key ideas", caption: "Earth's layers: a thin crust, a thick mantle, a liquid outer core, and a solid inner core.", svg: layers },
    { section: "Worked examples", caption: "Earthquakes and volcanoes cluster at the three kinds of plate boundary.", svg: boundaries },
  ];

  const rockCycle = (() => {
    const box = (x, y, t, cls) => rect(x, y, 120, 44, cls, 10) + text(x + 60, y + 27, t, label("fg-t", "middle", 14));
    return FG.svg(
      box(180, 20, "Igneous", "fg-fill-b") + box(40, 170, "Sedimentary", "fg-fill-a") + box(320, 170, "Metamorphic", "fg-fill-c") + box(180, 110, "Magma", "fg-fill-d") +
      arrow(190, 64, 100, 168, "fg-ink") + text(95, 112, "weathering, erosion,", label("fg-tm", "end", 10)) + text(95, 124, "deposition, compaction", label("fg-tm", "end", 10)) +
      arrow(162, 192, 316, 192, "fg-ink") + text(240, 186, "heat + pressure", label("fg-tm", "middle", 10)) +
      arrow(350, 168, 292, 66, "fg-ink") + text(352, 110, "melting", label("fg-tm", "start", 10)) + arrow(280, 112, 300, 64, "fg-ink") +
      arrow(240, 110, 240, 66, "fg-ink") + text(250, 90, "cooling", label("fg-tm", "start", 10)) + arrow(100, 168, 200, 150, "fg-ink") + text(150, 175, "melting", label("fg-tm", "middle", 9)) +
      arrow(160, 20, 70, 20, "fg-ink") + path("M70,20 C20,20 20,170 40,185", "fg-ink") + text(130, 14, "uplift + weathering", label("fg-tm", "middle", 10)),
      "The rock cycle: igneous rock weathers into sediment that forms sedimentary rock, which under heat and pressure becomes metamorphic rock, which melts to magma that cools into igneous rock", { w: 480, h: 236 });
  })();
  const decay = (() => {
    const c = chart({ x: [0, 25], y: [0, 1.1], pad: { l: 44, r: 16, t: 16, b: 40 } });
    return c.wrap(c.axes({ xlabel: "time (thousands of years; one half-life = 5.73)", ylabel: "fraction of carbon-14 left", origin: false, yticks: [[0.125, "1/8"], [0.25, "1/4"], [0.5, "1/2"], [1]], xticks: [[0], [5.73, "T"], [11.46, "2T"], [17.19, "3T"], [22.92, "4T"]] }) + c.curve((t) => Math.pow(0.5, t / 5.73), "fg-a") +
      [1, 2, 3].map((n) => c.line(n * 5.73, 0, n * 5.73, Math.pow(0.5, n), "fg-grid", true) + c.point(n * 5.73, Math.pow(0.5, n))).join("") + c.text(24.8, 0.8, "N = N₀ (½)^(t/T)", label("fg-ta", "end", 13)) + c.text(17.4, 0.2, "12.5% left: 17,190 years", label("fg-tb", "start", 11)),
      "The exponential decay of carbon-14 with points marking one, two and three half-lives where one half, one quarter and one eighth remain");
  })();
  FIGURES["rock-cycle-geologic-time"] = [
    { section: "Key ideas", caption: "Any rock can become any other through weathering, heat and pressure, or melting.", svg: rockCycle },
    { section: "Worked examples", caption: "Each half-life halves the remaining parent isotope, which lets scientists read ages from the amount left.", svg: decay },
  ];

  const atmosphere = (() => {
    const c = chart({ x: [-100, 20], y: [0, 100], pad: { l: 48, r: 110, t: 16, b: 40 } });
    return c.wrap(c.axes({ xlabel: "temperature (°C)", ylabel: "altitude (km)", origin: false, xticks: [[-80], [-40], [0]], yticks: [[12], [50], [85]] }) +
      (() => { let d = ""; for (let h = 0; h <= 100; h += 1) { const t = h <= 12 ? 15 - (65 / 12) * h : h <= 20 ? -50 : h <= 50 ? -50 + (50 / 30) * (h - 20) : h <= 85 ? 0 - (90 / 35) * (h - 50) : -90 + 3.2 * (h - 85); d += `${h ? "L" : "M"}${FG.n(c.X(Math.min(t, 20)))},${FG.n(c.Y(h))} `; } return FG.path(d, "fg-a fg-curve"); })() +
      [[12, "troposphere: weather"], [50, "stratosphere: ozone layer"], [85, "mesosphere"], [98, "thermosphere"]].map(([h, n]) => c.line(-100, h, 20, h, "fg-grid", true) + FG.text(c.X(20) + 6, c.Y(h) + 4, n, { cls: "fg-tm", anchor: "start", size: 10 })).join(""),
      "A graph of temperature against altitude through the layers of the atmosphere: troposphere, stratosphere, mesosphere and thermosphere");
  })();
  const greenhouse = FG.svg(
    rect(0, 0, 480, 40, "fg-fill-b", 0) + text(240, 26, "Space", label("fg-t", "middle", 12)) + circle(60, 70, 18, "fg-fill-b") + text(60, 75, "Sun", label("fg-t", "middle", 11)) +
    rect(0, 100, 480, 50, "fg-fill-a", 0) + text(440, 128, "atmosphere + greenhouse gases", label("fg-tm", "end", 11)) + rect(0, 190, 480, 40, "fg-fill-c", 0) + text(240, 215, "Earth's surface", label("fg-t", "middle", 12)) +
    arrow(80, 84, 150, 188, "fg-b") + text(130, 120, "sunlight passes through", label("fg-tb", "start", 10)) + arrow(250, 188, 280, 48, "fg-d") + text(285, 60, "some infrared escapes", label("fg-td", "start", 10)) +
    arrow(310, 186, 330, 110, "fg-d") + arrow(335, 100, 380, 188, "fg-d") + text(385, 160, "greenhouse gases absorb IR", label("fg-t", "start", 10)) + text(385, 174, "and send some back down", label("fg-t", "start", 10)) +
    text(240, 244, "More greenhouse gas → more heat returned to the surface → a warmer Earth", label("fg-ta", "middle", 12)),
    "A diagram of the greenhouse effect: sunlight reaches the surface, the surface emits infrared, and greenhouse gases absorb some and send it back down", { w: 480, h: 256 });
  FIGURES["weather-climate"] = [
    { section: "Key ideas", caption: "Weather happens in the lowest layer, the troposphere, where temperature falls with height.", svg: atmosphere },
    { section: "Worked examples", caption: "Greenhouse gases return part of the outgoing infrared to the surface, warming Earth by about 33 °C.", svg: greenhouse },
  ];

  const seasonsFig = (() => {
    return FG.svg(
      circle(240, 125, 22, "fg-fill-b") + text(240, 130, "Sun", label("fg-t", "middle", 11)) + ellipse(240, 125, 180, 90, "fg-grid") +
      circle(240 - 180, 125, 20, "fg-fill-a") + line(240 - 180 - 7, 125 - 34, 240 - 180 + 7, 125 + 34, "fg-ink") + text(60, 178, "Dec solstice", label("fg-t", "middle", 11)) + text(60, 192, "N. winter", label("fg-tm", "middle", 10)) +
      circle(240 + 180, 125, 20, "fg-fill-a") + line(240 + 180 - 7, 125 - 34, 240 + 180 + 7, 125 + 34, "fg-ink") + text(420, 178, "June solstice", label("fg-t", "middle", 11)) + text(420, 192, "N. summer", label("fg-tm", "middle", 10)) +
      circle(240, 35, 20, "fg-fill-a") + line(233, 1, 247, 69, "fg-ink") + text(240, 14, "Sept equinox", label("fg-tm", "middle", 10)) +
      circle(240, 215, 20, "fg-fill-a") + line(233, 181, 247, 249, "fg-ink") + text(240, 255, "March equinox", label("fg-tm", "middle", 10)) +
      text(240, 85, "tilt always points the same way", label("fg-ta", "middle", 11)) + text(240, 170, "(23.5°), so the Northern Hemisphere leans toward the Sun in June", label("fg-tm", "middle", 10)),
      "Earth at four positions in its orbit with its axis tilted the same way each time, giving the seasons", { w: 480, h: 270 });
  })();
  const moonFig = (() => {
    const cx = 170, cy = 125, R = 70;
    const phases = [["new", 0], ["waxing crescent", 45], ["first quarter", 90], ["waxing gibbous", 135], ["full", 180], ["waning gibbous", 225], ["last quarter", 270], ["waning crescent", 315]];
    let inner = circle(cx, cy, 16, "fg-fill-a") + text(cx, cy + 4, "Earth", label("fg-t", "middle", 9)) + circle(cx, cy, R, "fg-grid") + arrow(60, 125, 20, 125, "fg-b") + text(40, 108, "sunlight", label("fg-tb", "middle", 11));
    phases.forEach(([n, a]) => {
      const x = cx + R * Math.cos(rad(a + 180)), y = cy - R * Math.sin(rad(a + 180));
      inner += circle(x, y, 10, "fg-box") + `<path d="M${x},${y - 10} A10,10 0 0 0 ${x},${y + 10}" class="fg-solid-b"/>` + text(x + (x < cx ? -14 : 14), y + 4, n, label("fg-tm", x < cx ? "end" : "start", 9));
    });
    inner += text(400, 70, "Half of the Moon is always lit.", label("fg-t", "end", 11)) + text(400, 90, "Phases show how much of the lit half", label("fg-tm", "end", 10)) + text(400, 104, "faces Earth, a 29.5-day cycle.", label("fg-tm", "end", 10));
    return FG.svg(inner, "The eight phases of the Moon shown at positions around Earth's orbit, with sunlight coming from the left", { w: 480, h: 250 });
  })();
  FIGURES["solar-system"] = [
    { section: "Key ideas", caption: "Seasons come from Earth's tilt, which points the same way all year as Earth circles the Sun.", svg: seasonsFig },
    { section: "Worked examples", caption: "Moon phases: we always see half of the Moon lit, but from changing angles.", svg: moonFig },
  ];

  const hrFig = (() => {
    const c = chart({ x: [0, 10], y: [-6, 6], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "surface temperature (hot ← → cool)", ylabel: "luminosity", origin: false }) +
      c.curve((x) => 4.8 - 0.95 * x, "fg-a", { from: 0.4, to: 9.4 }) + FG.ellipse(c.X(8.3), c.Y(4), 40, 18, "fg-fill-b") + FG.ellipse(c.X(6.2), c.Y(4.6), 55, 14, "fg-fill-b") + FG.ellipse(c.X(2.4), c.Y(-4), 38, 14, "fg-fill-c") +
      c.point(6.4, 0, "fg-dot", 6) + c.text(6.55, 0.2, "Sun", label("fg-tb", "start", 12)) + c.text(4.2, 1.8, "main sequence", label("fg-ta", "middle", 12)) + c.text(8.3, 5.1, "red giants", label("fg-tb", "middle", 11)) + c.text(2.4, -4.9, "white dwarfs", label("fg-tc", "middle", 11)) + c.text(6.2, 5.55, "supergiants", label("fg-tb", "middle", 11)),
      "A schematic Hertzsprung-Russell diagram with the main sequence running from hot luminous stars to cool dim ones, giants above it and white dwarfs below");
  })();
  const hubbleFig = (() => {
    const c = chart({ x: [0, 500], y: [0, 40000], pad: { l: 64, r: 16, t: 16, b: 44 } });
    const data = [[20, 1500], [60, 4000], [110, 8000], [190, 13000], [260, 17500], [340, 24500], [420, 28500], [470, 33500]];
    return c.wrap(c.axes({ xlabel: "distance (Mpc)", ylabel: "recession speed (km/s)", origin: false, xticks: [[100], [200], [300], [400]], yticks: [[10000], [20000], [30000]] }) + c.line(0, 0, 500, 35000, "fg-b") + data.map(([d, v]) => c.point(d, v, "fg-dot", 4)).join("") +
      c.text(20, 37500, "Hubble's law: v = H₀ d", label("fg-ta", "start", 13)) + c.text(20, 33500, "slope H₀ ≈ 70 km/s per Mpc", label("fg-t", "start", 12)) + c.text(490, 8000, "farther galaxies recede faster", label("fg-tm", "end", 11)),
      "A Hubble diagram of galaxy recession speed against distance, with points along a straight line of slope about 70 kilometers per second per megaparsec");
  })();
  FIGURES["stars-cosmology"] = [
    { section: "Key ideas", caption: "The HR diagram sorts stars by temperature and luminosity; most lie on the main sequence.", svg: hrFig },
    { section: "Worked examples", caption: "Hubble's law: galaxies recede at speeds proportional to their distance, as expected in an expanding universe.", svg: hubbleFig },
  ];
})();
