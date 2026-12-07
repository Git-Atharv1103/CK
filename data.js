export const categories = [
  { id: "corporate-gifting", name: "Corporate Gifting", short: "Gifts with your mark.", image: "photo-1549465220-1a8b9238cd48", alt: "Thoughtfully wrapped gift ready for customisation", tone: "sand" },
  { id: "industrial-labeling", name: "Industrial Labeling", short: "Clear identity. Built to last.", image: "photo-1581092160562-40aa08e78837", alt: "Precision industrial work in progress", tone: "blue" },
  { id: "mdf-acrylic", name: "MDF & Acrylic Cutouts", short: "Shapes made precisely yours.", image: "photo-1513519245088-0e12902e5a38", alt: "Decorative cutout shapes and design objects", tone: "cream" },
  { id: "personalised-gifting", name: "Personalised Gifting", short: "Made personal, made memorable.", image: "photo-1513201099705-a9746e1e201f", alt: "Personalised gift with a ribbon", tone: "rose" },
];

export const products = [
  { slug: "custom-engraved-gift", name: "Custom Engraved Gift", category: "corporate-gifting", image: "photo-1549465220-1a8b9238cd48", alt: "Gift presentation for a custom engraved keepsake", note: "A considered gift, finished with your message or mark." },
  { slug: "branded-desk-accessories", name: "Branded Desk Accessories", category: "corporate-gifting", image: "photo-1498050108023-c5249f4df085", alt: "Modern workspace with desk accessories", note: "Customised desk pieces for teams, events and milestones." },
  { slug: "industrial-identification-plate", name: "Industrial Identification Plate", category: "industrial-labeling", image: "photo-1581092160562-40aa08e78837", alt: "Industrial precision work and equipment", note: "Identification and labelling solutions made to your requirements." },
  { slug: "machine-label", name: "Machine Label", category: "industrial-labeling", image: "photo-1581091226825-a6a2a5aee158", alt: "Industrial technician working with equipment", note: "Clear machine identification for your specific application." },
  { slug: "custom-mdf-cutout", name: "Custom MDF Cutout", category: "mdf-acrylic", image: "photo-1513519245088-0e12902e5a38", alt: "Decorative shapes and design objects", note: "Laser-cut forms designed around your artwork or idea." },
  { slug: "acrylic-nameplate", name: "Acrylic Nameplate", category: "mdf-acrylic", image: "photo-1494438639946-1ebd1d20bf85", alt: "Minimal personalised display and home objects", note: "A made-to-order nameplate with your preferred design." },
  { slug: "personalised-nameplate", name: "Personalised Nameplate", category: "personalised-gifting", image: "photo-1513201099705-a9746e1e201f", alt: "Personalised gift presentation", note: "A personal detail for a home, workspace or special occasion." },
  { slug: "custom-keepsake", name: "Custom Keepsake", category: "personalised-gifting", image: "photo-1515377905703-c4788e51af15", alt: "Handmade keepsake on a craft table", note: "A meaningful keepsake created around your message or artwork." },
];

export const services = [
  { title: "CO₂ Laser Engraving", image: "photo-1581092160562-40aa08e78837", alt: "Precision laser and industrial workshop", text: "Detailed engraving for custom products, gifts and identification needs." },
  { title: "Fiber Laser Engraving", image: "photo-1581091226825-a6a2a5aee158", alt: "Technician operating equipment", text: "Engraving solutions for projects that call for a refined, precise finish." },
  { title: "Laser Cutting", image: "photo-1567789884554-0b844b597180", alt: "Modern production floor", text: "Cut shapes and components from your design or project requirements." },
  { title: "CNC Cutting", image: "photo-1581092580497-e0d23cbdf1dc", alt: "Computer controlled manufacturing equipment", text: "CNC cutting for custom shapes and manufacturing applications." },
  { title: "Custom Engraving", image: "photo-1513519245088-0e12902e5a38", alt: "Custom decorative piece", text: "Personalised text, artwork and marks created to suit your brief." },
  { title: "Industrial Labelling", image: "photo-1581092160607-ee22621dd758", alt: "Industrial equipment and workshop", text: "Custom labels and identification products for industrial use." },
  { title: "MDF Cutting", image: "photo-1513519245088-0e12902e5a38", alt: "Decorative laser cut shapes", text: "Custom MDF cutting for decorative, gifting and product applications." },
  { title: "Acrylic Cutting", image: "photo-1494438639946-1ebd1d20bf85", alt: "Modern acrylic style display objects", text: "Acrylic cutouts and made-to-order shapes based on your requirements." },
];

export const imageUrl = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
export const categoryName = (id) => categories.find((c) => c.id === id)?.name ?? "Products";
