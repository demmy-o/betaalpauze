import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Statuslabel } from "./statuslabel"

const meta = {
  title: "Basis/Statuslabel",
  component: Statuslabel,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Een klein label dat de stand van een voorstel zegt, bovenaan Mijn plan. De tekst zegt altijd wat er aan de hand is. " +
          "De kleur is alleen een steuntje. Gebruik het niet voor een melding met uitleg: daar is een kaart of Foutmelding voor. " +
          "Maximaal één statuslabel per kaart of pagina.",
      },
    },
  },
  args: { children: "Wacht op antwoord" },
} satisfies Meta<typeof Statuslabel>

export default meta
type Story = StoryObj<typeof meta>

export const Neutraal: Story = {}
export const Succes: Story = { args: { soort: "succes", children: "Akkoord" } }
export const LetOp: Story = { args: { soort: "letop", children: "Niet akkoord" } }
