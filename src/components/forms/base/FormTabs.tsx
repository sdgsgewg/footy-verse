"use client";

import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export interface FormTabItem {
  value: string;
  label: string;
  content: React.ReactNode;
}

interface FormTabsProps {
  tabs: readonly FormTabItem[];
  defaultTab?: string;
  className?: string;
}

const FormTabs = ({ tabs, defaultTab, className }: FormTabsProps) => {
  const [selectedTab, setSelectedTab] = useState<string>(
    defaultTab ?? tabs[0]?.value ?? "",
  );

  return (
    <Tabs
      value={selectedTab}
      onValueChange={(value) => {
        if (tabs.some((tab) => tab.value === value)) {
          setSelectedTab(value);
        }
      }}
      className={className}
    >
      <TabsList variant="line">
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value} className="cursor-pointer">
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {tabs.map((tab) => (
        <TabsContent
          key={tab.value}
          value={tab.value}
          forceMount
          className="data-[state=inactive]:hidden"
        >
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default FormTabs;
