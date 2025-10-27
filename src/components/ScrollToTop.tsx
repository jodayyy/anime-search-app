import React, { useState, useEffect } from 'react';
import { Fab, Zoom } from '@mui/material';
import { KeyboardArrowUp } from '@mui/icons-material';
import { styled } from '@mui/material/styles';

/**
 * Styled Floating Action Button for scroll to top functionality
 * Positioned fixed at the bottom right of the screen
 */
const ScrollToTopFab = styled(Fab)(({ theme }) => ({
  position: 'fixed',
  bottom: theme.spacing(3),
  right: theme.spacing(3),
  zIndex: theme.zIndex.speedDial,
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  '&:hover': {
    backgroundColor: theme.palette.primary.dark,
    transform: 'scale(1.1)',
  },
  transition: 'all 0.3s ease-in-out',
  boxShadow: theme.shadows[6],
}));

/**
 * ScrollToTop Component
 * 
 * A floating action button that appears when the user scrolls down
 * and smoothly scrolls back to the top when clicked.
 * 
 * Features:
 * - Shows/hides based on scroll position (appears after 300px scroll)
 * - Smooth scroll animation to top
 * - Material-UI Zoom transition for show/hide
 * - Responsive positioning
 * - Accessible with proper aria-label
 */
const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Handle scroll events to show/hide the button
  useEffect(() => {
    const toggleVisibility = () => {
      // Show button when user scrolls down more than 300px
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Add scroll event listener
    window.addEventListener('scroll', toggleVisibility);

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  // Smooth scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <Zoom in={isVisible} timeout={300}>
      <ScrollToTopFab
        size="medium"
        aria-label="scroll back to top"
        onClick={scrollToTop}
      >
        <KeyboardArrowUp />
      </ScrollToTopFab>
    </Zoom>
  );
};

export default ScrollToTop;