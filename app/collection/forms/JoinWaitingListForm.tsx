"use client";
import React from "react";
import Button from "../../components/Button";
import { RichText } from "@/components/RichText";
import type { StoryblokRichtext } from "../../../.storyblok/types/storyblok";
import ThankYouModal from "../models/ThankYouModal";
import { ImageProps } from "next/image";
import ControlledCheckbox from "@/components/controlledInputs/ControlledCheckbox";
import ControlledTextInput from "@/components/controlledInputs/ControlledTextInput";
import { waitingListSchema, WaitingListFormData } from "@/schemas/waitingListSchema";
import { useZodForm } from "@/hooks/useZodForm";
import { useWaitingListMutation } from "@/hooks/mutations/useWaitingListMutation";
import { is } from "zod/locales";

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
  const waitingListMutation = useWaitingListMutation();

  const {
    control,
    formState: { isSubmitting },
    handleSubmit,
    reset
  } = useZodForm(waitingListSchema, {
    email: "",
    agreeToTerms: false,
    newsletter: false
  });

  const onSubmit = async (data: WaitingListFormData) => {
    waitingListMutation.mutate(data, {
      onSuccess: () => {
        alert("You have joined the waiting list!");
        reset();
      },
      onError: error => {
        alert(error.message || "An error occurred. Please try again.");
      }
    });
  };

  if (waitingListMutation.isSuccess) {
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
        <ControlledTextInput
          name='email'
          control={control}
          placeholder={placeholder?.email}
          disabled={waitingListMutation.isPending || isSubmitting}
          className='placeholder:text-linkM placeholder:font-Barlow max-w-[349px] min-w-0 flex-1 placeholder:text-base placeholder:font-medium'
        />

        <Button
          variant='contained'
          color='primary'
          disabled={waitingListMutation.isPending || isSubmitting}
          type='submit'
        >
          {waitingListMutation.isPending || isSubmitting ? "Submitting..." : button.text}
        </Button>
      </div>
      <div className='flex flex-col gap-2'>
        {checkboxes?.items.map((item, index) => {
          const name = index === 0 ? "agreeToTerms" : "newsletter";

          return (
            <ControlledCheckbox
              key={name}
              name={name}
              control={control}
              label={
                <div className='font-sm'>
                  <RichText content={item.label} />
                </div>
              }
              disabled={waitingListMutation.isPending || isSubmitting}
            />
          );
        })}
      </div>
    </form>
  );
};
export default JoinWaitingListForm;
