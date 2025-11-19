import React, { useState } from 'react';
import { Box, Typography, FormGroup, FormControlLabel, Checkbox, useTheme, Button, Grid } from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';

const FilterPanel = ({ onFilterChange }) => {
  const theme = useTheme();
  const [filters, setFilters] = useState({
    genre: {
      fiction: false,
      nonfiction: false,
      adventure: false,
      biography: false,
      science: false,
      history: false,
    },
    status: {
      available: false,
      loaned: false,
      reserved: false,
      lost: false,
      damaged: false,
    },
    publicationDate: {
      before2000: false,
      '2000-2010': false,
      '2011-2020': false,
      after2020: false,
    },
  });

  const handleFilterChange = (category, filterName) => {
    const newFilters = {
      ...filters,
      [category]: {
        ...filters[category],
        [filterName]: !filters[category][filterName],
      },
    };
    setFilters(newFilters);
    if (onFilterChange) {
      onFilterChange(newFilters);
    }
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      genre: {
        fiction: false,
        nonfiction: false,
        adventure: false,
        biography: false,
        science: false,
        history: false,
      },
      status: {
        available: false,
        loaned: false,
        reserved: false,
        lost: false,
        damaged: false,
      },
      publicationDate: {
        before2000: false,
        '2000-2010': false,
        '2011-2020': false,
        after2020: false,
      },
    };
    setFilters(clearedFilters);
    if (onFilterChange) {
      onFilterChange(clearedFilters);
    }
  };

  const hasActiveFilters = () => {
    return (
      Object.values(filters.genre).some(v => v) ||
      Object.values(filters.status).some(v => v) ||
      Object.values(filters.publicationDate).some(v => v)
    );
  };

  const checkboxSx = {
    color: theme.palette.success.main,
    '&.Mui-checked': {
      color: theme.palette.success.main,
    },
  };

  const filterSections = [
    {
      key: 'genre',
      title: 'Genre',
      options: [
        { value: 'fiction', label: 'Fiction' },
        { value: 'nonfiction', label: 'Non-fiction' },
        { value: 'adventure', label: 'Adventure' },
        { value: 'biography', label: 'Biography' },
        { value: 'science', label: 'Science' },
        { value: 'history', label: 'History' },
      ],
    },
    {
      key: 'status',
      title: 'Status',
      options: [
        { value: 'available', label: 'Available' },
        { value: 'loaned', label: 'Loaned' },
        { value: 'reserved', label: 'Reserved' },
        { value: 'lost', label: 'Lost' },
        { value: 'damaged', label: 'Damaged' },
      ],
    },
    {
      key: 'publicationDate',
      title: 'Publication Date',
      options: [
        { value: 'before2000', label: 'Before 2000' },
        { value: '2000-2010', label: '2000-2010' },
        { value: '2011-2020', label: '2011-2020' },
        { value: 'after2020', label: 'After 2020' },
      ],
    },
  ];

  return (
    <Box
      sx={{
        width: '100%',
        backgroundColor: theme.palette.background.paper,
        padding: '16px',
        borderRadius: '8px',
        boxShadow: theme.shadows[2],
        marginBottom: '20px',
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <Typography
          variant="h6"
          sx={{
            fontSize: '18px',
            fontWeight: '600',
            color: theme.palette.text.primary,
          }}
        >
          Filter Panel
        </Typography>
        {hasActiveFilters() && (
          <Button
            size="small"
            startIcon={<ClearIcon />}
            onClick={handleClearFilters}
            sx={{
              textTransform: 'none',
              fontSize: '12px',
              color: theme.palette.text.secondary,
            }}
          >
            Clear
          </Button>
        )}
      </Box>

      <Grid container spacing={2}>
        {filterSections.map((section) => (
          <Grid item xs={12} md={4} key={section.key}>
            <Box>
              <Typography
                variant="subtitle2"
                sx={{
                  fontSize: '13px',
                  fontWeight: '600',
                  marginBottom: '8px',
                  color: theme.palette.text.secondary,
                }}
              >
                {section.title}
              </Typography>
              <FormGroup>
                {section.options.map((option) => (
                  <FormControlLabel
                    key={option.value}
                    control={
                      <Checkbox
                        size="small"
                        checked={filters[section.key][option.value]}
                        onChange={() => handleFilterChange(section.key, option.value)}
                        sx={checkboxSx}
                      />
                    }
                    label={option.label}
                    sx={{ marginBottom: '4px' }}
                  />
                ))}
              </FormGroup>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default FilterPanel;

