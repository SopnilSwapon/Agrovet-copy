"use client";

import { useEffect, useState } from "react";
// import ReusableTable, { SortOrder, TableColumn } from "@/components/ReusableTable";
import Link from "next/link";
import ReusableTable, { SortOrder, TableColumn } from "@/components/shared/CommonTable";
import Fetch from "@/lib/Fetch";
import { API_BASE_URL } from "@/lib/constants";

type Employee = {
  id: number;
  uuid: string;
  name: string;
  email: string;
  mobile: string;
  role_name: string;
  isActive: boolean;
  created_at: string;
};

type EmployeeResponse = {
  success: boolean;
  message: string;
  data: {
    employees: Employee[];
  };
  meta: {
    page: number;
    page_size: number;
    total_pages: number;
    total_items: number;
  };
};

 function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [meta, setMeta] = useState({
    page: 1,
    page_size: 10,
    total_pages: 1,
    total_items: 0,
  });

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [sortBy, setSortBy] = useState("id");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setMeta((prev) => ({ ...prev, page: 1 }));
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const fetchEmployees = async () => {
      setIsLoading(true);

      try {
        const params = new URLSearchParams({
          page: String(meta.page),
          page_size: String(meta.page_size),
          search: debouncedSearch,
          sortBy,
          sortOrder,
        });

        const result = await Fetch<EmployeeResponse>({
          method: "GET",
          url: `${API_BASE_URL}/employees?${params.toString()}`,
        });

        setEmployees(result.data.employees);
        setMeta(result.meta);
      } catch (error) {
        console.error("Failed to fetch employees:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEmployees();
  }, [meta.page, meta.page_size, debouncedSearch, sortBy, sortOrder]);

  const columns: TableColumn<Employee>[] = [
    {
      key: "name",
      header: "Employee",
      minWidth: "200px",
      sortable: true,
      render: (employee) => (
        <div className="flex items-center font-semibold">
          <span className="!me-2 inline-flex justify-center items-center">
            <img
              src="/assets/images/faces/1.jpg"
              alt={employee.name}
              className="w-[1.75rem] h-[1.75rem] rounded-full"
            />
          </span>
          {employee.name}
        </div>
      ),
    },
    {
      key: "role_name",
      header: "Role",
      sortable: true,
    },
    {
      key: "email",
      header: "Mail",
      sortable: true,
    },
    {
      key: "mobile",
      header: "Mobile",
    },
    {
      key: "isActive",
      header: "Status",
      render: (employee) => (
        <span
          className={`inline-flex !py-[0.15rem] !px-[0.45rem] rounded-sm !font-semibold !text-[0.75em] ${
            employee.isActive
              ? "text-success bg-success/10"
              : "text-danger bg-danger/10"
          }`}
        >
          {employee.isActive ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      key: "created_at",
      header: "Created At",
      sortable: true,
      render: (employee) =>
        new Date(employee.created_at).toLocaleDateString(),
    },
    {
      key: "action",
      header: "Action",
      render: (employee) => (
        <div className="flex flex-row items-center !gap-2 text-[0.9375rem]">
          <Link
            aria-label="edit"
            href={`/employees/${employee.uuid}/edit`}
            className="ti-btn ti-btn-icon ti-btn-wave !gap-0 !m-0 !h-[1.75rem] !w-[1.75rem] text-[0.8rem] bg-primary/10 text-primary hover:bg-primary hover:text-white hover:border-primary"
          >
            <i className="ri-edit-line"></i>
          </Link>

          <button
            aria-label="delete"
            className="ti-btn ti-btn-icon ti-btn-wave !gap-0 !m-0 !h-[1.75rem] !w-[1.75rem] text-[0.8rem] bg-danger/10 text-danger hover:bg-danger hover:text-white hover:border-danger"
          >
            <i className="ri-delete-bin-line"></i>
          </button>
        </div>
      ),
    },
  ];

  return (
    <ReusableTable
      data={employees}
      columns={columns}
      meta={meta}
      isLoading={isLoading}
      search={search}
      onSearchChange={setSearch}
      sortBy={sortBy}
      sortOrder={sortOrder}
      onSortChange={(nextSortBy, nextSortOrder) => {
        setSortBy(nextSortBy);
        setSortOrder(nextSortOrder);
        setMeta((prev) => ({ ...prev, page: 1 }));
      }}
      onPageChange={(page) => {
        setMeta((prev) => ({ ...prev, page }));
      }}
      getRowId={(employee) => employee.id}
    />
  );
}
Employees.layout = 'Contentlayout';
export default Employees;
