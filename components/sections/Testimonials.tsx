"use client"

import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee"

const testimonials = [
  {
    author: {
      name: "DRAKHILA S",
    },
    text: "Absolutely loved my haircut experience here! The staff were so friendly and professional, and they really understood exactly what I wanted. The service was smooth, relaxing, and the result was perfect. Highly recommend this parlour for anyone looking for a fresh new look! 💇♀️✨",
  },
  {
    author: {
      name: "KAVYA B KRISHNAN",
    },
    text: "I had a truly wonderful experience at this salon. The staff are very polite, patient, and professional, and they take the time to understand exactly what you are looking for before starting the service.",
  },
  {
    author: {
      name: "Mobasshir Hasan",
    },
    text: "Ali bhai was great at his job. Got a good service. Overall recommended.",
  },
  {
    author: {
      name: "Adheena P",
    },
    text: "The staffs are so friendly especially gousiya 💗 . They did a great job on my hair. Make sure to try them out.",
  },
  {
    author: {
      name: "Ameena fathima",
    },
    text: "Had such a great experience! Everyone was super kind and made me feel comfortable. My hair colour turned out even better than I imagined. Thank you for making me feel beautiful!",
  },
  {
    author: {
      name: "Yashly Yesudas",
    },
    text: "Had the most wonderful self-care day today at Like Me ! From the moment I entered, the entire staff made me feel relaxed and taken care of. Everyone was warm, friendly, and so professional.",
  },
  {
    author: {
      name: "Shyamprasad M V",
    },
    text: "I’ve had a great experience with this shop and the hospitality of the staff. I’ve been a regular customer for the past four months, and every visit has been excellent.",
  },
  {
    author: {
      name: "Krishna",
    },
    text: "I had a really good experience at Like Me Beauty Salon. The hot oil hair massage was very relaxing, and the hair colour done by Niba Ghoshiya came out beautifully.",
  }
]

export default function Testimonials() {
  return (
    <TestimonialsSection
      title="What Our Clients Say"
      description="Join thousands of happy customers who trust Like Me Salon with their beauty needs."
      testimonials={testimonials}
    />
  )
}
