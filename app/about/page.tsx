export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
          About CloudBlog
        </h1>
        <p className="text-xl text-neutral-600 leading-relaxed">
          We are a community-driven publishing platform dedicated to high-quality technical writing, 
          architectural insights, and software engineering professional development.
        </p>
      </div>

      <div className="prose prose-neutral max-w-none">
        <h2>Our Mission</h2>
        <p>
          In an era of rapid technological change, finding trusted sources for technical knowledge 
          is more important than ever. CloudBlog was created to provide a home for engineers, 
          architects, and developers who want to share deep dives, post-mortems, and visionary 
          architectural patterns without the noise of traditional social media.
        </p>

        <h2>Built for Engineers</h2>
        <p>
          Built from the ground up using <strong>Next.js 14</strong>, <strong>Supabase</strong>, 
          and <strong>Tailwind CSS</strong>, our platform is optimized for performance, readability, 
          and developer experience. We support full Markdown rendering, code syntax highlighting, 
          and a distraction-free writing environment.
        </p>

        <h2>Open and Secure</h2>
        <p>
          Security is at our core. Leveraging Supabase's robust authentication and row-level security 
          policies, we ensure that writers maintain full control over their content while providing 
          a safe environment for reader interaction.
        </p>
      </div>
    </div>
  );
}
