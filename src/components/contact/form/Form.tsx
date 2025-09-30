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

  // This function is called when the user submits a valid form
  async function onSubmit(values: z.infer<typeof formSchema>) {
    setFormStatus("sending");
    try {
      // It sends the form data to our back-end API route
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
    <section className="bg-gradient-to-b from-slate-50 to-[#85d5de]/30 py-8 sm:pt-16">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl bg-white shadow-lg md:grid md:grid-cols-2">
          {/* Left Side: Contact Info */}
          <div className="bg-gradient-to-br from-[#053149] to-[#1c5973] p-8 text-white md:p-12">
            <h2 className="pb-20 text-4xl font-bold sm:pb-100 sm:text-5xl">Talk to us.</h2>
            <ul className="mt-8 space-y-4">
              <li className="flex items-center"><Phone className="mr-3 h-5 w-5" /><a href="tel:+61400951238" className="hover:underline">+61 400 951 238</a></li>
              <li className="flex items-center"><Mail className="mr-3 h-5 w-5" /><a href="mailto:christiansomerville1999@gmail.com" className="hover:underline">christiansomerville1999@gmail.com</a></li>
            </ul>
            <div className="mt-12">
              <h3 className="text-xl font-semibold">Business Hours</h3>
              <p className="mt-2 flex items-center"><Clock className="mr-3 h-5 w-5" />Monday - Friday : 8:30AM – 3:00PM</p>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="p-8 md:p-12 sm:my-20">
            <h3 className="text-2xl font-semibold text-gray-900">How can we help with your property?</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <FormField control={form.control} name="name" render={({ field }) => (<FormItem><FormLabel>Enter Name</FormLabel><FormControl><Input placeholder="Name" {...field} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name="service" render={({ field }) => (<FormItem><FormLabel>Service Required</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a Service" /></SelectTrigger></FormControl><SelectContent><SelectItem value="Garden Maintenance">Garden Maintenance</SelectItem><SelectItem value="Painting">Painting</SelectItem><SelectItem value="Fence & Post Repairs">Fence & Post Repairs</SelectItem><SelectItem value="Deck Work">Deck Work</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                </div>
                <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Enter Email Address</FormLabel><FormControl><Input placeholder="Email" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="phone" render={({ field }) => (<FormItem><FormLabel>Enter Number</FormLabel><FormControl><Input placeholder="Phone Number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="inquiry" render={({ field }) => (<FormItem><FormLabel>Enter your Inquiry</FormLabel><FormControl><Textarea placeholder="Send us your message" className="min-h-[120px]" {...field} /></FormControl><FormMessage /></FormItem>)} />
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
