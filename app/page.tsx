
import Image from "next/image";
import Navbar from "./components/Navbar";
import profile from "../content/profile.json";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar
        showAbout={profile.show_about}
        showMusic={profile.show_music}
        showProjects={(profile.projects ?? []).some(
          (project) => project.visible
        )}
      />
      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden"
      >
        {/* Background image */}
        <Image
          src={profile.hero_image || "/hero-music-v2.png"}
          alt="Music production studio surrounded by blue water"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050D17]/95 via-[#050D17]/65 to-transparent" />

        {/* Hero content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 md:px-12">
          <div className="max-w-2xl">
            <p className="mb-5 text-xs uppercase tracking-[0.35em] text-accent">
              {profile.professional_role}
            </p>

            <h1 className="font-display text-5xl leading-tight sm:text-6xl md:text-8xl">
              {profile.name}
            </h1>

            <div className="my-8 h-px w-16 bg-accent" />

            <p className="max-w-lg text-sm uppercase tracking-[0.2em] text-[#C4D5E5] md:text-base">
              {profile.tagline}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            {profile.show_music && (
              <a
                href="#music"
                className="rounded-md border border-accent bg-[#08283B]/70 px-7 py-3 text-center sm:text-left text-xs uppercase tracking-widest text-white transition hover:bg-accent hover:text-background"
              >
                Listen to my music
              </a>
            )}

              <a
                href="#contact"
                className="rounded-md border border-white/30 px-7 py-3 text-center sm:text-left text-xs uppercase tracking-widest text-white transition hover:border-white"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      
      </section>
      
      {/* About section */}
      {profile.show_about && (
        <section
          id="about"
          className="border-t border-white/10 bg-[#050D17] px-6 py-14 md:px-12 md:py-24"
        >
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-accent">
            About
          </p>

          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <div>
              <h2 className="font-display text-5xl leading-tight md:text-7xl">
                {profile.about_title}
              </h2>
            </div>

            <div>
              <p className="whitespace-pre-line text-lg leading-relaxed text-[#C4D5E5] md:text-xl">
                {profile.biography}
              </p>

              <p className="mt-6 whitespace-pre-line leading-relaxed text-[#A3B7C9]">
                {profile.musical_background}
              </p>

              <div className="mt-12 border-t border-white/15 pt-7">
                <p className="mb-5 text-xs uppercase tracking-[0.25em] text-accent">
                  Musical practice
                </p>

                <p className="font-display text-3xl text-white md:text-4xl">
                  {(profile.main_instruments ?? []).map((instrument, index) => (
                    <span key={`${instrument}-${index}`}>
                      {index > 0 && (
                        <span className="mx-3 text-accent">/</span>
                      )}
                      {instrument}
                    </span>
                  ))}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#A3B7C9]">
                  {profile.currently_learning}
                </p>
              </div>
            </div>
          </div>
        </div>
      
      </section>
      )}

      {/* Music section */}
      {profile.show_music && (
        <section
          id="music"
          className="border-t border-white/10 bg-[#071320] px-6 py-20 md:px-12 md:py-28"
        >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2 md:gap-20">
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.3em] text-accent">
                Music
              </p>

              <h2 className="font-display text-5xl leading-tight md:text-7xl">
                {profile.music_title}
              </h2>
            </div>

            <div className="md:pt-12">
              <p className="max-w-md text-base leading-relaxed text-[#A3B7C9]">
                {profile.music_description}
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-white/20 md:mt-20">
            {(profile.music_links ?? []).map((platform) => (
              <a
                key={platform.platform}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 border-b border-white/20 py-6 transition-colors hover:border-accent"
              >
                <div>
                  <h3 className="font-display text-3xl text-white transition-colors group-hover:text-accent md:text-4xl">
                    {platform.platform}
                  </h3>

                  <p className="mt-1 text-sm text-[#A3B7C9]">
                    {platform.description}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="text-2xl text-accent transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                >
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      
      </section>
      )}

      {/* Projects section */}
      {(profile.projects ?? []).some((project) => project.visible) && (
      <section
        id="projects"
        className="border-t border-white/10 bg-[#050D17] px-6 py-20 md:px-12 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-accent">
            Projects
          </p>

          <div className="grid gap-8 md:grid-cols-2 md:gap-20">
            <h2 className="font-display text-5xl leading-tight md:text-7xl">
              {profile.projects_title}
            </h2>

            <p className="max-w-md text-base leading-relaxed text-[#A3B7C9] md:pt-5">
              {profile.projects_description}
            </p>
          </div>

          <div className="mt-14 border-t border-white/20">
            
            {(profile.projects ?? [])
              .filter((project) => project.visible)
              .map((project) => (

              <article
                key={project.title}
                className="grid gap-3 border-b border-white/20 py-8 md:grid-cols-[1fr_1fr_auto] md:items-center md:gap-10"
              >
                
              <h3 className="font-display text-3xl md:text-4xl">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    {project.title} ↗
                  </a>
                ) : (
                  project.title
                )}
              </h3>


                <div>
                  <p className="text-sm text-accent">
                    {project.type} / {project.year}
                  </p>
                  <p className="mt-2 text-sm text-[#A3B7C9]">
                    {project.description}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden text-2xl text-accent md:block"
                >
                  —
                </span>
              </article>
            ))}
          </div>
        </div>
      
      </section>
      )}

      {/* Contact section */}
      <section
        id="contact"
        className="border-t border-white/10 bg-[#071320] px-6 py-20 md:px-12 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-accent">
            Contact
          </p>

          <div className="grid gap-10 md:grid-cols-2 md:gap-20">
            <div>
              <h2 className="font-display text-5xl leading-tight md:text-7xl">
                {profile.contact_title}
              </h2>
            </div>

            <div className="md:pt-5">
              <p className="max-w-md text-lg leading-relaxed text-[#C4D5E5]">
                {profile.contact_intro}
              </p>

              <a
                href={`mailto:${profile.email}`}
                className="mt-10 inline-block max-w-full break-all border-b border-accent pb-2 font-display text-2xl text-white transition-colors hover:text-accent md:text-4xl"
              >
                {profile.email} ↗
              </a>
            
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4">
              {(profile.social_links ?? []).map((social) => (
                <a
                  key={`${social.platform}-${social.url}`}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#A3B7C9] transition-colors hover:text-accent"
                >
                  {social.platform} ↗
                </a>
              ))}
            </div>

            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#050D17] px-6 py-7 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 text-xs text-[#A3B7C9] sm:flex-row sm:justify-between">
          <p>© 2026 {profile.name}</p>
          <p>{profile.tagline}</p>
        </div>
      </footer>
    </main>

  );
}
