'use client';
import React, { useState } from 'react';

import TextInput from './components/TextInput';

const TextInputTest = () => {
  const [value, setValue] = useState('');
  const [variant, setVariant] = useState<'default' | 'success' | 'error'>('default');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);

    // simple validation logic
    if (newValue === '') {
      setVariant('default');
    } else if (newValue === 'hello') {
      setVariant('success'); // correct value
    } else {
      setVariant('error'); // incorrect value
    }
  };

  return (
    <div className="flex flex-col gap-4 p-10 bg-gray-50 min-h-screen">
      <h1 className="text-xl font-bold mb-4">TextInput Validation Test</h1>

      <TextInput
        placeholder="Type 'hello' to pass"
        value={value}
        onChange={handleChange}
        variant={variant}
      />
    </div>
  );
};

export default TextInputTest;
