import React, { useState, useEffect } from "react";
import { TextField, Box, Button } from "@mui/material";
import usePhoneBookStorage from "../storage/usePhoneBookStorage";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const { addContact, phoneBook } = usePhoneBookStorage();

  useEffect(() => {
    if (!name) {
      setNameError("");
    } else if (phoneBook.some(c => c.name === name)) {
      setNameError("This name already exists.");
    } else {
      setNameError("");
    }
  }, [name, phoneBook]);

  useEffect(() => {
    if (!phone) {
      setPhoneError("");
    } else if (phoneBook.some(c => c.phone === phone)) {
      setPhoneError("This phone number already exists.");
    } else {
      setPhoneError("");
    }
  }, [phone, phoneBook]);

  const handleAddContact = () => {
    if (nameError || phoneError || !name || !phone) return;
    addContact(name, phone);
    setName("");
    setPhone("");
  };

  return (
    <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
      <TextField
        label="Name"
        variant="outlined"
        value={name}
        onChange={(e) => setName(e.target.value)}
        fullWidth
        error={!!nameError}
        helperText={nameError || " "}
      />
      <TextField
        label="Phone Number"
        variant="outlined"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        fullWidth
        error={!!phoneError}
        helperText={phoneError || " "}
      />
      <Button
        variant="contained"
        size="large"
        onClick={handleAddContact}
        fullWidth
        disabled={!!nameError || !!phoneError || !name || !phone}
      >
        Add
      </Button>
    </Box>
  );
};

export default ContactForm;