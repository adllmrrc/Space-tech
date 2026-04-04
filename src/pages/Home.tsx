import { Star, Phone, MapPin, ChevronRight, Smartphone, Battery, Zap, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
  { icon: Smartphone, title: "Remplacement d'écran", desc: "Écran fissuré ou cassé ? Nous réparons tous les modèles rapidement." },
  { icon: Battery, title: "Remplacement batterie", desc: "Restaurez la batterie de votre téléphone comme neuve." },
  { icon: Zap, title: "Réparation port USB", desc: "Réparez les problèmes de recharge de votre appareil." },
  { icon: Search, title: "Diagnostic complet", desc: "Analyse complète pour identifier tous les problèmes." },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${i <= Math.floor(rating) ? "text-yellow-400 fill-yellow-400" : i <= rating ? "text-yellow-400 fill-yellow-400/50" : "text-muted-foreground"}`}
      />
    ))}
  </div>
);

const HomePage = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>
        <div className="relative container mx-auto px-4 py-32 md:py-0">
          <div className="max-w-2xl animate-slide-up">
            <div className="flex items-center gap-2 mb-6">
              <StarRating rating={4.6} />
              <span className="text-sm text-muted-foreground">4.6 / 5 (28 avis)</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6">
              Réparations de téléphones{" "}
              <span className="gradient-text">rapides et fiables</span>{" "}
              à Chaumont
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg">
              Services professionnels de réparation mobile de confiance. Techniciens experts, pièces de qualité et service rapide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:+33351552248">
                <Button size="lg" className="gap-2 neon-glow text-base w-full sm:w-auto">
                <Phone className="h-5 w-5" /> Appelez maintenant
                </Button>
              </a>
              <a
                href="https://maps.google.com/?q=24+Rue+de+Verdun+52000+Chaumont+France"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" variant="outline" className="gap-2 text-base w-full sm:w-auto border-primary/30 hover:bg-primary/10">
                  <MapPin className="h-5 w-5" /> Itinéraire
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 md:py-28 star-field">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Nos <span className="gradient-text">Services</span>
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Des écrans cassés aux problèmes de batterie, nous nous occupons de tout.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="glass-card p-6 group hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:neon-glow transition-all">
                  <s.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services">
              <Button variant="outline" className="gap-2 border-primary/30 hover:bg-primary/10">
                Voir tous les services <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="glass-card p-10 md:p-16 text-center neon-glow relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5" />
            <div className="relative">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                Need a Repair?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Visit us at 24 Rue de Verdun, Chaumont or give us a call. We're open until 6 PM.
              </p>
              <a href="tel:+33351552248">
                <Button size="lg" className="gap-2 neon-glow">
                  <Phone className="h-5 w-5" /> +33 3 51 55 22 48
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
