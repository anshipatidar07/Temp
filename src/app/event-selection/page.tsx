'use client';

import React from 'react';
import EventList from '../../components/EventList'; // Assuming EventList remains in dashboard/components
import {withAuth} from '../../../src/components/withAuth'; // Adjust path if needed

const EventSelectionPage: React.FC = () => {
  return (
    <div className='p-20 ml-50'>
      <h1>Please Select an Event</h1>
      <EventList />
    </div>
  );
};

export default withAuth(EventSelectionPage);