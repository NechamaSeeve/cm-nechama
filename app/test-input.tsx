import React, { useState } from 'react';
import TextInput from './components/TextInput';

function App() {
  const [value, setValue] = useState('');

  return (
    <div className="p-10">
      <h1>TextInput Test</h1>

      {/* Normal input */}
      <TextInput
        placeholder="Enter text..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      {/* Success input */}
      <TextInput
        placeholder="Success state"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        success
      />

      {/* Error input */}
      <TextInput
        placeholder="Error state"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        error
      />
    </div>
  );
}

export default App;
