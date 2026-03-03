import Home from "./pages/Home";
import ProductInsight from "./pages/ProductInsight";
import ProductDetail from "./pages/ProductDetail";
import Advisor from "./pages/Advisor";
import FinancialHealth from "./pages/FinancialHealth";
import Planning from "./pages/Planning";
import Education from "./pages/Education";
import ProductSearch from "./pages/ProductSearch";
import News from "./pages/News";
import Me from "./pages/Me";
import Account from "./pages/Account";
import Settings from "./pages/Settings";
import Assistant from "./pages/Assistant";
import Login from "./pages/Login";
import Register from "./pages/Register";

import { Route, Routes, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import type { DragEvent } from "react";
import {
  FEATURE_CONFIG,
  DEFAULT_TAB_FEATURES,
  DEFAULT_QUICK_FEATURES,
  type FeatureId,
} from "./navigationConfig";

export default function App() {
  const location = useLocation();
  const showTabBar = !location.pathname.startsWith("/product/") && !location.pathname.startsWith("/assistant");

  const [tabFeatures, setTabFeatures] = useState<FeatureId[]>(DEFAULT_TAB_FEATURES);
  const [quickFeatures, setQuickFeatures] = useState<FeatureId[]>(DEFAULT_QUICK_FEATURES);
  const [userName, setUserName] = useState<string | null>(null);

  type DragSource = "quick" | "tab";

  const handleDragStart = (e: DragEvent, source: DragSource, id: FeatureId) => {
    e.dataTransfer.setData("text/plain", `${source}:${id}`);
    e.dataTransfer.effectAllowed = "move";
  };

  const parseDragData = (
    e: DragEvent
  ): { source: DragSource; id: FeatureId } | null => {
    const raw = e.dataTransfer.getData("text/plain");
    if (!raw) return null;
    const [source, id] = raw.split(":") as [DragSource, FeatureId];
    if ((source !== "quick" && source !== "tab") || !(id in FEATURE_CONFIG)) {
      return null;
    }
    return { source, id };
  };

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDropToQuick = (e: DragEvent) => {
    e.preventDefault();
    const data = parseDragData(e);
    if (!data) return;
    const { source, id } = data;
    if (id === "home") return;

    setQuickFeatures((prev) => (prev.includes(id) ? prev : [...prev, id]));

    if (source === "tab") {
      setTabFeatures((prev) => prev.filter((x) => x !== id));
    }
  };

  const handleDropToTab = (e: DragEvent) => {
    e.preventDefault();
    const data = parseDragData(e);
    if (!data) return;
    const { source, id } = data;
    if (id === "home") return;

    setTabFeatures((prev) => (prev.includes(id) ? prev : [...prev, id]));

    if (source === "quick") {
      setQuickFeatures((prev) => prev.filter((x) => x !== id));
    }
  };

  return (
    <div className="app mobile-app">
      <header className="app-header mobile-header">
        <div className="logo">AI理财助手</div>
      </header>

      <main className="app-main mobile-main">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                quickFeatures={quickFeatures}
                onQuickDragStart={(e, id) => handleDragStart(e, "quick", id)}
                onQuickDragOver={handleDragOver}
                onQuickDrop={handleDropToQuick}
              />
            }
          />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/insight" element={<ProductInsight />} />
          <Route path="/advisor" element={<Advisor />} />
          <Route path="/health" element={<FinancialHealth />} />
          <Route path="/planning" element={<Planning />} />
          <Route path="/education" element={<Education />} />
          <Route path="/search" element={<ProductSearch />} />
          <Route path="/news" element={<News />} />
          <Route path="/me" element={<Me userName={userName} />} />
          <Route path="/me/account" element={<Account userName={userName} />} />
          <Route path="/me/settings" element={<Settings />} />
          <Route path="/login" element={<Login onLogin={setUserName} />} />
          <Route path="/register" element={<Register onRegister={setUserName} />} />
          <Route path="/assistant" element={<Assistant />} />
        </Routes>
        {showTabBar && (
          <p className="app-disclaimer">本服务不构成投资建议，历史收益不代表未来表现</p>
        )}
      </main>

      {showTabBar && (
        <nav
          className="mobile-tab-bar"
          onDragOver={handleDragOver}
          onDrop={handleDropToTab}
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              "tab-item" + (isActive ? " active" : "")
            }
          >
            <span className="tab-icon">{FEATURE_CONFIG.home.icon}</span>
            <span className="tab-label">{FEATURE_CONFIG.home.label}</span>
          </NavLink>
          {tabFeatures.map((id) => {
            const conf = FEATURE_CONFIG[id];
            return (
              <NavLink
                key={id}
                to={conf.path}
                className={({ isActive }) =>
                  "tab-item" + (isActive ? " active" : "")
                }
                draggable
                onDragStart={(e) => handleDragStart(e, "tab", id)}
              >
                <span className="tab-icon">{conf.icon}</span>
                <span className="tab-label">{conf.label}</span>
              </NavLink>
            );
          })}
        </nav>
      )}
    </div>
  );
}

