import { Box, Typography } from "@mui/material";
import LeftPanel from "./components/LeftPanel";
import ContactList from "./components/ContactList";

function App() {
  return (
    <Box display="flex" justifyContent="center" sx={{ p: 3 }}>
    <Box p={3}
        sx={{
          boxShadow: 3,
          borderRadius: 2,
          backgroundColor: "#fff",
          maxWidth: "1000px",
          margin: "0 auto",
          width: "auto",
        }}
    >
      <Typography
        variant="h4"
        align="center"
        sx={{ borderBottom: "1px solid lightgray", pb: 2, mb: 3 }}
      >
       - CONTACTS -
      </Typography>

    <Box display="flex" flexDirection={{ xs: "column", md: "row" }} gap={2}>
      <Box
        flex={1}
        sx={{
          borderRight: { md: "1px solid lightgray" },
          borderBottom: { xs: "1px solid lightgray", md: "none" },
          pr: { md: 2 },
          pb: { xs: 2, md: 0 },
        }}
      >
        <LeftPanel />
      </Box>

      <Box
        flex={1}
        sx={{
          pl: { md: 2 },
          maxHeight: "70vh",
          overflowY: "auto",
          "&::-webkit-scrollbar": { width: "6px" },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#bbb",
            borderRadius: "10px",
          },
        }}
      >
            <ContactList />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default App;