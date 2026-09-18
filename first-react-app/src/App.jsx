import Header from "./Header"
import Body from "./Body";
import Footer from "./Footer"
import StatLeader from "./StatLeader";
import React, { useState } from 'react';

function App() {
  // track component being shown
  const [activeTab, setActiveTab] = useState('body');
  return(
    <>
      <Header onNavClick={setActiveTab}></Header>
      {activeTab === 'body' && <Body></Body>}
      {activeTab === 'statLeader' && <StatLeader></StatLeader>}
      <Footer></Footer>
    </>
  );
}

export default App
