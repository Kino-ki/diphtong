"use client";

import { useForm } from "react-hook-form";
import spinIcon from "@/public/images/brushcirc-rotating.gif";
import Image from "next/image";
import { useEffect, useState } from "react";
import { sendEmail } from "@/app/utils/send-email";
import { getResponseText } from "@/app/api/email/get-response-text";

export type FormData = {
  name: string;
  email: string;
  website: string;
  content: string;
};

type ContactFormProps = {
  lang: string;
};

export default function ContactForm({ lang }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSent, setIsSent] = useState<number>(0);
  const [messageStatusText, setModalMessageStatustext] = useState<string>("");

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<FormData>();
  // { resolver: zodResolver(contactSchema) }

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const resstatus: number = await sendEmail(data);
      setIsSent(resstatus);
    } finally {
      setIsSubmitting(false);
      reset();
    }
  };

  useEffect(() => {
    setModalMessageStatustext(getResponseText(isSent, lang));
  }, [isSent, lang]);

  return (
    <div className="w-full font-urbanistr text-start text-xl">
      <form
        className="flex w-full flex-col gap-8 md:gap-10"
        onSubmit={handleSubmit(onSubmit)}
        action=""
        noValidate
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-5">
          <div className="flex flex-col gap-2">
            {lang === "EN" ? (
              <label className="md:text-lg text-sm" htmlFor="name">
                name <span className="text-base">*</span>
              </label>
            ) : (
              <label className="md:text-lg text-sm" htmlFor="name">
                nom <span className=" lg:text-base">*</span>
              </label>
            )}
            <input
              {...register("name", {
                minLength: {
                  value: 3,
                  message: "Must contain at least 2 caracters",
                },
                required: "This field is required",
              })}
              id="name"
              name="name"
              type="text"
              className="h-12 w-full border-b border-gray-400 bg-diphblack text-white focus:outline-none autofill:bg-transparent"
            />
            <div className="min-h-5">
              {errors?.name && (
                <p className="text-red-500 text-sm">{errors?.name?.message}</p>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {lang === "EN" ? (
              <label className="md:text-lg text-sm" htmlFor="email">
                email <span className=" lg:text-base">*</span>
              </label>
            ) : (
              <label className="md:text-lg text-sm" htmlFor="email">
                email <span className=" lg:text-base">*</span>
              </label>
            )}
            <input
              {...register("email", {
                required:
                  lang === "EN"
                    ? "This field is required"
                    : "Ce champ est obligatoire",
                validate: (value) => {
                  if (!value.includes("@")) {
                    return lang === "EN"
                      ? "The @ symbol is missing."
                      : "Le caractère @ est manquant.";
                  }

                  return (
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
                    (lang === "EN"
                      ? "Enter a valid email address."
                      : "Entrez une adresse courriel valide.")
                  );
                },
              })}
              id="email"
              name="email"
              type="email"
              className="h-12 w-full border-b border-gray-400 bg-diphblack text-white focus:outline-none"
            />
            <div className="min-h-5">
              {errors?.email && (
                <p className="text-red-500 text-sm">{errors?.email?.message}</p>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-b border-gray-400">
          {lang === "EN" ? (
            <label htmlFor="website" className="md:text-lg text-sm">
              website <span className="text-xs lg:text-base">(optional)</span>
            </label>
          ) : (
            <label htmlFor="website" className="md:text-lg text-sm">
              site web <span className="text-xs lg:text-base">(optionnel)</span>
            </label>
          )}
          <input
            {...register("website", { required: false })}
            id="website"
            name="website"
            type="text"
            className="h-12 w-full bg-diphblack text-white focus:outline-none"
          />
          {errors?.website && (
            <p className="text-red-600 text-sm">{errors?.website?.message}</p>
          )}
        </div>
        <div className="flex flex-col gap-4">
          {lang === "EN" ? (
            <label htmlFor="content" className="md:text-lg text-sm">
              let's talk <span className=" lg:text-base">*</span>
            </label>
          ) : (
            <label htmlFor="content" className="md:text-lg text-sm">
              discutons <span className=" lg:text-base">*</span>
            </label>
          )}
          <textarea
            {...register("content", {
              required: "This field is required",
              minLength: {
                value: 4,
                message: "must contain at least 4 caracters",
              },
            })}
            id="content"
            name="content"
            className="min-h-40 w-full resize-y border-b border-gray-400 bg-diphblack text-white focus:outline-none md:min-h-52"
          />
          <div className="min-h-5">
            {errors?.content && (
              <p className="text-red-500 text-sm">{errors?.content?.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-xs lg:text-base">
              * {lang === "EN" ? "required" : "champ obligatoire"}
            </p>

            <p className="text-sm text-wlite/75">
              {lang === "EN" ? (
                <>
                  By submitting this form, you acknowledge that you have read
                  our{" "}
                  <a
                    className="underline hover:text-wlite"
                    href="/privacypolicy"
                  >
                    Privacy Policy
                  </a>
                  .
                </>
              ) : (
                <>
                  En soumettant ce formulaire, vous reconnaissez avoir pris
                  connaissance de notre{" "}
                  <a
                    className="underline hover:text-wlite"
                    href="/politique-confidentialite"
                  >
                    politique de confidentialité
                  </a>
                  .
                </>
              )}
            </p>
          </div>
        </div>
        <div className="mx-auto flex flex-col items-center gap-4 pt-2">
          {isSent !== 0 && (
            <div className="flex min-h-6 justify-center">
              <p className="  text-sm md:text-lg font-akira">
                {messageStatusText}
              </p>
            </div>
          )}
          <button
            type="submit"
            className="bg-wlite text-diphblack h-16 md:h-20 font-akira text-2xl rounded-md hover:bg-white transition-colors ease-in-out duration-400 w-32 md:w-52"
          >
            {isSubmitting ? (
              <div role="status" className="">
                <Image
                  src={spinIcon}
                  width={40}
                  height={40}
                  alt="spinner"
                  className="mx-auto"
                />
              </div>
            ) : (
              <div className="md:text-lg text-sm">
                {lang === "EN" ? <p>send</p> : <p>envoyer</p>}
              </div>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
