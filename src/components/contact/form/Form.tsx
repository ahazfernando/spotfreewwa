"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Mail, Phone, Clock } from "lucide-react";
import Image from "next/image";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  service: z.string({ message: "Please select a service." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  phone: z.string().min(8, { message: "Please enter a valid phone number." }),
  inquiry: z
    .string()
    .min(10, { message: "Inquiry must be at least 10 characters." })
    .max(500, { message: "Inquiry must not exceed 500 characters." }),
});

const ContactForm = () => {
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      inquiry: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setFormStatus("sending");
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        setFormStatus("success");
        form.reset();
      } else {
        setFormStatus("error");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setFormStatus("error");
    }
  }

  return (
    <section className="bg-gradient-to-b from-blue-50/90 to-[#85d5de]/30 py-1 sm:pt-16">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl bg-white shadow-lg md:grid md:grid-cols-12">
          {/* Left Side: Contact Info */}
          <div className="relative bg-gradient-to-br from-[#053149] to-[#1c5973] p-8 text-white md:col-span-5 md:p-12 flex flex-col overflow-hidden">
            <Image
              src="/cleaners.png"
              alt="Professional cleaners"
              fill
              className="object-cover opacity-80"
            />
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <h2 className="pb-8 text-4xl font-bold sm:text-5xl">Talk to us.</h2>
              </div>
              <div className="mt-auto">
                <ul className="space-y-4">
                  <li className="flex items-center"><Phone className="mr-3 h-5 w-5" /><a href="tel:0404530907" className="hover:underline">0404 530 907</a></li>
                  <li className="flex items-center"><Mail className="mr-3 h-5 w-5" /><a href="mailto:spotfreeps@gmail.com" className="hover:underline">spotfreeps@gmail.com</a></li>
                </ul>
                <div className="mt-8">
                  <h3 className="text-xl font-semibold">Business Hours</h3>
                  <p className="mt-2 flex items-center"><Clock className="mr-3 h-5 w-5" />Available 24/7 for a Fast Response</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="p-8 md:col-span-7 md:p-12">
            <h3 className="text-2xl font-semibold text-gray-900">How can we help with your property?</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <FormField control={form.control} name="name" render={({ field }) => (<FormItem><FormLabel>Enter Name</FormLabel><FormControl><Input placeholder="Name" {...field} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name="service" render={({ field }) => (<FormItem><FormLabel>Service Required</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a Service" /></SelectTrigger></FormControl><SelectContent>
                    <SelectItem value="Commercial Cleaning">Commercial Cleaning </SelectItem>
                    <SelectItem value="Industrial Cleaning">Industrial Cleaning </SelectItem>
                    <SelectItem value="Specialized Cleaning">Specialized Cleaning </SelectItem>
                    <SelectItem value="Residential Cleaning">Residential Cleaning </SelectItem>
                    <SelectItem value="Other Inquiry">Other Inquiry</SelectItem>
                  </SelectContent></Select><FormMessage /></FormItem>)} />
                </div>
                <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Enter Email Address</FormLabel><FormControl><Input placeholder="Email" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="phone" render={({ field }) => (<FormItem><FormLabel>Enter Number</FormLabel><FormControl><Input placeholder="Phone Number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="inquiry" render={({ field }) => (<FormItem><FormLabel>Enter your Inquiry</FormLabel><FormControl><Textarea placeholder="Send us your message" className="min-h-[80px]" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <Button type="submit" className="w-full bg-[#053149] text-white hover:bg-gray-800 h-10" disabled={formStatus === 'sending'}>
                  {formStatus === 'sending' ? 'Sending...' : 'Make an Inquiry'}
                </Button>
                {formStatus === 'success' && <p className="text-center text-green-600">Message sent successfully!</p>}
                {formStatus === 'error' && <p className="text-center text-red-600">Something went wrong. Please try again.</p>}
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;