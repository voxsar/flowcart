"use client";
import React, { useEffect, useState } from "react";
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
import { FormSchemaType } from "@/types";
import { submitFormAction } from "@/actions/form-actions";

function ContactForm() {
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
          "Form submitted successfully!. We will get back to you soon."
        );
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
                <FormLabel>Name *</FormLabel>
                <FormControl>
                  <Input
                    className="border-gray-50/20"
                    {...field}
                    placeholder="Your full name"
                    disabled={form.formState.isSubmitting}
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
                <FormLabel>Email *</FormLabel>
                <FormControl>
                  <Input
                    className="border-gray-50/20"
                    {...field}
                    type="email"
                    disabled={form.formState.isSubmitting}
                    placeholder="your@email.com"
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
              <FormLabel>Company / Store URL *</FormLabel>
              <FormControl>
                <Input
                  className="border-gray-50/20"
                  {...field}
                  placeholder="https://yourstore.com"
                  disabled={form.formState.isSubmitting}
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
              <FormLabel>Migration Needs *</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger
                    className="border-gray-50/20 w-full"
                    disabled={form.formState.isSubmitting}
                  >
                    <SelectValue
                      className="border-gray-50/20"
                      placeholder="Select your migration needs"
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem className="border-gray-50/20" value="customers">
                      Customers
                    </SelectItem>
                    <SelectItem className="border-gray-50/20" value="orders">
                      Orders
                    </SelectItem>
                    <SelectItem className="border-gray-50/20" value="products">
                      Products
                    </SelectItem>
                    <SelectItem
                      className="border-gray-50/20"
                      value="full-store"
                    >
                      Full Store
                    </SelectItem>
                    <SelectItem
                      className="border-gray-50/20"
                      value="enterprise"
                    >
                      I require an Enterprise Solution
                    </SelectItem>
                    <SelectItem className="border-gray-50/20" value="other">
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
              <FormLabel>Message / Notes*</FormLabel>
              <FormControl>
                <Textarea
                  className="border-gray-50/20"
                  {...field}
                  placeholder="Tell us about your specific migration requirements..."
                  rows={6}
                  maxLength={700}
                  disabled={form.formState.isSubmitting}
                  minLength={10}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {success && (
          <p className="text-green-500 text-sm text-center bg-green-500/10 px-3 py-3 rounded-md font-semibold  border border-green-500">
            {success}
          </p>
        )}
        {error && (
          <p className="text-red-500 text-sm text-center bg-red-500/10 px-3 py-3 rounded-md font-semibold  border border-red-500">
            {error}
          </p>
        )}

        <Button
          type="submit"
          className="w-full"
          size="lg"
          disabled={form.formState.isSubmitting}
        >
          Send Message
        </Button>
      </form>
    </Form>
  );
}

export default ContactForm;
