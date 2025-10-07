

import React, { useRef, useState } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

const UserIcon = () => (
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
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const CustomerTable = ({ customers, handleSort }) => {
  // --- STATE & REFS ---
  // Tracks if the user is actively scrolling to disable hover effects.
  const [isScrolling, setIsScrolling] = useState(false);
  // Ref for the main scrollable container element.
  const parentRef = useRef(null);
  // Ref to manage the timeout for detecting when scrolling has stopped.
  const scrollTimeoutRef = useRef(null);

  // --- VIRTUALIZATION HOOK ---
  // Initializes the virtualizer to efficiently render only the visible rows.
  const rowVirtualizer = useVirtualizer({
    count: customers.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 48,
    overscan: 10, // Renders 10 extra items above/below the viewport for smoother scrolling.
  });

  // --- EVENT HANDLERS ---
  // Detects scroll events to temporarily disable row hover effects.
  const onScroll = () => {
    setIsScrolling(true);
    clearTimeout(scrollTimeoutRef.current);
    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, 150); // A 150ms delay is used to determine if scrolling has stopped.
  };

  return (
    <div className="list-view-wrapper">
      {/* The static header for the table columns. */}
      <div className="table-header">
        <div className="header-cell checkbox-cell">
          <input type="checkbox" />
        </div>
        <div
          className="header-cell customer-cell"
          onClick={() => handleSort("name")}
        >
          Customer
        </div>
        <div
          className="header-cell score-cell"
          onClick={() => handleSort("score")}
        >
          Score
        </div>
        <div
          className="header-cell email-cell"
          onClick={() => handleSort("email")}
        >
          Mail ID
        </div>
        <div
          className="header-cell date-cell"
          onClick={() => handleSort("lastMessageAt")}
        >
          Last message sent at
        </div>
        <div
          className="header-cell added-by-cell"
          onClick={() => handleSort("addedBy")}
        >
          Added by
        </div>
      </div>

      {/* The scrollable container for the virtualized rows. */}
      <div
        ref={parentRef}
        className={`list-container ${isScrolling ? "disable-hover" : ""}`}
        onScroll={onScroll}
      >
        {/* This inner div is given a total height equal to all rows combined, creating the scrollbar. */}
        <div
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            width: "100%",
            position: "relative",
          }}
        >
          {/* Map over the virtual items provided by the hook, not the full customer list. */}
          {rowVirtualizer.getVirtualItems().map((virtualItem) => {
            const customer = customers[virtualItem.index];
            return (
              <div
                key={customer.id}
                className="table-row"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: `${virtualItem.size}px`,
                  transform: `translateY(${virtualItem.start}px)`,
                }}
              >
                <div className="row-cell checkbox-cell">
                  <input type="checkbox" />
                </div>
                <div className="row-cell customer-cell">
                  <img src={customer.avatar} alt="avatar" className="avatar" />
                  <div className="customer-info">
                    <div className="customer-name">{customer.name}</div>
                    <div className="customer-phone">{customer.phone}</div>
                  </div>
                </div>
                <div className="row-cell score-cell">{customer.score}</div>
                <div className="row-cell email-cell">{customer.email}</div>
                <div className="row-cell date-cell">
                  {new Date(customer.lastMessageAt).toLocaleString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </div>
                <div className="row-cell added-by-cell">
                  <UserIcon />
                  {/* Truncate the name if it's too long to display. */}
                  <span>
                    {customer.addedBy.length > 20
                      ? `${customer.addedBy.slice(0, 20)}...`
                      : customer.addedBy}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CustomerTable;