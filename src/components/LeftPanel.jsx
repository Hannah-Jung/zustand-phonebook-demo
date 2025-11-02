import React, { useState } from "react";
import { Box, Button } from "@mui/material";
import ContactForm from "./ContactForm";
import { SearchForm } from "./SearchForm";

const LeftPanel = () => {
  const [mode, setMode] = useState("add");
  return (
    <Box display="flex" flexDirection="column" gap={2}>
      <Box display="flex" gap={1}>
        <Button
          variant={mode === "add" ? "contained" : "outlined"}
          onClick={() => setMode("add")}
          fullWidth>
          Add Contact
        </Button>

        <Button
          variant={mode === "search" ? "contained" : "outlined"}
          onClick={() => setMode("search")}
          fullWidth>
          Search Contact
        </Button>
      </Box>

      <Box mt={2}>
        {mode === "add" ? <ContactForm /> : <SearchForm />}
      </Box>
    </Box>
  );
};

export default LeftPanel;