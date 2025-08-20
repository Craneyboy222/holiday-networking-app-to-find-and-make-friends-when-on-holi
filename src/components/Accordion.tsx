import React, { useState } from 'react';
import { Accordion as MuiAccordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

interface AccordionProps {
  items: { title: string; content: string; }[];
}

export const Accordion: React.FC<AccordionProps> = ({ items }) => {
  return (
    <div aria-label="Accordion Component">
      {items.map((item, index) => (
        <MuiAccordion key={index} aria-label={`Accordion Item ${index + 1}`}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-label={`Expand ${item.title}`}>
            <Typography>{item.title}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>{item.content}</Typography>
          </AccordionDetails>
        </MuiAccordion>
      ))}
    </div>
  );
};