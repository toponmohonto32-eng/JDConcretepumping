"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2 } from "lucide-react";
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

const initialForm: FormData = {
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

export default function QuoteForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleChange = (
    field: keyof FormData,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to submit");

      toast({
        title: "Quote Request Sent!",
        description:
          "Thank you for your enquiry. We'll get back to you within 2 hours.",
      });
      setForm(initialForm);
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please try again or call us directly at 01708 123 456.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="quote" className="relative bg-jd-grey-lighter py-20 sm:py-28">
      {/* Pattern overlay */}
      <div className="concrete-pattern absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl">
            Get a Free Quote
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
          <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
            Fill in the form below and we&apos;ll get back to you within 2
            hours
          </p>
        </motion.div>

        {/* Form card */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="mx-auto mt-12 max-w-3xl rounded-2xl border border-jd-grey-light bg-white p-6 shadow-lg sm:p-8 md:p-10"
        >
          {/* Red left border accent */}
          <div className="absolute left-0 top-0 h-full w-1 rounded-l-2xl bg-jd-red md:relative md:top-auto md:left-auto md:h-1 md:w-full md:rounded-t-2xl md:rounded-bl-none" />

          <div className="grid gap-5 sm:grid-cols-2 md:gap-6">
            {/* Full Name */}
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                placeholder="John Smith"
                value={form.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                required
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="07xxx xxx xxx"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                required
              />
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location">Project Location</Label>
              <Input
                id="location"
                placeholder="e.g. Bromley, Kent"
                value={form.location}
                onChange={(e) => handleChange("location", e.target.value)}
                required
              />
            </div>

            {/* Service Required */}
            <div className="space-y-2">
              <Label htmlFor="service">Service Required</Label>
              <Select
                value={form.service}
                onValueChange={(val) => handleChange("service", val)}
                required
              >
                <SelectTrigger id="service" className="w-full">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="boom-pump">Boom Pump</SelectItem>
                  <SelectItem value="line-pump">Line Pump</SelectItem>
                  <SelectItem value="ground-slab">Ground Slab</SelectItem>
                  <SelectItem value="emergency">Emergency</SelectItem>
                  <SelectItem value="not-sure">Not Sure</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Project Type */}
            <div className="space-y-2">
              <Label htmlFor="projectType">Project Type</Label>
              <Select
                value={form.projectType}
                onValueChange={(val) => handleChange("projectType", val)}
                required
              >
                <SelectTrigger id="projectType" className="w-full">
                  <SelectValue placeholder="Select project type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="residential">Residential</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                  <SelectItem value="industrial">Industrial</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Volume */}
            <div className="space-y-2">
              <Label htmlFor="volume">Approximate Volume</Label>
              <Select
                value={form.volume}
                onValueChange={(val) => handleChange("volume", val)}
                required
              >
                <SelectTrigger id="volume" className="w-full">
                  <SelectValue placeholder="Select volume" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="under-10">Under 10m³</SelectItem>
                  <SelectItem value="10-25">10-25m³</SelectItem>
                  <SelectItem value="25-50">25-50m³</SelectItem>
                  <SelectItem value="50-100">50-100m³</SelectItem>
                  <SelectItem value="100+">100m³+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Preferred Date */}
            <div className="space-y-2">
              <Label htmlFor="date">Preferred Date</Label>
              <Input
                id="date"
                type="date"
                value={form.date}
                onChange={(e) => handleChange("date", e.target.value)}
              />
            </div>

            {/* Additional Details - full width */}
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="details">Additional Details</Label>
              <Textarea
                id="details"
                placeholder="Tell us more about your project..."
                rows={4}
                value={form.details}
                onChange={(e) => handleChange("details", e.target.value)}
                className="min-h-[100px]"
              />
            </div>
          </div>

          {/* Submit button */}
          <Button
            type="submit"
            disabled={loading}
            className="mt-8 h-12 w-full rounded-lg bg-jd-red text-base font-semibold text-white shadow-lg shadow-jd-red/20 transition-all hover:bg-jd-red-dark hover:shadow-xl"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 size-5 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                Request Free Quote
                <Send className="ml-2 size-4" />
              </>
            )}
          </Button>
        </motion.form>
      </div>
    </section>
  );
}
