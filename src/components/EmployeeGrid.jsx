import { useState, useMemo, useRef } from "react";
import { AgGridReact } from "ag-grid-react";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";

function EmployeeGrid({ employees }) {
  const gridRef = useRef();

  const [searchText, setSearchText] = useState("");

  const columnDefs = [
    { field: "id", width: 90 },

    {
      headerName: "Name",
      valueGetter: (params) =>
        `${params.data.firstName} ${params.data.lastName}`,
      flex: 1,
    },

    { field: "department" },
    { field: "position", flex: 1 },

    {
      field: "salary",
      valueFormatter: (params) => `$${params.value.toLocaleString()}`,
    },

    { field: "location" },

    { field: "performanceRating" },

    {
      field: "isActive",
      cellRenderer: (params) => (params.value ? "🟢 Active" : "🔴 Inactive"),
    },
  ];

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      floatingFilter: true,
      resizable: true,
    }),
    [],
  );

  const handleSearch = (e) => {
    const value = e.target.value;

    setSearchText(value);

    gridRef.current.api.setGridOption("quickFilterText", value);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search Employee..."
        value={searchText}
        onChange={handleSearch}
        className="searchInput"
      />

      <div
        className="ag-theme-quartz"
        style={{
          height: "600px",
          width: "100%",
        }}
      >
        <AgGridReact
          ref={gridRef}
          rowData={employees}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={10}
          rowSelection="multiple"
        />
      </div>
    </div>
  );
}

export default EmployeeGrid;
