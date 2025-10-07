
import React, { useState, useMemo, useEffect } from "react";
import { allCustomers } from "./generatedata";
import { useDebounce } from "./useDebounce";
import "./App.css";

// Import the new components
import Header from "./components/Header";
import Toolbar from "./components/Toolbar";
import CustomerTable from "./components/CustomerTable";

function App() {
  // --- STATE MANAGEMENT ---
  // Holds the user's input for the search field.
  const [searchTerm, setSearchTerm] = useState("");
  // Manages the current sorting column and direction (asc/desc).
  const [sortConfig, setSortConfig] = useState({
    key: "name",
    direction: "asc",
  });
  // Controls the visibility of the "Sorting..." indicator.
  const [isSorting, setIsSorting] = useState(false);

  // Debounces the search term to prevent excessive re-renders while typing.
  const debouncedSearchTerm = useDebounce(searchTerm, 250);

  // --- DATA PROCESSING ---
  // Memoizes the expensive filtering and sorting operations.
  // This logic only re-runs when the search term or sort configuration changes.
  const filteredAndSortedCustomers = useMemo(() => {
    let result = [...allCustomers];

    // 1. Apply search filter
    if (debouncedSearchTerm) {
      const lowercasedFilter = debouncedSearchTerm.toLowerCase();
      result = result.filter(
        (customer) =>
          customer.name.toLowerCase().includes(lowercasedFilter) ||
          customer.email.toLowerCase().includes(lowercasedFilter) ||
          customer.phone.includes(lowercasedFilter)
      );
    }

    // 2. Apply sorting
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

  // --- EVENT HANDLERS ---
  const handleSort = (key) => {
    setIsSorting(true);
    // Use a setTimeout to allow the browser to render the "isSorting" state change (the loader)
    // before starting the synchronous, blocking sort operation.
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

  // This effect runs after the data processing is complete to hide the loader.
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