"use client";

import { NodeEditor } from "@/components/NodeEditor";
import { ReactFlowProvider } from "@xyflow/react";

export default function Home() {
  return (
    <main className="h-screen w-full">
      <ReactFlowProvider>
        <NodeEditor />
      </ReactFlowProvider>
    </main>
  );
}
