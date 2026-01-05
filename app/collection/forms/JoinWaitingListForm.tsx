"use client";
import React, { useState } from "react";
import Button from "../../components/Button";
import TextInput from "../../components/TextInput";
import Checkbox from "../../components/CheckBox";
import { RichText } from "@/components/RichText";
import type { StoryblokRichtext } from "../../../.storyblok/types/storyblok";
import ThankYouModal from "../models/ThankYouModal";
import { ImageProps } from "next/image";

export interface JoinWaitingListFormProps {
  successMessage: {
    heading: StoryblokRichtext;
    image: ImageProps;
  };
  title: StoryblokRichtext;
  placeholder: {
    email: string;
  };
  button: {
    text: string;
  };
  checkboxes: {
    items: {
      label: StoryblokRichtext;
    }[];
  };
}

const JoinWaitingListForm = ({
  title,
  placeholder,
  button,
  checkboxes,
  successMessage,
  ...props
}: JoinWaitingListFormProps) => {
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [checked, setChecked] = useState<boolean[]>(new Array(checkboxes?.items.length || 0).fill(false));
  const [loading, setLoading] = useState(false);
  const [isValidEmail, setIsValidEmail] = useState<boolean | null>(null);

  const validEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value;
    setValue(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = value;
    if (!email) {
      setIsValidEmail(null);
      setChecked(new Array(checkboxes?.items.length || 0).fill(false));
      return;
    }
    if (!isValidEmail) {
      setChecked(new Array(checkboxes?.items.length || 0).fill(false));
    }

    setIsValidEmail(validEmail(email));
    if (!checked[0]) {
      console.warn("You must agree to the terms and conditions");
      return;
    }
    setLoading(true);

    try {
      const res = await fetch("/api/waitingList", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: value.trim(),
          newsletter: checked[1]
        })
      });

      if (!res.ok) {
        const data = await res.json();
        console.error("Failed to submit the form:", data.message);
        return;
      }
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting the form:", error);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className='flex w-full justify-center'>
        <ThankYouModal {...successMessage} />
      </div>
    );
  }
  return (
    <form
      {...props}
      onSubmit={handleSubmit}
      className={`bg-secondary flex w-full max-w-130 flex-col gap-4 rounded-2xl p-5 shadow-md backdrop-blur-sm`}
    >
      <h2 className='text-title w-full text-white'>
        <RichText content={title} />
      </h2>

      <div className='relative flex w-full items-start gap-4'>
        <TextInput
          placeholder={placeholder?.email}
          value={value}
          onChange={handleEmailChange}
          variant={isValidEmail === null ? "default" : isValidEmail ? "success" : "error"}
          className='placeholder:text-linkM placeholder:font-Barlow max-w-[349px] min-w-0 flex-1 placeholder:text-base placeholder:font-medium'
        />

        <Button variant='contained' color='primary' disabled={loading}>
          {loading ? "Submitting..." : button.text}
        </Button>

        {!isValidEmail && isValidEmail !== null && (
          <span className='font-sm text-error absolute top-full'>Please enter a valid email address</span>
        )}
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
            variant={isValidEmail === null ? "default" : isValidEmail ? "success" : "error"}
            disabled={!isValidEmail}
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
