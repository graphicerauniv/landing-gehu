document.addEventListener("DOMContentLoaded", () => {
const allPrograms = [

  // --- SCHOOL OF ENGINEERING & TECHNOLOGY (B.Tech) ---
  { title: "B.Tech CSE", level: "UG", campuses: ["Dehradun", "Bhimtal", "Haldwani"], intro: "The flagship software engineering program.", bullets: ["Full stack development training", "Cloud and DevOps skills", "Systems architecture and coding"], about: "B.Tech CSE is the flagship software engineering program, building high-level coding, systems architecture and industry-ready software skills across full stack development, cloud and DevOps.", eligibility: "10+2 PCM (60%)" },
  { title: "B.Tech CSE (AI & Machine Learning)", level: "UG", campuses: ["Dehradun", "Bhimtal"], intro: "Specialized track for intelligent systems.", bullets: ["Neural networks and NLP", "Hands-on Python for AI", "Machine learning algorithms"], about: "This specialized B.Tech track focuses on intelligent systems, taking students deep into the algorithms that allow machines to learn and predict from data through neural networks, Python and NLP.", eligibility: "10+2 PCM" },
  { title: "B.Tech CSE (Cyber Security)", level: "UG", campuses: ["Dehradun", "Bhimtal"], intro: "Defending the digital frontier.", bullets: ["Ethical hacking and forensics", "Network security training", "Protecting data and infrastructure"], about: "This B.Tech specialization offers professional training in defending data and infrastructure from global cyber threats, covering ethical hacking, digital forensics and network security.", eligibility: "10+2 PCM" },
  { title: "B.Tech Electronics & Comm. (ECE)", level: "UG", campuses: ["Dehradun", "Bhimtal", "Haldwani"], intro: "Next-gen communication and hardware.", bullets: ["Drone technology specialization", "VLSI microchip design", "IoT and communication systems"], about: "B.Tech ECE prepares students for next-generation communication and hardware, with specializations in high-growth areas such as drone technology, VLSI microchip design and the Internet of Things.", eligibility: "10+2 PCM" },
  { title: "B.Tech Mechanical Engineering", level: "UG", campuses: ["Dehradun", "Bhimtal", "Haldwani"], intro: "Modern mechanical systems and robotics.", bullets: ["Robotics and mechatronics", "Electric vehicle technology", "AI-driven automation systems"], about: "B.Tech Mechanical Engineering combines traditional mechanics with AI-driven automation and EV technology, training students in robotics, electric vehicles and mechatronics for modern mechanical systems.", eligibility: "10+2 PCM" },
  { title: "B.Tech Civil Engineering", level: "UG", campuses: ["Dehradun", "Bhimtal"], intro: "Infrastructure for smart cities.", bullets: ["Structural engineering fundamentals", "Geo-informatics and sustainability", "Smart city infrastructure"], about: "B.Tech Civil Engineering builds infrastructure skills for smart cities, with advanced training in modern construction, structural engineering, geo-informatics, environmental safety and urban planning.", eligibility: "10+2 PCM" },
  { title: "B.Tech Biotechnology", level: "UG", campuses: ["Dehradun"], intro: "Genetic and medical engineering.", bullets: ["Bio-informatics and microbiology", "Stem cell research", "Pharma and healthcare careers"], about: "B.Tech Biotechnology is a research-based program in genetic and medical engineering, covering bio-informatics, stem cells and microbiology for careers in pharma, food tech and healthcare research.", eligibility: "10+2 PCM/PCB" },

  // --- COMPUTER APPLICATIONS & IT ---
  { title: "BCA (Industry Integrated)", level: "UG", campuses: ["Dehradun", "Bhimtal", "Haldwani"], intro: "Practical-first approach to IT.", bullets: ["Web technology and apps", "Java and Python programming", "Industry coding standards"], about: "BCA (Industry Integrated) takes a practical-first approach to IT, moving past theory and straight into industry coding standards through web technology, Java, Python and mobile app development.", eligibility: "10+2 (50%)" },
  { title: "BCA (Hons.) AI & Data Science", level: "UG", campuses: ["Dehradun", "Haldwani"], intro: "Data-driven computer applications.", bullets: ["Working with big data", "Data visualization skills", "Machine learning models"], about: "BCA (Hons.) AI & Data Science is a data-driven computer applications program focused on applying AI tools in business and software environments, covering big data, data visualization and ML models.", eligibility: "10+2 (50%)" },
  {  title: "BCA (Hons.) Cyber Security", level: "UG", campuses: ["Dehradun"],intro: "Specialized defense against digital threats.", bullets: ["Ethical hacking and cryptography", "Enterprise network defense", "Data privacy and security"], about: "BCA (Hons.) Cyber Security is a 3-year honors program focused on securing enterprise networks and data privacy, with training in ethical hacking, cryptography and network defense.", eligibility: "10+2 with Maths (50%)" },
  { title: "B.Sc. IT", level: "UG", campuses: ["Dehradun", "Haldwani"], intro: "Core Information Technology science.", bullets: ["Computer networks and security", "Database management systems", "Information systems science"], about: "B.Sc. IT is a core information technology program offering a scientific exploration of information systems and network architecture, with study of networks, database management and security.", eligibility: "10+2 with Maths" },
  { title: "B.Sc. (Hons.) Computer Science", level: "UG", campuses: ["Dehradun"], intro: "Theoretical foundations of CS.", bullets: ["Algorithms and data structures", "Theory of computation", "Rigorous academic foundations"], about: "B.Sc. (Hons.) Computer Science is a rigorous academic program in the theoretical foundations of computing, exploring the \"why\" behind computing through algorithms, data structures and computation theory.", eligibility: "10+2 with Maths" },

  // --- MANAGEMENT & COMMERCE ---
  { title: "BBA (Professional/Hons.)", level: "UG", campuses: ["Dehradun", "Bhimtal", "Haldwani"], intro: "Elite management foundation.", bullets: ["Digital marketing and entrepreneurship", "Leadership and HR", "Real-world business strategy"], about: "BBA (Professional/Hons.) builds an elite management foundation focused on leadership, case studies and real-world business strategy, with study across digital marketing, entrepreneurship and HR.", eligibility: "10+2 Any Stream" },
  { title: "BBA Airport & Airline Mgmt.", level: "UG", campuses: ["Dehradun"], intro: "Career in the skies and aviation hubs.", bullets: ["Aviation law essentials", "Airport ground operations", "Airline hospitality management"], about: "BBA Airport & Airline Management is a niche program for the booming global airline industry, preparing students for careers in aviation hubs through aviation law, ground operations and hospitality.", eligibility: "10+2 Any Stream" },
  { title: "B.Com (Hons.) with Research", level: "UG", campuses: ["Dehradun", "Bhimtal", "Haldwani"], intro: "Premium commerce degree.", bullets: ["Audit and finance", "Corporate law studies", "ACCA and CMA integration"], about: "B.Com (Hons.) with Research is a premium commerce degree offering advanced study in audit, finance and corporate law, often integrated with global certifications like ACCA or CMA.", eligibility: "10+2 Any Stream" },

  // --- DESIGN & CREATIVE ARTS ---
  { title: "B.Design (Fashion Design)", level: "UG", campuses: ["Dehradun"], intro: "From sketch to the runway.", bullets: ["Textiles and styling", "Garment construction skills", "Global fashion trends"], about: "B.Design (Fashion Design) takes students from sketch to the runway through a studio-intensive program in global fashion trends and production, covering textiles, styling and garment construction.", eligibility: "10+2 Any Stream" },
  { title: "B.Design (Animation & Gaming)", level: "UG", campuses: ["Dehradun", "Haldwani"], intro: "Visual effects and game mechanics.", bullets: ["3D modeling and VFX", "Game engine training", "Professional-grade production labs"], about: "B.Design (Animation & Gaming) offers high-end training in visual effects and game mechanics for the film and gaming industries, using professional-grade labs for 3D modeling, VFX and game engines.", eligibility: "10+2 Any Stream" },
  { title: "B.Design (UX/UI Design)", level: "UG", campuses: ["Dehradun"], intro: "Designing digital experiences.", bullets: ["User research methods", "Prototyping and interaction design", "Designing digital experiences"], about: "B.Design (UX/UI Design) focuses on how people interact with apps and websites, training students in user research, prototyping and interaction design to create better digital products.", eligibility: "10+2 Any Stream" },
  { title: "Bachelor of Fine Arts (BFA)", level: "UG", campuses: ["Dehradun"], intro: "Professional visual arts training.", bullets: ["Painting and sculpture", "Applied arts training", "Gallery and agency careers"], about: "The Bachelor of Fine Arts offers professional visual arts training that nurtures creative expression through painting, sculpture and applied arts, preparing students for gallery and agency careers.", eligibility: "10+2 Any Stream" },

  // --- HUMANITIES & SOCIAL SCIENCES ---
  { title: "BA (Hons.) English", level: "UG", campuses: ["Dehradun", "Haldwani"], intro: "Literature and professional writing.", bullets: ["Literary criticism and linguistics", "Creative writing practice", "Professional communication skills"], about: "BA (Hons.) English combines literature with professional writing, offering a deep dive into global literature, literary criticism and linguistics alongside creative writing and advanced communication skills.", eligibility: "10+2 (50%)" },
  { title: "BA (Hons.) Psychology", level: "UG", campuses: ["Dehradun"], intro: "Understanding the human mind.", bullets: ["Clinical psychology foundations", "Social behavior studies", "Counseling and therapy"], about: "BA (Hons.) Psychology is the scientific study of mental processes and behavior, covering clinical psychology, social behavior and counseling to prepare students for careers in therapy and HR.", eligibility: "10+2 Any Stream" },
  { title: "BA (Hons.) Economics", level: "UG", campuses: ["Dehradun"], intro: "Policy, markets, and financial logic.", bullets: ["Macroeconomics and econometrics", "Finance and markets", "Policy and resource allocation"], about: "BA (Hons.) Economics explores policy, markets and financial logic, focusing on how resources are allocated and how global financial systems work, through macroeconomics, econometrics and finance.", eligibility: "10+2 Any Stream" },
  { title: "BJMC (Journalism)", level: "UG", campuses: ["Dehradun", "Haldwani"], intro: "Digital and broadcast storytelling.", bullets: ["News reporting skills", "Film and video production", "Public relations training"], about: "BJMC offers extensive training in digital and broadcast storytelling, covering modern media, newsroom ethics, news reporting, film production, video journalism and public relations.", eligibility: "10+2 Any Stream" },

  // --- AGRICULTURE & ALLIED SCIENCES ---
  { title: "B.Sc. (Hons.) Agriculture", level: "UG", campuses: ["Dehradun"], intro: "Scientific and smart farming.", bullets: ["Soil science and horticulture", "Seed technology studies", "Modern agri-entrepreneurship skills"], about: "B.Sc. (Hons.) Agriculture combines biology with business for scientific, smart farming and modern agri-entrepreneurship, with study in soil science, horticulture and seed technology.", eligibility: "10+2 PCM/PCB/Agri" },
  { title: "B.Sc. (Hons.) Forensic Science", level: "UG", campuses: ["Dehradun"], intro: "CSI and crime scene investigation.", bullets: ["Ballistics and toxicology", "DNA profiling techniques", "Crime scene investigation"], about: "B.Sc. (Hons.) Forensic Science is the technical study of evidence used to help solve crimes and legal disputes, covering crime scene investigation, ballistics, DNA profiling and toxicology.", eligibility: "10+2 PCB/PCM" },
  { title: "B.Sc. Food Technology", level: "UG", campuses: ["Dehradun"], intro: "The science of food safety and processing.", bullets: ["Food safety standards", "Nutritional chemistry studies", "Food processing and packaging"], about: "B.Sc. Food Technology covers the science of food safety and processing, focusing on how raw materials become consumer food products, with study of nutritional chemistry and packaging.", eligibility: "10+2 PCB/PCM" },
  {  title: "B.Sc. Medical Microbiology", level: "UG", campuses: ["Dehradun", "Bhimtal"], intro: "The science of pathogens and immunity.", bullets: ["Virology and pathology", "Clinical lab technology", "Diagnostic and research careers"], about: "B.Sc. Medical Microbiology explores the science of pathogens and immunity, preparing students for roles in diagnostic labs, research and healthcare through clinical lab technology, virology and pathology.", eligibility: "10+2 with PCB" },

  // --- PHARMACY & HEALTHCARE ---
  { title: "B.Pharma", level: "UG", campuses: ["Dehradun", "Bhimtal"], intro: "Medicine manufacturing and drug research.", bullets: ["Pharmacology and drug analysis", "Clinical trials exposure", "PCI approved program"], about: "B.Pharma is a PCI-approved program in medicine manufacturing and drug research, covering pharmacology, drug analysis and clinical trials to prepare students for the pharmaceutical and research industries.", eligibility: "10+2 PCM/PCB" },
  { title: "B.Sc. Nursing", level: "UG", campuses: ["Bhimtal"], intro: "Noble career in patient care.", bullets: ["Clinical nursing practice", "Anatomy and patient care", "Hospital and community health"], about: "B.Sc. Nursing offers highly skilled training for a career in patient care, covering clinical practice and anatomy for work in hospital environments and community health services.", eligibility: "10+2 PCB (Min 17 years)" },

  // --- LAW & HOSPITALITY ---
  { title: "BA LLB / BBA LLB", level: "UG", campuses: ["Dehradun"], intro: "5-Year integrated legal studies.", bullets: ["5-year integrated degree", "Moot court practice", "Corporate law and litigation"], about: "BA LLB and BBA LLB are 5-year integrated programs approved by the Bar Council of India, merging law with arts or business through moot court, corporate law and litigation training.", eligibility: "10+2 (Min 45%)" },
  { title: "Bachelor of Hotel Management (BHM)", level: "UG", campuses: ["Haldwani", "Dehradun"], intro: "Global careers in luxury hospitality.", bullets: ["Culinary arts training", "Front office operations", "Event management skills"], about: "The Bachelor of Hotel Management prepares students for global careers in luxury hospitality, with professional training for five-star hotels, cruise lines and international resorts.", eligibility: "10+2 Any Stream" },

  // --- MANAGEMENT ---
  { 
    title: "MBA (Full Time)", 
    level: "PG", 
    campuses: ["Dehradun", "Bhimtal", "Haldwani"], 
    intro: "The gold standard of corporate leadership.", 
    bullets: ["Dual specialization options", "International study tours", "Placements in top MNCs"], 
    about: "The full-time MBA offers an industry-aligned curriculum with specializations in Finance, Marketing, HR, IT and Supply Chain, built on case-study learning and global business ethics.", 
    eligibility: "Graduation (Min 50%) + GECET/CAT/MAT score" 
  },
  { 
    title: "MBA Agri-Business", 
    level: "PG", 
    campuses: ["Dehradun", "Haldwani"], 
    intro: "Bridging agriculture and corporate strategy.", 
    bullets: ["Agri supply chain management", "Rural marketing strategy", "Agri-tech finance studies"], 
    about: "MBA Agri-Business bridges agriculture and corporate strategy, preparing students to lead in the agricultural sector through the processing, marketing and distribution of farm products.", 
    eligibility: "Bachelor's in Agri/Science/Commerce (50%)" 
  },
  { 
    title: "MBA Hospital Administration", 
    level: "PG", 
    campuses: ["Dehradun"], 
    intro: "Managing healthcare in the modern world.", 
    bullets: ["Health policy studies", "Hospital operations management", "Medical law essentials"], 
    about: "MBA Hospital Administration offers specialized management training for the healthcare industry, insurance sectors and large-scale hospital chains, covering health policy, operations and medical law.", 
    eligibility: "Graduation in any stream (50%)" 
  },

  { 
  title: "MBA (Business Analytics)", 
  level: "PG", 
  campuses: ["Dehradun"], 
  intro: "Leading with data-driven strategy.", 
  bullets: ["Data visualization skills", "Predictive modeling techniques", "Tableau and R tools"], 
  about: "MBA (Business Analytics) is a modern MBA track in data-driven strategy, focused on using big data to solve complex business problems through visualization, predictive modeling, Tableau and R.", 
  eligibility: "Graduation (50%) + CAT/MAT/GECET" 
 },

  // --- COMPUTER APPLICATIONS & TECHNOLOGY ---
  { 
    title: "MCA (General)", 
    level: "PG", 
    campuses: ["Dehradun", "Bhimtal", "Haldwani"], 
    intro: "Advanced software engineering and computing.", 
    bullets: ["Full stack development", "Cloud architecture skills", "Advanced Java and Python"], 
    about: "MCA (General) is an advanced software engineering program covering software life cycles, advanced database systems and enterprise-level application development, with full stack and cloud training.", 
    eligibility: "BCA / B.Sc (IT/CS) with 50%" 
  },
  { 
    title: "MCA AI & Data Science", 
    level: "PG", 
    campuses: ["Dehradun", "Bhimtal"], 
    intro: "Intelligent systems for the next decade.", 
    bullets: ["Neural networks training", "Deep learning systems", "Predictive analytics skills"], 
    about: "MCA AI & Data Science focuses on building algorithms that let machines learn from and process massive data sets, through neural networks, deep learning and predictive analytics.", 
    eligibility: "BCA / B.Sc (IT/CS) with 50%" 
  },
  { 
    title: "M.Tech CSE", 
    level: "PG", 
    campuses: ["Dehradun", "Haldwani"], 
    intro: "Research-led computing for engineers.", 
    bullets: ["Research methodologies training", "Advanced high-level computing", "Data security studies"], 
    about: "M.Tech CSE offers research-led computing for engineers, ideal for students aiming for R&D roles in leading tech companies or pursuing a PhD path in Computer Science.", 
    eligibility: "B.Tech/BE in CSE/IT (50%)" 
  },

  // --- DESIGN & CREATIVE ARTS ---
  { 
    title: "M.Sc Animation & Multimedia", 
    level: "PG", 
    campuses: ["Dehradun"], 
    intro: "Creating cinematic and gaming magic.", 
    bullets: ["VFX pipeline training", "3D character animation", "Game design skills"], 
    about: "M.Sc Animation & Multimedia is an advanced, production-oriented program for visual effects, digital filmmaking and high-end gaming, with training in 3D character animation and game design.", 
    eligibility: "Graduation in any stream (Portfolio based)" 
  },
  { 
    title: "Master of Fine Arts (MFA)", 
    level: "PG", 
    campuses: ["Dehradun"], 
    intro: "Professional mastery in visual arts.", 
    bullets: ["Studio practice focus", "Art history studies", "Individual exhibition work"], 
    about: "The Master of Fine Arts builds professional mastery in visual arts, focusing on individual artistic voice through painting, sculpture and contemporary art theory.", 
    eligibility: "BFA (Bachelor of Fine Arts)" 
  },

  // --- COMMERCE, LAW & HUMANITIES ---
  { 
    title: "M.Com", 
    level: "PG", 
    campuses: ["Dehradun", "Haldwani"], 
    intro: "Expertise in trade, finance, and accounting.", 
    bullets: ["Auditing and corporate taxation", "Business economics studies", "CA/CS/NET exam preparation"], 
    about: "M.Com builds expertise in trade, finance and accounting through advanced study of financial management and commerce, preparing students for CA, CS and NET exams.", 
    eligibility: "B.Com / BBA (50%)" 
  },
  { 
    title: "LLM (Master of Laws)", 
    level: "PG", 
    campuses: ["Dehradun"], 
    intro: "Specialized legal research and practice.", 
    bullets: ["Corporate law specialization", "Intellectual property law", "Human rights studies"], 
    about: "LLM (Master of Laws) is a 1-year postgraduate program for specialized legal research and practice in niche legal domains, along with preparation for judicial services.", 
    eligibility: "LLB / Integrated Law Degree" 
  },
  { 
    title: "MA Journalism & Mass Comm.", 
    level: "PG", 
    campuses: ["Dehradun"], 
    intro: "Shaping stories for the digital era.", 
    bullets: ["Film production training", "Digital PR skills", "Broadcast news reporting"], 
    about: "MA Journalism & Mass Communication offers comprehensive training in media management, news ethics and professional content creation across all platforms, shaping stories for the digital era.", 
    eligibility: "Graduation in any stream" 
  },
  { 
    title: "MA English", 
    level: "PG", 
    campuses: ["Dehradun"], 
    intro: "Advanced studies in literature and language.", 
    bullets: ["Modernist literature studies", "Linguistics and criticism", "Creative writing practice"], 
    about: "MA English offers advanced study of literature and language, exploring global literature, literary criticism and professional communication for students pursuing academic careers.", 
    eligibility: "Graduation with English major" 
  },

  // --- PHARMACY & SCIENCES ---
  { 
    title: "M.Pharma Pharmaceutics", 
    level: "PG", 
    campuses: ["Bhimtal"], 
    intro: "The science of drug delivery systems.", 
    bullets: ["Formulation development training", "Clinical trials exposure", "QA and QC practices"], 
    about: "M.Pharma Pharmaceutics explores the science of drug delivery systems, with research-focused study of how medicines are processed and delivered for maximum patient safety.", 
    eligibility: "B.Pharma (GPAT preferred)" 
  },
  { 
    title: "M.Sc Agriculture", 
    level: "PG", 
    campuses: ["Dehradun"], 
    intro: "Advanced Agronomy and Horticulture.", 
    bullets: ["Soil science research", "Seed technology studies", "Plant genetics training"], 
    about: "M.Sc Agriculture offers advanced study in agronomy and horticulture, with deep research into crop yields, sustainable farming and genetic improvements for high-tech agriculture.", 
    eligibility: "B.Sc Agriculture (Hons)" 
  },

  { 
    title: "Diploma in Computer Science Engineering", 
    level: "Diploma", 
    campuses: ["Dehradun", "Bhimtal", "Haldwani"], 
    intro: "Foundation in software, hardware, and networking.", 
    bullets: ["Programming basics training", "Web development skills", "IT infrastructure fundamentals"], 
    about: "This 3-year diploma (2 years via lateral entry) builds a foundation in computing fundamentals, and graduates can directly enter the 2nd year of B.Tech CSE.", 
    eligibility: "10th Pass (with Maths & Science)" 
  },
  { 
    title: "Diploma in Mechanical Engineering", 
    level: "Diploma", 
    campuses: ["Dehradun", "Bhimtal", "Haldwani"], 
    intro: "Hands-on training in machine design and production.", 
    bullets: ["Thermodynamics and mechanics basics", "AutoCAD design training", "Workshop technology practice"], 
    about: "The Diploma in Mechanical Engineering offers hands-on training in machine design and production, covering mechanics, materials science and manufacturing processes for heavy industry and automotive sectors.", 
    eligibility: "10th Pass (with Maths & Science)" 
  },
  { 
    title: "Diploma in Civil Engineering", 
    level: "Diploma", 
    campuses: ["Dehradun", "Bhimtal", "Haldwani"], 
    intro: "Basic training in infrastructure and construction.", 
    bullets: ["Surveying techniques training", "Building materials knowledge", "Structural engineering basics"], 
    about: "The Diploma in Civil Engineering prepares students for supervisory roles in construction projects, with a focus on roads, bridges and smart urban infrastructure.", 
    eligibility: "10th Pass (with Maths & Science)" 
  },
  { 
    title: "Diploma in Automobile Engineering", 
    level: "Diploma", 
    campuses: ["Dehradun", "Haldwani"], 
    intro: "Specialized study of vehicle systems and engines.", 
    bullets: ["Engine mechanics training", "EV technology studies", "Vehicle testing practice"], 
    about: "The Diploma in Automobile Engineering is a niche program in vehicle systems and engines, focused on automotive design, manufacturing and the emerging field of electric vehicles.", 
    eligibility: "10th Pass (with Maths & Science)" 
  },
  { 
    title: "D.Pharma (Diploma in Pharmacy)", 
    level: "Diploma", 
    campuses: ["Bhimtal"], 
    intro: "Foundational course for pharmacy practice.", 
    bullets: ["Drug storage practices", "Hospital pharmacy training", "Health education basics"], 
    about: "D.Pharma is a 2-year program that qualifies students to work as registered pharmacists and manage chemist shops or hospital dispensaries.", 
    eligibility: "10+2 with PCB/PCM" 
  }

];

  const wrapper = document.getElementById("scrollWrapper");
  const track = document.getElementById("scrollTrack");
  const campusDropdown = document.getElementById("campusFilterDropdown");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearSearchBtn");

  let currentCategory = "all";
  let currentCampus = "all";
  let scrollIndex = 0;
  let autoScrollTimer = null;
  let isInteracting = false;
  const CARD_WIDTH = 372; 

  function startAutoScroll() {
    stopAutoScroll();
    autoScrollTimer = setInterval(() => {
      if (isInteracting) return;
      scrollIndex++;
      const dataLength = track.children.length / 2;
      
      track.style.transition = "transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
      track.style.transform = `translateX(-${scrollIndex * CARD_WIDTH}px)`;

      if (scrollIndex >= dataLength) {
        setTimeout(() => {
          track.style.transition = "none";
          scrollIndex = 0;
          track.style.transform = "translateX(0)";
        }, 800);
      }
    }, 3000);
  }

  function stopAutoScroll() { clearInterval(autoScrollTimer); }

  wrapper.addEventListener("mouseenter", () => isInteracting = true);
  wrapper.addEventListener("mouseleave", () => {
    isInteracting = false;
    if (!searchInput.value && currentCategory === "all" && currentCampus === "all") startAutoScroll();
  });

  function attachHandlers() {
    document.querySelectorAll(".read-more-btn").forEach(btn => {
      btn.onclick = () => {
        const content = btn.previousElementSibling;
        const isExpanded = content.classList.contains("expanded");
        isInteracting = !isExpanded; 

        document.querySelectorAll(".course-content").forEach(c => {
          c.classList.remove("expanded");
          c.nextElementSibling.textContent = "READ DETAILS ▼";
        });

        if (!isExpanded) {
          content.classList.add("expanded");
          btn.textContent = "CLOSE DETAILS ▲";
        }
      };
    });

    document.querySelectorAll(".apply-btn").forEach(btn => {
      btn.onclick = () => { window.scrollTo({ top: 0, behavior: 'smooth' }); };
    });
  }

  function updateGallery() {
    const query = searchInput.value.toLowerCase().trim();
    const filtered = allPrograms.filter(p => {
      const matchesSearch = !query || `${p.title} ${p.about}`.toLowerCase().includes(query);
      const matchesCategory = currentCategory === "all" || p.level === currentCategory;
      const matchesCampus = currentCampus === "all" || p.campuses.includes(currentCampus);
      return matchesSearch && matchesCategory && matchesCampus;
    });
    renderCards(filtered, !query && currentCategory === "all" && currentCampus === "all");
  }

  function renderCards(data, loop = false) {
    track.innerHTML = "";
    scrollIndex = 0;
    track.style.transform = "translateX(0)";
    const list = loop ? [...data, ...data] : data;

    if (list.length === 0) {
        track.innerHTML = `<div class="col-span-full py-20 text-center text-gray-400 font-medium w-full">No programs found for these filters.</div>`;
        stopAutoScroll();
        return;
    }

    list.forEach((p) => {
      const card = document.createElement("div");
      card.className = "program-card bg-white rounded-2xl p-6 flex flex-col border border-gray-100 h-fit w-[340px] shadow-sm";
      card.innerHTML = `
        <div class="flex justify-between items-start mb-2">
          <h3 class="text-xl font-bold text-blue-900">${p.title}</h3>
          <span class="text-[10px] px-2 py-1 bg-blue-50 text-blue-600 font-bold rounded uppercase">${p.level}</span>
        </div>
        <div class="flex flex-wrap gap-1 mb-3">
          ${p.campuses.map(c => `<span class="text-[9px] bg-gray-50 text-gray-400 px-2 py-0.5 rounded border border-gray-100">${c}</span>`).join("")}
        </div>
        <p class="text-sm text-gray-500 mb-4 font-medium">${p.intro}</p>
        <div class="space-y-2 text-gray-600 text-sm">${p.bullets.map(b => `<div>• ${b}</div>`).join("")}</div>
        <div class="border-t border-gray-50 my-4"></div>
        <div class="course-content space-y-3">
          <p class="text-[13px] text-gray-700 leading-relaxed">${p.about}</p>
          <div class="bg-blue-50 p-3 rounded text-[11px] font-medium"><span class="text-blue-800 font-bold">ELIGIBILITY:</span> ${p.eligibility}</div>
          <button class="apply-btn w-full py-3 rounded-xl text-white text-xs font-bold bg-gradient-to-r from-blue-600 to-yellow-400 shadow-md">Apply Now</button>
        </div>
        <button class="mt-4 text-blue-600 text-[11px] font-bold self-start read-more-btn">READ DETAILS ▼</button>
      `;
      track.appendChild(card);
    });

    attachHandlers();
    if (loop) startAutoScroll(); else stopAutoScroll();
  }

  function populateCampusDropdown() {
    let camps = new Set();
    allPrograms.forEach(p => {
      if (currentCategory === "all" || p.level === currentCategory) {
        p.campuses.forEach(c => camps.add(c));
      }
    });
    campusDropdown.innerHTML = `<option value="all">All Campuses</option>`;
    camps.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = `GEHU ${c}`;
      campusDropdown.appendChild(opt);
    });
    campusDropdown.value = Array.from(camps).includes(currentCampus) ? currentCampus : "all";
  }

  campusDropdown.onchange = (e) => { currentCampus = e.target.value; updateGallery(); };

  filterBtns.forEach(btn => {
    btn.onclick = () => {
      filterBtns.forEach(b => {
        b.classList.remove("active", "text-white", "border-transparent");
        b.classList.add("text-gray-600", "border-gray-200");
      });
      btn.classList.add("active", "text-white", "border-transparent");
      btn.classList.remove("text-gray-600", "border-gray-200");
      currentCategory = btn.dataset.category;
      populateCampusDropdown();
      updateGallery();
    };
  });

  clearBtn.onclick = () => {
    searchInput.value = "";
    currentCategory = "all"; currentCampus = "all";
    filterBtns.forEach(b => {
      b.classList.remove("active", "text-white", "border-transparent");
      b.classList.add("text-gray-600", "border-gray-200");
      if(b.dataset.category === "all") b.classList.add("active");
    });
    populateCampusDropdown(); updateGallery();
  }

  searchInput.oninput = updateGallery;
  populateCampusDropdown();
  updateGallery();
});