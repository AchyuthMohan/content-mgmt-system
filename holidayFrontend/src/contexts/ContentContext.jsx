import React, { createContext, useContext, useState, useEffect } from "react";

const ContentContext = createContext();

export const useContent = () => {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used within ContentProvider");
  return ctx;
};

export const ContentProvider = ({ children }) => {
  const [contentMap, setContentMap] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchContents = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/contents", {
        headers: { accept: "application/json" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      const map = {};
      data.forEach((entry) => {
        if (entry?.data?.key) map[entry.data.key] = entry.data.content;
      });

      setContentMap(map);
      setError(null);
    } catch (err) {
      console.error("Failed to load contents", err);
      setError(err.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContents();
  }, []);

  return (
    <ContentContext.Provider value={{ contentMap, loading, error, refresh: fetchContents }}>
      {children}
    </ContentContext.Provider>
  );
};
