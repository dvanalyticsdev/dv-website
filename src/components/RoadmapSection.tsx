import React from 'react';
import { CoursePhaseRoadmap } from './landing/CourseRoadmapFlowchart';

export const RoadmapSection: React.FC = () => {
  return (
    <CoursePhaseRoadmap
      course="apids"
      variant="home"
      heading="Roadmap to Becoming a Data Scientist"
    />
  );
};
