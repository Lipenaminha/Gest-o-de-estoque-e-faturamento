import { useState, useMemo } from "react";



export const useSortablePaginated = (data, orderByInit = "nome", orderInit = "asc", itemsPerPage = 5, filterFields = ["nome", "grupoNome"]) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [orderBy, setOrderBy] = useState(orderByInit);
  const [order, setOrder] = useState(orderInit);

   const filteredData = useMemo(() => {
    if (!search) return data;
    const lower = search.toString().toLowerCase();

    return data.filter(item => {
      
      return filterFields.some(field => {
        const value = item[field]?.toString().toLowerCase() || "";
        return value.includes(lower);
      });
    });
  }, [data, search, filterFields]);

  const sortedData = useMemo(() => {
    return [...filteredData].sort((a, b) => {
      let valueA = a[orderBy];
      let valueB = b[orderBy];

      if (orderBy === "data") {
        valueA = new Date(valueA);
        valueB = new Date(valueB);
      } else {
        if (typeof valueA === "string") valueA = valueA.toLowerCase();
        if (typeof valueB === "string") valueB = valueB.toLowerCase();
      }

      return order === "asc" ? (valueA > valueB ? 1 : -1) : (valueA < valueB ? 1 : -1);
    });
  }, [filteredData, orderBy, order]);

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedData.slice(start, start + itemsPerPage);
  }, [sortedData, currentPage, itemsPerPage]);

  return {
    search, setSearch,
    currentPage, setCurrentPage,
    order, setOrder,
    orderBy, setOrderBy,
    paginatedData, totalPages
  };
};