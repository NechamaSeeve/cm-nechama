"use client";
import Card from "@/components/Card";
import React from "react";
import ControlledTextInput from "@/components/controlledInputs/ControlledTextInput";
import useZodForm from "@/hooks/useZodForm";
import Button from "@/components/Button";
import ControlledCheckbox from "@/components/controlledInputs/ControlledCheckbox";
import Link from "@/components/Link";
import signUpSchema from "@/schemas/signupSchema";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
const Signup = () => {
  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting }
  } = useZodForm(signUpSchema);
  const router = useRouter();
  const { data: session } = useSession();
  const onSubmit = async (values: { email: string; password: string; repeatPassword: string; consent: boolean }) => {
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: values.email,
          password: values.password,
          consent: values.consent
        })
      });
      if (res.ok) {
        router.push("/login");
      } else {
        const errorData = await res.json();

        setError("email", {
          type: "manual",
          message: errorData.message
        });
      }
    } catch (error) {
      alert("An error occurred during signup.");
    }
  };
  const t = useTranslations();
  if (!!session) {
    return (
      <main className='flex flex-1 items-center justify-center py-4'>
        <h1 className='text-heading'>{t("common.signedIn")}</h1>
      </main>
    );
  }
  return (
    <main className='flex flex-1 items-center justify-center py-4 md:py-0 xl:py-1'>
      <form onSubmit={handleSubmit(onSubmit)} className='w-full'>
        <div className='flex items-center justify-center px-4 md:px-0'>
          <Card variant='form'>
            <h2 className='text-title w-full text-white'>{t("common.signup")}</h2>

            <div className='relative flex w-full items-center gap-4'>
              <ControlledTextInput
                name='email'
                defaultValue=''
                control={control}
                placeholder={t("common.emailPlaceholder")}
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
                placeholder={t("common.passwordPlaceholder")}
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
                placeholder={t("common.confirmPasswordPlaceholder")}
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
                    {t("common.consentLabel")}{" "}
                    <Link href='/terms-and-policy' className='text-primary font-sm underline'>
                      {t("common.termsLinkText")}
                    </Link>
                  </div>
                }
                disabled={isSubmitting}
              />
            </div>

            <Button variant='contained' color='primary' disabled={isSubmitting} type='submit'>
              {isSubmitting ? t("common.submittingButton") : t("common.submitButton")}
            </Button>
          </Card>
        </div>
      </form>
    </main>
  );
};

export default Signup;
