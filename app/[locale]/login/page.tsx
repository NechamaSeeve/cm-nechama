"use client";
import { signIn, useSession } from "next-auth/react";
import { SignInForm, SignInFormProps } from "@/collection/forms/SignInForm";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

export default function Login() {
  const session = useSession();
  const t = useTranslations();
  const router = useRouter();

  const onSubmit: SignInFormProps["onSubmit"] = async (values, setError) => {
    try {
      const res = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false
      });

      if (res?.error) {
        setError("password", {
          type: "manual",
          message: res.error
        });
        setError("email", {
          type: "manual",
          message: res.error
        });
        return;
      }

      router.replace("/");
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  if (!!session) {
    return (
      <main className='flex flex-1 items-center justify-center py-4'>
        <h1 className='text-heading'>{t("common.signedIn")}</h1>
      </main>
    );
  }

  return (
    <main className='flex flex-1 items-center justify-center py-4'>
      <SignInForm onSubmit={onSubmit} />
    </main>
  );
}
