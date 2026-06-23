"use client";

import { Button } from "../ui/button";
import Image from "next/image";
import { toast } from "sonner";
import { signIn } from "next-auth/react";
import ROUTES from "@/constants/routes";

const SocialAuthForm = () => {

  const buttonClass =
    "background-dark400_light900 body-medium text-dark200_light800 min-h-12 flex-1 rounded-2 px-4 py-3.5 cursor-pointer transition-colors duration-200 hover:background-dark500_light800";

  const handleSocialSignIn = async (provider: "github" | "google") => {
    try {
      await signIn(provider, { 
        callbackUrl: ROUTES.HOME, 
        redirect: true
      });
    } catch (error) {

      console.error(`Error signing in with ${provider}:`, error);

      toast.error("Authentication Error", {
        description: 
         error instanceof Error
            ? error.message
            : "An unexpected error occurred during authentication. Please try again.",
      });
    }
  }

  return (
    <div className="mt-10 flex flex-wrap gap-2.5">
      <Button className={buttonClass} onClick={() => handleSocialSignIn("github")}>
        <Image
          src="/icons/github.svg"
          alt="GitHub Icon"
          width={20}
          height={20}
          className="invert-colors mr-2.5 object-contain"
        />
        <span>Continue with GitHub</span>
      </Button>
      <Button className={buttonClass} onClick={() => handleSocialSignIn("google")}>
        <Image
          src="/icons/google.svg"
          alt="Google Icon"
          width={20}
          height={20}
          className="mr-2.5 object-contain"
        />
        <span>Continue with Google</span>
      </Button>
    </div>
  );
};

export default SocialAuthForm;
