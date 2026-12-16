import { useMemo, useState } from "react";
import { ArrowUpRight, Github, Linkedin, Send } from "lucide-react";
import toast from "react-hot-toast";
import emailjs from "@emailjs/browser";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "@/components/reveal";
import { useI18n } from "@/i18n/use-i18n";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

type ContactFormValues = {
  name: string;
  email: string;
  subject?: string;
  website?: string;
  message: string;
};

const fieldLabel = "text-label font-medium tracking-normal text-muted font-mono";
const fieldError = "flex items-center gap-1.5 text-small text-danger";

export function ContactSection({ label }: { label?: string }) {
  const { dict } = useI18n();
  const c = dict.contact;
  const [loading, setLoading] = useState(false);

  // Los mensajes de error salen del diccionario activo, así el formulario
  // valida en el mismo idioma que el resto de la página.
  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, c.errors.name),
        email: z.string().email(c.errors.email),
        subject: z.string().max(200, c.errors.subject).optional().or(z.literal("")),
        website: z.string().optional(),
        message: z.string().min(10, c.errors.message),
      }),
    [c.errors],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", subject: "", message: "", website: "" },
    mode: "onBlur",
  });

  const onSubmit = async (values: ContactFormValues) => {
    // Honeypot: un bot rellena `website`; fingimos éxito y no enviamos nada.
    if (values.website) {
      toast.success(c.toastSuccess);
      reset();
      return;
    }
    try {
      setLoading(true);
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: values.name,
          email: values.email,
          subject: values.subject || "Nuevo mensaje desde el sitio",
          company: "N/A",
          message: values.message,
          reply_to: values.email,
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      );
      toast.success(c.toastSuccess);
      reset();
    } catch {
      toast.error(c.toastError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="container-page pb-[120px] pt-20"
    >
      {/* Tarjeta de cierre */}
      <Reveal
        className="dot-grid relative flex flex-wrap items-end justify-between gap-10 overflow-hidden rounded-[32px] border border-border bg-surface p-[clamp(1.5rem,6vw,5rem)]"
      >
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-[18px]">
          <span className="section-label">{label ?? c.label}</span>
          <h2 id="contacto-title" className="text-closing">
            {c.title}
          </h2>
          <p className="max-w-[520px] text-lead text-muted">{c.text}</p>
        </div>

        <div className="flex min-w-0 flex-[0_1_380px] flex-col gap-2.5">
          <a
            href={`mailto:${EMAIL}`}
            className="fi-btn h-14 justify-between gap-3 rounded-2xl bg-accent px-4 text-small font-semibold text-accent-ink sm:px-5 sm:text-body"
          >
            <span className="min-w-0 truncate">{EMAIL}</span>
            <ArrowUpRight aria-hidden="true" className="h-[18px] w-[18px] shrink-0" />
          </a>
          <div className="flex gap-2.5">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="fi-btn h-[52px] flex-1 rounded-2xl border border-border bg-bg font-medium hover:border-accent"
            >
              <Linkedin aria-hidden="true" className="h-[18px] w-[18px]" />
              {c.linkedin}
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="fi-btn h-[52px] flex-1 rounded-2xl border border-border bg-bg font-medium hover:border-accent"
            >
              <Github aria-hidden="true" className="h-[18px] w-[18px]" />
              {c.github}
            </a>
          </div>
        </div>
      </Reveal>

      {/* Formulario (EmailJS), debajo de la tarjeta */}
      <Reveal className="mt-5 grid gap-10 rounded-card border border-border p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        <div className="flex flex-col gap-2">
          <h3 className="text-h3">{c.formTitle}</h3>
          <p className="text-muted">{c.formSubtitle}</p>
        </div>

        <form
          id="contact-form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-5"
        >
          {/* Honeypot, fuera de pantalla y del orden de tabulación. */}
          <input
            type="text"
            autoComplete="off"
            tabIndex={-1}
            aria-hidden="true"
            className="absolute -left-[9999px] h-px w-px opacity-0"
            {...register("website")}
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-name" className={fieldLabel}>
                {c.namePlaceholder} <span aria-hidden="true">*</span>
                <span className="sr-only-fi"> ({c.required})</span>
              </label>
              <Input
                id="contact-name"
                autoComplete="name"
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "contact-name-err" : undefined}
                {...register("name")}
              />
              {errors.name && (
                <p id="contact-name-err" role="alert" className={fieldError}>
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="contact-email" className={fieldLabel}>
                {c.emailPlaceholder} <span aria-hidden="true">*</span>
                <span className="sr-only-fi"> ({c.required})</span>
              </label>
              <Input
                id="contact-email"
                type="email"
                autoComplete="email"
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "contact-email-err" : undefined}
                {...register("email")}
              />
              {errors.email && (
                <p id="contact-email-err" role="alert" className={fieldError}>
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contact-subject" className={fieldLabel}>
              {c.subjectPlaceholder}
            </label>
            <Input
              id="contact-subject"
              aria-invalid={!!errors.subject}
              aria-describedby={errors.subject ? "contact-subject-err" : undefined}
              {...register("subject")}
            />
            {errors.subject && (
              <p id="contact-subject-err" role="alert" className={fieldError}>
                {errors.subject.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contact-message" className={fieldLabel}>
              {c.messagePlaceholder} <span aria-hidden="true">*</span>
              <span className="sr-only-fi"> ({c.required})</span>
            </label>
            <Textarea
              id="contact-message"
              rows={5}
              aria-required="true"
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "contact-message-err" : undefined}
              className="resize-y"
              {...register("message")}
            />
            {errors.message && (
              <p id="contact-message-err" role="alert" className={fieldError}>
                {errors.message.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={loading}
            aria-busy={loading}
            className="w-full gap-2.5 sm:w-auto sm:self-start"
          >
            <Send aria-hidden="true" className="h-4 w-4" />
            {loading ? c.sending : c.sendButton}
          </Button>
        </form>
      </Reveal>
    </section>
  );
}
