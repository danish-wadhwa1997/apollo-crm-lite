import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../constants.ts/constants";
import { ILead } from "../types/lead";


const useAxiosData = (url: string) => {
  const [isLoading, setLoading] = useState(false);
  const [data, setData] = useState<ILead[]>([]);
  const [error, setError] = useState({ status: false, errorInfo: "" });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axios.get(BASE_URL + url);
        if (response) {
          setData(response.data);
        }
      } catch (error: any) {
        setError({ status: true, errorInfo: error?.message });
        console.log("Error fetching data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [url]);

  return { isLoading, data, error };
};

export default useAxiosData;
