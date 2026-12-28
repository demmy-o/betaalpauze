import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Kaart } from "@/components/ui/kaart"
import { Gegevensrij } from "./Gegevensrij"

const meta = {
  title: "Formulier/Gegevensrij",
  component: Gegevensrij,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Eén regel in een samenvatting: wat het is, de waarde, en eventueel een link om het aan te passen. " +
          "Gebruik hem in een `<dl>` in een Kaart, op het controlescherm voor het versturen en bij \"Wat we van je bewaren\". " +
          "Niet voor invoer: daar is Veld voor.",
      },
    },
  },
  args: { naam: "Rekening", children: "€ 248,50" },
  render: (args) => (
    <Kaart breed={false} className="max-w-form">
      <dl className="flex flex-col">
        <Gegevensrij {...args} />
        <Gegevensrij naam="Pauze">2 maanden, tot 28 februari 2027</Gegevensrij>
      </dl>
    </Kaart>
  ),
} satisfies Meta<typeof Gegevensrij>

export default meta
type Story = StoryObj<typeof meta>

export const Standaard: Story = {}
export const MetWijzig: Story = { args: { wijzig: "#", wijzigTekst: "Wijzig", wijzigLabel: "Wijzig: rekening" } }
