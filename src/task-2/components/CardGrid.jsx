import React, { useState } from "react";
import Card from "./Card";
import "./CardGrid.css";

/* ── SAMPLE DATA ──────────────────────────────────────────────────────────── */
const ALL_CARDS = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    badge: "New",
    category: "Mountain",
    title: "Into the High Peaks",
    description:
      "Chase the cold air above the treeline where eagles nest and time slows down.",
    price: "$149",
    priceSub: "per person",
    rating: 4.8,
    btnLabel: "Preview",
    btnPrimary: "Book now",
    tag: "adventure",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80",
    badge: "Hot",
    category: "Coastal",
    title: "Salt & Shoreline",
    description:
      "Where the dunes meet the tide and every sunset writes a different story.",
    price: "$89",
    priceSub: "per person",
    rating: 4.5,
    btnLabel: "Preview",
    btnPrimary: "Book now",
    tag: "beach",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80",
    badge: "Wild",
    category: "Forest",
    title: "Ancient Canopy Trail",
    description:
      "Walk beneath a cathedral of old-growth trees whose roots predate civilisation.",
    price: "$65",
    priceSub: "per person",
    rating: 4.9,
    btnLabel: "Preview",
    btnPrimary: "Book now",
    tag: "adventure",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1682686581854-5e71f58e7e3f?w=600&q=80",
    badge: "Rare",
    category: "Desert",
    title: "The Ember Dunes",
    description:
      "Silk-orange sand stretching to the horizon — a silence so full it hums.",
    price: "$210",
    priceSub: "per person",
    rating: 4.7,
    btnLabel: "Preview",
    btnPrimary: "Book now",
    tag: "desert",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80",
    badge: "Epic",
    category: "Valley",
    title: "Glacial Valley Camp",
    description:
      "Carved by ice over millennia — sleep beside turquoise meltwater lakes.",
    price: "$175",
    priceSub: "per person",
    rating: 5.0,
    btnLabel: "Preview",
    btnPrimary: "Book now",
    tag: "adventure",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&q=80",
    badge: null,
    category: "Tropical",
    title: "Rainforest at Dawn",
    description:
      "Wake to parakeets and mist rolling off the canopy as the forest stirs.",
    price: "$99",
    priceSub: "per person",
    rating: 4.6,
    btnLabel: "Preview",
    btnPrimary: "Book now",
    tag: "beach",
  },
];

const TABS = ["All", "Adventure", "Beach", "Desert"];

/* ── COMPONENT ─────────────────────────────────────────────────────────────── */
export default function CardGrid() {
  const [activeTab, setActiveTab] = useState("All");

  const visibleCards =
    activeTab === "All"
      ? ALL_CARDS
      : ALL_CARDS.filter((c) => c.tag === activeTab.toLowerCase());

  return (
    <>
      {/* ── Page header ── */}
      <header className="page-header">
        <span className="page-header__eyebrow">Curated escapes</span>
        <h1 className="page-header__title">
          Find your next <em>adventure</em>
        </h1>
        <p className="page-header__subtitle">
          Handpicked destinations where nature is still the loudest voice in the
          room.
        </p>
      </header>

      {/* ── Filter tabs ── */}
      <div className="filter-tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`filter-tab${activeTab === tab ? " active" : ""}`}
            onClick={() => setActiveTab(tab)}
            type="button"
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── Cards ── */}
      <div className="card-grid-wrap">
        <div className="card-grid">
          {visibleCards.map((card, i) => (
            <Card
              key={card.id}
              index={i}
              image={card.image}
              badge={card.badge}
              category={card.category}
              title={card.title}
              description={card.description}
              price={card.price}
              priceSub={card.priceSub}
              rating={card.rating}
              btnLabel={card.btnLabel}
              btnPrimary={card.btnPrimary}
              onBtnClick={() => alert(`Previewing: ${card.title}`)}
              onPrimaryClick={() => alert(`Booking: ${card.title}`)}
            />
          ))}
        </div>
      </div>
    </>
  );
}
