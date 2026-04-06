import React from "react";

function VerticalTimeline({ title, steps, theme }) {
  // ppdbTimeline:
  // title: "Tahapan PPDB"
  // layout: vertical   # vertical | horizontal | steps | cards | minimal
  // steps:
  //   - date: "1 – 15 Juni 2025"
  //     title: "Pendaftaran Online"
  //     description: "Calon siswa mengisi formulir pendaftaran secara online."
  //   - date: "18 – 20 Juni 2025"
  //     title: "Verifikasi Berkas"
  //     description: "Panitia memverifikasi data dan berkas pendaftaran."
  //   - date: "25 Juni 2025"
  //     title: "Pengumuman Hasil"
  //     description: "Hasil seleksi diumumkan melalui website resmi."
  //   - date: "27 – 30 Juni 2025"
  //     title: "Daftar Ulang"
  //     description: "Peserta yang diterima melakukan daftar ulang di sekolah."

  return (
    <section className="py-16">
      <div className="max-w-5xl mx-auto px-6">
        {/* Title */}
        {title && (
          <h3
            className="text-2xl font-bold mb-10 text-center"
            style={{
              color: theme.colors.primary,
              fontFamily: theme.font.heading,
            }}
          >
            {title}
          </h3>
        )}

        {/* Timeline */}
        <div className="relative border-l-2 pl-6">
          {steps.map((step, index) => (
            <div key={index} className="mb-10 relative">
              {/* Dot */}
              <span
                className="absolute -left-[11px] top-1 w-5 h-5 rounded-full"
                style={{ backgroundColor: theme.colors.primary }}
              />

              {/* Content */}
              <div
                className="p-6 rounded-xl shadow"
                style={{ backgroundColor: theme.colors.bg }}
              >
                <p
                  className="text-sm mb-1 font-semibold"
                  style={{ color: theme.colors.primary }}
                >
                  {step.date}
                </p>

                <h4
                  className="text-lg font-bold mb-2"
                  style={{ color: theme.colors.text }}
                >
                  {step.title}
                </h4>

                <p
                  className="text-sm"
                  style={{ color: theme.colors.text }}
                >
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function HorizontalTimeline({ title, steps, theme }) {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        {title && <h3 className="text-center text-2xl font-bold mb-12">{title}</h3>}

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="p-6 rounded-xl shadow text-center"
              style={{ backgroundColor: theme.colors.bg }}>
              <p className="text-sm font-semibold mb-2"
                style={{ color: theme.colors.primary }}>
                {step.date}
              </p>
              <h4 className="font-bold mb-2">{step.title}</h4>
              <p className="text-sm opacity-80">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function StepsTimeline({ title, steps, theme }) {
  return (
    <section className="py-16">
      <div className="max-w-5xl mx-auto px-6">
        {title && <h3 className="text-center text-2xl font-bold mb-12">{title}</h3>}

        <div className="space-y-6">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-6 items-start">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white"
                style={{ backgroundColor: theme.colors.primary }}
              >
                {i + 1}
              </div>
              <div>
                <h4 className="font-bold">{step.title}</h4>
                <p className="text-sm opacity-70">{step.date}</p>
                <p className="mt-1 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function CardsTimeline({ title, steps, theme }) {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        {title && <h3 className="text-2xl font-bold mb-10">{title}</h3>}

        <div className="grid md:grid-cols-2 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="p-6 rounded-xl shadow"
              style={{ backgroundColor: theme.colors.bg }}>
              <span className="text-sm font-semibold"
                style={{ color: theme.colors.primary }}>
                {step.date}
              </span>
              <h4 className="font-bold mt-2">{step.title}</h4>
              <p className="text-sm mt-2">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function MinimalTimeline({ steps }) {
  return (
    <ul className="space-y-3">
      {steps.map((step, i) => (
        <li key={i} className="flex gap-3">
          <span className="font-semibold">{step.date}</span>
          <span>{step.title}</span>
        </li>
      ))}
    </ul>
  );
}


export default function PPDBTimeline({
  title,
  steps,
  layout = "vertical",
  theme,
}) {
  if (!theme || !Array.isArray(steps) || steps.length === 0) return null;

  switch (layout) {
    case "horizontal":
      return (
        <HorizontalTimeline
          title={title}
          steps={steps}
          theme={theme}
        />
      );

    case "steps":
      return (
        <StepsTimeline
          title={title}
          steps={steps}
          theme={theme}
        />
      );

    case "cards":
      return (
        <CardsTimeline
          title={title}
          steps={steps}
          theme={theme}
        />
      );

    case "minimal":
      return (
        <MinimalTimeline
          steps={steps}
        />
      );

    default:
      return (
        <VerticalTimeline
          title={title}
          steps={steps}
          theme={theme}
        />
      );
  }
}