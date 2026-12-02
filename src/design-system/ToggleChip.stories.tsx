import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { ToggleChip } from "./ToggleChip";

const meta = {
  title: "Navigation/ToggleChip",
  component: ToggleChip,
  args: {
    pressed: true,
    label: "Mic",
  },
} satisfies Meta<typeof ToggleChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sources: Story = {
  render: () => {
    const [mic, setMic] = useState(true);
    const [sys, setSys] = useState(false);
    return (
      <div style={{ display: "flex", gap: 8, width: 280 }}>
        <ToggleChip
          pressed={mic}
          onChange={setMic}
          label="Mic"
          icon={mic ? <Mic size={16} /> : <MicOff size={16} />}
        />
        <ToggleChip
          pressed={sys}
          onChange={setSys}
          label="System"
          icon={sys ? <Volume2 size={16} /> : <VolumeX size={16} />}
        />
      </div>
    );
  },
};

export const Disabled: Story = {
  args: { pressed: true, disabled: true, label: "Mic" },
};
