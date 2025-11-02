import React from "react";
import { TextField } from "@mui/material";
import usePhoneBookStorage from "../storage/usePhoneBookStorage";

export const SearchForm = () => {
  const { filter, setFilter } = usePhoneBookStorage();

  return (
    <>
      <TextField
        label="Search by Name"
        variant="outlined"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        fullWidth
      />      
    </>
  );
};

export default SearchForm