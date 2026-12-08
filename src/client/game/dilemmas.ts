/**
 * The seven daily dilemmas, ported verbatim from `Petty Court.html`.
 * Index order matters: the day-offset rotation reads this array by index.
 */
export const DIL: readonly (readonly [title: string, body: string])[] = [
  [
    "The 3 a.m. leftovers",
    "My roommate cooked a big pasta dinner and said the leftovers were for his lunch. At 3 a.m. I got hungry and ate half of it, then left a sticky note saying 'sorry, you snooze you lose.' He is furious.",
  ],
  [
    "The group chat mute",
    "My friend group of five has a chat that pings nonstop about a show I don't watch. I muted it for a month without telling anyone. Now they say I missed my best friend's job announcement and feel ignored.",
  ],
  [
    "The wedding plus-one",
    "My cousin told me no plus-ones at her wedding to keep costs down. I told her I'd skip it then, since my partner of four years would be home alone. She says I'm making her day about me.",
  ],
  [
    "The thermostat treaty",
    "I live with my sister. She keeps the flat at 28°C. I secretly put a lock cover on the thermostat set to 22°C. She is sweating and calls it a betrayal; I call it saving the electricity bill.",
  ],
  [
    "The borrowed charger",
    "A coworker borrowed my laptop charger and returned it frayed. I asked him to pay for a new one (₹2,500). He says it was already old. I told the whole team he is cheap. Did I go too far?",
  ],
  [
    "The birthday cake",
    "I ate the last slice of my own birthday cake that my mom baked, before the guests arrived. Mom says I was supposed to wait so everyone could have a piece. Nobody told me that rule.",
  ],
  [
    "The shared Wi-Fi",
    "My neighbour has been using my Wi-Fi for months. Instead of changing the password, I renamed the network 'Pay Rent Here' and added a ₹300 UPI QR code in the name. He is offended.",
  ],
] as const;
