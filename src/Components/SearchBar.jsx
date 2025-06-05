
import React, { useState } from "react";
import { Box, TextField, Button, MenuItem } from "@mui/material";
import styled from "styled-components";

const industries = ["Technology", "Manufacturing", "Healthcare", "Finance", "Retail"];

const SearchContainer = styled(Box)`
  background: white;
  padding: 12px 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  gap: 8px;
  align-items: center;
  max-width: 1000px;
  margin: 0 auto;
  font-family: 'Urbanist';
`;

const StyledTextField = styled(TextField)`
  flex: 1;
  
  & .MuiOutlinedInput-root {
    border-radius: 8px;
    height: 40px;
    width: 198px;
    background: #ffffff;
    border: 1px solid #d1d5db;
    font-family: 'Urbanist'

    &:hover fieldset {
      border-color: #9ca3af;
    }

    &.Mui-focused fieldset {
      border-color: #12188A;
      border-width: 2px;
    }
  }
  
  & .MuiInputBase-input {
    padding: 8px 16px;
    font-size: 14px;
    color: #374151;
    
    &::placeholder {
      color: #9ca3af;
      opacity: 1;
    }
  }
  
  & .MuiInputLabel-root {
    display: none;
  }
  
  & .MuiSelect-select {
    padding: 8px 16px;
    font-size: 14px;
    color: #374151;
  }

  & .MuiSelect-icon {
    color: #9ca3af;
  }
`;

const SearchButton = styled(Button)`
  background: #12188A;
  color: white;
  border-radius: 8px;
  height: 40px;
  padding: 0 32px;
  width: 198px;
  font-weight: 600;
  font-size: 14px;
  text-transform: none;
  font-family: 'Urbanist';
  
  &:hover {
    background: #0d147a;
  }
`;

const SearchBar = ({ onSearch = () => {} }) => {
  const [filters, setFilters] = useState({
    bossName: "",
    company: "",
    industry: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleSearch = () => {
    onSearch(filters);
  };

  return (
    <SearchContainer>
      <StyledTextField
        name="bossName"
        placeholder="Boss Name"
        variant="outlined"
        value={filters.bossName}
        onChange={handleChange}
      />
      <StyledTextField
        name="company"
        placeholder="Company"
        variant="outlined"
        value={filters.company}
        onChange={handleChange}
      />
      <StyledTextField
        name="industry"
        select
        placeholder="Industry"
        variant="outlined"
        value={filters.industry}
        onChange={handleChange}
        SelectProps={{
          displayEmpty: true,
          renderValue: (value) => (value ? value : "Industry"),
        }}
      >
        <MenuItem value="">
          <em>Select Industry</em>
        </MenuItem>
        {industries.map((industry) => (
          <MenuItem key={industry} value={industry}>
            {industry}
          </MenuItem>
        ))}
      </StyledTextField>
      <SearchButton variant="contained" onClick={handleSearch}>
        Search
      </SearchButton>
    </SearchContainer>
  );
};

export default SearchBar;
