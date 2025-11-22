"use client";

import { CopilotSidebar } from "@copilotkit/react-ui";
import { Header } from "@/components/Header";
import { LaptopGrid } from "@/components/Laptop-grid";
import { useState } from "react";
import { Laptop } from "@/lib/types";

export default function CopilotKitPage() {
  const [cart, setCart] = useState<Laptop[]>([]);

  return (
    <div className="min-h-screen bg-background">
      <CopilotSidebar
        disableSystemMessage={true}
        clickOutsideToClose={false}
        labels={{
          title: "Shopping Assistant",
          initial: "👋 Hi! I'm your AI shopping assistant. How can I help you find the perfect laptop today?",
        }}
      >
        <Header cartItems={cart} />
        <main>
          <LaptopGrid cart={cart} setCart={setCart} />
        </main>
      </CopilotSidebar>
    </div>
  );
}