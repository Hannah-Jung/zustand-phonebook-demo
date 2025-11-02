import React, { useState } from "react";
import { Box, Paper, Typography, IconButton, Dialog, DialogTitle, DialogActions, Button } from "@mui/material";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import usePhoneBookStorage from "../storage/usePhoneBookStorage";

const ContactList = () => {
  const { phoneBook, filter, setFilter, deleteContact } = usePhoneBookStorage();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const filteredContacts = phoneBook.filter(c =>
    c.name.toLowerCase().includes(filter.toLowerCase())
  );

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    deleteContact(selectedId);
    setConfirmOpen(false);
    setSelectedId(null);
  };

  const handleCancelDelete = () => {
    setConfirmOpen(false);
    setSelectedId(null);
  };

  return (
    <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
      <Typography variant="subtitle1">
        Total Contacts: {phoneBook.length}
       </Typography>

      {filteredContacts.length === 0 ? (
        <Typography variant="body2" color="text.secondary">No results found</Typography>
      ) : (
        filteredContacts.map(item => (
          <Paper key={item.id} sx={{ p: 1.5, width: "99%", boxSizing: "border-box", display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
            <Box display="flex" flexDirection="column" textAlign="left">
              <Typography variant="h6">{item.name}</Typography>
              <Typography variant="body2" color="text.secondary">{item.phone}</Typography>
            </Box>
            <IconButton
              color="error"
              onClick={() => handleDeleteClick(item.id)}
            >
              <DeleteOutlineOutlinedIcon />
            </IconButton>
          </Paper>
        ))
      )}

      <Dialog open={confirmOpen} onClose={handleCancelDelete}>
        <DialogTitle>Are you sure you want to delete this? </DialogTitle>
        <DialogActions>
          <Button onClick={handleConfirmDelete} color="error">Delete</Button>
          <Button onClick={handleCancelDelete} color="primary">Cancel</Button>          
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ContactList;