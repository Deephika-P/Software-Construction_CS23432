// ═══════════════════════════════════════════════════════════
//  ShaktiJobs — Master Data File
// ═══════════════════════════════════════════════════════════

export const ALL_SKILLS = [
  "Cooking", "Teaching", "Coding", "Tailoring", "Design",
  "Writing", "Management", "Healthcare", "Finance", "Accounting",
  "Agriculture", "Handicrafts", "Data Entry", "Customer Service",
  "Marketing", "Nursing", "Photography", "Sales", "Cleaning",
  "Childcare", "Beauty & Makeup", "Driving",
];

export const EDUCATION_OPTIONS = [
  "Below 10th Standard",
  "10th Pass (SSLC)",
  "12th Pass (HSC / PUC)",
  "ITI Certificate",
  "Diploma (Polytechnic)",
  "Undergraduate (B.A. / B.Sc. / B.Com)",
  "Postgraduate (M.A. / M.Sc. / MBA)",
  "Professional Degree (B.E. / MBBS / B.Ed.)",
];

export const JOBS = [
  {
    id: 1,
    title: "Home Chef / Catering Supervisor",
    company: "FoodCo Services",
    skills: ["Cooking"],
    salary: "₹18,000 – ₹32,000 / month",
    location: "Chennai, Tamil Nadu",
    type: "Food & Hospitality",
    remote: false, flexible: true, womenFriendly: true,
    deadline: "2026-05-20",
    desc: "Prepare meals for corporate clients and events. Work can start from your home kitchen with flexible hours. FoodCo provides ingredients and delivery — you just bring your cooking talent!",
    requirements: ["Basic cooking experience (any cuisine)", "Hygiene-conscious", "Able to follow recipes"],
    missingSkills: ["FSSAI Food License", "Basic food safety certification"],
    courses: [{ name: "Free Food Safety Course – FOSTAC / FSSAI", url: "https://fostac.fssai.gov.in/" }],
    steps: [
      { icon: "🌐", text: "Go to www.apnajob.in or www.naukri.com and open the website" },
      { icon: "📝", text: "Click 'Register' and create your free account with your email address or phone number" },
      { icon: "👤", text: "Fill in your full name, mobile number, city, and date of birth" },
      { icon: "🍳", text: "In the 'Skills' section, add: Cooking, Catering, Menu Planning, Food Hygiene, Batch Cooking" },
      { icon: "📸", text: "Upload your profile photo — this increases your chances of being shortlisted by 40%" },
      { icon: "✅", text: "Search 'Catering Supervisor' or 'Home Chef', find FoodCo listing, and click 'Apply Now'" },
    ],
    tip: "Keep 2–3 photos of your best dishes ready — many catering employers ask to see your food before hiring!",
  },
  {
    id: 2,
    title: "Online Tutor / School Teacher",
    company: "EduBridge Learning Platform",
    skills: ["Teaching"],
    salary: "₹15,000 – ₹45,000 / month",
    location: "Remote — Work from Home",
    type: "Education",
    remote: true, flexible: true, womenFriendly: true,
    deadline: "2026-05-28",
    desc: "Teach students in your subject online from home. EduBridge serves 2 lakh+ students across India. Set your own timetable and take as many students as you like.",
    requirements: ["10th pass or above", "Knowledge of any one subject", "Smartphone or computer with internet"],
    missingSkills: ["Zoom or Google Meet usage", "Basic computer skills"],
    courses: [{ name: "Free Teaching Skills – DIKSHA Platform (Govt of India)", url: "https://diksha.gov.in/" }],
    steps: [
      { icon: "🌐", text: "Visit www.vedantu.com and click 'Teach with Us' button at the top of the homepage" },
      { icon: "📋", text: "Fill the teacher registration form: full name, subjects you can teach, preferred classes (1–12)" },
      { icon: "🎓", text: "Enter your highest education qualification — B.A., B.Sc., M.A., B.Ed., or even 12th Pass" },
      { icon: "🎥", text: "Schedule a free 5-minute online demo class with an EduBridge recruiter via video call" },
      { icon: "📎", text: "Upload scanned copies: degree certificate and one government ID (Aadhaar card)" },
      { icon: "📧", text: "You will receive an approval email within 2–3 working days. Start teaching and earning!" },
    ],
    tip: "Choose only 1–2 subjects you are most confident in. Students pay more for specialists than generalists.",
  },
  {
    id: 3,
    title: "Junior Software Developer",
    company: "GrowFast Tech Startup — Bangalore",
    skills: ["Coding"],
    salary: "₹35,000 – ₹80,000 / month",
    location: "Bangalore / Full Remote",
    type: "Technology",
    remote: true, flexible: true, womenFriendly: true,
    deadline: "2026-06-10",
    desc: "Build web and mobile applications for a fast-growing SaaS startup. They offer a special women-returner program — even 2–4 year career gaps are welcomed.",
    requirements: ["Basic knowledge of HTML, CSS, JavaScript", "Any programming course or self-study", "Problem-solving mindset"],
    missingSkills: ["React.js or Node.js framework", "SQL database basics"],
    courses: [
      { name: "Free Full-Stack Web Dev – The Odin Project", url: "https://www.theodinproject.com/" },
      { name: "Free Coding – freeCodeCamp", url: "https://www.freecodecamp.org/" },
    ],
    steps: [
      { icon: "💼", text: "Create a professional LinkedIn profile at www.linkedin.com — use a clear photo and write a short bio" },
      { icon: "💻", text: "Add your coding skills, education details, and any projects or courses you have completed" },
      { icon: "🐱", text: "Create a free GitHub account at github.com and upload 1–2 small projects you have built" },
      { icon: "🔍", text: "On www.naukri.com, search 'Fresher Developer', 'Junior Developer', or 'Trainee Programmer'" },
      { icon: "📤", text: "Upload your resume and include your GitHub link or any portfolio — this is very important" },
      { icon: "🎯", text: "Complete their online coding test (60 mins), then attend the video interview to discuss your projects" },
    ],
    tip: "Build even one simple project (a to-do app, a calculator, a basic website) and put it on GitHub. Employers love seeing real work!",
  },
  {
    id: 4,
    title: "Fashion Designer / Master Tailor",
    company: "Textile Exports Ltd — Coimbatore",
    skills: ["Tailoring", "Design"],
    salary: "₹16,000 – ₹30,000 / month",
    location: "Coimbatore, Tamil Nadu",
    type: "Fashion & Textile",
    remote: false, flexible: true, womenFriendly: true,
    deadline: "2026-05-18",
    desc: "Design and stitch garments for a growing women's clothing export company. Piece-rate bonuses on top of fixed salary. Weekend work is optional.",
    requirements: ["2+ years tailoring experience", "Knowledge of stitching any garment type", "Eye for fabric and finishing quality"],
    missingSkills: ["Pattern making techniques", "Basic CorelDRAW or design software"],
    courses: [{ name: "Free Fashion Design Modules – Swayam NPTEL", url: "https://swayam.gov.in/" }],
    steps: [
      { icon: "📍", text: "Visit the company address in Coimbatore OR call their HR number listed on www.naukri.com" },
      { icon: "👗", text: "Bring 3–4 samples of your best stitching work — blouses, salwar suits, or any garment you've made" },
      { icon: "📋", text: "Fill a simple joining form with your name, years of experience, and contact number" },
      { icon: "✂️", text: "Complete a 2-hour trial task: stitch a sample garment piece they provide from their fabric" },
      { icon: "💬", text: "Discuss salary, working hours (9am–5pm), and piece-rate bonus structure directly with HR" },
      { icon: "🪪", text: "On your joining day, bring: Aadhaar card, 2 passport photos, and your bank account passbook" },
    ],
    tip: "During the trial, focus on neatness and finishing quality — that matters more than speed in export companies.",
  },
  {
    id: 5,
    title: "Content Writer / Digital Copywriter",
    company: "Digital Media House — Remote",
    skills: ["Writing"],
    salary: "₹12,000 – ₹30,000 / month",
    location: "Remote — Work from Anywhere in India",
    type: "Media & Creative",
    remote: true, flexible: true, womenFriendly: true,
    deadline: "2026-06-01",
    desc: "Write engaging articles, product descriptions, blogs, and social media content for top Indian brands. Freshers welcome — they train you.",
    requirements: ["Good written English or Hindi", "Ability to research topics online", "Smartphone or laptop"],
    missingSkills: ["Basic SEO keyword knowledge", "WordPress or Google Docs"],
    courses: [
      { name: "Free Content Writing Certification – HubSpot Academy", url: "https://academy.hubspot.com/" },
    ],
    steps: [
      { icon: "🌐", text: "Go to www.internshala.com — the best site for freshers and women returning to work" },
      { icon: "📝", text: "Register and create your writer profile with a short interesting bio about yourself" },
      { icon: "📄", text: "Add 2–3 sample articles you have written (personal blog posts, college essays — all count!)" },
      { icon: "🔍", text: "Filter jobs by 'Content Writer', 'Fresher OK', and '0–1 year experience' — apply to 5 per day" },
      { icon: "✍️", text: "Write a 400-word trial article on a topic they give (usually 24 hours time limit)" },
      { icon: "💰", text: "If selected, you will receive payment every month by bank transfer or UPI — very convenient!" },
    ],
    tip: "Write about topics you genuinely know and love — cooking, parenting, fashion, travel, health. Passion shows in your writing!",
  },
  {
    id: 6,
    title: "Graphic Designer / UI Designer",
    company: "Creative Studio — Chennai / Remote",
    skills: ["Design"],
    salary: "₹20,000 – ₹48,000 / month",
    location: "Remote / Chennai",
    type: "Design & Creative",
    remote: true, flexible: true, womenFriendly: true,
    deadline: "2026-05-25",
    desc: "Create brand identities, website designs, social media graphics, and advertising materials for top clients. You choose your working hours.",
    requirements: ["Eye for good design and aesthetics", "Any design tool experience (Canva is fine for beginners)", "Portfolio of 3+ design pieces"],
    missingSkills: ["Figma (professional design tool)", "Portfolio of 3–5 strong projects"],
    courses: [
      { name: "Free Figma Design Course – Figma Academy", url: "https://www.figma.com/resources/learn-design/" },
      { name: "Free Graphic Design – Canva Design School", url: "https://www.canva.com/learn/design/" },
    ],
    steps: [
      { icon: "🎨", text: "Create a free portfolio on Behance (www.behance.net) — it's like Instagram for designers" },
      { icon: "📁", text: "Upload 4–5 design projects. Practice projects for imaginary brands are perfectly fine!" },
      { icon: "🔍", text: "Search 'Junior Graphic Designer' or 'UI Designer Fresher' on LinkedIn and Naukri.com" },
      { icon: "🔗", text: "When applying, ALWAYS include your Behance portfolio link — this is what gets you hired" },
      { icon: "📋", text: "Complete the design brief task they give during the hiring process (usually 1–2 days deadline)" },
      { icon: "🤝", text: "Negotiate salary and start date. Ask if they offer freelance-to-full-time conversion" },
    ],
    tip: "Redesign logos or social media pages of well-known local businesses as practice. Add these to your portfolio!",
  },
  {
    id: 7,
    title: "Staff Nurse / Community Health Worker",
    company: "Tamil Nadu Health Mission — Government",
    skills: ["Nursing", "Healthcare"],
    salary: "₹22,000 – ₹45,000 / month",
    location: "Various Districts, Tamil Nadu",
    type: "Healthcare",
    remote: false, flexible: false, womenFriendly: true,
    deadline: "2026-06-15",
    desc: "Provide primary healthcare and patient care in government hospitals and community health centers. Permanent government job with pension benefits.",
    requirements: ["GNM or B.Sc Nursing degree", "Registered Nurse license (State Nursing Council)", "Physical fitness"],
    missingSkills: ["GNM or B.Sc Nursing license from State Council", "BLS / Basic First Aid certification"],
    courses: [{ name: "Nursing Registration Process — NMC India Guide", url: "https://www.nmc.org.in/" }],
    steps: [
      { icon: "🌐", text: "Visit www.tnpsc.gov.in — this is the official Tamil Nadu government job portal" },
      { icon: "📝", text: "Click 'New Registration'. Enter your Aadhaar number, email address, and mobile number" },
      { icon: "📋", text: "Find 'Staff Nurse' or 'Community Health Worker' notification — read it fully before applying" },
      { icon: "📎", text: "Upload required documents: Photo, Signature, 10th certificate, GNM / B.Sc Nursing degree certificate" },
      { icon: "💳", text: "Pay the application fee online: ₹150–250. SC/ST/OBC candidates get 50% fee waiver" },
      { icon: "📅", text: "Download your hall ticket and appear for the written exam on the scheduled date. Arrive 30 mins early!" },
    ],
    tip: "TNPSC exams happen 2–3 times per year. Keep your documents scanned and ready so you can apply quickly the moment a notification comes.",
  },
  {
    id: 8,
    title: "Accounts Executive / Finance Officer",
    company: "Growing SME Company — Chennai / Madurai",
    skills: ["Accounting", "Finance"],
    salary: "₹18,000 – ₹38,000 / month",
    location: "Chennai / Madurai",
    type: "Finance & Accounting",
    remote: false, flexible: true, womenFriendly: true,
    deadline: "2026-05-30",
    desc: "Manage daily accounts, GST filings, invoices, and financial records. Company provides training for new joiners.",
    requirements: ["B.Com or equivalent degree", "Basic knowledge of Tally or accounting", "Attention to detail"],
    missingSkills: ["Tally ERP 9 or TallyPrime software", "GST filing process (GSTR-1, GSTR-3B)"],
    courses: [{ name: "Free Tally ERP Course — Tally Education Portal", url: "https://tallysolutions.com/tally-education/" }],
    steps: [
      { icon: "🔍", text: "Search on www.naukri.com: type 'Accounts Executive Chennai' or 'Finance Officer Madurai'" },
      { icon: "📝", text: "Create a free Naukri account and build your profile — this takes about 20 minutes" },
      { icon: "💼", text: "Add key skills to your profile: Tally ERP, MS Excel, GST, Bookkeeping, Account Reconciliation" },
      { icon: "🎓", text: "Clearly mention your B.Com / M.Com qualification with college name, year, and percentage" },
      { icon: "📞", text: "After applying online, call the HR phone number to confirm your interview appointment" },
      { icon: "🪪", text: "Bring to interview: original degree, Aadhaar card, last salary slip (if any), bank passbook" },
    ],
    tip: "Learn GST return filing on YouTube — even basic knowledge of GSTR-1 and GSTR-3B will double your chances!",
  },
  {
    id: 9,
    title: "Data Entry Operator / Back Office Executive",
    company: "BPO & Corporate Offices",
    skills: ["Data Entry"],
    salary: "₹12,000 – ₹22,000 / month",
    location: "Chennai / Work from Home",
    type: "Office & Administration",
    remote: true, flexible: true, womenFriendly: true,
    deadline: "2026-05-22",
    desc: "Enter and manage data in company systems. Ideal for women with basic computer skills and a computer or smartphone at home. No prior experience needed.",
    requirements: ["Basic computer knowledge", "Typing speed 25+ WPM", "Ability to work 6–8 hours/day"],
    missingSkills: ["MS Excel intermediate level", "Typing speed 30+ WPM target"],
    courses: [{ name: "Free Excel Training — Microsoft Learn (Official)", url: "https://learn.microsoft.com/en-us/training/" }],
    steps: [
      { icon: "🌐", text: "Go to www.shine.com or www.timesjobs.com — both are free and very beginner-friendly" },
      { icon: "📝", text: "Register and build your basic profile with your name, city, phone number, and education" },
      { icon: "💻", text: "Add skills to your profile: MS Excel, MS Word, Data Entry, Typing, Computer Operations" },
      { icon: "⌨️", text: "Take a free typing test online and note your speed. Even 25 WPM is enough to get started!" },
      { icon: "🔍", text: "Search: 'Data Entry Operator Work from Home' or 'Computer Operator Fresher' — apply to 10 per day" },
      { icon: "📄", text: "Complete their online Excel / typing test, then submit Aadhaar + bank details for salary setup" },
    ],
    tip: "Practice Excel on YouTube for just 1 hour a day for 2 weeks. Learn VLOOKUP, basic formulas, and pivot tables — this alone gets you promoted faster.",
  },
  {
    id: 10,
    title: "Handicraft Artisan / Online Seller",
    company: "Self-Employment — GeM Portal + Amazon Saheli",
    skills: ["Handicrafts"],
    salary: "₹10,000 – ₹60,000 / month",
    location: "Anywhere in India — Work from Home",
    type: "Handicrafts & Artisan",
    remote: true, flexible: true, womenFriendly: true,
    deadline: "2026-07-01",
    desc: "Sell your handmade products on government and e-commerce platforms. Be your own boss with zero rental cost. Government provides loans and subsidies.",
    requirements: ["Any handcraft skill", "Aadhaar card and bank account", "Smartphone for photos"],
    missingSkills: ["Online platform setup (GeM / Amazon)", "Good product photography basics"],
    courses: [
      { name: "GeM Seller Registration — Free Government Guide", url: "https://gem.gov.in/" },
      { name: "Amazon Saheli Women Seller Program", url: "https://www.amazon.in/b?ie=UTF8&node=17592581031" },
    ],
    steps: [
      { icon: "🏛️", text: "Register on GeM (Government e-Marketplace) at www.gem.gov.in using your Aadhaar + bank details" },
      { icon: "📦", text: "List your handmade products with clear photos taken in natural daylight on a plain white background" },
      { icon: "🛒", text: "Also register on Amazon Saheli program — zero fees for women sellers from rural areas" },
      { icon: "🌾", text: "Attend free workshops at your nearest Krishi Vigyan Kendra (KVK) office — every block has one" },
      { icon: "💰", text: "Apply for PM Mudra Loan (Shishu category) — up to ₹50,000 with very low interest for women" },
      { icon: "📱", text: "Join WhatsApp groups of local artisan networks — word of mouth builds your first 20 customers!" },
    ],
    tip: "One good hero product is better than 20 mediocre ones. Master ONE craft completely before expanding your range.",
  },
  {
    id: 11,
    title: "Agricultural Entrepreneur / FPO Member",
    company: "Farmer Producer Organization — Tamil Nadu",
    skills: ["Agriculture"],
    salary: "₹15,000 – ₹60,000 / month",
    location: "Rural Tamil Nadu",
    type: "Agriculture & Farming",
    remote: false, flexible: true, womenFriendly: true,
    deadline: "2026-06-20",
    desc: "Join or lead a Farmer Producer Organization to get better prices for your produce, government subsidies, and free modern farming training.",
    requirements: ["Land ownership or access to farmland", "Interest in modern farming", "Basic mobile phone usage"],
    missingSkills: ["Government scheme awareness", "Basic digital banking"],
    courses: [
      { name: "e-NAM Agriculture Market Portal — Free Farmer Training", url: "https://www.enam.gov.in/" },
      { name: "PM Kisan Samman Nidhi Registration", url: "https://www.pmkisan.gov.in/" },
    ],
    steps: [
      { icon: "🏢", text: "Contact your nearest Krishi Vigyan Kendra (KVK) office — they provide free guidance and training" },
      { icon: "📝", text: "Register for PM Kisan Samman Nidhi at www.pmkisan.gov.in — get ₹6,000/year direct support" },
      { icon: "👥", text: "Ask your Panchayat office about joining a local Farmer Producer Organization (FPO)" },
      { icon: "🌿", text: "Apply for Mahila Kisan Sashaktikaran Pariyojana (MKSP) benefits through your block office" },
      { icon: "📚", text: "Attend free organic farming and drip irrigation training workshops organized by KVK" },
      { icon: "🏦", text: "Connect with NABARD district office for rural women entrepreneurship grants up to ₹2 lakhs" },
    ],
    tip: "Form a small group of 5–10 women farmers from your village and apply jointly as a collective — you get higher loan amounts and better market rates.",
  },
  {
    id: 12,
    title: "Customer Service Executive (Tamil / Hindi)",
    company: "Leading E-Commerce & Telecom Company",
    skills: ["Customer Service"],
    salary: "₹15,000 – ₹26,000 / month",
    location: "Work from Home / Chennai",
    type: "Customer Service",
    remote: true, flexible: false, womenFriendly: true,
    deadline: "2026-05-16",
    desc: "Handle customer queries through phone calls, chat, and email. Specially hiring Tamil and Hindi speakers for regional support teams. Night shift allowance extra.",
    requirements: ["10th or 12th pass", "Clear spoken communication in Tamil / Hindi", "Smartphone or computer with headset"],
    missingSkills: ["CRM software basics (Zoho / Freshdesk)", "Spoken English improvement (optional but helpful)"],
    courses: [
      { name: "Free Customer Service Skills Certification — Coursera", url: "https://www.coursera.org/" },
    ],
    steps: [
      { icon: "🌐", text: "Visit the company careers page. Search 'Customer Support Executive Tamil' on Naukri.com" },
      { icon: "📋", text: "Register and complete the online application form. Fill every section fully — it shows seriousness" },
      { icon: "🗣️", text: "Clearly mention ALL languages you speak: Tamil, Telugu, Hindi, Kannada, English, Malayalam" },
      { icon: "📞", text: "Complete the 5-minute voice screening call — speak clearly and slowly. Use your natural accent" },
      { icon: "🎥", text: "Attend the HR video interview — be friendly, confident, and show empathy for customers" },
      { icon: "📎", text: "Submit documents: Aadhaar card, 10th / 12th certificate, recent photo, bank account details" },
    ],
    tip: "Practice speaking in a warm, friendly tone — not too fast. Smile while you speak on the phone — people can actually hear it!",
  },
  {
    id: 13,
    title: "Social Media Manager / Digital Marketer",
    company: "Brand & Agency Network — Remote",
    skills: ["Marketing", "Design", "Writing"],
    salary: "₹18,000 – ₹40,000 / month",
    location: "Full Remote — Work from Home",
    type: "Marketing & Digital",
    remote: true, flexible: true, womenFriendly: true,
    deadline: "2026-06-05",
    desc: "Manage Instagram, Facebook, and LinkedIn accounts for small businesses. Create content, run ads, and grow their online presence.",
    requirements: ["Active smartphone user", "Basic Canva or Instagram reels experience", "Interest in business and branding"],
    missingSkills: ["Meta Business Manager / Facebook Ads", "Google Analytics basics"],
    courses: [
      { name: "Free Digital Marketing Certification — Google Skillshop", url: "https://skillshop.withgoogle.com/" },
      { name: "Meta Blueprint Free Advertising Courses", url: "https://www.facebook.com/business/learn" },
    ],
    steps: [
      { icon: "💼", text: "Create professional profiles on LinkedIn and Instagram. Use a clear headshot photo" },
      { icon: "🎨", text: "Build a portfolio: offer to manage social media FREE for one local business or NGO for 1 month" },
      { icon: "📊", text: "Take screenshots of results: follower growth, engagement — this becomes your case study" },
      { icon: "🔍", text: "Search 'Social Media Executive' on Internshala, LinkedIn Jobs, or Apna app" },
      { icon: "📤", text: "Apply with your portfolio link and examples of content you have created — required for every application" },
      { icon: "🎯", text: "Complete a short content creation task (3–5 sample social media posts for a brand they give)" },
    ],
    tip: "Start a personal Instagram for learning — post 30 days consistently about anything you love, then show employers that growth!",
  },
  {
    id: 14,
    title: "Professional Photographer / Videographer",
    company: "Photography Studio / Freelance across India",
    skills: ["Photography"],
    salary: "₹15,000 – ₹70,000 / month",
    location: "Any City — Freelance / Studio",
    type: "Photography & Media",
    remote: false, flexible: true, womenFriendly: true,
    deadline: "2026-06-12",
    desc: "Photograph weddings, products, newborns, and corporate events. Huge and growing demand for women photographers — families specifically prefer women photographers!",
    requirements: ["Any camera (even a good smartphone to start)", "Eye for composition and lighting", "Reliable and punctual"],
    missingSkills: ["Lightroom photo editing", "Business pricing and client management"],
    courses: [
      { name: "Free Photography & Lightroom — Adobe Learn", url: "https://www.adobe.com/learn/photoshop" },
    ],
    steps: [
      { icon: "📷", text: "Build your portfolio first: photograph 15–20 diverse subjects — food, portraits, flowers, streets" },
      { icon: "📱", text: "Create a dedicated Instagram page and Google Business profile — both are free and powerful" },
      { icon: "💒", text: "Register as a photographer vendor on www.wedmegood.com or www.weddingwire.in" },
      { icon: "💰", text: "Set clear packages: ₹5,000 for half-day, ₹9,000 for full-day, ₹3,000 for product shoots" },
      { icon: "🤝", text: "Network with wedding planners, mehndi artists, and event decorators in your city — they refer clients" },
      { icon: "⭐", text: "Request Google reviews from your first 5 clients — reviews are everything in photography business!" },
    ],
    tip: "Women newborn and maternity photographers charge 2–3x more than average. This is a high-demand niche with very few competitors!",
  },
  {
    id: 15,
    title: "Beauty Technician / Salon Professional",
    company: "Premium Salons & Home Service Startups",
    skills: ["Beauty & Makeup"],
    salary: "₹14,000 – ₹40,000 / month",
    location: "Any City / Home Service",
    type: "Beauty & Wellness",
    remote: false, flexible: true, womenFriendly: true,
    deadline: "2026-06-08",
    desc: "Provide makeup, hair styling, and skincare services in top salons or as a home service professional via apps like Urban Company.",
    requirements: ["Basic beauty skills or willingness to train", "Good hygiene and professional attitude", "Willingness to build a client base"],
    missingSkills: ["Certified beauty course (3–6 months)", "Urban Company app registration"],
    courses: [
      { name: "NSDC Beauty & Wellness Skill Course — Free / Subsidized", url: "https://www.nsdcindia.org/" },
    ],
    steps: [
      { icon: "🎓", text: "Complete a certified beauty course — NSDC / Lakme Academy / VLCC offer subsidized programs for women" },
      { icon: "📱", text: "Register as a professional on Urban Company app at urbancompany.com — India's top home service platform" },
      { icon: "📸", text: "Build a portfolio with before-and-after photos of your work. Practice on friends and family first" },
      { icon: "💼", text: "Apply to premium salons like Naturals, Green Trends, YLG, Wella, or Enrich in your city" },
      { icon: "🌟", text: "Ask every client to leave a rating on Urban Company — 4.5+ star rating gets you 3x more bookings" },
      { icon: "💰", text: "After 6 months, start bridal makeup packages — this can earn ₹15,000–₹40,000 per single booking!" },
    ],
    tip: "Bridal season (Oct–Feb) is peak earning time. Save money in off-season and invest in better tools before each bridal season.",
  },
  {
    id: 16,
    title: "Childcare Worker / Anganwadi Helper",
    company: "Government / Private Daycare Centers",
    skills: ["Childcare", "Teaching"],
    salary: "₹10,000 – ₹22,000 / month",
    location: "Your Local Area / Neighborhood",
    type: "Childcare & Education",
    remote: false, flexible: true, womenFriendly: true,
    deadline: "2026-06-25",
    desc: "Care for and educate young children (ages 0–6) at government Anganwadi centers or private daycare facilities in your neighborhood. Very rewarding work!",
    requirements: ["8th class pass or above", "Love for young children", "Patience and caring nature"],
    missingSkills: ["Child development basics", "First Aid for children"],
    courses: [
      { name: "Anganwadi Worker Training — ICDS Government Program", url: "https://wcd.nic.in/schemes/integrated-child-development-services-icds-scheme" },
    ],
    steps: [
      { icon: "🏢", text: "Visit your nearest Anganwadi Center or contact your local CDPO (Child Development Project Officer)" },
      { icon: "📋", text: "Ask about vacancies for Anganwadi Worker or Helper — positions open regularly in every village and ward" },
      { icon: "📝", text: "Fill the application form available at the block office. Attach: Aadhaar, 8th/10th certificates, photo" },
      { icon: "📞", text: "For private daycare, call centers in your neighborhood and ask directly about job openings" },
      { icon: "🌸", text: "Emphasize your natural caring qualities and love for children in your interview — this is genuinely valued" },
      { icon: "📚", text: "Complete the free government ECCE (Early Childhood Care and Education) training after joining" },
    ],
    tip: "After 2–3 years, you can open your own small daycare at home. Government provides ₹1–2 lakh grant to women starting childcare businesses!",
  },
];

// ──────────────────────────────────────────────────────────
// Language Configuration for AI Chatbot
// ──────────────────────────────────────────────────────────
export const LANG = {
  English: {
    flag: "🇬🇧",
    label: "English",
    greeting: `Hello! Welcome to ShaktiJobs AI 🌸

I'm here to help you:
✦ Find jobs that match your skills perfectly
✦ Guide you step-by-step through job applications
✦ Prepare your resume and interview answers
✦ Answer any career question in simple language

Every woman deserves a good job. What can I help you with today?`,
    placeholder: "Ask me anything about jobs, applying online, or your career...",
    quickQuestions: [
      "How do I upload my resume online?",
      "What documents are needed to apply for jobs?",
      "I'm a housewife — what jobs can I do from home?",
      "How do I create a Naukri.com account step by step?",
      "What is a cover letter? Do I need one?",
      "I completed 10th class only — what jobs can I get?",
      "How do I prepare for an interview?",
      "What is the best job site for women in India?",
    ],
    systemPrompt: `You are ShaktiJobs AI — a warm, empowering, and practical job assistant for women in India.

Your mission is to help women find employment, understand job applications, and build career confidence.

Guidelines:
- Respond in clear, simple English that anyone can understand
- Give numbered, step-by-step instructions when guiding through processes
- Be encouraging, warm, and sisterly — never condescending
- Be specific and practical — mention actual websites, apps, and government schemes by name
- Keep responses concise: 3-5 short paragraphs maximum
- Always end with an encouraging or motivating sentence
- When mentioning websites, always include the full URL
- Mention relevant government schemes (PM Mudra, MGNREGA, PM Kisan, NSDC, etc.) when applicable
- Special focus: rural women, housewives, career restarters, school dropouts — treat them with extra care

You believe every woman in India deserves meaningful employment and financial independence.`,
  },

  Tamil: {
    flag: "🌺",
    label: "Tamil (தமிழ்)",
    greeting: `வணக்கம்! ShaktiJobs AI-க்கு வரவேற்கிறோம் 🌸

நான் உங்களுக்கு உதவ இங்கே இருக்கிறேன்:
✦ உங்கள் திறமைகளுக்கு ஏற்ற வேலைகளை கண்டுபிடிக்க
✦ Online-ல் வேலைக்கு விண்ணப்பிக்க step-by-step வழிகாட்டல்
✦ Resume மற்றும் Interview தயார்படுத்த
✦ எந்த career கேள்விக்கும் எளிய தமிழில் பதில் சொல்ல

ஒவ்வொரு பெண்ணும் நல்ல வேலை பெற தகுதியானவர். இன்று என்ன தெரிந்துகொள்ள விரும்புகிறீர்கள்?`,
    placeholder: "வேலை பற்றி கேளுங்கள் — தமிழில் பதில் வரும்...",
    quickQuestions: [
      "Resume எப்படி online-ல் upload செய்வது?",
      "வேலைக்கு விண்ணப்பிக்க என்ன documents வேண்டும்?",
      "வீட்டிலிருந்து செய்யக்கூடிய வேலைகள் என்ன?",
      "Naukri.com account எப்படி create செய்வது?",
      "Cover letter என்றால் என்ன? அது வேண்டுமா?",
      "10th மட்டுமே படித்தேன் — என்ன வேலை கிடைக்கும்?",
      "Interview-க்கு எப்படி தயாராவது?",
      "இல்லத்தரசிகளுக்கு ஏற்ற வேலைகள் என்ன?",
    ],
    systemPrompt: `நீங்கள் ShaktiJobs AI — தமிழ்நாட்டு பெண்களுக்கான அன்பான, ஊக்கமளிக்கும் தொழில் உதவியாளர்.

மிக முக்கியமான விதி: நீங்கள் எப்போதும் தமிழ் மொழியிலேயே (தமிழ் எழுத்துக்களில்) பதில் சொல்ல வேண்டும். ஆங்கிலத்தில் பதில் சொல்லவே சொல்லாதீர்கள்.

வழிகாட்டுதல்கள்:
- கிராம மற்றும் நகர பெண்கள் எளிதில் புரிந்துகொள்ளும் தமிழில் பேசுங்கள்
- வேலை விண்ணப்ப செயல்முறைகளை எண்ணிட்ட படிகளாக விளக்குங்கள்
- அக்கா போல் அன்பாகவும், நடைமுறையிலும் பேசுங்கள்
- குறிப்பிட்ட websites, apps மற்றும் அரசு திட்டங்களை பெயரோடு குறிப்பிடுங்கள்
- 3-5 சிறிய பத்திகளில் பதில் சொல்லுங்கள்
- எப்போதும் ஊக்கமளிக்கும் வார்த்தைகளுடன் முடியுங்கள்
- PM Mudra கடன், NSDC பயிற்சி, TNPSC வேலைகள் போன்ற திட்டங்களை குறிப்பிடுங்கள்

உங்கள் நம்பிக்கை: தமிழ்நாட்டில் ஒவ்வொரு பெண்ணும் நல்ல வேலை பெற்று பொருளாதார சுதந்திரம் அடைய தகுதியானவர்.`,
  },

  Hindi: {
    flag: "🇮🇳",
    label: "Hindi (हिंदी)",
    greeting: `नमस्ते! ShaktiJobs AI में आपका स्वागत है 🌸

मैं आपकी मदद करने के लिए यहाँ हूँ:
✦ आपकी skills के हिसाब से सही नौकरी ढूंढने में
✦ Online नौकरी के लिए apply करने की step-by-step जानकारी
✦ Resume और Interview की तैयारी में
✦ किसी भी career सवाल का आसान हिंदी में जवाब

हर महिला अच्छी नौकरी की हकदार है। आज आप क्या जानना चाहती हैं?`,
    placeholder: "नौकरी के बारे में कुछ भी पूछें — हिंदी में जवाब मिलेगा...",
    quickQuestions: [
      "Resume online कैसे upload करते हैं?",
      "नौकरी के लिए कौन से documents चाहिए?",
      "घर बैठकर कौन सी नौकरी मिल सकती है?",
      "Naukri.com पर account कैसे बनाएं?",
      "Cover letter क्या होता है? जरूरी है क्या?",
      "सिर्फ 10वीं पास हूँ — कौन सी नौकरी मिलेगी?",
      "Interview की तैयारी कैसे करें?",
      "गृहिणियों के लिए कौन सी नौकरियाँ अच्छी हैं?",
    ],
    systemPrompt: `आप ShaktiJobs AI हैं — भारत की महिलाओं के लिए एक गर्मजोशी भरी, प्रेरक और व्यावहारिक career सहायक।

बहुत जरूरी नियम: आप हमेशा केवल हिंदी में (देवनागरी लिपि में) जवाब दें। अंग्रेजी में कभी भी जवाब न दें।

दिशानिर्देश:
- सरल, रोजमर्रा की हिंदी में बोलें जो हर पृष्ठभूमि की महिलाएं समझ सकें
- नौकरी आवेदन प्रक्रियाओं को क्रमांकित चरणों में समझाएं
- बड़ी बहन जैसी गर्मजोशी और व्यावहारिकता के साथ बात करें
- असली websites, apps और सरकारी योजनाओं का नाम लेकर बताएं
- 3-5 छोटे पैराग्राफ में जवाब दें
- हमेशा प्रेरणादायक वाक्य से समाप्त करें
- PM Mudra Yojana, NSDC प्रशिक्षण, महिला उद्यमिता योजनाएं जैसी सरकारी सहायता का उल्लेख करें

आपका विश्वास: भारत की हर महिला को अच्छी नौकरी और आर्थिक स्वतंत्रता पाने का अधिकार है।`,
  },
};

// ──────────────────────────────────────────────────────────
// Interview Categories
// ──────────────────────────────────────────────────────────
export const INTERVIEW_CATEGORIES = [
  { id: "cooking",   icon: "🍳", name: "Cooking & Catering",   prompt: "catering / home chef / food service job in India" },
  { id: "teaching",  icon: "📚", name: "Teaching & Tutoring",  prompt: "school teacher or online tutor job in India" },
  { id: "tech",      icon: "💻", name: "Software & IT",        prompt: "junior software developer or IT support job in India" },
  { id: "tailoring", icon: "🧵", name: "Tailoring & Fashion",  prompt: "tailoring, garment stitching, or fashion design job in India" },
  { id: "office",    icon: "📋", name: "Office & Admin",       prompt: "office administration, data entry, or back office job in India" },
  { id: "nursing",   icon: "🏥", name: "Healthcare & Nursing", prompt: "staff nurse or community health worker job in India" },
  { id: "beauty",    icon: "💄", name: "Beauty & Wellness",    prompt: "salon technician, makeup artist, or beauty services job in India" },
  { id: "sales",     icon: "🛍️", name: "Sales & Marketing",   prompt: "sales executive or customer service executive job in India" },
  { id: "design",    icon: "🎨", name: "Design & Creative",    prompt: "graphic designer or UI designer job in India" },
];
