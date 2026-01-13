"use client";
import Button from "@/components/Button";
import Card from "@/components/Card";
import ControlledTextInput from "@/components/controlledInputs/ControlledTextInput";
import useZodForm from "@/hooks/useZodForm";
import loginSchema, { LoginFormData } from "@/schemas/loginSchema";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { BaseSyntheticEvent } from "react";
import { FieldValues, UseFormSetError } from "react-hook-form";
import { signIn } from "next-auth/react";
import { FaGithub } from "react-icons/fa";

// Use this type for onSubmit prop to include setError
type ExtendedSubmitHandler<T extends FieldValues> = (
  data: T,
  setError: UseFormSetError<T>,
  event?: BaseSyntheticEvent<object, unknown, unknown> | undefined
) => unknown | Promise<unknown>;

export interface SignInFormProps {
  onSubmit: ExtendedSubmitHandler<LoginFormData>;
}

export const SignInForm = ({ onSubmit }: SignInFormProps) => {
  const t = useTranslations();
  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting }
  } = useZodForm(loginSchema);

  const handleSubmitForm = handleSubmit(data => onSubmit(data, setError));

  return (
    <form onSubmit={handleSubmitForm} className='w-full'>
      <div className='flex items-center justify-center px-4 md:px-0'>
        <Card variant='form'>
          <h2 className='text-title w-full text-white'>{t("common.login")}</h2>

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
            <Button
              variant='outlined'
              color='secondary'
              type='button'
              disabled={isSubmitting}
              onClick={() => signIn("github", { callbackUrl: "/" })}
            >
              <FaGithub className='text-lg' />
              {t("common.loginWithGithub")}
            </Button>
          </div>

          <Button variant='contained' color='primary' disabled={isSubmitting} type='submit'>
            {isSubmitting ? t("common.submittingButton") : t("common.login")}
          </Button>
          <div className='font-sm mt-4 text-center text-white'>
            {t("common.dontHaveAccount")}{" "}
            <Link href='/signup' className='text-primary font-sm underline'>
              {t("common.signup")}
            </Link>
          </div>
        </Card>
      </div>
    </form>
  );
};
