import { ChangeEvent, useMemo, useState } from "react";
import LeadsCard from "../components/leads-card";
import useAxiosData from "../hooks/useAxiosData";
import { ILeadStatus, ILead } from "../types/lead";
import {
  debounce,
  filterArrayBySearch,
  filterArrayByStatus,
} from "../utils/utils";

const LeadsList = () => {
  const { data: leadsList, isLoading, error } = useAxiosData("/leads");
  const [search, setSearch] = useState<string>("");
  const [filter, setFilter] = useState<ILeadStatus | "">("");

  const filterAndSearch = useMemo((): ILead[] => {
    if (search && !filter) {
      return filterArrayBySearch(leadsList, search, ["name", "notes"]);
    }
    if (filter && !search) {
      return filterArrayByStatus(leadsList, filter, "status");
    }
    if (filter && search) {
      const searchedData = filterArrayBySearch(leadsList, search, [
        "name",
        "notes",
      ]);
      return filterArrayByStatus(searchedData, filter, "status");
    }
    return leadsList;
  }, [search, filter, leadsList.length]);

  if (isLoading) {
    return <div>Loading...</div>;
  } else if (error.status) {
    return <div>{error.errorInfo}</div>;
  }

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
  };

  const handleFilter = (e: ChangeEvent<HTMLSelectElement>) => {
    const value: ILeadStatus = e.target.value as ILeadStatus;
    setFilter(value);
  };
  return (
    <div>
      <input value={search} onChange={handleSearch} />
      <select value={filter} onChange={handleFilter}>
        <option value={""}>{"All"}</option>
        {Object.values(ILeadStatus).map((status) => (
          <option value={status} key={status}>
            {status.toUpperCase()}
          </option>
        ))}
      </select>
      <div>
        {filterAndSearch.length > 0 &&
          filterAndSearch.map((lead) => (
            <LeadsCard key={lead.email + lead.createdAt} {...lead} />
          ))}
      </div>
    </div>
  );
};

export default LeadsList;
