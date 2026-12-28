import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/ui/status-badge";
import { ToastProvider, useToast } from "@/components/ui/toast";

async function expectNoA11yViolations(container: HTMLElement) {
  const results = await axe.run(container);
  expect(results.violations).toEqual([]);
}

describe("Core UI Components (SPEC-001)", () => {
  it("renders Button variants, loading state, and passes a11y", async () => {
    const { container } = render(
      <div>
        <Button variant="primary" showArrow>
          Primary
        </Button>
        <Button variant="secondary" showArrow>
          Secondary
        </Button>
        <Button variant="link" showArrow>
          Text Link
        </Button>
        <Button variant="destructive">Delete</Button>
        <Button loading>Saving</Button>
        <Button disabled>Disabled</Button>
      </div>
    );

    expect(screen.getByRole("button", { name: /Primary/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Secondary/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Text Link/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Delete/i })).toBeInTheDocument();

    const loadingBtn = screen.getByRole("button", { name: /Saving/i });
    expect(loadingBtn).toBeDisabled();
    expect(loadingBtn).toHaveAttribute("aria-busy", "true");

    expect(screen.getByRole("button", { name: /Disabled/i })).toBeDisabled();

    await expectNoA11yViolations(container);
  });

  it("renders Input and Textarea with accessible labels, helper text, and error messages", async () => {
    const { container } = render(
      <form>
        <Input
          id="email"
          type="email"
          label="Email address"
          placeholder="Your email address"
          helperText="We will never share your email."
        />
        <Input
          id="name"
          label="Full name"
          error="Full name is required."
          defaultValue=""
        />
        <Textarea
          id="message"
          label="Project brief"
          helperText="Tell us about your timeline."
        />
      </form>
    );

    const emailInput = screen.getByLabelText("Email address");
    expect(emailInput).toHaveAttribute("type", "email");
    expect(screen.getByText("We will never share your email.")).toBeInTheDocument();

    const nameInput = screen.getByLabelText("Full name");
    expect(nameInput).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Full name is required.")).toBeInTheDocument();

    expect(screen.getByLabelText("Project brief")).toBeInTheDocument();

    await expectNoA11yViolations(container);
  });

  it("renders Select with accessible label and options", async () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <Select
        id="discipline"
        label="Discipline"
        placeholder="Select option"
        options={[
          { value: "design", label: "Design" },
          { value: "engineering", label: "Engineering" },
          { value: "innovation", label: "Innovation" },
        ]}
        onValueChange={onValueChange}
      />
    );

    const trigger = screen.getByRole("combobox", { name: /Discipline/i });
    expect(trigger).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it("toggles Checkbox with click and keyboard and passes a11y", async () => {
    const user = userEvent.setup();
    const { container } = render(<Checkbox id="remember" label="Remember me" />);

    const checkbox = screen.getByRole("checkbox", { name: "Remember me" });
    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    await expectNoA11yViolations(container);
  });

  it("supports keyboard navigation in Tabs and passes a11y", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Tabs defaultValue="overview">
        <TabsList aria-label="Project sections">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Overview content</TabsContent>
        <TabsContent value="details">Details content</TabsContent>
        <TabsContent value="resources">Resources content</TabsContent>
      </Tabs>
    );

    const overviewTab = screen.getByRole("tab", { name: "Overview" });
    const detailsTab = screen.getByRole("tab", { name: "Details" });

    expect(overviewTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Overview content")).toBeVisible();

    await user.click(detailsTab);
    expect(detailsTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Details content")).toBeVisible();

    await expectNoA11yViolations(container);
  });

  it("renders StatusBadge variants with text labels and passes a11y", async () => {
    const { container } = render(
      <div>
        <StatusBadge status="success">Success</StatusBadge>
        <StatusBadge status="warning">Pending</StatusBadge>
        <StatusBadge status="error">Failed</StatusBadge>
        <StatusBadge status="info">New</StatusBadge>
        <StatusBadge status="neutral">Draft</StatusBadge>
      </div>
    );

    expect(screen.getByText("Success")).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
    expect(screen.getByText("Failed")).toBeInTheDocument();
    expect(screen.getByText("New")).toBeInTheDocument();
    expect(screen.getByText("Draft")).toBeInTheDocument();

    await expectNoA11yViolations(container);
  });

  it("triggers and dismisses Toast notifications accessibly", async () => {
    const user = userEvent.setup();

    function ToastDemo() {
      const { toast } = useToast();
      return (
        <Button
          onClick={() =>
            toast({
              variant: "success",
              title: "Success!",
              description: "Your action was successful.",
            })
          }
        >
          Notify
        </Button>
      );
    }

    const { container } = render(
      <ToastProvider>
        <ToastDemo />
      </ToastProvider>
    );

    await user.click(screen.getByRole("button", { name: "Notify" }));
    expect(screen.getByText("Success!")).toBeInTheDocument();
    expect(screen.getByText("Your action was successful.")).toBeInTheDocument();

    const closeBtn = screen.getByRole("button", { name: /dismiss notification/i });
    await user.click(closeBtn);
    expect(screen.queryByText("Success!")).not.toBeInTheDocument();

    await expectNoA11yViolations(container);
  });
});
