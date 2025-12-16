"use client";
import React, { useState } from "react";
import Button from "../../components/Button";
import TextInput from "../../components/TextInput";
import Checkbox from "../../components/CheckBox";
import { RichText } from "@/components/RichText";

export interface JoinWaitingListFormProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  title?: any;
  placeholder?: {
    email: string;
  };
  button?: {
    text: string;
  };
  checkboxes?: {
    items: {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      label: any;
    }[];
  };
}

const JoinWaitingListForm = (props: JoinWaitingListFormProps) => {
  const { title, placeholder, button, checkboxes } = props;
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState<boolean[]>(new Array(checkboxes?.items.length || 0).fill(false));

  return (
    <form className={`bg-secondary flex w-full max-w-130 flex-col gap-4 rounded-2xl p-5 shadow-md backdrop-blur-sm`}>
      <h2 className='text-title w-full text-white'>
        <RichText content={title} />
      </h2>
      <div className='flex w-full max-w-full items-center justify-between gap-4'>
        <TextInput
          placeholder={placeholder?.email}
          value={value}
          onChange={e => setValue(e.target.value)}
          className='placeholder:text-linkM placeholder:font-Barlow max-w-[349px] min-w-0 flex-1 placeholder:text-base placeholder:font-medium'
        />

        <Button variant='contained' color='primary' onClick={() => {}}>
          {button?.text}
        </Button>
      </div>

      <div className='flex flex-col gap-2'>
        {checkboxes?.items.map((item, index) => (
          <Checkbox
            key={`checkbox-${index}`}
            label={
              <div className='font-sm'>
                <RichText content={item.label} />
              </div>
            }
            checked={checked[index]}
            onChange={() => {
              const updatedChecked = [...checked];
              updatedChecked[index] = !updatedChecked[index];
              setChecked(updatedChecked);
            }}
          />
        ))}
      </div>
    </form>
  );
};

export default JoinWaitingListForm;
