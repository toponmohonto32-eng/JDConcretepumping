"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  Send,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNavStore } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  service: string;
  projectType: string;
  volume: string;
  date: string;
  details: string;
}

const initialFormData: FormData = {
  fullName: "",
  phone: "",
  email: "",
  location: "",
  service: "",
  projectType: "",
  volume: "",
  date: "",
  details: "",
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function ContactPage() {
  const navigate = useNavStore((s) => s.navigate);
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        let errorMessage = "Please try again or call us directly at (626) 926-7987.";
        try {
          const errorData = await res.json();
          if (errorData.error) {
            errorMessage = errorData.error;
          }
        } catch {
          // response body wasn't JSON
        }
        toast({
          title: res.status === 429 ? "Rate Limited" : "Submission Failed",
          description: errorMessage,
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Estimate Request Sent!",
        description:
          "We'll get back to you within 1 hour during business hours.",
      });

      setFormData(initialFormData);
    } catch {
      toast({
        title: "Network Error",
        description:
          "Please check your connection and try again, or call us at (626) 926-7987.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative flex min-h-[420px] items-center justify-center overflow-hidden bg-jd-black sm:min-h-[480px]">
        <img
          src="https://images.unsplash.com/photo-1685464196387-854858ce0f4f?w=1920&q=80"
          alt="Concrete construction site"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="concrete-pattern absolute inset-0" />
        <div className="hero-gradient absolute inset-0" />
        <div className="absolute -right-20 top-1/4 h-[400px] w-[400px] rounded-full bg-jd-red/10 blur-[120px]" />
        <div className="absolute -left-32 bottom-1/3 h-[350px] w-[350px] rounded-full bg-jd-red/8 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 sm:py-28 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Get In <span className="text-red-gradient">Touch</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70 sm:text-xl"
          >
            We&apos;d love to hear about your project
          </motion.p>
        </div>
      </section>

      {/* ===== CONTACT INFO CARDS ===== */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {/* Phone */}
            <motion.div
              variants={itemVariants}
              className="rounded-xl border border-jd-grey-light bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-jd-red/10">
                <Phone className="size-6 text-jd-red" />
              </div>
              <h3 className="text-base font-bold text-jd-black">Phone</h3>
              <a
                href="tel:+16269267987"
                className="mt-2 block text-lg font-semibold text-jd-red transition-colors hover:underline"
              >
                (626) 926-7987
              </a>
              <p className="mt-1 text-sm text-jd-grey">
                Call or text anytime
              </p>
            </motion.div>

            {/* Email */}
            <motion.div
              variants={itemVariants}
              className="rounded-xl border border-jd-grey-light bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-jd-red/10">
                <Mail className="size-6 text-jd-red" />
              </div>
              <h3 className="text-base font-bold text-jd-black">Email</h3>
              <a
                href="mailto:info@jdconcretepumping.com"
                className="mt-2 block text-base font-semibold text-jd-red transition-colors hover:underline sm:text-lg"
              >
                info@jdconcretepumping.com
              </a>
              <p className="mt-1 text-sm text-jd-grey">
                We reply within 1 hour
              </p>
            </motion.div>

            {/* Address */}
            <motion.div
              variants={itemVariants}
              className="rounded-xl border border-jd-grey-light bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-jd-red/10">
                <MapPin className="size-6 text-jd-red" />
              </div>
              <h3 className="text-base font-bold text-jd-black">Address</h3>
              <p className="mt-2 text-sm font-medium text-jd-black sm:text-base">
                1240 E. Orangethorpe Ave, Unit C
                <br />
                Fullerton, CA 92831
              </p>
            </motion.div>

            {/* Hours */}
            <motion.div
              variants={itemVariants}
              className="rounded-xl border border-jd-grey-light bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-jd-red/10">
                <Clock className="size-6 text-jd-red" />
              </div>
              <h3 className="text-base font-bold text-jd-black">Hours</h3>
              <div className="mt-2 space-y-0.5 text-sm text-jd-grey">
                <p>
                  <span className="font-medium text-jd-black">Mon – Fri</span>{" "}
                  7am – 6pm
                </p>
                <p>
                  <span className="font-medium text-jd-black">Sat</span> 8am –
                  3pm
                </p>
                <p>
                  <span className="font-medium text-jd-black">Sun</span>{" "}
                  Emergency Only
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== QUOTE FORM ===== */}
      <section id="quote-form" className="bg-jd-grey-lighter py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-10 text-center sm:mb-12"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl">
              Request a Free Estimate
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
            <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
              Fill out the form below and we&apos;ll get back to you within 1
              hour during business hours.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl bg-white shadow-lg">
              {/* Red left accent bar */}
              <div className="absolute left-0 top-0 h-full w-1 rounded-l-2xl bg-jd-red" />

              <form
                onSubmit={handleSubmit}
                className="p-6 sm:p-8 md:p-10"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <Label htmlFor="fullName">
                      Full Name <span className="text-jd-red">*</span>
                    </Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      placeholder="John Smith"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-2">
                    <Label htmlFor="phone">
                      Phone Number <span className="text-jd-red">*</span>
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="(555) 123-4567"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email">
                      Email <span className="text-jd-red">*</span>
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      required
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Project Location */}
                  <div className="space-y-2">
                    <Label htmlFor="location">
                      Project Location <span className="text-jd-red">*</span>
                    </Label>
                    <Input
                      id="location"
                      name="location"
                      placeholder="e.g. Anaheim, CA"
                      required
                      value={formData.location}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Service Required */}
                  <div className="space-y-2">
                    <Label>Service Required</Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, service: value }))
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="boom-pump">Boom Pump</SelectItem>
                        <SelectItem value="line-pump">Line Pump</SelectItem>
                        <SelectItem value="foundation">Foundation</SelectItem>
                        <SelectItem value="driveway">Driveway</SelectItem>
                        <SelectItem value="patio-pool-deck">
                          Patio / Pool Deck
                        </SelectItem>
                        <SelectItem value="retaining-wall">
                          Retaining Wall
                        </SelectItem>
                        <SelectItem value="emergency">Emergency</SelectItem>
                        <SelectItem value="not-sure">Not Sure</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Project Type */}
                  <div className="space-y-2">
                    <Label>Project Type</Label>
                    <Select
                      value={formData.projectType}
                      onValueChange={(value) =>
                        setFormData((prev) => ({
                          ...prev,
                          projectType: value,
                        }))
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select project type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new-construction">
                          New Construction
                        </SelectItem>
                        <SelectItem value="renovation">Renovation</SelectItem>
                        <SelectItem value="repair">Repair</SelectItem>
                        <SelectItem value="addition-adu">
                          Addition / ADU
                        </SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Approximate Volume */}
                  <div className="space-y-2">
                    <Label>Approximate Volume</Label>
                    <Select
                      value={formData.volume}
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, volume: value }))
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select volume" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-5">Under 5 yds</SelectItem>
                        <SelectItem value="5-10">5 – 10 yds</SelectItem>
                        <SelectItem value="10-25">10 – 25 yds</SelectItem>
                        <SelectItem value="25-50">25 – 50 yds</SelectItem>
                        <SelectItem value="50-100">50 – 100 yds</SelectItem>
                        <SelectItem value="100-plus">100+ yds</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Preferred Date */}
                  <div className="space-y-2">
                    <Label htmlFor="date">Preferred Date</Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Additional Details */}
                <div className="mt-6 space-y-2">
                  <Label htmlFor="details">Additional Details</Label>
                  <Textarea
                    id="details"
                    name="details"
                    placeholder="Tell us about your project — scope, access constraints, timeline, etc."
                    rows={5}
                    value={formData.details}
                    onChange={handleChange}
                  />
                </div>

                {/* Submit */}
                <div className="mt-8">
                  <Button
                    type="submit"
                    disabled={isLoading}
                    size="lg"
                    className="h-14 w-full rounded-lg bg-jd-red px-8 text-base font-semibold text-white shadow-lg shadow-jd-red/25 transition-all hover:bg-jd-red-dark hover:shadow-xl sm:w-auto sm:text-lg"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 size-5 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 size-5" />
                        Submit Estimate Request
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== MAP SECTION ===== */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-jd-red/10">
              <MapPin className="size-7 text-jd-red" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl">
              Find Us in Fullerton, CA
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
            <p className="mx-auto mt-4 max-w-xl text-base text-jd-grey sm:text-lg">
              1240 E. Orangethorpe Ave, Unit C, Fullerton, CA 92831
            </p>
          </motion.div>

          {/* Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-10 overflow-hidden rounded-2xl border border-jd-grey-light"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3306.5!2d-117.9836!3d33.8713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dcd5d0871f5c23%3A0x1234567890abcdef!2s1240+E+Orangethorpe+Ave%2C+Fullerton%2C+CA+92831!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-2xl"
              title="JD Concrete Pumping Location"
            />
          </motion.div>

          <div className="mt-8 text-center">
            <Button
              asChild
              variant="outline"
              className="border-jd-red text-jd-red hover:bg-jd-red hover:text-white"
            >
              <a
                href="https://maps.google.com/?q=92831"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="mr-2 size-4" />
                View on Google Maps
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* ===== CTA — Prefer to Talk? ===== */}
      <section className="relative overflow-hidden bg-jd-black py-20 sm:py-24">
        <img
          src="https://images.unsplash.com/photo-1728333689594-9aaaf19dde10?w=1920&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center opacity-10"
        />
        <div className="absolute left-0 top-0 h-1 w-full bg-jd-red" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Prefer to Talk? Call Us Now!
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/60 sm:text-lg">
              Our team is standing by to answer your questions and help you plan
              your concrete pumping project.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                asChild
                className="h-14 w-full rounded-lg bg-jd-red px-8 text-base font-semibold text-white shadow-lg shadow-jd-red/25 hover:bg-jd-red-dark sm:w-auto sm:text-lg"
              >
                <a href="tel:+16269267987">
                  <Phone className="mr-2 size-5" />
                  Call (626) 926-7987
                </a>
              </Button>
              <Button
                size="lg"
                onClick={() => document.getElementById("quote-form")?.scrollIntoView({ behavior: "smooth" })}
                variant="outline"
                className="h-14 w-full rounded-lg border-white/30 bg-transparent px-8 text-base font-semibold text-white hover:border-white/50 hover:bg-white/10 sm:w-auto sm:text-lg"
              >
                Request an Estimate
                <Send className="ml-2 size-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
