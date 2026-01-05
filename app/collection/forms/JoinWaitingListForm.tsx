"use client";
import React, { useState } from "react";
import Button from "../../components/Button";
import TextInput from "../../components/TextInput";
import Checkbox from "../../components/CheckBox";
import { RichText } from "@/components/RichText";
import type { StoryblokRichtext } from "../../../.storyblok/types/storyblok";
import ThankYouModal from "../models/ThankYouModal";
import { ImageProps } from "next/image";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { waitingListSchema, WaitingListFormData } from "@/schemas/waitingListSchema";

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
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitted },

    control
  } = useForm<WaitingListFormData>({
    resolver: zodResolver(waitingListSchema),
    mode: "onSubmit",
    defaultValues: {
      email: "",
      agreeToTerms: false,
      newsletter: false
    }
  });

  const onSubmit = async (data: WaitingListFormData) => {
    try {
      const res = await fetch("/api/waitingList", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) {
        const json = await res.json();
        console.error("Failed to submit form:", json);
        return;
      }
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting form:", error);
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
      onSubmit={handleSubmit(onSubmit)}
      className={`bg-secondary flex w-full max-w-130 flex-col gap-4 rounded-2xl p-5 shadow-md backdrop-blur-sm`}
    >
      <h2 className='text-title w-full text-white'>
        <RichText content={title} />
      </h2>

      <div className='relative flex w-full items-start gap-4'>
        <TextInput
          {...register("email")}
          placeholder={placeholder?.email}
          variant={!isSubmitted ? "default" : errors.email ? "error" : "success"}
          className='placeholder:text-linkM placeholder:font-Barlow max-w-[349px] min-w-0 flex-1 placeholder:text-base placeholder:font-medium'
        />

        <Button variant='contained' color='primary' disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : button.text}
        </Button>
        <div className='font-sm text-error absolute top-full flex gap-1'>
          {errors.email && errors.agreeToTerms
            ? `${errors.email.message} and ${errors.agreeToTerms.message}`
            : errors.email
              ? errors.email.message
              : errors.agreeToTerms
                ? errors.agreeToTerms.message
                : null}
        </div>
      </div>
      <div className='flex flex-col gap-2'>
        {checkboxes?.items.map((item, index) => {
          const name = index === 0 ? "agreeToTerms" : "newsletter";

          return (
            <Controller
              key={name}
              name={name}
              control={control}
              render={({ field }) => (
                <Checkbox
                  label={
                    <div className='font-sm'>
                      <RichText content={item.label} />
                    </div>
                  }
                  checked={!!field.value}
                  onChange={(checked: boolean) => field.onChange(checked)}
                  variant={
                    !isSubmitted
                      ? "default"
                      : errors[name as keyof WaitingListFormData]
                        ? "error"
                        : field.value
                          ? "success"
                          : "default"
                  }
                />
              )}
            />
          );
        })}
      </div>
    </form>
  );
};
export default JoinWaitingListForm;
