import type { Project } from '../data/projects';

interface BentoProjectProps {
  project: Project;
}

export default function BentoProject({ project }: BentoProjectProps) {
  // Layout 1: Grande image à gauche, stack vertical à droite
  const Layout1 = () => (
    <div className="grid grid-cols-6 gap-3 auto-rows-[80px] md:auto-rows-[100px]">
      {/* Main Image - Left side, tall */}
      <div
        className="col-span-4 row-span-3 rounded-2xl overflow-hidden relative group cursor-pointer transition-all duration-300 hover:scale-[1.01] border-2 border-foreground/10 hover:border-primary/30"
        style={{ background: project.mainImage }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <span className="inline-block px-3 py-1 bg-background/90 backdrop-blur-sm rounded-full text-xs font-mono text-foreground/70">
            {project.category}
          </span>
        </div>
      </div>

      {/* Title & Description - Top right */}
      <div className="col-span-2 row-span-2 rounded-2xl bg-white/80 backdrop-blur-sm p-4 border-2 border-foreground/10 hover:border-primary/30 transition-all duration-300 group flex flex-col">
        <h3 className="text-lg md:text-xl font-heading font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-xs md:text-sm text-foreground/70 line-clamp-3 flex-1">
          {project.shortDescription}
        </p>
      </div>

      {/* Secondary Image 1 */}
      <div
        className="col-span-1 row-span-1 rounded-xl overflow-hidden relative group cursor-pointer transition-all duration-300 hover:scale-[1.05] border-2 border-foreground/10 hover:border-secondary/30"
        style={{ background: project.secondaryImages[0] }}
      >
        <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-colors" />
      </div>

      {/* Secondary Image 2 */}
      <div
        className="col-span-1 row-span-1 rounded-xl overflow-hidden relative group cursor-pointer transition-all duration-300 hover:scale-[1.05] border-2 border-foreground/10 hover:border-accent/30"
        style={{ background: project.secondaryImages[1] }}
      >
        <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-colors" />
      </div>

      {/* Technologies - Bottom left */}
      <div className="col-span-3 row-span-1 rounded-2xl bg-white/80 backdrop-blur-sm p-3 border-2 border-foreground/10 hover:border-secondary/30 transition-all duration-300 group">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech, i) => (
            <span key={i} className="px-2 py-0.5 text-xs rounded-full bg-foreground/5 text-foreground/80 border border-foreground/20 font-medium">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      {project.stats && (
        <div className="col-span-3 row-span-1 rounded-2xl bg-white/80 backdrop-blur-sm p-3 border-2 border-foreground/10 hover:border-accent/30 transition-all duration-300">
          <div className="flex justify-around h-full items-center">
            {project.stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-sm md:text-base font-heading font-bold text-primary">{stat.value}</p>
                <p className="text-xs text-foreground/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // Layout 2: Mosaïque avec image principale en haut à droite
  const Layout2 = () => (
    <div className="grid grid-cols-6 gap-3 auto-rows-[80px] md:auto-rows-[100px]">
      {/* Title & Description - Top left */}
      <div className="col-span-3 row-span-2 rounded-2xl bg-white/80 backdrop-blur-sm p-4 border-2 border-foreground/10 hover:border-primary/30 transition-all duration-300 group flex flex-col">
        <span className="inline-block px-3 py-1 bg-primary/10 rounded-full text-xs font-mono text-primary mb-2 w-fit">
          {project.category}
        </span>
        <h3 className="text-lg md:text-xl font-heading font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-xs md:text-sm text-foreground/70 line-clamp-3">
          {project.shortDescription}
        </p>
      </div>

      {/* Main Image - Top right */}
      <div
        className="col-span-3 row-span-2 rounded-2xl overflow-hidden relative group cursor-pointer transition-all duration-300 hover:scale-[1.01] border-2 border-foreground/10 hover:border-primary/30"
        style={{ background: project.mainImage }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-foreground/20 via-transparent to-transparent" />
      </div>

      {/* Secondary Image 1 */}
      <div
        className="col-span-2 row-span-1 rounded-xl overflow-hidden relative group cursor-pointer transition-all duration-300 hover:scale-[1.05] border-2 border-foreground/10 hover:border-secondary/30"
        style={{ background: project.secondaryImages[0] }}
      >
        <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-colors" />
      </div>

      {/* Technologies */}
      <div className="col-span-2 row-span-1 rounded-2xl bg-white/80 backdrop-blur-sm p-3 border-2 border-foreground/10 hover:border-secondary/30 transition-all duration-300">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 3).map((tech, i) => (
            <span key={i} className="px-2 py-0.5 text-xs rounded-full bg-foreground/5 text-foreground/80 border border-foreground/20 font-medium">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Secondary Image 2 */}
      <div
        className="col-span-2 row-span-1 rounded-xl overflow-hidden relative group cursor-pointer transition-all duration-300 hover:scale-[1.05] border-2 border-foreground/10 hover:border-accent/30"
        style={{ background: project.secondaryImages[1] }}
      >
        <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-colors" />
      </div>

      {/* Stats */}
      {project.stats && (
        <div className="col-span-4 row-span-1 rounded-2xl bg-white/80 backdrop-blur-sm p-3 border-2 border-foreground/10 hover:border-accent/30 transition-all duration-300">
          <div className="flex justify-around h-full items-center">
            {project.stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-sm md:text-base font-heading font-bold text-primary">{stat.value}</p>
                <p className="text-xs text-foreground/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // Layout 3: Grid en "L" avec image principale en bas
  const Layout3 = () => (
    <div className="grid grid-cols-6 gap-3 auto-rows-[80px] md:auto-rows-[100px]">
      {/* Secondary Image 1 - Top left */}
      <div
        className="col-span-2 row-span-1 rounded-xl overflow-hidden relative group cursor-pointer transition-all duration-300 hover:scale-[1.05] border-2 border-foreground/10 hover:border-secondary/30"
        style={{ background: project.secondaryImages[0] }}
      >
        <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-colors" />
      </div>

      {/* Title & Description */}
      <div className="col-span-4 row-span-2 rounded-2xl bg-white/80 backdrop-blur-sm p-4 border-2 border-foreground/10 hover:border-primary/30 transition-all duration-300 group flex flex-col">
        <span className="inline-block px-3 py-1 bg-accent/10 rounded-full text-xs font-mono text-accent mb-2 w-fit">
          {project.category}
        </span>
        <h3 className="text-lg md:text-xl font-heading font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-xs md:text-sm text-foreground/70 line-clamp-3">
          {project.shortDescription}
        </p>
      </div>

      {/* Secondary Image 2 */}
      <div
        className="col-span-2 row-span-1 rounded-xl overflow-hidden relative group cursor-pointer transition-all duration-300 hover:scale-[1.05] border-2 border-foreground/10 hover:border-accent/30"
        style={{ background: project.secondaryImages[1] }}
      >
        <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-colors" />
      </div>

      {/* Main Image - Bottom, wide */}
      <div
        className="col-span-4 row-span-2 rounded-2xl overflow-hidden relative group cursor-pointer transition-all duration-300 hover:scale-[1.01] border-2 border-foreground/10 hover:border-primary/30"
        style={{ background: project.mainImage }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />
      </div>

      {/* Technologies & Stats combined */}
      <div className="col-span-2 row-span-2 rounded-2xl bg-white/80 backdrop-blur-sm p-3 border-2 border-foreground/10 hover:border-secondary/30 transition-all duration-300 flex flex-col gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 3).map((tech, i) => (
            <span key={i} className="px-2 py-0.5 text-xs rounded-full bg-foreground/5 text-foreground/80 border border-foreground/20 font-medium">
              {tech}
            </span>
          ))}
        </div>
        {project.stats && (
          <div className="flex-1 flex flex-col justify-center gap-2">
            {project.stats.map((stat, i) => (
              <div key={i} className="flex items-baseline justify-between">
                <p className="text-xs text-foreground/60">{stat.label}</p>
                <p className="text-sm font-heading font-bold text-primary">{stat.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  // Layout 4: Asymétrique diagonal
  const Layout4 = () => (
    <div className="grid grid-cols-6 gap-3 auto-rows-[80px] md:auto-rows-[100px]">
      {/* Technologies - Top left small */}
      <div className="col-span-2 row-span-1 rounded-2xl bg-white/80 backdrop-blur-sm p-3 border-2 border-foreground/10 hover:border-secondary/30 transition-all duration-300">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 2).map((tech, i) => (
            <span key={i} className="px-2 py-0.5 text-xs rounded-full bg-foreground/5 text-foreground/80 border border-foreground/20 font-medium">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Main Image - Top right, tall */}
      <div
        className="col-span-4 row-span-3 rounded-2xl overflow-hidden relative group cursor-pointer transition-all duration-300 hover:scale-[1.01] border-2 border-foreground/10 hover:border-primary/30"
        style={{ background: project.mainImage }}
      >
        <div className="absolute inset-0 bg-gradient-to-bl from-foreground/40 via-transparent to-transparent" />
        <div className="absolute top-4 right-4">
          <span className="inline-block px-3 py-1 bg-background/90 backdrop-blur-sm rounded-full text-xs font-mono text-foreground/70">
            {project.category}
          </span>
        </div>
      </div>

      {/* Title & Description - Middle left */}
      <div className="col-span-2 row-span-2 rounded-2xl bg-white/80 backdrop-blur-sm p-4 border-2 border-foreground/10 hover:border-primary/30 transition-all duration-300 group flex flex-col">
        <h3 className="text-lg md:text-xl font-heading font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-xs md:text-sm text-foreground/70 line-clamp-4">
          {project.shortDescription}
        </p>
      </div>

      {/* Secondary Images - Bottom */}
      <div
        className="col-span-1 row-span-1 rounded-xl overflow-hidden relative group cursor-pointer transition-all duration-300 hover:scale-[1.05] border-2 border-foreground/10 hover:border-secondary/30"
        style={{ background: project.secondaryImages[0] }}
      >
        <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-colors" />
      </div>

      <div
        className="col-span-1 row-span-1 rounded-xl overflow-hidden relative group cursor-pointer transition-all duration-300 hover:scale-[1.05] border-2 border-foreground/10 hover:border-accent/30"
        style={{ background: project.secondaryImages[1] }}
      >
        <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-colors" />
      </div>

      {/* Stats */}
      {project.stats && (
        <div className="col-span-4 row-span-1 rounded-2xl bg-white/80 backdrop-blur-sm p-3 border-2 border-foreground/10 hover:border-accent/30 transition-all duration-300">
          <div className="flex justify-around h-full items-center">
            {project.stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-sm md:text-base font-heading font-bold text-primary">{stat.value}</p>
                <p className="text-xs text-foreground/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // Choisir le layout selon l'ID du projet
  const layouts = [Layout1, Layout2, Layout3, Layout4];
  const SelectedLayout = layouts[(project.id - 1) % layouts.length];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-6">
      <SelectedLayout />
    </div>
  );
}
