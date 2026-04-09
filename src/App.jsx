import React, { useMemo, useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Flame, ScanLine, Sparkles } from "lucide-react";
// import React, { useMemo, useState, useEffect } from "react";

const brand = {
  bg: "#0a5160", // teal wood family
  bgDeep: "#083d49",
  card: "rgba(9, 90, 108, 0.72)",
  cardSoft: "rgba(255,255,255,0.08)",
  accent: "#f4b247", // warm amber
  accent2: "#e76f2b", // orange-red
  text: "#f6fbfc",
  muted: "rgba(246,251,252,0.72)",
};

const Img = ({ src, alt, className }) => (
  <img src={src} alt={alt} loading="lazy" decoding="async" className={className} />
);

const categories = [
  { id: "starters", label: "Starters" },
  { id: "carnes", label: "Carnes" },
  { id: "pastas", label: "Pastas" },
  { id: "fajitas", label: "Fajitas MS" },
  { id: "seafood", label: "Seafood" },
  { id: "kids", label: "Kids Menu" },
  { id: "drinks", label: "Drinks" },
  { id: "dessert", label: "Dessert" },
];

const sections = {
  starters: {
    title: "Starters",
    items: [
      ["Ceviche Traditional", "$23"],
      ["Tuna Ceviche", "$24"],
      ["Leche de Tigre", "$20"],
      ["Oysters", "$13 / $25"],
      ["Guacamole", "$15"],
      ["Choriqueso", "$22"],
    ],
    image: "/images/pastas.png",
  },
  carnes: {
    title: "Carnes",
    items: [
      ["Carne Asada or Tampiqueña", "$28"],
      ["Alambre MS", "$30"],
      ["Molcajete MS Mar y Tierra", "$35"],
      ["Molcajete MS Seafood", "$40"],
    ],
    image: "/images/carnes.png",
  },
  pastas: {
    title: "Pastas",
    items: [
      ["Rigatoni Spicy Vodka", "$23"],
      ["Spicy Betabel", "$23"],
      ["Chicken Alfredo", "$23"],
      ["Spicy Más Allá del Sol", "$28"],
    ],
    image: "/images/pastas.png",
  },
  fajitas: {
    title: "Fajitas MS",
    items: [
      ["Más Allá de Sol Fajitas", "$26"],
      ["Camaron / Shrimp", "$26"],
      ["Steak", "$25"],
      ["Chicken", "$23"],
    ],
    image: "/images/fajitas-main.png",
  },
  seafood: {
    title: "Seafood Plates",
    items: [
      ["Filete en Crema de Hongos", "$28"],
      ["Salmon Italia", "$28"],
      ["Tropical Salmon", "$28"],
      ["Camarones Zarandeados", "$32"],
    ],
    image: "/images/01-ceviches.png",
  },
  kids: {
    title: "Kids Menu",
    items: [
      ["Chicken Fingers with Fries", "$12"],
      ["Quesadilla with Fries", "$12"],
      ["Mac and Cheese", "$8"],
    ],
    image: "/images/fajitas-small.png",
  },
  drinks: {
    title: "Drinks and Aguas Frescas",
    items: [
      ["Mexican Coke", "$6"],
      ["Agua de Maracuyá", "$5"],
      ["Sprite", "$6"],
      ["Topo Chico", "$5"],
      ["Agua de Jamaica", "$5"],
    ],
    image: "/images/carnes.png",
  },
  dessert: {
    title: "Dessert",
    items: [
      ["Tiramisu", "$10"],
      ["Carrot Cake", "$12"],
      ["Strawberry Cheesecake", "$10"],
      ["MS Napolitano", "$15"],
    ],
    image: "/images/pastas.png",
  },
};

function SectionCard({ id, title, items, image, featured = false }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.45 }}
      className="relative scroll-mt-28 rounded-[28px] border border-white/10 shadow-2xl backdrop-blur-xl overflow-hidden"
      style={{ background: featured ? "rgba(7, 71, 86, 0.82)" : brand.card }}
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]">
        <img src="/assets/fish.png" className="w-[60%] max-w-[320px]" />
      </div>

      <img
        src="/assets/leaf1.png"
        className="pointer-events-none absolute -top-2 -right-2 w-16 opacity-70 z-0 -rotate-6"
      />

      <img
        src="/assets/leaf2.png"
        className="pointer-events-none absolute -bottom-4 -left-4 w-20 opacity-50"
      />


      {/* <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]"> */}
      <div className="relative z-10 grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="p-5 sm:p-6 lg:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.38em] text-white/55">Section</p>
              <h3 className="mt-2 text-2xl sm:text-3xl font-black uppercase tracking-[0.16em] text-white" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
                {title}
              </h3>
            </div>
            <div className="rounded-full border border-white/15 bg-black/20 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-white/75">
              QR Ready
            </div>
          </div>

          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {items.map(([name, price]) => (
              <div key={name} className="relative rounded-2xl border border-white/10 bg-black/25 px-4 py-3 shadow-sm">

                <div className="relative z-10">

                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[14px] sm:text-[15px] font-semibold uppercase tracking-[0.1em] text-white/95">{name}</span>
                    <span className="shrink-0 text-[14px] sm:text-[15px] font-bold text-[color:var(--accent)]" style={{ color: brand.accent }}>
                      {price}
                    </span>
                  </div>


                </div>

              </div>
            ))}
          </div>
        </div>

        {/* <div className="relative min-h-[240px] sm:min-h-[280px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(0,0,0,0.22))]"> */}
        <div className="relative min-h-[240px] sm:min-h-[280px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(0,0,0,0.22))]">
          <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.25),transparent_28%),radial-gradient(circle_at_70%_30%,rgba(255,200,140,0.22),transparent_20%),radial-gradient(circle_at_40%_80%,rgba(0,0,0,0.22),transparent_25%)]" />
          <div className="relative flex h-full items-end justify-center p-6 sm:p-8">{/* <div className="relative flex h-full items-center justify-center p-5 sm:p-6"> */}
            {/* <div className="w-full max-w-[320px] rounded-[30px] border border-white/10 bg-black/10 p-3 shadow-2xl"> */}
            <div className="w-full max-w-[360px] rounded-[30px] bg-transparent p-0">
              <Img
                src={image}
                alt={title}
                // className="h-auto w-full object-contain drop-shadow-[0_16px_30px_rgba(0,0,0,0.45)]"
                // className="h-auto w-full object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.6)] translate-y-3 scale-105"
                className="h-auto w-full object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.6)] translate-y-4 translate-x-4 scale-110"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default function HybridMenuPro() {
  const navRef = useRef(null);

  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const isManualScroll = useRef(false);
  const isUserInteracting = useRef(false);

  const [active, setActive] = useState("carnes");

  // useEffect(() => {
  //   const handleScroll = () => {
  //     let current = "starters";

  //     categories.forEach((sec) => {
  //       const el = document.getElementById(sec.id);
  //       if (el) {
  //         const rect = el.getBoundingClientRect();
  //         if (rect.top <= 120) {
  //           current = sec.id;
  //         }
  //       }
  //     });

  //     setActive(current);
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);

  useEffect(() => {
    const handleScroll = () => {
      let current = categories[0].id;
      let maxVisible = 0;

      categories.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();

          const visible =
            Math.min(rect.bottom, window.innerHeight) -
            Math.max(rect.top, 0);

          if (visible > maxVisible) {
            maxVisible = visible;
            current = sec.id;
          }
        }
      });

      setActive(current);
    };


    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    let timeout;

    const checkScroll = () => {
      if (!nav) return;

      const maxScroll = nav.scrollWidth - nav.clientWidth;

      setShowLeft(nav.scrollLeft > 5);
      setShowRight(nav.scrollLeft < maxScroll - 5);
    };

    const handleScroll = () => {
      clearTimeout(timeout);
      timeout = setTimeout(checkScroll, 50); // debounce
    };

    checkScroll();
    nav.addEventListener("scroll", handleScroll);

    return () => {
      nav.removeEventListener("scroll", handleScroll);
      clearTimeout(timeout);
    };
  }, []);


  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const start = () => {
      isUserInteracting.current = true;
    };

    const end = () => {
      setTimeout(() => {
        isUserInteracting.current = false;
      }, 150);
    };

    nav.addEventListener("touchstart", start);
    nav.addEventListener("mousedown", start);

    nav.addEventListener("touchend", end);
    nav.addEventListener("mouseup", end);
    nav.addEventListener("mouseleave", end);

    return () => {
      nav.removeEventListener("touchstart", start);
      nav.removeEventListener("mousedown", start);
      nav.removeEventListener("touchend", end);
      nav.removeEventListener("mouseup", end);
      nav.removeEventListener("mouseleave", end);
    };
  }, []);


  const activeLabel = useMemo(
    () => categories.find((c) => c.id === active)?.label ?? "Menu",
    [active]
  );

  return (
    // <div className="min-h-screen text-white" style={{ backgroundColor: brand.bg }}>
    <div className="relative min-h-screen bg-[#0e4a52]">

      {/* BACKGROUND TEXTURE */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.24] [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:34px_34px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.10),transparent_24%),radial-gradient(circle_at_90%_12%,rgba(255,176,72,0.15),transparent_18%),radial-gradient(circle_at_8%_88%,rgba(0,0,0,0.28),transparent_22%)]" />
        <div className="absolute -top-10 left-[-5%] h-60 w-60 rounded-full bg-[rgba(255,255,255,0.06)] blur-3xl" />
        <div className="absolute top-[20%] right-[-8%] h-72 w-72 rounded-full bg-[rgba(231,111,43,0.10)] blur-3xl" />
      </div>


      

      <div className="pointer-events-none absolute inset-0 opacity-[0.22] bg-[url('/assets/wood.png')] bg-[length:300px_300px] bg-repeat" />

      <div className="relative z-10">



        {/* STICKY NAV */}
        <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl" style={{ backgroundColor: "rgba(8, 61, 73, 0.92)" }}>
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:px-8 lg:flex-row lg:items-center lg:justify-between">
            {/* <div className="flex items-center gap-3"> */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-2 scroll-smooth snap-x snap-mandatory">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-white/10 shadow-lg">
                <Flame className="h-6 w-6" style={{ color: brand.accent }} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.42em] text-white/55">Sea Food and Grill</p>
                <h1 className="text-lg sm:text-xl font-black uppercase tracking-[0.2em] text-white" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
                  Mas Alla del Sol
                </h1>
              </div>
            </div>

            {/* <nav className="flex flex-wrap gap-2"> */}
            <div className="flex items-center gap-1 px-1">

              {/* botón izquierda */}
              {showLeft && (
                <button
                  onClick={() => {
                    isManualScroll.current = true;
                    navRef.current?.scrollBy({ left: -150, behavior: "smooth" });
                    setTimeout(() => (isManualScroll.current = false), 400);
                  }}
                  className="shrink-0 w-5 h-8 flex items-center justify-center
               rounded-l-full bg-white/10
               text-white/60 text-[10px]
               opacity-50 hover:opacity-100
               hover:bg-white/20 transition"
                >
                  ‹      {/* &lt;   { / *  < */}
                </button>
              )}

              {/* nav */}
              <nav
                ref={navRef}
                className="flex flex-nowrap gap-2 overflow-x-auto no-scrollbar
               scroll-smooth snap-x snap-mandatory flex-1"
              >
                {categories.map((sec) => (
                  <button
                    key={sec.id}
                    ref={(el) => {
                      if (
                        active === sec.id &&
                        el &&
                        !isManualScroll.current &&
                        !isUserInteracting.current
                      ) {
                        el.scrollIntoView({
                          behavior: "smooth",
                          inline: "center",
                          block: "nearest",
                        });
                      }
                    }}
                    onClick={() => {
                      setActive(sec.id);
                      document.getElementById(sec.id)?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }}
                    className="snap-start shrink-0 rounded-full border px-3 py-2 text-[11px]
                   font-semibold uppercase tracking-[0.18em] transition"
                    style={{
                      borderColor: "rgba(255,255,255,0.10)",
                      backgroundColor:
                        active === sec.id ? brand.accent : "rgba(255,255,255,0.06)",
                      color: active === sec.id ? "black" : "white",
                    }}
                  >
                    {sec.label}
                  </button>
                ))}
              </nav>

              {/* botón derecha */}
              {showRight && (
                <button
                  onClick={() => {
                    isManualScroll.current = true;
                    navRef.current?.scrollBy({ left: 150, behavior: "smooth" });
                    setTimeout(() => (isManualScroll.current = false), 400);
                  }}
                  className="shrink-0 w-5 h-8 flex items-center justify-center
               rounded-r-full bg-white/10
               text-white/60 text-[10px]
               opacity-50 hover:opacity-100
               hover:bg-white/20 transition"
                >
                  ›       {/*  &gt;   { / *   > */}
                </button>
              )}



            </div>
          </div>
        </header>

        <main className="relative mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8 lg:py-6 space-y-5">
          {/* HERO */}
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-[34px] border border-white/10 shadow-2xl"
            style={{ background: `linear-gradient(135deg, rgba(231,111,43,0.95), rgba(10,81,96,0.78) 72%), linear-gradient(180deg, rgba(255,255,255,0.08), rgba(0,0,0,0.18))` }}
          >





            <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="p-6 sm:p-7 lg:p-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3 py-1 text-[10px] uppercase tracking-[0.35em] text-white/80">
                  <ScanLine className="h-4 w-4" />
                  QR Menu Experience
                </div>

                <h2 className="mt-4 max-w-xl text-4xl font-black uppercase leading-[0.92] tracking-[0.15em] sm:text-5xl lg:text-6xl text-white" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
                  Fresh seafood, bold flavors, and signature molcajetes.
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-6 text-white/80 sm:text-base">
                  Explore our menu, discover customer favorites, and order faster with our QR experience.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a href="#carnes" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-black shadow-lg" style={{ backgroundColor: brand.accent }}>
                    View menu <ChevronRight className="h-4 w-4" />
                  </a>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/20 px-5 py-3 text-sm font-semibold text-white/85">
                    <Sparkles className="h-4 w-4" />
                    Premium but readable
                  </div>
                </div>
              </div>

              <div className="relative min-h-[280px] border-t border-white/10 lg:border-t-0 lg:border-l">
                <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.35),transparent_25%),radial-gradient(circle_at_80%_20%,rgba(255,200,120,0.28),transparent_20%),radial-gradient(circle_at_55%_80%,rgba(0,0,0,0.22),transparent_25%)]" />
                {/* <div className="relative flex h-full items-end justify-center p-6 sm:p-8"> */}
                <div className="relative flex h-full items-center justify-center p-5 sm:p-6">
                  <div className="w-full max-w-[420px] rounded-[30px] border border-white/10 bg-black/10 p-4 shadow-2xl">
                    <Img src="/images/molcajete.png" alt="Molcajete signature" className="mx-auto max-h-56 w-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.5)]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.section>




          {/* HERO STRIP */}
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["Signature Dish", "Molcajete MS Mar y Tierra"],
              ["Local Appeal", "Latino + American audience"],
              ["Use Case", "QR on tables, fast decisions"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-[24px] border border-white/10 bg-white/20 px-4 py-4 shadow-lg backdrop-blur-xl">
                <div className="text-[10px] uppercase tracking-[0.35em] text-white/55">{k}</div>
                <div className="mt-2 text-sm font-semibold text-[#d6e6ea]">{v}</div>  {/* text-white/80  teni 90 */}
              </div>
            ))}
          </div>

          {/* FEATURED + SECTION CARDS */}
          <SectionCard id="starters" title={sections.starters.title} items={sections.starters.items} image={sections.starters.image} featured />
          <SectionCard id="carnes" title={sections.carnes.title} items={sections.carnes.items} image={sections.carnes.image} />
          <SectionCard id="pastas" title={sections.pastas.title} items={sections.pastas.items} image={sections.pastas.image} />
          <SectionCard id="fajitas" title={sections.fajitas.title} items={sections.fajitas.items} image={sections.fajitas.image} featured />
          <SectionCard id="seafood" title={sections.seafood.title} items={sections.seafood.items} image={sections.seafood.image} />
          <SectionCard id="kids" title={sections.kids.title} items={sections.kids.items} image={sections.kids.image} />
          <SectionCard id="drinks" title={sections.drinks.title} items={sections.drinks.items} image={sections.drinks.image} />
          <SectionCard id="dessert" title={sections.dessert.title} items={sections.dessert.items} image={sections.dessert.image} />

          {/* FOOTER NOTE */}
          <section className="rounded-[28px] border border-white/10 bg-black/20 p-5 shadow-2xl">
            <p className="text-sm leading-6 text-white/78">
               El gran sabor latino, regresa pronto para disfrutar los sabores y aromas de tu tierra.
            </p>
            <div className="mt-4 text-[10px] uppercase tracking-[0.35em] text-white/50">
              Active section: {activeLabel}
            </div>
          </section>
        </main>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-5 right-5 z-50 rounded-full bg-amber-400 text-black px-4 py-2 shadow-xl hover:scale-105 transition"
        >
          ↑
        </button>
      </div>
    </div>
  );
}
