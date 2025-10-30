import React, { useState } from 'react';
import Button from '../components/Button';
import TextInput from '../components/TextInput';
import Checkbox from '../components/CheckBox';
import Link from '../components/Link';

const JoinWaitingListForm = () => {
  const [value, setValue] = useState('');
  const [variant, setVariant] = useState<'default' | 'success' | 'error'>('default');
  const [checked, setChecked] = useState(false);

  return (
    <form className="flex flex-col gap-4 p-5 rounded-2xl bg-secondary  backdrop-blur-sm shadow-md w-full max-w-126 h-51.25">
      <h2 className="w-full text-2xl text-white font-barlow font-medium leading-[140%] tracking-[0px]">
        <span className="text-primary">Join</span> waiting list for access
      </h2>
      <div className="flex justify-between items-center gap-4 w-full max-w-full">
        <TextInput
          placeholder="Enter Email"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="flex-1 min-w-0 max-w-[333px]"
        />

        <Button variant="contained" color="primary" onClick={() => {}}>
          Join
        </Button>
      </div>
      <Checkbox
        label={
          <span className=" font-barlow font-normal text-xs leading-[140%] align-middle tracking-[0px] text-white">
            I agree to the{' '}
            <Link
              href="/terms"
              color="primary"
              className="  underline font-barlow font normal text-xs leading relaxed  tracking-[0px] leading-[140%]"
            >
              Terms & Conditions
            </Link>{' '}
            and the{' '}
            <Link
              href="/privacy"
              color="primary"
              className="underline font-barlow font normal text-xs leading relaxed   tracking-[0px] leading-[140%]"
            >
              Privacy Policy
            </Link>
          </span>
        }
        checked={checked}
        onChange={(newChecked) => setChecked(newChecked)}
      />
      <Checkbox
        label={
          <span className=" font-barlow font-normal text-xs leading-[140%] align-middle tracking-[0px] text-white">
            I want to subsribe to the newsletter
          </span>
        }
        checked={checked}
        onChange={(newChecked) => setChecked(newChecked)}
      />
    </form>
  );
};

export default JoinWaitingListForm;
