"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Button } from "../ui/button";

import { FormSchema } from "@/schemas/schema";
import type { FormSchemaType } from "@/types";
import { submitFormAction } from "@/actions/form-actions";

export default function ContactForm() {
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const form = useForm<FormSchemaType>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      migrationNeeds: "full-store",
      message: "",
    },
  });

  const onSubmit = async (values: FormSchemaType) => {
    try {
      setSuccess("");
      setError("");
      const res = await submitFormAction(values);
      if (res.success) {
        setSuccess(
          "Form submitted successfully! We will get back to you soon."
        );
        form.reset();
      } else {
        setError("Failed to submit. Please try again.");
      }
    } catch (error) {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <Form {...form}>
      <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-200 text-base">
                  Name *
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Your full name"
                    disabled={form.formState.isSubmitting}
                    className="border-gray-600 bg-gray-700/50 text-gray-100 placeholder:text-gray-400"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-200 text-base">
                  Email *
                </FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    disabled={form.formState.isSubmitting}
                    className="border-gray-600 bg-gray-700/50 text-gray-100 placeholder:text-gray-400"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="company"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-200 text-base">
                Company / Store URL *
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="https://yourstore.com"
                  disabled={form.formState.isSubmitting}
                  className="border-gray-600 bg-gray-700/50 text-gray-100 placeholder:text-gray-400"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="migrationNeeds"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-200 text-base">
                Migration Needs *
              </FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger
                    className="border-gray-600 bg-gray-700/50 text-gray-100 w-full"
                    disabled={form.formState.isSubmitting}
                  >
                    <SelectValue placeholder="Select your migration needs" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    <SelectItem
                      className="text-gray-100 focus:bg-gray-700"
                      value="customers"
                    >
                      Customers
                    </SelectItem>
                    <SelectItem
                      className="text-gray-100 focus:bg-gray-700"
                      value="orders"
                    >
                      Orders
                    </SelectItem>
                    <SelectItem
                      className="text-gray-100 focus:bg-gray-700"
                      value="products"
                    >
                      Products
                    </SelectItem>
                    <SelectItem
                      className="text-gray-100 focus:bg-gray-700"
                      value="full-store"
                    >
                      Full Store
                    </SelectItem>
                    <SelectItem
                      className="text-gray-100 focus:bg-gray-700"
                      value="enterprise"
                    >
                      I require an Enterprise Solution
                    </SelectItem>
                    <SelectItem
                      className="text-gray-100 focus:bg-gray-700"
                      value="other"
                    >
                      Other
                    </SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-200 text-base">
                Message / Notes *
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell us about your specific migration requirements..."
                  rows={6}
                  maxLength={700}
                  minLength={10}
                  disabled={form.formState.isSubmitting}
                  className="border-gray-600 bg-gray-700/50 text-gray-100 placeholder:text-gray-400 text-base"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {success && (
          <p className="text-green-400 text-sm text-center bg-green-500/10 px-3 py-3 rounded-md font-semibold border border-green-500/30">
            {success}
          </p>
        )}
        {error && (
          <p className="text-red-400 text-sm text-center bg-red-500/10 px-3 py-3 rounded-md font-semibold border border-red-500/30">
            {error}
          </p>
        )}

        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
          size="lg"
          disabled={form.formState.isSubmitting}
        >
          Send Message
        </Button>
      </form>
    </Form>
  );
}
