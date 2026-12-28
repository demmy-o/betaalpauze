import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Voortgangsbalk } from "./voortgangsbalk"

const meta = {
  title: "Basis/Voortgangsbalk",
  component: Voortgangsbalk,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Laat zien hoeveel er al gedaan is, zoals het bedrag dat je al betaald hebt op Mijn plan. " +
          "De tekst eronder zegt hetzelfde in woorden, met exacte bedragen. " +
          "Gebruik hem niet voor de stappen van de aanvraag: die voortgang zit in de lijn van de Kopbalk.",
      },
    },
  },
  args: { deel: 1 / 3, label: "€ 82,83 van € 248,50 betaald" },
  render: (args) => (
    <div className="max-w-form">
      <Voortgangsbalk {...args} />
    </div>
  ),
} satisfies Meta<typeof Voortgangsbalk>

export default meta
type Story = StoryObj<typeof meta>

export const Bezig: Story = {}
export const NogNiets: Story = { args: { deel: 0, label: "€ 0,00 van € 248,50 betaald" } }
export const Klaar: Story = { args: { deel: 1, label: "€ 248,50 van € 248,50 betaald" } }
