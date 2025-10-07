
import React, { useState, useMemo, useEffect } from "react";
import { allCustomers } from "./generatedata";
import { useDebounce } from "./useDebounce";
import "./App.css";

// Import the new components
import Header from "./components/Header";
import Toolbar from "./components/Toolbar";
import CustomerTable from "./components/CustomerTable";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "name",
    direction: "asc",
  });
  const [isSorting, setIsSorting] = useState(false);

  const debouncedSearchTerm = useDebounce(searchTerm, 250);

  // Data processing logic remains in the main App component
  const filteredAndSortedCustomers = useMemo(() => {
    let result = [...allCustomers];
    if (debouncedSearchTerm) {
      const lowercasedFilter = debouncedSearchTerm.toLowerCase();
      result = result.filter(
        (customer) =>
          customer.name.toLowerCase().includes(lowercasedFilter) ||
          customer.email.toLowerCase().includes(lowercasedFilter) ||
          customer.phone.includes(lowercasedFilter)
      );
    }
    if (sortConfig.key) {
      result.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key])
          return sortConfig.direction === "asc" ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key])
          return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    return result;
  }, [debouncedSearchTerm, sortConfig]);

  const handleSort = (key) => {
    setIsSorting(true);
    setTimeout(() => {
      setSortConfig((prevConfig) => ({
        key,
        direction:
          prevConfig.key === key && prevConfig.direction === "asc"
            ? "desc"
            : "asc",
      }));
    }, 0);
  };

  useEffect(() => {
    if (isSorting) {
      setIsSorting(false);
    }
  }, [filteredAndSortedCustomers]);

  return (
    <div className="app-shell">
      {isSorting && (
        <div className="sorting-overlay">
          <div className="sorting-indicator">Sorting Data! Please wait...</div>
        </div>
      )}

      <Header />

      <main className="app-container">
        <Toolbar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          customerCount={filteredAndSortedCustomers.length}
        />
        <CustomerTable
          customers={filteredAndSortedCustomers}
          handleSort={handleSort}
        />
      </main>
    </div>
  );
}

export default App;



