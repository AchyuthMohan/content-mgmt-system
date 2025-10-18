import React from 'react';
import { useContent } from '../contexts/ContentContext';
export default function Header() {
  const { contentMap, loading, error } = useContent();
  return (
    <header className="hf-header">
      <div className="hf-container">
        <h1 className="hf-logo">{contentMap["nav1"]}</h1>
        <nav className="hf-nav">
          <a href="#search">{loading ? "Loading..." : error ? "nav2" :contentMap["nav2"]}</a>
          <a href="#deals">{loading ? "Loading..." : error ? "nav3" :contentMap["nav3"]}</a>
          <a href="#help">{loading ? "Loading..." : error ? "nav4" :contentMap["nav4"]}</a>
        </nav>
      </div>
    </header>
  );
}
