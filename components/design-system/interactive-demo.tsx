"use client";

import * as React from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/ui/status-badge";
import { ToastProvider, useToast } from "@/components/ui/toast";

function ComponentPlaygroundInner() {
  const { toast } = useToast();
  const [remember, setRemember] = React.useState(true);

  return (
    <div className="flex flex-col gap-6 rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] p-6 shadow-[var(--elevation-1)]">
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="primary" showArrow>
          Primary
        </Button>
        <Button variant="secondary" showArrow>
          Secondary
        </Button>
        <Button variant="link" showArrow>
          Text Link
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast({
              variant: "success",
              title: "Success!",
              description: "Your action was successful.",
            })
          }
        >
          Trigger Toast
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Input
          id="demo-email"
          type="email"
          label="Email address"
          placeholder="Your email address"
          leadingIcon={<Mail className="h-4 w-4" />}
        />
        <Select
          id="demo-select"
          label="Discipline"
          placeholder="Select option"
          options={[
            { value: "design", label: "Design" },
            { value: "engineering", label: "Engineering" },
            { value: "innovation", label: "Innovation" },
          ]}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Tabs defaultValue="overview" className="w-full md:w-auto">
          <TabsList aria-label="Component tabs demo">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="text-small text-[var(--color-text-secondary)]">
            Accessible tab panel content for Overview.
          </TabsContent>
          <TabsContent value="details" className="text-small text-[var(--color-text-secondary)]">
            Accessible tab panel content for Details.
          </TabsContent>
          <TabsContent value="resources" className="text-small text-[var(--color-text-secondary)]">
            Accessible tab panel content for Resources.
          </TabsContent>
        </Tabs>

        <div className="flex flex-wrap items-center gap-4">
          <Checkbox
            id="demo-remember"
            label="Remember me"
            checked={remember}
            onCheckedChange={(checked) => setRemember(Boolean(checked))}
          />
          <StatusBadge status="success">Success</StatusBadge>
        </div>
      </div>
    </div>
  );
}

export function InteractiveDemo() {
  return (
    <ToastProvider>
      <ComponentPlaygroundInner />
    </ToastProvider>
  );
}
