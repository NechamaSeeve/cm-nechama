"use client";
import Card from "@/components/Card";
import React from "react";
import ControlledTextInput from "@/components/controlledInputs/ControlledTextInput";
import useZodForm from "@/hooks/useZodForm";
import Button from "@/components/Button";
import ControlledCheckbox from "@/components/controlledInputs/ControlledCheckbox";
import Link from "@/components/Link";
import signUpSchema, { SignUpFormData } from "@/schemas/signupSchema";

const Signup = () => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting }
  } = useZodForm(signUpSchema);

  const onSubmit = async (data: SignUpFormData) => {
    alert("You signed up!");
    reset();
  };

  return (
    <main className='bg-tertiary flex flex-1 items-center justify-center py-4 md:py-0 xl:py-1'>
      <form onSubmit={handleSubmit(onSubmit)} className='w-full'>
        <div className='flex items-center justify-center px-4 md:px-0'>
          <Card
            variant='card'
            className='bg-secondary flex w-full max-w-md flex-col items-center justify-center gap-4 rounded-2xl p-6 shadow-md backdrop-blur-sm'
          >
            <h2 className='text-title w-full text-white'>Signup</h2>

            <div className='relative flex w-full items-center gap-4'>
              <ControlledTextInput
                name='email'
                defaultValue=''
                control={control}
                placeholder={"Email"}
                disabled={isSubmitting}
                className='placeholder:text-linkM placeholder:font-Barlow max-w-full min-w-0 flex-1 placeholder:text-base placeholder:font-medium'
              />
            </div>
            <div className='relative flex w-full items-center gap-4'>
              <ControlledTextInput
                name='password'
                type='password'
                defaultValue=''
                control={control}
                placeholder={"Password"}
                disabled={isSubmitting}
                className='placeholder:text-linkM placeholder:font-Barlow max-w-full min-w-0 flex-1 placeholder:text-base placeholder:font-medium'
              />
            </div>
            <div className='relative flex w-full items-center gap-4'>
              <ControlledTextInput
                name='repeatPassword'
                type='password'
                defaultValue=''
                control={control}
                placeholder={"Confirm Password"}
                disabled={isSubmitting}
                className='placeholder:text-linkM placeholder:font-Barlow max-w-full min-w-0 flex-1 placeholder:text-base placeholder:font-medium'
              />
            </div>

            <div className='flex flex-col gap-2'>
              <ControlledCheckbox
                name='consent'
                control={control}
                label={
                  <div className='font-sm'>
                    I agree to the{" "}
                    <Link href='/terms-and-policy' className='text-primary font-sm underline'>
                      terms and conditions
                    </Link>
                  </div>
                }
                disabled={isSubmitting}
              />
            </div>

            <Button variant='contained' color='primary' disabled={isSubmitting} type='submit'>
              {isSubmitting ? "Submitting..." : "Sign Up"}
            </Button>
          </Card>
        </div>
      </form>
    </main>
  );
};

export default Signup;
