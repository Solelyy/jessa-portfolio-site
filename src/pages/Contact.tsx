import { motion } from "framer-motion";
import { useState, ChangeEvent, FormEvent, useEffect } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  interface ContactFormData {
    name: string;
    email: string;
    message: string;
  }

  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);

  const [status, setStatus] = useState<Status>("idle");
  type Status = "idle" | "sending" | "success" | "error";

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    const key = name as keyof ContactFormData;

    // Functional state update ensures we always use latest state
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));

    const updatedFormData = { ...formData, [key]: value };
    if (
      updatedFormData.name.trim() &&
      updatedFormData.email.trim() &&
      updatedFormData.message.trim() &&
      errorMessage === "Fill in the required information"
    ) {
      setErrorMessage(null);
      setStatus("idle");
    }
  };

  //submit
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setErrorMessage("Fill in the required information");
      setStatus("error");
      return;
    }

    if (!emailIsValid) {
      setErrorMessage("Please input a valid email address.");
      setStatus("error");
      return;
    }

    setIsSending(true);
    setStatus("sending");

    try {
      const response = await emailjs.send(
        "jessa_923",
        "template_cossitr",
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        "aKJsCeGzDWs13TTcs",
      );
      console.log("SUCCESS!", response.status, response.text);
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("FAILED...", err);
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const emailIsValid = !formData.email || /\S+@\S+\.\S+/.test(formData.email);

  useEffect(() => {
    let timer: number;
    if (status === "success") {
      timer = window.setTimeout(() => {
        setStatus("idle");
      }, 4000);
    }
    return () => {
      clearTimeout(timer);
    };
  }, [status]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col items-center justify-center min-h-screen px-4 py-8 sm:px-6 lg:px-8 lg:pt-0"
    >
      <div className="w-full max-w-md sm:max-w-lg lg:max-w-xl bg-white dark:bg-darkCard border border-lightBorder dark:border-darkBorder rounded-2xl p-6 sm:p-8 lg:p-10 card-shadow">
        <div className="text-center mb-6">
          <h2 className="font-bold text-lg sm:text-xl lg:text-2xl text-gray-900 dark:text-white">
            Get in Touch
          </h2>
        </div>

        <form
          id="contact-form"
          className="flex flex-col gap-3"
          onSubmit={handleSubmit}
        >
          <div className="flex flex-col gap-2 text-sm">
            <label
              htmlFor="name"
              className="font-medium text-gray-700 dark:text-gray-300"
            >
              Name <span className="text-accent">*</span>
            </label>
            <input
              type="text"
              name="name"
              id="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              aria-required="true"
              className="w-full px-4 py-3 rounded-lg border border-lightBorder dark:border-darkBorder bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200"
            />
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <label
              htmlFor="email"
              className="font-medium text-gray-700 dark:text-gray-300"
            >
              Email <span className="text-accent">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              id="email"
              placeholder="Put your true email to get a reply"
              aria-required="true"
              className="w-full px-4 py-3 rounded-lg border border-lightBorder dark:border-darkBorder bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200"
            />
            <p
              className={`text-xs text-accent transition-opacity duration-500
                        ${formData.email && !emailIsValid ? "opacity-100" : "opacity-0 pointer-none:"}`}
            >
              Please input a valid email address.
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <label
              htmlFor="message"
              className="font-medium text-gray-700 dark:text-gray-300"
            >
              Message <span className="text-accent">*</span>
            </label>
            <textarea
              name="message"
              id="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              aria-required="true"
              placeholder="Your message goes here, let's discuss any project idea or opportunities!"
              className="w-full px-4 py-3 rounded-lg border border-lightBorder dark:border-darkBorder bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200 resize-none"
            />
          </div>

          {/*Messages*/}

          <div className="relative h-5">
            {/* Error */}
            <p
              className={`absolute inset-0 text-center text-sm text-red-500 transition-opacity duration-500
                            ${status === "error" ? "opacity-100" : "opacity-0 pointer-events-none"}`}
            >
              {errorMessage}
            </p>

            {/* Success */}
            <p
              className={`absolute inset-0 text-center text-sm text-green-500 transition-opacity duration-500
                            ${status === "success" ? "opacity-100" : "opacity-0 pointer-events-none"}`}
            >
              Your message has been sent. Promise I'll reply 🌸
            </p>
          </div>

          <button
            type="submit"
            className={`bg-accent hover:bg-accent/90 text-white font-medium px-6 py-3 rounded-lg mt-2 transition-all duration-200 shadow-sm
                        hover:bg-accent/90 hover:shadow-md`}
          >
            {isSending ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
