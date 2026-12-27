export const profile = {
  name: "Ganesh Dubey",
  firstName: "Ganesh",
  initials: "GD",
  role: "SAP ABAP Trainee",
  positioning: "I build SAP reports, forms and APIs for sales and production planning teams.",
  heroHeadline: "I turn SAP sales data into reports and GST invoices.",
  location: "Mumbai, Maharashtra, India",
  status: "Expound Technivo",
  email: "officialganeshdubey@gmail.com",
  phone: "+91 9653629949",

  links: {
    github: "https://github.com/ganesh-dubey",
    linkedin: "https://www.linkedin.com/in/ganesh-dubey-34b48738b/",
    resume: "/Ganesh_Dubey_Resume.pdf",
  },

  // Derived chrome labels — tweak freely, they're plain strings.
  bagTitle: "Ganesh's Pokédex", // header of the device shell
  githubHandle: "ganesh-dubey", // shown without the @
  linkedinHandle: "ganesh-dubey-34b48738b", // shown without /in/
  pcName: "ganesh-pc", // GitHub panel title ("YOURNAME-PC")
  consoleTag: "GANESH.EXE", // devtools easter egg badge

  about: [
    "I'm Ganesh, an SAP ABAP trainee at Expound Technivo in Mumbai. During my internship at Expound Technivo, I worked with functional consultants on sales and production planning in SAP S/4HANA.",
    "In Public Cloud, I built CDS views and OData APIs for sales data and designed GST invoices in Adobe Forms. In Private Cloud, I worked on Smart Forms, interactive ALV reports and validation rules for master data.",
    "I studied Artificial Intelligence & Data Science at the University of Mumbai. I'm now exploring RAP and SAP BTP.",
  ],
  dialogue: [
    "Hi, I'm Ganesh!",
    "Ask me how a sales record becomes a GST invoice.",
    "Ctrl+F3 is my love language.",
    "Thanks for stopping by!",
  ],
} as const;
