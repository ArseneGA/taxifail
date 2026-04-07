/**
 * Script de seed — Taxifail
 *
 * Usage :
 *   1. Copier .env.local.example → .env.local et remplir les variables Firebase
 *   2. npx ts-node --esm scripts/seed.ts
 *
 * Les photos utilisent des URLs Wikimedia Commons (domaine public / CC).
 */

import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

const firebaseConfig = {
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET!,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
};

const app  = initializeApp(firebaseConfig);
const db   = getFirestore(app);

const specimens = [
  {
    title: "Le Renard aux Yeux Divergents",
    description: "Un renard roux dont les yeux semblent regarder deux pays différents simultanément.",
    funFact: "Les yeux ont été récupérés dans une boîte de jeu de société des années 80.",
    species: "Renard",
    foundAt: "Vide-grenier à Clermont-Ferrand",
    country: "France",
    lat: 45.7772,
    lng: 3.0870,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/CJQ_Taxidermy_%28Cropped%29.jpg/640px-CJQ_Taxidermy_%28Cropped%29.jpg",
    adoptedCount: 142,
    abandonedCount: 38,
    score: 0.79,
    reportCount: 0,
    submittedBy: null,
    status: "active",
  },
  {
    title: "L'Écureuil Philosophe",
    description: "Assis dans une posture de méditation profonde, cet écureuil semble résoudre les grands mystères de l'univers.",
    funFact: "Le taxidermiste aurait passé 3 semaines à trouver la bonne expression 'pensive'.",
    species: "Écureuil",
    foundAt: "Brocante de Nantes",
    country: "France",
    lat: 47.2184,
    lng: -1.5536,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Sciurus_vulgaris_with_nuts.jpg/640px-Sciurus_vulgaris_with_nuts.jpg",
    adoptedCount: 89,
    abandonedCount: 12,
    score: 0.88,
    reportCount: 0,
    submittedBy: null,
    status: "active",
  },
  {
    title: "Le Chat Souriant de Cologne",
    description: "Un chat domestique dont le sourire éternel défie toutes les lois de l'anatomie féline.",
    funFact: "Surnommé 'le Joker' par les habitués du marché aux puces de Cologne.",
    species: "Chat",
    foundAt: "Flohmarkt de Cologne",
    country: "Allemagne",
    lat: 50.9381,
    lng: 6.9592,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Kittyply_edit1.jpg/640px-Kittyply_edit1.jpg",
    adoptedCount: 201,
    abandonedCount: 67,
    score: 0.75,
    reportCount: 0,
    submittedBy: null,
    status: "active",
  },
  {
    title: "Le Raton Laveur Cowboy",
    description: "Présenté en position debout avec un chapeau vissé sur la tête. L'Ouest était rude.",
    funFact: "Le chapeau date de 1972. Il était plus vieux que le raton.",
    species: "Raton laveur",
    foundAt: "Antique Mall de Nashville",
    country: "États-Unis",
    lat: 36.1627,
    lng: -86.7816,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Procyon_lotor_%28Procyon_lotor%29.jpg/640px-Procyon_lotor_%28Procyon_lotor%29.jpg",
    adoptedCount: 315,
    abandonedCount: 42,
    score: 0.88,
    reportCount: 0,
    submittedBy: null,
    status: "active",
  },
  {
    title: "L'Ours Dansant de Prague",
    description: "Un ours brun figé dans ce qui ressemble à une chorégraphie de disco des années 70.",
    funFact: "La boutique l'avait baptisé 'Vladimír'. Il tourne maintenant dans une galerie d'art contemporain.",
    species: "Ours",
    foundAt: "Boutique de curiosités de Prague",
    country: "République Tchèque",
    lat: 50.0755,
    lng: 14.4378,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Ours_brun_parcanimalierpyreneen_1.jpg/640px-Ours_brun_parcanimalierpyreneen_1.jpg",
    adoptedCount: 178,
    abandonedCount: 95,
    score: 0.65,
    reportCount: 0,
    submittedBy: null,
    status: "active",
  },
  {
    title: "Le Lapin Existentialiste",
    description: "Un lapin blanc dont le regard vide semble contempler le néant avec une sérénité troublante.",
    funFact: "A inspiré une thèse de philosophie à l'Université de Lyon sur 'L'être et le coton'.",
    species: "Lapin",
    foundAt: "Marché des Puces de Paris (Saint-Ouen)",
    country: "France",
    lat: 48.9025,
    lng: 2.3421,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Oryctolagus_cuniculus_Rcdo.jpg/640px-Oryctolagus_cuniculus_Rcdo.jpg",
    adoptedCount: 94,
    abandonedCount: 134,
    score: 0.41,
    reportCount: 0,
    submittedBy: null,
    status: "active",
  },
  {
    title: "Le Sanglier Mondain",
    description: "Un sanglier habillé en chemise à col avec ce qui semble être une cravate. Pour les grandes occasions.",
    funFact: "La chemise est une vraie chemise pour enfant, taille 4 ans.",
    species: "Sanglier",
    foundAt: "Ferme-musée de Bretagne",
    country: "France",
    lat: 48.2020,
    lng: -2.9326,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Sus_scrofa_Bouches-du-Rh%C3%B4ne.jpg/640px-Sus_scrofa_Bouches-du-Rh%C3%B4ne.jpg",
    adoptedCount: 67,
    abandonedCount: 89,
    score: 0.43,
    reportCount: 0,
    submittedBy: null,
    status: "active",
  },
  {
    title: "Le Hibou aux Faux-Cils",
    description: "Un Grand-duc d'Europe dont quelqu'un a jugé bon d'ajouter de faux-cils. Glamour.",
    funFact: "Les faux-cils sont identiques à ceux vendus dans les kits de déguisement des années 90.",
    species: "Hibou",
    foundAt: "Marché aux puces d'Édimbourg",
    country: "Royaume-Uni",
    lat: 55.9533,
    lng: -3.1883,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Bubo_bubo_%28Marek_Szczepanek%29.jpg/640px-Bubo_bubo_%28Marek_Szczepanek%29.jpg",
    adoptedCount: 234,
    abandonedCount: 28,
    score: 0.89,
    reportCount: 0,
    submittedBy: null,
    status: "active",
  },
  {
    title: "Le Cerf Magnifique (ou Presque)",
    description: "Un cerf élaphe dont les bois ont été fixés de façon créative avec ce qui ressemble à du scotch.",
    funFact: "Les bois ont chuté au moins 4 fois pendant le processus de photographié.",
    species: "Cerf",
    foundAt: "Château de Vaux-le-Vicomte (réserve)",
    country: "France",
    lat: 48.5660,
    lng: 2.7165,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Cervus_elaphus_Luc_Viatour.jpg/640px-Cervus_elaphus_Luc_Viatour.jpg",
    adoptedCount: 112,
    abandonedCount: 56,
    score: 0.67,
    reportCount: 0,
    submittedBy: null,
    status: "active",
  },
  {
    title: "Le Chien de Garde de la Brocante",
    description: "Un berger allemand figé dans une posture d'accueil chaleureux qui s'avère être légèrement terrifiante.",
    funFact: "La brocantière jurait qu'il avait 'une âme'. Les clients faisaient souvent demi-tour.",
    species: "Chien",
    foundAt: "Brocante de Toulouse",
    country: "France",
    lat: 43.6047,
    lng: 1.4442,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Collage_of_Nine_Dogs.jpg/640px-Collage_of_Nine_Dogs.jpg",
    adoptedCount: 45,
    abandonedCount: 178,
    score: 0.20,
    reportCount: 1,
    submittedBy: null,
    status: "active",
  },
  {
    title: "L'Écureuil Ninja",
    description: "Un écureuil roux en position d'attaque karaté, bras tendus, regard assassin.",
    funFact: "Commandé par un fan de Bruce Lee. Refusé par sa femme. Revendu à une brocante.",
    species: "Écureuil",
    foundAt: "Salvation Army de Seattle",
    country: "États-Unis",
    lat: 47.6062,
    lng: -122.3321,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Sciurus_vulgaris_with_nuts.jpg/640px-Sciurus_vulgaris_with_nuts.jpg",
    adoptedCount: 289,
    abandonedCount: 33,
    score: 0.90,
    reportCount: 0,
    submittedBy: null,
    status: "active",
  },
  {
    title: "Le Renard Zen de Kyoto",
    description: "Un renard en position assise, pattes croisées, faisant face à la salle. Calme absolu.",
    funFact: "Trouvé dans un temple. Le moine ne savait pas d'où il venait.",
    species: "Renard",
    foundAt: "Marché aux puces de Kyoto",
    country: "Japon",
    lat: 35.0116,
    lng: 135.7681,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/CJQ_Taxidermy_%28Cropped%29.jpg/640px-CJQ_Taxidermy_%28Cropped%29.jpg",
    adoptedCount: 199,
    abandonedCount: 22,
    score: 0.90,
    reportCount: 0,
    submittedBy: null,
    status: "active",
  },
];

async function seed() {
  console.log(`🦊 Seeding ${specimens.length} spécimens dans Firestore…`);
  const col = collection(db, "taxidermies");

  for (const specimen of specimens) {
    const doc = await addDoc(col, { ...specimen, createdAt: serverTimestamp() });
    console.log(`  ✓ ${specimen.title} → ${doc.id}`);
  }

  console.log("✅ Seed terminé !");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Erreur :", err);
  process.exit(1);
});
