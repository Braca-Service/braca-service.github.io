// A real sequence (call, come by, done), so an ordered list.
const Steps = ({ heading, steps }: { heading: string; steps: { title: string; text: string }[] }) => (
  <section className="py-14 sm:py-20">
    <div className="wrap">
      <h2 className="h-section">{heading}</h2>
      <ol className="mt-7 grid gap-x-12 gap-y-7 md:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.title}>
            <h3 className="h-item">
              {i + 1}. {step.title}
            </h3>
            <p className="mt-1.5">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Steps;
