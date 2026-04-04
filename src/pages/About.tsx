import { Shield, Users, Award, Wrench } from "lucide-react";

const values = [
  { icon: Shield, title: "Expertise de confiance", desc: "Des années d'expérience dans la réparation de toutes les grandes marques de téléphones avec des pièces de qualité authentique." },
  { icon: Users, title: "Client d'abord", desc: "Nous accordons la priorité à votre satisfaction avec un service amical, transparent et honnête." },
  { icon: Award, title: "Qualité garantie", desc: "Chaque réparation est accompagnée de notre garantie de qualité pour votre tranquillité d'esprit." },
  { icon: Wrench, title: "Réparation rapide", desc: "La plupart des réparations sont complétées le même jour pour que vous ne soyez jamais sans votre téléphone longtemps." },
];

const AboutPage = () => (
  <div className="pt-24 pb-16">
    <div className="container mx-auto px-4">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 animate-slide-up">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
          À propos de <span className="gradient-text">SPACE TECH</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          Situé au cœur de Chaumont, SPACE TECH est votre destination principale pour les réparations professionnelles de téléphones mobiles. Nous combinons l'expertise technique avec un service client exceptionnel pour vous livrer des résultats de confiance.
        </p>
      </div>

      {/* Values */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {values.map((v) => (
          <div key={v.title} className="glass-card p-8 group hover:border-primary/40 transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <v.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Story */}
      <div className="glass-card p-8 md:p-12 max-w-3xl mx-auto text-center">
        <h2 className="font-display text-2xl font-bold mb-4 gradient-text">Notre Mission</h2>
        <p className="text-muted-foreground leading-relaxed">
          Chez SPACE TECH, nous croyons que chacun mérite d'avoir accès à des services de réparation de téléphones fiables et abordables. Notre équipe de techniciens qualifiés est passionnée par la technologie et dévouée à donner une nouvelle vie à vos appareils. Qu'il s'agisse d'un écran fissuré, d'une batterie épuisée ou d'un dysfonctionnement mystérieux, nous avons tout vu et tout réparé. Votre satisfaction est notre orbite.
        </p>
      </div>
    </div>
  </div>
);

export default AboutPage;
