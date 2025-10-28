'use client';
import React, { useState } from 'react';
import TextInput from './components/TextInput';
import Link from './components/Link';
import Button from './components/Button';

export default function TestInputPage() {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value;
    setValue(input);

    // Simple validation: type "hello" for success
    if (input === 'hello') {
      setSuccess(true);
      setError(false);
    } else if (input.length > 0) {
      setError(true);
      setSuccess(false);
    } else {
      setError(false);
      setSuccess(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <TextInput
        placeholder="Enter text..."
        value={value}
        onChange={handleChange}
        error={error}
        success={success}
      />
      <Link href="/Home" variant="link" color="linkM">
        Link
      </Link>
      <Link href="/home" variant="link" color="primary">
        Home
      </Link>

      <Button variant="contained" color="primary">
        Submit
      </Button>
      <Button variant="outlined" color="secondary">
        Cancel
      </Button>
      <Link href="/about" variant="link" color="primary">
        About Us
      </Link>
      <Link href="/about" variant="link" color="linkM">
        About
      </Link>
    </div>
  );
}
