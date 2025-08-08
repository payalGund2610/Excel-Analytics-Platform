import React, { useState, useRef } from "react";
import axios from "axios";
import {
  LineChart,
  BarChart,
  AreaChart,
  PieChart,
  Pie,
  Cell,
  Line,
  Bar,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import * as htmlToImage from "html-to-image";

export default function ExcelAnalytics() {
  const [file, setFile] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [xAxis, setXAxis] = useState("");
  const [yAxis, setYAxis] = useState("");
  const [history, setHistory] = useState([]);
  const [chartType, setChartType] = useState("line");
  const [darkMode, setDarkMode] = useState(true); // 🌗 Theme State
  const chartRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) return alert("📂 Please upload the file!");

    const formData = new FormData();
    formData.append("excel", file);

    try {
      const response = await axios.post("http://localhost:5000/api/files/upload", formData);
      const { data } = response.data;
      if (data.length > 0) {
        const cols = Object.keys(data[0]);
        setColumns(cols);
        setXAxis(cols[0]);
        setYAxis(cols[1]);
        setChartData(data);
        setHistory((prev) => [...prev, file.name]);
        alert("✅ File uploaded Successfully!");
      }
    } catch (err) {
      alert("⚠️ server error: " + err.message);
    }
  };

  const exportChart = () => {
    if (!chartRef.current) return;
    htmlToImage.toPng(chartRef.current).then((dataUrl) => {
      const link = document.createElement("a");
      link.download = "chart.png";
      link.href = dataUrl;
      link.click();
    });
  };

  const renderChart = () => {
    if (!xAxis || !yAxis) return null;

    const commonProps = { data: chartData };

    switch (chartType) {
      case "bar":
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xAxis} />
            <YAxis />
            <Tooltip />
            <Bar dataKey={yAxis} fill="#8884d8" />
          </BarChart>
        );
      case "area":
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xAxis} />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey={yAxis} stroke="#82ca9d" fill="#82ca9d" />
          </AreaChart>
        );
      case "pie":
        return (
          <PieChart>
            <Tooltip />
            <Pie
              data={chartData}
              dataKey={yAxis}
              nameKey={xAxis}
              cx="50%"
              cy="50%"
              outerRadius={80}
              fill="#8884d8"
              label
            >
              {chartData.map((_, index) => (
                <Cell key={index} fill={`hsl(${(index / chartData.length) * 360}, 70%, 60%)`} />
              ))}
            </Pie>
          </PieChart>
        );
      default:
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xAxis} />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey={yAxis} stroke="#82ca9d" />
          </LineChart>
        );
    }
  };

  // 🌗 Theme colors
  const themeStyles = {
    background: darkMode ? "#0f172a" : "#f1f5f9",
    cardBg: darkMode ? "#1f2937" : "#ffffff",
    chartBg: darkMode ? "#111827" : "#e2e8f0",
    text: darkMode ? "white" : "black"
  };

  return (
    <div style={{ minHeight: "100vh", background: themeStyles.background, color: themeStyles.text, padding: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <h1 style={{ fontSize: "24px", fontWeight: "bold" }}>📊 Excel • Analytics</h1>
        <button onClick={() => setDarkMode(!darkMode)} style={themeButtonStyle}>
          {darkMode ? "🌞 Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <div style={{ background: themeStyles.cardBg, padding: "2rem", borderRadius: "10px", maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ marginBottom: "1rem" }}>
          <label>📂 Upload Excel File</label><br />
          <input type="file" accept=".xlsx" onChange={handleFileChange} style={{ padding: "8px", width: "100%" }} />
        </div>

        <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
          <div style={{ flex: 1 }}>
            <label>🗂 Select X-Axis</label><br />
            <select value={xAxis} onChange={(e) => setXAxis(e.target.value)} style={{ padding: "8px", width: "100%" }}>
              {columns.map((col, index) => (
                <option key={index} value={col}>{col}</option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label>📈 Select Y-Axis</label><br />
            <select value={yAxis} onChange={(e) => setYAxis(e.target.value)} style={{ padding: "8px", width: "100%" }}>
              {columns.map((col, index) => (
                <option key={index} value={col}>{col}</option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label>📊 Select Chart Type</label><br />
            <select value={chartType} onChange={(e) => setChartType(e.target.value)} style={{ padding: "8px", width: "100%" }}>
              <option value="line">📉 Line</option>
              <option value="bar">📊 Bar</option>
              <option value="area">🌄 Area</option>
              <option value="pie">🥧 Pie</option>
            </select>
          </div>
        </div>

        <div style={{ textAlign: "center", marginBottom: "1rem" }}>
          <button onClick={handleUpload} style={buttonStyle}>📥 Upload</button>
          <button onClick={exportChart} style={buttonStyle}>📤 Export Chart</button>
          <button onClick={() => alert("📁 Upload History:\n" + history.join("\n"))} style={buttonStyle}>🕓 Upload History</button>
        </div>

        <div ref={chartRef} style={{ height: 400, background: themeStyles.chartBg, borderRadius: "8px", padding: "1rem" }}>
          <ResponsiveContainer width="100%" height="100%">
            {renderChart() || <p style={{ textAlign: "center" }}>📡 Awaiting data...</p>}
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

const buttonStyle = {
  backgroundColor: "#3b82f6",
  color: "white",
  padding: "10px 16px",
  margin: "0 8px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const themeButtonStyle = {
  backgroundColor: "#64748b",
  color: "white",
  padding: "8px 14px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};
