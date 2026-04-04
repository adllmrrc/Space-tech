import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Marie Laurent", rating: 5, text: "Excellent accueil, service agréable, très professionnel. Mon écran a été remplacé en moins d'une heure !", date: "Il y a 2 semaines" },
  { name: "Thomas Dupont", rating: 5, text: "Service excellent, travail de réparation fantastique. Mon téléphone ressemble à neuf. Je recommande vivement SPACE TECH !", date: "Il y a 1 mois" },
  { name: "Sophie Martin", rating: 5, text: "Équipe très amicale et compétente. Ils ont expliqué tout clairement et le prix était juste.", date: "Il y a 1 mois" },
  { name: "Pierre Richard", rating: 4, text: "Bon service de réparation, remplacement batterie fait rapidement. Le magasin est propre et bien organisé.", date: "Il y a 2 mois" },
  { name: "Julie Blanc", rating: 5, text: "J'avais peur de perdre mes données mais ils ont tout sauvegardé. Service client incroyable !", date: "Il y a 2 mois" },
  { name: "Antoine Girard", rating: 4, text: "Travail de réparation solide, prix raisonnables. J'aurais aimé une exécution légèrement plus rapide mais satisfait globalement.", date: "Il y a 3 mois" },
];

const ReviewsPage = () => (
  <div className="pt-24 pb-16">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16 animate-slide-up">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
          Avis clients <span className="gradient-text">Avis</span>
        </h1>
        {/* Overall rating */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="font-display text-5xl font-bold text-foreground">4.6</span>
          <div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className={`h-5 w-5 ${i <= 4 ? "text-yellow-400 fill-yellow-400" : "text-yellow-400 fill-yellow-400/50"}`} />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-1">Basé sur 28 avis</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((r, i) => (
          <div
            key={i}
            className="glass-card p-6 hover:border-primary/40 transition-all duration-300 flex flex-col"
          >
            <Quote className="h-8 w-8 text-primary/30 mb-3" />
            <p className="text-foreground mb-4 flex-1 italic">"{r.text}"</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-foreground text-sm">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.date}</p>
              </div>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`h-3.5 w-3.5 ${s <= r.rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"}`} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default ReviewsPage;
