import React, { useState } from 'react';
import Button from '../components/Button';
import TextInput from '../components/TextInput';
import Checkbox from '../components/CheckBox';
import Link from '../components/Link';

const JoinWaitingListForm = () => {
  const [value, setValue] = useState('');
  const [check1, setChecked1] = useState(false);
  const [check2, setChecked2] = useState(false);

  return (
    <form
      className={`flex flex-col gap-4 p-5 rounded-2xl bg-secondary  backdrop-blur-sm shadow-md w-full max-w-130 `}
    >
      <h2 className="w-full text-2xl text-white font-Barlow font-medium leading-[140%] tracking-[0px]">
        <span className="text-primary">Join</span> waiting list for access
      </h2>
      <div className="flex justify-between items-center gap-4 w-full max-w-full">
        <TextInput
          placeholder="Enter email"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="flex-1 min-w-0 max-w-[349px] placeholder:text-linkM  placeholder:font-Barlow placeholder:font-medium placeholder:text-base"
        />

        <Button variant="contained" color="primary" onClick={() => {}}>
          Join
        </Button>
      </div>
      <div className="flex flex-col gap-2 ">
        <Checkbox
          label={
            <span className="font-Barlow font-normal text-xs leading-[140%] align-middle tracking-[0px] text-white ">
              I agree to the{' '}
              <Link
                href="/terms"
                color="primary"
                className="underline font-Barlow font-normal text-xs leading-relaxed tracking-[0px] "
              >
                Terms & Conditions
              </Link>{' '}
              and the{' '}
              <Link
                href="/privacy"
                color="primary"
                className="underline font-Barlow font-normal text-xs leading-relaxed tracking-[0px] "
              >
                Privacy Policy
              </Link>
            </span>
          }
          checked={check1}
          onChange={() => setChecked1(!check1)}
        />
        <Checkbox
          label={
            <span className="font-Barlow font-normal text-xs leading-[140%] align-middle tracking-[0px] text-white ">
              I want to subsribe to the newsletter
            </span>
          }
          checked={check2}
          onChange={() => setChecked2(!check2)}
        />
      </div>
    </form>
  );
};

export default JoinWaitingListForm;
