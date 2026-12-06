import React from 'react';
import './InsideClassroomsSection.css';

interface ClassroomItem {
  city: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
  objectPosition: string;
}

const CLASSROOMS: ClassroomItem[] = [
  {
    city: 'bangalore',
    imageSrc: '/classrooms/bangalore-classroom.jpg',
    imageAlt: 'Students attending Data Science, Analytics and AI Deployment classroom training in Bangalore',
    caption: 'Data Science, Analytics & AI Deployment Training in Bangalore',
    objectPosition: 'center 55%',
  },
  {
    city: 'bhubaneswar',
    imageSrc: '/classrooms/bhubaneswar-classroom.jpg',
    imageAlt: 'Instructor teaching Data Science, Analytics and AI Deployment class in Bhubaneswar',
    caption: 'Data Science, Analytics & AI Deployment Training in Bhubaneswar',
    objectPosition: 'center 52%',
  },
];

export const InsideClassroomsSection: React.FC = () => {
  return (
    <section
      className="ic-section"
      id="inside-our-classrooms"
      data-section="inside-classrooms"
      aria-label="Inside Our Classrooms"
    >
      <div className="ic-header">
        <h2 className="ic-title">Inside Our Classrooms</h2>
        <div className="ic-title-accent" aria-hidden="true" />
      </div>

      <div className="ic-grid">
        {CLASSROOMS.map((item) => (
          <figure key={item.city} className="ic-card">
            <div className="ic-photo-frame">
              <img
                src={item.imageSrc}
                alt={item.imageAlt}
                className="ic-photo"
                style={{ objectPosition: item.objectPosition }}
                loading="lazy"
              />
            </div>
            <figcaption className="ic-caption">{item.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};
