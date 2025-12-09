'use client';
import React, { useState } from 'react';
import Button from '../../components/Button';
import TextInput from '../../components/TextInput';
import Checkbox from '../../components/CheckBox';
import Link from '../../components/Link';

export interface JoinWaitingListFormProps {
  title: {
    first: string;
    second: string;
  };
  placeholder: {
    email: string;
  };
  button: {
    text: string;
  };
  checkboxes: {
    labels: {
      firstLabel: string;
      secondLabel: string;
      thirdLabel: string;
      fourthLabel: string;
      fifthLabel: string;
    };
  };
}

const JoinWaitingListForm = (props: JoinWaitingListFormProps) => {
  const { title, placeholder, button, checkboxes } = props;
  const [value, setValue] = useState('');
  const [check1, setChecked1] = useState(false);
  const [check2, setChecked2] = useState(false);

  return (
    <form
      className={`flex flex-col gap-4 p-5 rounded-2xl bg-secondary  backdrop-blur-sm shadow-md w-full max-w-130 `}
    >
      <h2 className="w-full text-title text-white">
        <span className="text-primary">{title.first}</span> {title.second}
      </h2>
      <div className="flex justify-between items-center gap-4 w-full max-w-full">
        <TextInput
          placeholder={placeholder.email}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="flex-1 min-w-0 max-w-[349px] placeholder:text-linkM  placeholder:font-Barlow placeholder:font-medium placeholder:text-base"
        />

        <Button variant="contained" color="primary" onClick={() => {}}>
          {button.text}
        </Button>
      </div>
      <div className="flex flex-col gap-2 ">
        <Checkbox
          label={
            <span className="font-sm">
              {checkboxes.labels.firstLabel}{' '}
              <Link href="/terms" color="primary" className="underline font-sm ">
                {checkboxes.labels.secondLabel}
              </Link>{' '}
              {checkboxes.labels.thirdLabel}{' '}
              <Link href="/privacy" color="primary" className="underline font-sm ">
                {checkboxes.labels.fourthLabel}
              </Link>
            </span>
          }
          checked={check1}
          onChange={() => setChecked1(!check1)}
        />
        <Checkbox
          label={<span className="font-sm">{checkboxes.labels.fifthLabel}</span>}
          checked={check2}
          onChange={() => setChecked2(!check2)}
        />
      </div>
    </form>
  );
};

export default JoinWaitingListForm;
