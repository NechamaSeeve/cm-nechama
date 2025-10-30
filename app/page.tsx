'use client';
import React, { useState } from 'react';
import CheckBox from './components/CheckBox';
import TextInput from './components/TextInput';
import JoinWaitingListForm from './collection/JoinWaitingListForm';
import ThankYouModal from './collection/ThankYouModal';

const TextInputTest = () => {
  const [value, setValue] = useState('');
  const [variant, setVariant] = useState<'default' | 'success' | 'error'>('default');
  const [checked, setChecked] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);

    if (newValue === '') {
      setVariant('default');
      setChecked(false);
    } else if (newValue === 'hello') {
      setVariant('success');
    } else {
      setVariant('error');
      setChecked(false);
    }
  };

  const handleCheckboxChange = (newChecked: boolean) => {
    if (variant === 'success') {
      setChecked(newChecked);
    }
  };

  return (
    <div className="flex flex-col gap-4 p-10 bg-tertiary  min-h-screen">
      <h1 className="text-xl font-bold mb-4">TextInput Validation Test</h1>

      <TextInput
        placeholder="Type 'hello' to pass"
        value={value}
        onChange={handleChange}
        variant={variant}
      />

      <CheckBox
        label="I agree"
        checked={checked}
        onChange={handleCheckboxChange}
        variant={variant}
      />
      <JoinWaitingListForm />
      <ThankYouModal />
    </div>
  );
};

export default TextInputTest;
