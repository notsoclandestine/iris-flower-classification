import React, { useMemo, useState } from "react";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

// ---------------------------------------------------------------------------
// Data: the classic Fisher/Anderson iris dataset (150 specimens), as used by
// sklearn.datasets.load_iris — the same measurements the original script
// trains on.
// ---------------------------------------------------------------------------
const RAW = [
[5.1,3.5,1.4,0.2,"setosa"],[4.9,3.0,1.4,0.2,"setosa"],[4.7,3.2,1.3,0.2,"setosa"],[4.6,3.1,1.5,0.2,"setosa"],[5.0,3.6,1.4,0.2,"setosa"],[5.4,3.9,1.7,0.4,"setosa"],[4.6,3.4,1.4,0.3,"setosa"],[5.0,3.4,1.5,0.2,"setosa"],[4.4,2.9,1.4,0.2,"setosa"],[4.9,3.1,1.5,0.1,"setosa"],[5.4,3.7,1.5,0.2,"setosa"],[4.8,3.4,1.6,0.2,"setosa"],[4.8,3.0,1.4,0.1,"setosa"],[4.3,3.0,1.1,0.1,"setosa"],[5.8,4.0,1.2,0.2,"setosa"],[5.7,4.4,1.5,0.4,"setosa"],[5.4,3.9,1.3,0.4,"setosa"],[5.1,3.5,1.4,0.3,"setosa"],[5.7,3.8,1.7,0.3,"setosa"],[5.1,3.8,1.5,0.3,"setosa"],[5.4,3.4,1.7,0.2,"setosa"],[5.1,3.7,1.5,0.4,"setosa"],[4.6,3.6,1.0,0.2,"setosa"],[5.1,3.3,1.7,0.5,"setosa"],[4.8,3.4,1.9,0.2,"setosa"],[5.0,3.0,1.6,0.2,"setosa"],[5.0,3.4,1.6,0.4,"setosa"],[5.2,3.5,1.5,0.2,"setosa"],[5.2,3.4,1.4,0.2,"setosa"],[4.7,3.2,1.6,0.2,"setosa"],[4.8,3.1,1.6,0.2,"setosa"],[5.4,3.4,1.5,0.4,"setosa"],[5.2,4.1,1.5,0.1,"setosa"],[5.5,4.2,1.4,0.2,"setosa"],[4.9,3.1,1.5,0.2,"setosa"],[5.0,3.2,1.2,0.2,"setosa"],[5.5,3.5,1.3,0.2,"setosa"],[4.9,3.6,1.4,0.1,"setosa"],[4.4,3.0,1.3,0.2,"setosa"],[5.1,3.4,1.5,0.2,"setosa"],[5.0,3.5,1.3,0.3,"setosa"],[4.5,2.3,1.3,0.3,"setosa"],[4.4,3.2,1.3,0.2,"setosa"],[5.0,3.5,1.6,0.6,"setosa"],[5.1,3.8,1.9,0.4,"setosa"],[4.8,3.0,1.4,0.3,"setosa"],[5.1,3.8,1.6,0.2,"setosa"],[4.6,3.2,1.4,0.2,"setosa"],[5.3,3.7,1.5,0.2,"setosa"],[5.0,3.3,1.4,0.2,"setosa"],
[7.0,3.2,4.7,1.4,"versicolor"],[6.4,3.2,4.5,1.5,"versicolor"],[6.9,3.1,4.9,1.5,"versicolor"],[5.5,2.3,4.0,1.3,"versicolor"],[6.5,2.8,4.6,1.5,"versicolor"],[5.7,2.8,4.5,1.3,"versicolor"],[6.3,3.3,4.7,1.6,"versicolor"],[4.9,2.4,3.3,1.0,"versicolor"],[6.6,2.9,4.6,1.3,"versicolor"],[5.2,2.7,3.9,1.4,"versicolor"],[5.0,2.0,3.5,1.0,"versicolor"],[5.9,3.0,4.2,1.5,"versicolor"],[6.0,2.2,4.0,1.0,"versicolor"],[6.1,2.9,4.7,1.4,"versicolor"],[5.6,2.9,3.6,1.3,"versicolor"],[6.7,3.1,4.4,1.4,"versicolor"],[5.6,3.0,4.5,1.5,"versicolor"],[5.8,2.7,4.1,1.0,"versicolor"],[6.2,2.2,4.5,1.5,"versicolor"],[5.6,2.5,3.9,1.1,"versicolor"],[5.9,3.2,4.8,1.8,"versicolor"],[6.1,2.8,4.0,1.3,"versicolor"],[6.3,2.5,4.9,1.5,"versicolor"],[6.1,2.8,4.7,1.2,"versicolor"],[6.4,2.9,4.3,1.3,"versicolor"],[6.6,3.0,4.4,1.4,"versicolor"],[6.8,2.8,4.8,1.4,"versicolor"],[6.7,3.0,5.0,1.7,"versicolor"],[6.0,2.9,4.5,1.5,"versicolor"],[5.7,2.6,3.5,1.0,"versicolor"],[5.5,2.4,3.8,1.1,"versicolor"],[5.5,2.4,3.7,1.0,"versicolor"],[5.8,2.7,3.9,1.2,"versicolor"],[6.0,2.7,5.1,1.6,"versicolor"],[5.4,3.0,4.5,1.5,"versicolor"],[6.0,3.4,4.5,1.6,"versicolor"],[6.7,3.1,4.7,1.5,"versicolor"],[6.3,2.3,4.4,1.3,"versicolor"],[5.6,3.0,4.1,1.3,"versicolor"],[5.5,2.5,4.0,1.3,"versicolor"],[5.5,2.6,4.4,1.2,"versicolor"],[6.1,3.0,4.6,1.4,"versicolor"],[5.8,2.6,4.0,1.2,"versicolor"],[5.0,2.3,3.3,1.0,"versicolor"],[5.6,2.7,4.2,1.3,"versicolor"],[5.7,3.0,4.2,1.2,"versicolor"],[5.7,2.9,4.2,1.3,"versicolor"],[6.2,2.9,4.3,1.3,"versicolor"],[5.1,2.5,3.0,1.1,"versicolor"],[5.7,2.8,4.1,1.3,"versicolor"],
[6.3,3.3,6.0,2.5,"virginica"],[5.8,2.7,5.1,1.9,"virginica"],[7.1,3.0,5.9,2.1,"virginica"],[6.3,2.9,5.6,1.8,"virginica"],[6.5,3.0,5.8,2.2,"virginica"],[7.6,3.0,6.6,2.1,"virginica"],[4.9,2.5,4.5,1.7,"virginica"],[7.3,2.9,6.3,1.8,"virginica"],[6.7,2.5,5.8,1.8,"virginica"],[7.2,3.6,6.1,2.5,"virginica"],[6.5,3.2,5.1,2.0,"virginica"],[6.4,2.7,5.3,1.9,"virginica"],[6.8,3.0,5.5,2.1,"virginica"],[5.7,2.5,5.0,2.0,"virginica"],[5.8,2.8,5.1,2.4,"virginica"],[6.4,3.2,5.3,2.3,"virginica"],[6.5,3.0,5.5,1.8,"virginica"],[7.7,3.8,6.7,2.2,"virginica"],[7.7,2.6,6.9,2.3,"virginica"],[6.0,2.2,5.0,1.5,"virginica"],[6.9,3.2,5.7,2.3,"virginica"],[5.6,2.8,4.9,2.0,"virginica"],[7.7,2.8,6.7,2.0,"virginica"],[6.3,2.7,4.9,1.8,"virginica"],[6.7,3.3,5.7,2.1,"virginica"],[7.2,3.2,6.0,1.8,"virginica"],[6.2,2.8,4.8,1.8,"virginica"],[6.1,3.0,4.9,1.8,"virginica"],[6.4,2.8,5.6,2.1,"virginica"],[7.2,3.0,5.8,1.6,"virginica"],[7.4,2.8,6.1,1.9,"virginica"],[7.9,3.8,6.4,2.0,"virginica"],[6.4,2.8,5.6,2.2,"virginica"],[6.3,2.8,5.1,1.5,"virginica"],[6.1,2.6,5.6,1.4,"virginica"],[7.7,3.0,6.1,2.3,"virginica"],[6.3,3.4,5.6,2.4,"virginica"],[6.4,3.1,5.5,1.8,"virginica"],[6.0,3.0,4.8,1.8,"virginica"],[6.9,3.1,5.4,2.1,"virginica"],[6.7,3.1,5.6,2.4,"virginica"],[6.9,3.1,5.1,2.3,"virginica"],[5.8,2.7,5.1,1.9,"virginica"],[6.8,3.2,5.9,2.3,"virginica"],[6.7,3.3,5.7,2.5,"virginica"],[6.7,3.0,5.2,2.3,"virginica"],[6.3,2.5,5.0,1.9,"virginica"],[6.5,3.0,5.2,2.0,"virginica"],[6.2,3.4,5.4,2.3,"virginica"],[5.9,3.0,5.1,1.8,"virginica"],
];

const DATA = RAW.map(([sl, sw, pl, pw, species], i) => ({
  id: i, sl, sw, pl, pw, species,
}));

const SPECIES = ["setosa", "versicolor", "virginica"];
const COLOR = {
  setosa: "#3F6B4F",
  versicolor: "#6B4E9E",
  virginica: "#B6547A",
};
const LABEL = {
  setosa: "Iris setosa",
  versicolor: "Iris versicolor",
  virginica: "Iris virginica",
};
const NOTE = {
  setosa:
    "The smallest and easiest to tell apart — compact flowers with short, wide petals. Grows in cooler climates, including Alaska and parts of Asia.",
  versicolor:
    "The blue flag iris. Sits in the middle on nearly every measurement, which is why it's most often confused with virginica. Native to eastern North America, in marshes and wet meadows.",
  virginica:
    "The largest of the three, with the longest petals and sepals. Also native to eastern North America, favoring swamps and riverbanks, and closely related to versicolor.",
};

// ---------------------------------------------------------------------------
// KNN, mirroring the original script: Euclidean distance over the four raw
// measurements, k = 5, majority vote.
// ---------------------------------------------------------------------------
function dist(a, b) {
  return Math.sqrt(
    (a.sl - b.sl) ** 2 + (a.sw - b.sw) ** 2 + (a.pl - b.pl) ** 2 + (a.pw - b.pw) ** 2
  );
}

function knn(point, pool, k = 5) {
  const ranked = pool
    .map((row) => ({ ...row, d: dist(point, row) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, k);
  const votes = {};
  ranked.forEach((r) => (votes[r.species] = (votes[r.species] || 0) + 1));
  const predicted = Object.entries(votes).sort((a, b) => b[1] - a[1])[0][0];
  return { predicted, neighbors: ranked, votes };
}

// Seeded shuffle so the held-out validation split is stable across renders.
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function trainTestSplit(data, testFraction = 0.2, seed = 42) {
  const rand = mulberry32(seed);
  const shuffled = [...data];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const testSize = Math.round(data.length * testFraction);
  return { test: shuffled.slice(0, testSize), train: shuffled.slice(testSize) };
}

// ---------------------------------------------------------------------------
// Small botanical mark: a six-petal iris silhouette in the predicted color.
// ---------------------------------------------------------------------------
function SpecimenMark({ color, size = 64 }) {
  const petals = Array.from({ length: 6 });
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <g transform="translate(50,50)">
        {petals.map((_, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-26"
            rx="12"
            ry="24"
            fill={color}
            opacity="0.85"
            transform={`rotate(${i * 60})`}
          />
        ))}
        <circle r="8" fill="#B98B2E" />
      </g>
    </svg>
  );
}

function Field({ label, value, min, max, step, onChange, unit }) {
  const [typed, setTyped] = useState(value.toFixed(1));

  // keep the text box in sync when the slider (or a preset) changes the value
  React.useEffect(() => {
    setTyped(value.toFixed(1));
  }, [value]);

  const commitTyped = (raw) => {
    const n = parseFloat(raw);
    if (!Number.isNaN(n)) {
      onChange(Math.min(max, Math.max(min, n)));
    } else {
      setTyped(value.toFixed(1));
    }
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 6,
          fontFamily: "Inter, sans-serif",
        }}
      >
        <span style={{ fontSize: 13.5, color: "#1F2B22", fontWeight: 500 }}>{label}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <input
            type="text"
            inputMode="decimal"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            onBlur={(e) => commitTyped(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                commitTyped(e.currentTarget.value);
                e.currentTarget.blur();
              }
            }}
            style={{
              width: 46,
              fontSize: 13.5,
              color: "#6B4E9E",
              fontVariantNumeric: "tabular-nums",
              textAlign: "right",
              border: "1px solid #D9D5C4",
              borderRadius: 4,
              background: "#FAF9F3",
              padding: "2px 5px",
              fontFamily: "Inter, sans-serif",
            }}
          />
          <span style={{ fontSize: 13.5, color: "#6B4E9E" }}>{unit.trim()}</span>
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{
          width: "100%",
          accentColor: "#6B4E9E",
          height: 4,
          cursor: "pointer",
        }}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 10.5,
          color: "#8A9086",
          marginTop: 3,
          fontFamily: "Inter, sans-serif",
        }}
      >
        <span>{min.toFixed(1)}</span>
        <span>{max.toFixed(1)}</span>
      </div>
    </div>
  );
}

export default function IrisDashboard() {
  const [sl, setSl] = useState(5.9);
  const [sw, setSw] = useState(3.0);
  const [pl, setPl] = useState(4.2);
  const [pw, setPw] = useState(1.3);

  const { train, test } = useMemo(() => trainTestSplit(DATA, 0.2, 42), []);

  const accuracy = useMemo(() => {
    let correct = 0;
    test.forEach((row) => {
      const { predicted } = knn(row, train, 5);
      if (predicted === row.species) correct += 1;
    });
    return correct / test.length;
  }, [train, test]);

  const point = { sl, sw, pl, pw };
  const result = useMemo(() => knn(point, DATA, 5), [sl, sw, pl, pw]);
  const predictedColor = COLOR[result.predicted];

  return (
    <div
      style={{
        background: "#F1EFE4",
        minHeight: "100%",
        padding: "36px 28px",
        fontFamily: "Inter, sans-serif",
        color: "#1F2B22",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap');
        input[type="range"]{ -webkit-appearance:none; background:#D9D5C4; border-radius:2px; }
        input[type="range"]::-webkit-slider-thumb{
          -webkit-appearance:none; width:14px; height:14px; border-radius:50%;
          background:#6B4E9E; border:2px solid #F1EFE4; box-shadow:0 0 0 1px #6B4E9E;
          cursor:pointer;
        }
        input[type="range"]::-moz-range-thumb{
          width:14px; height:14px; border-radius:50%; background:#6B4E9E; border:2px solid #F1EFE4;
        }
      `}</style>

      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          borderBottom: "1px solid #D9D5C4",
          paddingBottom: 18,
          marginBottom: 28,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <div style={{ fontSize: 13, color: "#6B4E9E", letterSpacing: 0.2, marginBottom: 4 }}>
            Field notes
          </div>
          <h1
            style={{
              fontFamily: "Fraunces, serif",
              fontWeight: 500,
              fontSize: 34,
              margin: 0,
              lineHeight: 1.05,
            }}
          >
            Iris species classifier
          </h1>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 12, color: "#5B6058" }}>Validation accuracy (held-out 20%)</div>
          <div
            style={{
              fontFamily: "Fraunces, serif",
              fontSize: 28,
              fontWeight: 500,
              color: "#3F6B4F",
            }}
          >
            {(accuracy * 100).toFixed(1)}%
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
        {/* Left: measurements + prediction */}
        <div style={{ flex: "1 1 320px", maxWidth: 380 }}>
          <div
            style={{
              fontSize: 12,
              color: "#5B6058",
              marginBottom: 14,
              textTransform: "none",
            }}
          >
            Enter the measurements of a specimen, in centimetres.
          </div>

          <Field label="Sepal length" value={sl} min={4.0} max={8.0} step={0.1} unit=" cm" onChange={setSl} />
          <Field label="Sepal width" value={sw} min={2.0} max={4.5} step={0.1} unit=" cm" onChange={setSw} />
          <Field label="Petal length" value={pl} min={1.0} max={7.0} step={0.1} unit=" cm" onChange={setPl} />
          <Field label="Petal width" value={pw} min={0.1} max={2.5} step={0.1} unit=" cm" onChange={setPw} />

          <div
            style={{
              marginTop: 28,
              background: "#FAF9F3",
              border: "1px solid #D9D5C4",
              borderRadius: 6,
              padding: "20px 22px",
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <SpecimenMark color={predictedColor} />
            <div>
              <div style={{ fontSize: 12, color: "#5B6058", marginBottom: 3 }}>Predicted species</div>
              <div
                style={{
                  fontFamily: "Fraunces, serif",
                  fontSize: 22,
                  fontWeight: 500,
                  color: predictedColor,
                  fontStyle: "italic",
                }}
              >
                {LABEL[result.predicted]}
              </div>
              <div style={{ fontSize: 12, color: "#8A9086", marginTop: 2 }}>
                {result.votes[result.predicted]} of 5 nearest specimens agree
              </div>
            </div>
          </div>

          {/* nearest neighbors */}
          <div style={{ marginTop: 22 }}>
            <div style={{ fontSize: 12, color: "#5B6058", marginBottom: 8 }}>
              Nearest specimens (k = 5)
            </div>
            {result.neighbors.map((n, i) => (
              <div
                key={n.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "7px 0",
                  borderBottom: i < 4 ? "1px solid #E4E1D4" : "none",
                  fontSize: 12.5,
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: COLOR[n.species], flexShrink: 0 }} />
                <span style={{ flex: 1, color: "#1F2B22" }}>{LABEL[n.species]}</span>
                <span style={{ color: "#8A9086", fontVariantNumeric: "tabular-nums" }}>
                  Δ {n.d.toFixed(2)} cm
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: scatter + dataset */}
        <div style={{ flex: "2 1 420px", minWidth: 320 }}>
          <div style={{ fontSize: 12, color: "#5B6058", marginBottom: 10 }}>
            Petal length vs. petal width — the two measurements that separate the species most clearly
          </div>
          <div
            style={{
              background: "#FAF9F3",
              border: "1px solid #D9D5C4",
              borderRadius: 6,
              padding: "16px 12px 6px",
            }}
          >
            <ResponsiveContainer width="100%" height={340}>
              <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
                <CartesianGrid stroke="#E4E1D4" />
                <XAxis
                  type="number"
                  dataKey="pl"
                  name="Petal length"
                  unit=" cm"
                  domain={[0.5, 7.2]}
                  tick={{ fontSize: 11, fill: "#5B6058" }}
                  label={{ value: "Petal length (cm)", position: "insideBottom", offset: -6, fontSize: 11, fill: "#5B6058" }}
                />
                <YAxis
                  type="number"
                  dataKey="pw"
                  name="Petal width"
                  unit=" cm"
                  domain={[0, 2.7]}
                  tick={{ fontSize: 11, fill: "#5B6058" }}
                  label={{ value: "Petal width (cm)", angle: -90, position: "insideLeft", fontSize: 11, fill: "#5B6058" }}
                />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  formatter={(value, name) => [`${value} cm`, name]}
                  labelFormatter={() => ""}
                  contentStyle={{ fontSize: 12, borderRadius: 4, border: "1px solid #D9D5C4" }}
                />
                {SPECIES.map((sp) => (
                  <Scatter
                    key={sp}
                    name={LABEL[sp]}
                    data={DATA.filter((d) => d.species === sp)}
                    fill={COLOR[sp]}
                    fillOpacity={0.55}
                  />
                ))}
                <Scatter name="Your specimen" data={[{ pl, pw }]} shape="star">
                  <Cell fill={predictedColor} stroke="#1F2B22" strokeWidth={1.5} r={9} />
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
            <div style={{ display: "flex", gap: 18, flexWrap: "wrap", padding: "4px 12px 14px", fontSize: 12 }}>
              {SPECIES.map((sp) => (
                <div key={sp} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: COLOR[sp], display: "inline-block" }} />
                  <span style={{ color: "#5B6058" }}>{LABEL[sp]}</span>
                </div>
              ))}
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 9, height: 9, background: predictedColor, display: "inline-block", border: "1.5px solid #1F2B22", borderRadius: 2, transform: "rotate(45deg)" }} />
                <span style={{ color: "#5B6058" }}>Your specimen</span>
              </div>
            </div>
          </div>

          {/* dataset stats */}
          <div style={{ display: "flex", gap: 14, marginTop: 18, flexWrap: "wrap" }}>
            {[
              { label: "Specimens on record", value: DATA.length },
              { label: "Species", value: SPECIES.length },
              { label: "Used to train", value: train.length },
              { label: "Held out to validate", value: test.length },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  flex: "1 1 120px",
                  background: "#FAF9F3",
                  border: "1px solid #D9D5C4",
                  borderRadius: 6,
                  padding: "14px 16px",
                }}
              >
                <div style={{ fontFamily: "Fraunces, serif", fontSize: 22, color: "#1F2B22" }}>{s.value}</div>
                <div style={{ fontSize: 11.5, color: "#8A9086", marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Species field guide */}
      <div style={{ marginTop: 36, borderTop: "1px solid #D9D5C4", paddingTop: 26 }}>
        <div
          style={{
            fontFamily: "Fraunces, serif",
            fontSize: 18,
            fontWeight: 500,
            marginBottom: 16,
          }}
        >
          The three species
        </div>
        <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
          {SPECIES.map((sp) => (
            <div
              key={sp}
              style={{
                flex: "1 1 260px",
                background: "#FAF9F3",
                border: "1px solid #D9D5C4",
                borderRadius: 6,
                padding: "18px 20px",
                display: "flex",
                gap: 14,
              }}
            >
              <div style={{ flexShrink: 0 }}>
                <SpecimenMark color={COLOR[sp]} size={44} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "Fraunces, serif",
                    fontSize: 16,
                    fontStyle: "italic",
                    color: COLOR[sp],
                    marginBottom: 5,
                  }}
                >
                  {LABEL[sp]}
                </div>
                <div style={{ fontSize: 12.5, color: "#5B6058", lineHeight: 1.5 }}>
                  {NOTE[sp]}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
