type PageIntroProps = {
  eyebrow: string;
  title: string;
  lead: string;
};

export default function PageIntro({ eyebrow, title, lead }: PageIntroProps) {
  return (
    <section className="page-shell pt-32 sm:pt-36">
      <div className="max-w-3xl">
        <p className="micro-label">{eyebrow}</p>
        <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight text-ivory sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 text-base leading-8 text-ivory/70 sm:text-lg">{lead}</p>
      </div>
    </section>
  );
}
