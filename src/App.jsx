import React, { useState, useRef, useEffect, useCallback } from "react";

const segmentWidth = 180;
const repeats = 200;

const categories = {
  pragmatic: [
    { name: "Sweet Bonanza", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/sweet2.jpeg?raw=true" },
    { name: "Gates of Olympus", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/gates2.jpeg?raw=true" },
    { name: "The Dog House Megaways", thumbnail: "https://i.imgur.com/3WZEMEn.jpeg" },
    { name: "Gems Bonanza", thumbnail: "https://i.imgur.com/XhB00Xp.jpeg" },
    { name: "Great Rhino Megaways", thumbnail: "https://i.imgur.com/5F9hsIV.jpeg" },
    { name: "Starlight Princess", thumbnail: "https://i.imgur.com/s1p0xyv.jpeg" },
    { name: "Baboiu din Delta", thumbnail: "https://i.imgur.com/fGm21I2.jpeg" },
    { name: "Sweet Bonanza Xmas", thumbnail: "https://i.imgur.com/dLKYNpP.jpeg" },
    { name: "Sugar Rush", thumbnail: "https://i.imgur.com/IcEdcks.jpeg" },
    { name: "Zeus vs Hades", thumbnail: "https://i.imgur.com/yF3QLsS.jpeg" },
    { name: "Juicy Fruits", thumbnail: "https://i.imgur.com/GuDfEsl.jpeg" },
    { name: "Fruit Party", thumbnail: "https://i.imgur.com/iT6L2VS.jpeg" },
  ],
  egt: [
    { name: "40 Super Hot", thumbnail: "https://i.imgur.com/jVEhpxi.jpeg" },
    { name: "Shining Crown", thumbnail: "https://i.imgur.com/AnCogPe.jpeg" },
    { name: "Burning Hot", thumbnail: "https://i.imgur.com/0wpvMHW.jpeg" },
    { name: "Supreme Hot", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/supremehot.jpeg?raw=true" },
    { name: "20 Super Hot", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/20%20super%20hot.webp?raw=true" },
    { name: "Flaming Hot", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/flaming.jpeg?raw=true" },
    { name: "40 Burning Hot", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/40burning.jpeg?raw=true" },
    { name: "20 Burning Hot", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/20burning.jpeg?raw=true" },
    { name: "Dice & Roll", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/dice.jpeg?raw=true" },
    { name: "20 Dazzling Hot", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/20dazzling.jpeg?raw=true" },
    { name: "5 Dazzling Hot", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/5dazz.jpeg?raw=true" },
    { name: "Ultimate Hot", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/ultimate.jpeg?raw=true" },
  ],
  nolimit: [
    { name: "San Quentin 2", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/sanq.jpeg?raw=true" },
    { name: "Tombstone RIP", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/tombstone.jpeg?raw=true" },
    { name: "Mental", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/mental.jpeg?raw=true" },
    { name: "Deadwood", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/deadwood.jpeg?raw=true" },
    { name: "Punk Rocker 2", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/punkr.jpeg?raw=true" },
    { name: "Road Rage", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/roadr.jpeg?raw=true" },
    { name: "Possessed", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/possessed.jpeg?raw=true" },
    { name: "Duck Hunters", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/duckhunters.jpeg?raw=true" },
    { name: "Outsourced", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/outsourced.jpeg?raw=true" },
    { name: "Nine to Five", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/ninet.jpeg?raw=true" },
    { name: "xWays xHoarder 2", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/xhoarder.jpeg?raw=true" },
    { name: "D-Day", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/dday2.jpeg?raw=true" },
    { name: "Fire in the hole", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/fire.jpeg?raw=true" },
  ],
  hacksaw: [
    { name: "Wanted Dead or a Wild", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/wanted.jpeg?raw=true" },
    { name: "Chaos Crew", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/chaos.jpeg?raw=true" },
    { name: "Stack 'Em", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/stack.jpeg?raw=true" },
    { name: "Joker Bombs", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/joker.jpeg?raw=true" },
    { name: "The Bowery Boys", thumbnail: "https://github.com/nutellapatronu-png/thumbnails/blob/main/boys.jpeg?raw=true" },
  ],
};

export default function App() {
  const [currentPage, setCurrentPage] = useState("menu");
  const [isSpinning, setIsSpinning] = useState(false);
  const [specialaPeAmount, setSpecialaPeAmount] = useState(200);
  const [transformValue, setTransformValue] = useState(0);
  const [transitionStyle, setTransitionStyle] = useState("none");

  const reelRef = useRef(null);
  const containerRef = useRef(null);
  const timerRef = useRef(null);

  const placeholderFor = (name) => `https://via.placeholder.com/250x300.png?text=${encodeURIComponent(name)}`;
  const backgroundImageUrl = "https://github.com/nutellapatronu-png/thumbnails/blob/main/animatieana.jpg?raw=true";
  const feteleLaJoacaLogoUrl = "https://github.com/nutellapatronu-png/thumbnails/blob/main/fetelelajoaca-removebg-preview.png?raw=true";

  const getReelSegments = (page) => {
    const segments = categories[page] || categories.pragmatic;
    return Array.from({ length: repeats }, () => segments).flat();
  };

  const reelSegments = getReelSegments(currentPage);

  useEffect(() => {
    setIsSpinning(false);
    setTransitionStyle("none");
    setTransformValue(0);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, [currentPage]);

  const handleSpin = useCallback(() => {
    if (isSpinning || !containerRef.current) return;

    const segmentsToUse = categories[currentPage];
    const L = segmentsToUse.length;
    const loopLenPx = L * segmentWidth;
    const containerW = containerRef.current.clientWidth;

    let baseTransform = transformValue % loopLenPx;
    if (baseTransform < 0) baseTransform += loopLenPx;

    setTransitionStyle("none");
    setTransformValue(baseTransform);

    const currentIndex = Math.round(
      (baseTransform + containerW / 2 - segmentWidth / 2) / segmentWidth
    );
    const currentMod = ((currentIndex % L) + L) % L;

    const finalIndex = Math.floor(Math.random() * L);

    const deltaToFinal = (finalIndex - currentMod + L) % L;
    const fullSpins = Math.floor(Math.random() * 5) + 6;
    const targetAbsoluteIndex = currentIndex + deltaToFinal + fullSpins * L;

    const targetItemCenter =
      targetAbsoluteIndex * segmentWidth + segmentWidth / 2;
    const targetTransform = targetItemCenter - containerW / 2;

    requestAnimationFrame(() => {
      setTransitionStyle("transform 7s cubic-bezier(0.12, 0.9, 0.3, 1)");
      setTransformValue(Math.round(targetTransform));
    });

    setIsSpinning(true);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setIsSpinning(false);
      timerRef.current = null;
    }, 7000);
  }, [isSpinning, currentPage, transformValue]);

  const renderWheel = () => {
    return (
      <div
        style={{
          padding: "1rem",
          maxWidth: "900px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <button
          onClick={() => setCurrentPage("menu")}
          style={{
            backgroundColor: "#4a5568",
            color: "white",
            padding: "0.5rem 1rem",
            borderRadius: "0.25rem",
            marginBottom: "1rem",
            border: "none",
            cursor: "pointer",
          }}
        >
          &larr; Înapoi la meniu
        </button>

        <h1
          style={{
            fontSize: "2rem",
            fontWeight: "bold",
            marginBottom: "0.5rem",
            color: "white",
            textShadow: "2px 2px 4px rgba(0,0,0,0.5)"
          }}
        >
          Roata Destinului
        </h1>

        <div className="spinner-container" ref={containerRef}>
          <div
            style={{
              position: "absolute",
              top: "-1.5rem",
              left: "50%",
              transform: "translateX(-50%)",
              color: "#ffc107",
              fontSize: "2.5rem",
              zIndex: 10,
            }}
          >
            ▼
          </div>

          <div
            ref={reelRef}
            style={{
              transform: `translateX(-${transformValue}px)`,
              transition: transitionStyle,
              display: "flex",
              height: "100%",
              willChange: "transform",
            }}
          >
            {reelSegments.map((seg, i) => (
              <div
                key={i}
                style={{
                  flexShrink: 0,
                  width: `${segmentWidth}px`,
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0 0.5rem",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: `${segmentWidth}px`,
                    height: "220px",
                    borderRadius: "0.5rem",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    fontSize: "0.9rem",
                    fontWeight: "bold",
                    backgroundColor: "#a0aec0",
                    color: "#4a5568",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                    border: "2px solid transparent",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={seg.thumbnail}
                    alt={seg.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "0.5rem",
                      display: "block",
                      backgroundColor: "#e2e8f0",
                    }}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = placeholderFor(seg.name);
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "1rem",
          }}
        >
          <button
            onClick={handleSpin}
            disabled={isSpinning}
            style={{
              padding: "0.75rem 1.5rem",
              borderRadius: "0.5rem",
              fontWeight: "bold",
              fontSize: "1.125rem",
              backgroundColor: isSpinning ? "#4a5568" : "#48bb78",
              cursor: isSpinning ? "not-allowed" : "pointer",
              color: "white",
              border: "none",
              marginBottom: "1rem",
            }}
          >
            {isSpinning ? "Învarte..." : "Învarte"}
          </button>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: "1rem",
            color: "white",
            textShadow: "1px 1px 2px rgba(0,0,0,0.5)"
          }}
        >
          <label htmlFor="speciala-pe-amount" style={{ marginRight: "0.5rem" }}>
            {currentPage === "pragmatic" ? "SPECIALĂ PE" : "MAINI PE"}:
          </label>
          <select
            id="speciala-pe-amount"
            value={specialaPeAmount}
            onChange={(e) => setSpecialaPeAmount(Number(e.target.value))}
            style={{
              padding: "0.25rem 0.5rem",
              borderRadius: "0.25rem",
              backgroundColor: "#4a5568",
              color: "white",
              border: "1px solid #718096",
            }}
          >
            {currentPage === "pragmatic" ? (
              <>
                <option value={200}>200 RON</option>
                <option value={400}>400 RON</option>
                <option value={600}>600 RON</option>
                <option value={800}>800 RON</option>
                <option value={1000}>1000 RON</option>
                <option value={1200}>1200 RON</option>
                <option value={1400}>1400 RON</option>
              </>
            ) : (
              <>
                <option value={10}>10 RON</option>
                <option value={20}>20 RON</option>
                <option value={30}>30 RON</option>
                <option value={40}>40 RON</option>
                <option value={50}>50 RON</option>
                <option value={60}>60 RON</option>
                <option value={70}>70 RON</option>
                <option value={80}>80 RON</option>
                <option value={90}>90 RON</option>
                <option value={100}>100 RON</option>
                <option value={150}>150 RON</option>
                <option value={200}>200 RON</option>
              </>
            )}
          </select>
        </div>
      </div>
    );
  };

  const renderMenu = () => (
    <div
      style={{
        padding: "1.5rem",
        width: "90%",
        textAlign: "center",
        maxWidth: "700px",
      }}
    >
      <h1
        style={{
          fontSize: "2rem",
          fontWeight: "bold",
          marginBottom: "1.5rem",
          color: "white",
          textShadow: "2px 2px 4px rgba(0,0,0,0.5)"
        }}
      >
        Alege roata pe care vrei să o învarți
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "1rem",
        }}
      >
        {["pragmatic", "egt", "nolimit", "hacksaw"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCurrentPage(cat)}
            style={{
              padding: "1.5rem",
              borderRadius: "0.5rem",
              backgroundColor: "#4a5568",
              color: "white",
              fontSize: "1.25rem",
              fontWeight: "bold",
              cursor: "pointer",
              border: "none",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            }}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <style>{`
        body { margin: 0; padding: 0; }
        .spinner-container {
          width: 100%;
          height: 20rem;
          background-color: #4a5568;
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          margin-bottom: 1.5rem;
          overflow: hidden;
          position: relative;
          box-sizing: border-box;
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
        }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          width: "100vw",
          overflow: "hidden",
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "1rem",
          boxSizing: "border-box",
          backgroundImage: `url('${backgroundImageUrl}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        {currentPage === "menu" ? renderMenu() : renderWheel()}

        <a 
          href="https://www.youtube.com/@FeteleLaJoaca/videos" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{
            position: "absolute",
            bottom: "1rem",
            right: "1rem",
            zIndex: 10,
            transition: "transform 0.2s ease-in-out",
            filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.5))",
          }}
        >
          <img
            src={feteleLaJoacaLogoUrl}
            alt="Fetele La Joaca YouTube"
            style={{
              width: "100px",
              height: "auto",
              cursor: "pointer",
            }}
          />
        </a>
      </div>
    </>
  );
}
