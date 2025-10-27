import React from 'react';
import { Box, Skeleton } from '@mui/material';

interface SkeletonLoaderProps {
  variant?: 'rectangular' | 'circular' | 'text' | 'rounded';
  width?: number | string;
  height?: number | string;
  count?: number;
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  variant = 'rounded',
  width = '100%',
  height = 200,
  count = 1,
}) => {
  return (
    <Box display="flex" flexDirection="column" gap={2}>
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton
          key={index}
          variant={variant}
          width={width}
          height={height}
          animation="wave"
        />
      ))}
    </Box>
  );
};

export default SkeletonLoader;