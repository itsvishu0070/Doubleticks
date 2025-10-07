
import React, { useRef, useEffect } from "react";

// --- SVG ICONS ---
// These are stateless functional components that render SVG icons.
const FilterIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
  </svg>
);
const SearchIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="search-icon"
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

/**
 * Toolbar Component
 * Displays the main header, search input, and filter button.
 * @param {object} props - Component props
 * @param {string} props.searchTerm - The current value of the search input.
 * @param {function} props.setSearchTerm - Function to update the search term state in the parent component.
 * @param {number} props.customerCount - The number of customers to display in the header.
 */
const Toolbar = ({ searchTerm, setSearchTerm, customerCount }) => {
  // --- STATE & REFS ---
  // Manages the visibility of the filter dropdown menu.
  const [isFilterOpen, setIsFilterOpen] = React.useState(false);
  // A ref to the filter container div to detect outside clicks.
  const filterContainerRef = useRef(null);

  // --- HOOKS ---
  // This effect adds an event listener to the document to close the filter
  // dropdown when the user clicks anywhere outside of it.
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        filterContainerRef.current &&
        !filterContainerRef.current.contains(event.target)
      ) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    // Cleanup function removes the event listener to prevent memory leaks.
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header className="app-header">
        <h1>
          All Customers{" "}
          <span className="customer-count">
            {customerCount.toLocaleString()}
          </span>
        </h1>
      </header>
      <div className="toolbar">
        <div className="search-wrapper">
          <SearchIcon />
          <input
            type="text"
            placeholder="Search Customers"
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-container" ref={filterContainerRef}>
          <button
            className="filter-button"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <FilterIcon />
            <span>Add Filters</span>
          </button>
          {isFilterOpen && (
            <div className="filter-dropdown">
              <div>Filter 1</div>
              <div>Filter 2</div>
              <div>Filter 3</div>
              <div>Filter 4</div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Toolbar;