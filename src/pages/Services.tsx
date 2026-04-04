import { Smartphone, Battery, Zap, Search, Wifi, Droplets, Camera, HardDrive } from "lucide-react";

const services = [
  { icon: Smartphone, title: "Remplacement d'écran", desc: "Réparez les écrans fissurés, cassés ou non-réactifs sur tous les modèles. Nous utilisons des pièces de remplacement de haute qualité.", price: "À partir de 49 €" },
  { icon: Battery, title: "Remplacement batterie", desc: "Restaurez la santé de la batterie de votre téléphone. Nous remplaçons les batteries usées pour que votre appareil dure toute la journée.", price: "À partir de 35 €" },
  { icon: Zap, title: "Réparation port de charge", desc: "Port de charge endommagé ? Nous réparons ou remplaçons les connecteurs de charge pour une charge fiable.", price: "À partir de 39 €" },
  { icon: Search, title: "Diagnostic & Dépannage", desc: "Pas sûr de ce qui ne va pas ? Notre service de diagnostic identifie tous les problèmes matériels et logiciels.", price: "À partir de 15 €" },
  { icon: Wifi, title: "Réparation connectivité", desc: "Réparez les problèmes de Wi-Fi, Bluetooth ou signal cellulaire. Diagnostic et réparation de tous les problèmes de connectivité.", price: "À partir de 39 €" },
  { icon: Droplets, title: "Réparation dégâts d'eau", desc: "Avec une action rapide et notre expertise, nous pouvons sauver votre appareil et vos données.", price: "À partir de 59 €" },
  { icon: Camera, title: "Réparation appareil photo", desc: "Photos floues ou module caméra cassé ? Nous remplaçons les caméras avant et arrière pour des photos cristallines.", price: "À partir de 45 €" },
  { icon: HardDrive, title: "Récupération de données", desc: "Avez-vous perdu des données importantes ? Nous pouvons récupérer des photos, des contacts et des fichiers d'appareils endommagés.", price: "À partir de 49 €" },
];

const ServicesPage = () => (
  <div className="pt-24 pb-16 star-field">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16 animate-slide-up">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
          Nos <span className="gradient-text">Services</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          Services professionnels de réparation pour tous les téléphones. Réparation rapide, pièces de qualité et techniciens experts.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s) => (
          <div
            key={s.title}
            className="glass-card p-6 group hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 flex flex-col"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <s.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground mb-4 flex-1">{s.desc}</p>
            <p className="text-sm font-semibold text-primary">{s.price}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-16 text-center glass-card p-10 neon-glow">
        <h2 className="font-display text-2xl font-bold mb-3">Vous ne savez pas ce dont vous avez besoin ?</h2>
        <p className="text-muted-foreground mb-6">Apportez votre appareil pour une évaluation initiale gratuite.</p>
        <a href="tel:+33351552248">
          <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity">
            Appelez pour un devis
          </button>
        </a>
      </div>
    </div>
  </div>
);

export default ServicesPage;
