import Heading from "./Heading";

const testimonials = [
  {
    name: "Ananya Roy",
    role: "Visharad, New Delhi",
    text: "Tamasha Bhawan transformed my understanding of swara and raga dynamics. The personalized feedback on my riyaz and the structured Gandharva syllabus guided me to distinction in my examinations.",
  },
  {
    name: "Rohan V. Sharma",
    role: "UGC NET Music, Mumbai",
    text: "The conceptual depth in Sangeet Ratnakar, Gharana genealogies, and ancient treatises provided here is unparalleled. The live quizzes made exam revision sharp and engaging.",
  },
  {
    name: "Meera Krishnan",
    role: "Vocalist, Bengaluru",
    text: "The voice culture and bhava expression techniques unlocked an entirely new dimension in my Thumri and Ghazal phrasing. Every lesson is an intimate musical journey.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section bg-panel">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <Heading hindi="शागिर्द" className="lg:col-span-4">From our students</Heading>
        <div className="space-y-12 lg:col-span-8">
          {testimonials.map(({ name, role, text }) => (
            <figure key={name} className="rise">
              <blockquote className="t-lead max-w-[62ch]">“{text}”</blockquote>
              <figcaption className="mt-3"><strong className="font-semibold">{name}</strong>, {role}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
