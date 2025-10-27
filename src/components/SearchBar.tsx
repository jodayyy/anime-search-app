import React, { useState, useCallback } from 'react';

// Material-UI icons for search and clear functionality
import { 
  Search as SearchIcon, 
  Clear as ClearIcon 
} from '@mui/icons-material';
// Material-UI components for the search input
import { 
  TextField, 
  InputAdornment, 
  Box, 
  IconButton 
} from '@mui/material';

// TypeScript interface for component props
import { SearchBarProps } from '../types';
// Utility function to prevent excessive API calls
import { debounce } from '../utils';

/**
 * SearchBar Component
 * 
 * A reusable search input component with the following features:
 * - Debounced search (prevents excessive API calls while typing)
 * - Clear button when text is entered
 * - Loading state indication
 * - Form submission support (Enter key)
 * - Minimum 2 characters required for search
 * 
 * Props:
 * - onSearch: Callback function called when search should be performed
 * - loading: Whether a search is currently in progress
 * - placeholder: Placeholder text for the input field
 */
const SearchBar: React.FC<SearchBarProps> = ({ 
  onSearch, 
  loading = false, 
  placeholder = 'Search for anime...' 
}) => {
  // Local state for the input field value
  const [inputValue, setInputValue] = useState('');

  /**
   * Debounced Search Function
   * 
   * Uses debouncing to delay API calls until the user stops typing.
   * This prevents overwhelming the API with requests and improves performance.
   * 250ms delay means the search triggers 250ms after the user stops typing.
   */
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(
    debounce((query: string) => {
      onSearch(query);
    }, 250),
    [onSearch]
  );

  /**
   * Handle Input Changes
   * 
   * Called every time the user types in the search field.
   * Implements business logic:
   * - Updates local input state immediately (for responsive UI)
   * - Triggers search only if input is 2+ characters
   * - Clears results if input is too short
   */
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    
    setInputValue(value);

    // Trigger debounced search or clear results immediately
    if (value.trim().length >= 2) {
      debouncedSearch(value.trim());
    } else {
      onSearch(''); // Clear results when input is less than 2 characters
    }
  };

  /**
   * Handle Clear Button Click
   * 
   * Clears both the input field and the search results.
   */
  const handleClear = () => {
    setInputValue('');
    onSearch('');
  };

  /**
   * Handle Form Submission
   * 
   * Called when user presses Enter key in the search field.
   * Immediately triggers search without waiting for debounce delay.
   */
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (inputValue.trim()) {
      onSearch(inputValue.trim());
    }
  };

  return (
    /* Container with responsive width and auto margins for centering */
    <Box sx={{ width: '100%', maxWidth: 600, mx: 'auto', mb: 3 }}>
      {/* Form wrapper to handle Enter key submission */}
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          placeholder={placeholder}
          value={inputValue}
          onChange={handleInputChange}
          disabled={false} // Keep input enabled during loading
          InputProps={{
            // Search icon at the beginning of the input
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color={loading ? 'disabled' : 'action'} />
              </InputAdornment>
            ),
            // Clear button at the end (only shown when there's text)
            endAdornment: inputValue && (
              <InputAdornment position="end">
                <IconButton
                  aria-label="clear search"
                  onClick={handleClear}
                  edge="end"
                  size="small"
                  disabled={loading} // Disable clear button during loading
                >
                  <ClearIcon />
                </IconButton>
              </InputAdornment>
            )
          }}
          sx={{
            // Custom styling for the input field
            '& .MuiOutlinedInput-root': {
              borderRadius: 3, // Rounded corners
              backgroundColor: 'background.paper', // White background
              outline: '2px solid #2f4eae', // Add outline
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: 'primary.main', // Blue border on hover
              },
            }
          }}
        />
      </form>
    </Box>
  );
};

export default SearchBar;