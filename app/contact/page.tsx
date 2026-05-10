import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageSquare, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          <div className="space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
              Get in touch
            </h1>
            <p className="text-xl text-neutral-600 leading-relaxed">
              Have questions about the platform? Want to collaborate or host a sponsored series? 
              Drop us a message and our team will get back to you within 24 hours.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-900 text-white">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">Email Us</h3>
                <p className="text-neutral-600">hello@cloudblog.platform</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-900 text-white">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">Live Chat</h3>
                <p className="text-neutral-600">Available Mon-Fri, 9am-6pm PT</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-900 text-white">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">Global HQ</h3>
                <p className="text-neutral-600">123 Cloud Gate Way, San Francisco, CA</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-neutral-700">First Name</label>
              <Input placeholder="John" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-neutral-700">Last Name</label>
              <Input placeholder="Doe" />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-neutral-700">Email</label>
            <Input type="email" placeholder="john@example.com" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-neutral-700">Subject</label>
            <Input placeholder="How can we help?" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-neutral-700">Message</label>
            <Textarea placeholder="Tell us more about your request..." className="min-h-[150px]" />
          </div>
          <Button className="w-full" size="lg">Send Message</Button>
        </div>
      </div>
    </div>
  );
}
