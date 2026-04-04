import { Link } from "react-router-dom";
import { Rocket, Phone, MapPin, Clock, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border/50 bg-card/30 star-field">
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <Rocket className="h-6 w-6 text-primary" />
            <span className="font-display text-lg font-bold gradient-text">SPACE TECH</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Services professionnels de réparation de téléphones mobiles à Chaumont, France.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-4">Liens rapides</h3>
          <div className="flex flex-col gap-2">
            {["Accueil", "À propos", "Services", "Avis", "Contact"].map((item) => (
              <Link
                key={item}
                to={item === "Accueil" ? "/" : `/${item.toLowerCase().replace(" ", "")}`}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-4">Contact</h3>
          <div className="flex flex-col gap-3 text-sm text-muted-foreground">
            <a href="tel:+33351552248" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Phone className="h-4 w-4 text-primary" /> +33 3 51 55 22 48
            </a>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary shrink-0" /> 24 Rue de Verdun, 52000 Chaumont
            </div>
            <a href="mailto:contact@spacetech-chaumont.fr" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="h-4 w-4 text-primary" /> contact@spacetech-chaumont.fr
            </a>
          </div>
        </div>

        {/* Hours */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-4">Heures</h3>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" /> Lun - Sam : 10:00 - 18:00
            </div>
            <p>Dimanche : Fermé</p>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-border/50 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} SPACE TECH. Tous droits réservés.
      </div>
    </div>
  </footer>
);

export default Footer;
