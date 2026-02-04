import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getReports } from "../api";

export default function Reports() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    getReports().then(setReport);
  }, []);

  if (!report) return <p>Loading...</p>;

  return (
    <>
      <h2>Total Products: {report.totalProducts}</h2>
      <h2>Total Stock: {report.totalStock}</h2>
      <h2>Low Stock: {report.lowStock}</h2>
    </>
  );
}
