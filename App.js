import React, { useState } from 'react';
import Notes from './components/Notes';
import Calendar from './components/Calendar';
import Stocks from './components/Stocks';

function App() {
  return (
    <div style={{ padding: '1rem', fontFamily: 'Arial' }}>
      <h1>Simple AI Assistant</h1>
      <Calendar />
      <Notes />
      <Stocks />
    </div>
  );
}

export default App;
