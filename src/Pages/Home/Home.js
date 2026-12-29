import React from 'react';
import Layout from '../../Components/Layout/Layout';
import HomeSlider from './HomeSlider';
import { Highlights, Welcome, RoomShowcase, Attractions } from './HomeSections';
import CtaBand from '../../Components/ui/CtaBand';

function Home() {
  return (
    <Layout>
      <HomeSlider />
      <Highlights />
      <Welcome />
      <RoomShowcase />
      <Attractions />
      <CtaBand />
    </Layout>
  );
}

export default Home;
