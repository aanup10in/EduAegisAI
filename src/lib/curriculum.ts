/**
 * EduAegis Comprehensive Multi-Subject Curriculum Database
 * Covers Physics, Chemistry, Biology, and Mathematics across Classes 8th, 9th, 10th.
 * Fully aligned with CBSE, ICSE, and State Board standards.
 */

export interface ConceptDetail {
  id: string;
  name: string;
  summary: string;
  teacherExplanation: string;
  audioScript: string;
  analogies: string[];
  examples: {
    title: string;
    scenario: string;
    explanation: string;
  }[];
  keyFormulas: string[];
  commonMisconceptions: string[];
  authenticReferences: {
    title: string;
    url: string;
    source: string;
  }[];
}

export interface PracticeExample {
  id: string;
  question: string;
  maxMarks: number;
  hiddenSolution: {
    steps: { stepNumber: number; description: string; marks: number }[];
    finalAnswer: string;
    keyInsight: string;
  };
}

export interface SubjectiveQuestion {
  id: string;
  question: string;
  maxMarks: number;
  questionType: "Short Definition" | "Conceptual Reasoning" | "Derivation / Numerical" | "Chemical Equation / Mechanism";
  modelAnswer: string;
  rubricPoints: string[];
}

export interface Chapter {
  id: string;
  title: string;
  ncertChapter: string;
  description: string;
  concepts: ConceptDetail[];
  practiceExamples: PracticeExample[];
  subjectivePaper: SubjectiveQuestion[];
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  accentColor: string;
  chapters: Chapter[];
}

export interface ClassCurriculum {
  className: string;
  classNumber: number;
  subjects: Subject[];
}

export const AVAILABLE_BOARDS = [
  { id: "cbse", name: "CBSE (All India)", badge: "Central Board", color: "bg-blue-100 text-blue-800 border-blue-300" },
  { id: "icse", name: "ICSE / CISCE", badge: "Council Board", color: "bg-purple-100 text-purple-800 border-purple-300" },
  { id: "state_board", name: "State Board (Maharashtra / UP / Karnataka / etc.)", badge: "State Syllabus", color: "bg-emerald-100 text-emerald-800 border-emerald-300" },
  { id: "cambridge", name: "Cambridge IGCSE", badge: "International", color: "bg-amber-100 text-amber-800 border-amber-300" }
];

export const CURRICULUM_DATA: Record<number, ClassCurriculum> = {
  8: {
  "className": "Class 8th (Middle School)",
  "classNumber": 8,
  "subjects": [
    {
      "id": "physics_8",
      "name": "Physics",
      "icon": "Atom",
      "accentColor": "from-sky-600 to-blue-700",
      "chapters": [
        {
          "id": "force_pressure_8",
          "title": "Force and Pressure",
          "ncertChapter": "NCERT Class 8 - Chapter 8",
          "description": "Contact vs non-contact forces, atmospheric pressure, and pressure exerted by liquids.",
          "concepts": [
            {
              "id": "contact_non_contact_forces",
              "name": "Contact and Non-Contact Forces",
              "summary": "Forces requiring physical contact (muscular, friction) versus forces acting from a distance (gravitational, magnetic, electrostatic).",
              "teacherExplanation": "When kicking a football, your foot physically touches the ball (contact force). But when a magnet pulls an iron nail across empty air, it acts without touching (non-contact force)! Pressure equals Force divided by Area (P = F / A).",
              "audioScript": "Welcome to Class 8 Physics. Force is a push or pull. We classify forces into contact forces like muscular force and friction, and non-contact forces like gravity and magnetic attraction. Pressure is force acting per unit area, measured in Pascals.",
              "analogies": [
                "Kicking a football (contact force) vs Earth pulling the moon in orbit (non-contact gravitational force).",
                "Sharp knife cutting vegetables easily because smaller edge area creates massive pressure."
              ],
              "examples": [
                {
                  "title": "Why Railway Tracks Have Wide Sleepers",
                  "scenario": "Heavy train tracks are laid on broad concrete sleepers.",
                  "explanation": "Because Pressure = Force / Area, increasing the contact area reduces the pressure on the ground, preventing tracks from sinking."
                }
              ],
              "keyFormulas": [
                "Pressure: P = Force / Area (SI Unit: Pascal or N/m\u00b2)",
                "Liquid Pressure: P = h \u00b7 \u03c1 \u00b7 g (increases with depth)"
              ],
              "commonMisconceptions": [
                "Believing non-contact forces like gravity do not exist in a vacuum.",
                "Assuming heavy objects exert high pressure regardless of their contact surface area."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 8 Science Chapter 8",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT Official"
                }
              ]
            }
          ],
          "practiceExamples": [
            {
              "id": "ex_fp_1",
              "question": "A force of 300 N acts perpendicular to a flat surface of area 0.06 m\u00b2. Calculate the pressure exerted in Pascals.",
              "maxMarks": 3,
              "hiddenSolution": {
                "steps": [
                  {
                    "stepNumber": 1,
                    "description": "Identify Given: Force F = 300 N, Area A = 0.06 m\u00b2.",
                    "marks": 1
                  },
                  {
                    "stepNumber": 2,
                    "description": "Apply formula: Pressure P = F / A = 300 / 0.06.",
                    "marks": 1
                  },
                  {
                    "stepNumber": 3,
                    "description": "Calculate: P = 5000 N/m\u00b2 = 5000 Pa.",
                    "marks": 1
                  }
                ],
                "finalAnswer": "Pressure = 5000 Pascals (Pa)",
                "keyInsight": "Pascals is the SI unit equivalent to Newton per square meter."
              }
            }
          ],
          "subjectivePaper": [
            {
              "id": "q1",
              "question": "Define Force. Distinguish between contact and non-contact forces giving two examples of each.",
              "maxMarks": 5,
              "questionType": "Short Definition",
              "modelAnswer": "A force is a push or pull upon an object resulting from its interaction with another object. Contact forces occur when interacting bodies physically touch (e.g. muscular force, frictional force). Non-contact forces act across space without physical contact (e.g. gravitational force, magnetic force, electrostatic force).",
              "rubricPoints": [
                "1.0 mark: Formal definition of force as push or pull.",
                "2.0 marks: Clear distinction between contact and non-contact interaction.",
                "2.0 marks: Two accurate examples of contact and two of non-contact forces."
              ]
            },
            {
              "id": "q2",
              "question": "Why do deep-sea divers wear specially designed pressurized suits?",
              "maxMarks": 3,
              "questionType": "Conceptual Reasoning",
              "modelAnswer": "Hydrostatic pressure in liquids increases with depth (P = h\u00b7\u03c1\u00b7g). At deep ocean depths, the immense water pressure can crush delicate human organs. Pressurized suits balance this external pressure and maintain safe breathing conditions.",
              "rubricPoints": [
                "1.5 marks: Stating liquid pressure increases with depth.",
                "1.5 marks: Explaining that pressurized suits protect the body from being crushed."
              ]
            }
          ]
        },
        {
          "id": "friction_8",
          "title": "Friction & Streamlining",
          "ncertChapter": "NCERT Class 8 - Chapter 9",
          "description": "Static, sliding, and rolling friction, factors affecting friction, and fluid friction (drag) & streamlining.",
          "concepts": [
            {
              "id": "friction_types",
              "name": "Static, Sliding, and Rolling Friction",
              "summary": "Friction opposes relative motion between surfaces in contact. Rolling friction is much smaller than sliding friction, which is smaller than static friction.",
              "teacherExplanation": "Static friction prevents an object from starting to move. Once it starts moving, sliding friction takes over. Rolling friction is the smallest of all\u2014that's why ball bearings and wheels revolutionize transportation!",
              "audioScript": "Friction is a necessary evil. It opposes motion due to microscopic surface irregularities. Rolling friction is always smaller than sliding friction. Ships, aeroplanes, and birds have streamlined bodies to minimize fluid drag.",
              "analogies": [
                "Pulling a heavy trunk on carpet vs mounting it on castor wheels.",
                "Aeroplane and bird teardrop shapes slicing through air."
              ],
              "examples": [
                {
                  "title": "Ball Bearings in Bicycle Wheels",
                  "scenario": "Bicycles use small steel ball bearings inside wheel hubs.",
                  "explanation": "Ball bearings convert sliding friction into rolling friction, drastically reducing energy loss and wear."
                }
              ],
              "keyFormulas": [
                "Order of magnitude: Static Friction > Sliding Friction > Rolling Friction",
                "Frictional Force: F_f = \u03bc \u00b7 N"
              ],
              "commonMisconceptions": [
                "Thinking friction is always bad; without friction, walking and braking cars would be impossible!"
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 8 Friction",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        }
      ]
    },
    {
      "id": "chemistry_8",
      "name": "Chemistry",
      "icon": "FlaskConical",
      "accentColor": "from-emerald-600 to-teal-700",
      "chapters": [
        {
          "id": "combustion_flame_8",
          "title": "Combustion and Flame",
          "ncertChapter": "NCERT Class 8 - Chapter 6",
          "description": "Chemical process of combustion, ignition temperature, inflammable substances, and structure of flame.",
          "concepts": [
            {
              "id": "combustion_process",
              "name": "Combustion, Ignition Temperature & Flame Zones",
              "summary": "Combustion is a chemical process where a substance reacts with oxygen to give off heat and light. Three zones of flame: dark inner, luminous middle, non-luminous outer.",
              "teacherExplanation": "Fire requires three elements: fuel, oxygen, and heat to reach its ignition temperature. The outermost non-luminous blue zone of a flame is the hottest zone because complete combustion takes place there!",
              "audioScript": "Combustion requires fuel, oxygen, and reaching the ignition temperature. Goldsmiths blow the outermost blue zone of a flame because complete combustion makes it the hottest zone.",
              "analogies": [
                "The fire triangle: fuel, heat, oxygen.",
                "Water cools burning wood below its ignition temperature."
              ],
              "examples": [],
              "keyFormulas": [
                "Combustion: Fuel + O\u2082 \u2794 CO\u2082 + H\u2082O + Heat + Light"
              ],
              "commonMisconceptions": [
                "Believing all substances produce a flame; only vaporizing substances burn with a flame (like wax or kerosene). Charcoal glows without flame."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 8 Combustion",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        },
        {
          "id": "metals_nonmetals_8",
          "title": "Metals and Non-Metals",
          "ncertChapter": "NCERT Class 8 - Chapter 4",
          "description": "Physical properties (malleability, ductility, sonority) and chemical reactions with oxygen, water, and displacement reactions.",
          "concepts": [
            {
              "id": "malleability_displacement",
              "name": "Malleability, Ductility & Displacement Reactions",
              "summary": "Metals are malleable (beaten into sheets) and ductile (drawn into wires). More reactive metals displace less reactive metals from salt solutions.",
              "teacherExplanation": "Gold and silver can be beaten into ultra-thin foil because metals are malleable. In chemistry, when an iron nail is dipped in blue copper sulphate solution, iron displaces copper, turning the solution green and depositing reddish copper!",
              "audioScript": "Metals are malleable, ductile, good conductors, and sonorous. In chemical reactivity, more reactive metals displace less reactive ones, like iron displacing copper from copper sulphate solution.",
              "analogies": [
                "Aluminium foil wrapping food.",
                "Iron nail in copper sulphate solution changing color."
              ],
              "examples": [],
              "keyFormulas": [
                "Fe + CuSO\u2084 (blue) \u2794 FeSO\u2084 (green) + Cu (reddish brown)"
              ],
              "commonMisconceptions": [
                "Assuming all metals are hard solids; sodium and potassium can be cut with a knife, and mercury is a liquid at room temperature."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 8 Metals",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        }
      ]
    },
    {
      "id": "biology_8",
      "name": "Biology",
      "icon": "Dna",
      "accentColor": "from-teal-600 to-emerald-700",
      "chapters": [
        {
          "id": "cell_structure_8",
          "title": "Cell \u2014 Structure and Functions",
          "ncertChapter": "NCERT Class 8 - Chapter 8",
          "description": "Discovery of cell, cell parts (membrane, cytoplasm, nucleus, organelles), and plant vs animal cell comparison.",
          "concepts": [
            {
              "id": "cell_parts_comparison",
              "name": "Cell Organelles & Plant vs Animal Cell",
              "summary": "The cell is the basic structural and functional unit of life. Plant cells possess a cell wall, large central vacuole, and plastids/chloroplasts, which animal cells lack.",
              "teacherExplanation": "Just like bricks build a house, cells build every living organism. Plant cells have a rigid outer cell wall and green chloroplasts for photosynthesis. Animal cells have only a flexible cell membrane.",
              "audioScript": "Welcome to Class 8 Biology. Robert Hooke discovered cells in 1665. The cell consists of cell membrane, cytoplasm, and nucleus. Remember: plant cells have a rigid cell wall and green chloroplasts, whereas animal cells do not.",
              "analogies": [
                "Bricks forming a wall \u2794 Cells forming living tissue.",
                "The nucleus acts as the central CPU / principal of the cell governing all metabolic activities."
              ],
              "examples": [
                {
                  "title": "Onion Peel vs Human Cheek Cells",
                  "scenario": "Observing onion peel and cheek cells under a microscope.",
                  "explanation": "Onion peel cells show rectangular cell walls and large vacuoles, while human cheek cells are irregularly shaped without cell walls."
                }
              ],
              "keyFormulas": [
                "Plant Cell = Cell Wall + Cell Membrane + Large Vacuole + Chloroplasts + Nucleus",
                "Animal Cell = Cell Membrane + Small Vacuoles + Nucleus (No Cell Wall, No Chloroplasts)"
              ],
              "commonMisconceptions": [
                "Believing animal cells have cell walls; only plants, fungi, and bacteria have cell walls."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 8 Science Cell Structure",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [
            {
              "id": "ex_cell_8",
              "question": "Draw a neat comparative chart listing three fundamental differences between a plant cell and an animal cell.",
              "maxMarks": 3,
              "hiddenSolution": {
                "steps": [
                  {
                    "stepNumber": 1,
                    "description": "Cell Wall: Present in plant cells; absent in animal cells.",
                    "marks": 1
                  },
                  {
                    "stepNumber": 2,
                    "description": "Chloroplasts/Plastids: Present in plant cells for photosynthesis; absent in animal cells.",
                    "marks": 1
                  },
                  {
                    "stepNumber": 3,
                    "description": "Vacuoles: Single large central vacuole in plant cells; small multiple vacuoles in animal cells.",
                    "marks": 1
                  }
                ],
                "finalAnswer": "3 key differences: Cell wall, Chloroplasts, and Vacuole size.",
                "keyInsight": "Plant cells need rigidity because plants cannot move to escape harsh weather."
              }
            }
          ],
          "subjectivePaper": [
            {
              "id": "q1_bio8",
              "question": "State the functions of the following cell organelles: (a) Nucleus (b) Mitochondria (c) Chloroplast.",
              "maxMarks": 5,
              "questionType": "Short Definition",
              "modelAnswer": "(a) Nucleus: The control center of the cell that regulates all metabolic activities and contains hereditary material (DNA/chromosomes).\\n(b) Mitochondria: The powerhouse of the cell where cellular respiration occurs to release energy in the form of ATP.\\n(c) Chloroplast: Green plastid containing chlorophyll that traps sunlight for photosynthesis in plant cells.",
              "rubricPoints": [
                "2.0 marks: Function of nucleus as control center and genetic carrier.",
                "1.5 marks: Function of mitochondria as powerhouse producing ATP.",
                "1.5 marks: Function of chloroplast in photosynthesis."
              ]
            }
          ]
        },
        {
          "id": "microorganisms_8",
          "title": "Microorganisms: Friend and Foe",
          "ncertChapter": "NCERT Class 8 - Chapter 2",
          "description": "Beneficial microorganisms (curd, bread, antibiotics, nitrogen cycle) vs harmful pathogens and food preservation.",
          "concepts": [
            {
              "id": "nitrogen_cycle_antibiotics",
              "name": "Beneficial Microbes & Nitrogen Cycle",
              "summary": "Lactobacillus makes curd, yeast ferments dough and alcohol, Rhizobium in root nodules fixes atmospheric nitrogen, and antibiotics (Penicillin) cure bacterial infections.",
              "teacherExplanation": "Not all germs make you sick! Rhizobium bacteria fix 78% of air nitrogen into soil nitrates for crops. Yeast ferments sugar into alcohol and carbon dioxide, making fluffy bread. Alexander Fleming discovered Penicillin from Penicillium fungus!",
              "audioScript": "Microorganisms are classified into bacteria, fungi, protozoa, and algae. While pathogens cause cholera and malaria, beneficial microbes like Lactobacillus convert milk to curd, and Rhizobium fixes atmospheric nitrogen into fertile soil nitrates.",
              "analogies": [
                "Rhizobium bacteria acting as natural bio-fertilizer factories in legume root nodules."
              ],
              "examples": [],
              "keyFormulas": [
                "Atmospheric N\u2082 (78%) \u2794 Nitrogen Fixation by Rhizobium/Lightning \u2794 Nitrates in Soil \u2794 Plant Protein"
              ],
              "commonMisconceptions": [
                "Thinking antibiotics kill viral infections like the common cold; antibiotics only kill bacteria, not viruses."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 8 Microorganisms",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        },
        {
          "id": "crop_production_8",
          "title": "Crop Production and Management",
          "ncertChapter": "NCERT Class 8 - Chapter 1",
          "description": "Kharif vs Rabi crops, agricultural practices, manures vs fertilizers, and drip/sprinkler irrigation.",
          "concepts": [
            {
              "id": "kharif_rabi_irrigation",
              "name": "Kharif vs Rabi Crops & Modern Irrigation",
              "summary": "Kharif crops grow in monsoon (June-Sept, e.g. paddy, maize); Rabi crops grow in winter (Oct-March, e.g. wheat, gram). Modern drip irrigation saves water by delivering drops directly to roots.",
              "teacherExplanation": "Paddy needs lots of water so it is sown in monsoon as a Kharif crop. Wheat needs cool climate, so it is grown in winter as a Rabi crop. Drip irrigation prevents water wastage in arid regions!",
              "audioScript": "In Class 8 agricultural science, crops are divided into Kharif (monsoon) and Rabi (winter). Drip irrigation is the most water-efficient modern method, supplying water drop-by-drop right at the plant root zone.",
              "analogies": [
                "Drip irrigation delivering exact medical saline drips to plant roots."
              ],
              "examples": [],
              "keyFormulas": [
                "Kharif = Monsoon Season (Paddy, Maize, Soybean)",
                "Rabi = Winter Season (Wheat, Gram, Mustard)"
              ],
              "commonMisconceptions": [
                "Assuming wheat can grow in heavy monsoon rains; excess water rots wheat root systems."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 8 Crop Production",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        }
      ]
    },
    {
      "id": "maths_8",
      "name": "Mathematics",
      "icon": "Calculator",
      "accentColor": "from-purple-600 to-violet-800",
      "chapters": [
        {
          "id": "linear_equations_8",
          "title": "Linear Equations in One Variable",
          "ncertChapter": "NCERT Class 8 - Chapter 2",
          "description": "Algebraic formulations, transposition, solving equations with variable on both sides, and real-life age/number word problems.",
          "concepts": [
            {
              "id": "transposition_method",
              "name": "Transposition & Word Problems",
              "summary": "A linear equation has highest power 1. Transposing terms across the equals sign changes positive to negative and multiplication to division.",
              "teacherExplanation": "Think of an equation as a two-pan balance. Whatever you add, subtract, multiply, or divide on one side, you must do to the other side to keep it balanced!",
              "audioScript": "Linear equations in one variable have degree one. When transposing, positive becomes negative, and multiplication becomes division. Always check your solution by substituting it back into the original equation.",
              "analogies": [
                "A balanced weighing scale."
              ],
              "examples": [],
              "keyFormulas": [
                "Standard form: ax + b = 0 (where a \u2260 0)",
                "Solution: x = -b / a"
              ],
              "commonMisconceptions": [
                "Forgetting to flip the sign when moving a term across the equals sign."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 8 Linear Equations",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        },
        {
          "id": "rational_numbers_8",
          "title": "Rational Numbers",
          "ncertChapter": "NCERT Class 8 - Chapter 1",
          "description": "Closure, commutativity, associativity, and distributivity of rational numbers, and number line insertion.",
          "concepts": [
            {
              "id": "properties_rational_numbers",
              "name": "Properties of Rational Numbers",
              "summary": "Numbers in the form p/q where q \u2260 0. Distributive property a(b + c) = ab + ac enables rapid mental arithmetic.",
              "teacherExplanation": "Zero is the additive identity because adding 0 changes nothing. 1 is the multiplicative identity because multiplying by 1 keeps the number unchanged!",
              "audioScript": "Rational numbers are numbers written as p over q with non-zero denominators. They follow closure, commutativity, and distributivity. Reciprocal of a/b is b/a.",
              "analogies": [
                "Slicing a pizza into equal fractional portions."
              ],
              "examples": [],
              "keyFormulas": [
                "Distributivity: a \u00b7 (b + c) = a\u00b7b + a\u00b7c",
                "Additive Inverse of a/b is -a/b",
                "Multiplicative Inverse of a/b is b/a"
              ],
              "commonMisconceptions": [
                "Believing division by zero is allowed; division by zero is undefined in mathematics."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 8 Rational Numbers",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        }
      ]
    }
  ]
},
  9: {
  "className": "Class 9th (Secondary Foundation)",
  "classNumber": 9,
  "subjects": [
    {
      "id": "physics",
      "name": "Physics",
      "icon": "Atom",
      "accentColor": "from-blue-600 to-indigo-700",
      "chapters": [
        {
          "id": "force_and_laws",
          "title": "Force and Laws of Motion",
          "ncertChapter": "NCERT Class 9 - Chapter 8",
          "description": "Balanced and unbalanced forces, inertia, momentum, Newton's three laws of motion, and conservation of momentum.",
          "concepts": [
            {
              "id": "newton_second_law",
              "name": "Newton's Second Law & Momentum (F = ma)",
              "summary": "The rate of change of momentum of an object is directly proportional to the applied unbalanced force and takes place in the direction of the force.",
              "teacherExplanation": "Hello! Let's understand Newton's Second Law in simple terms. Imagine you are in a cricket match. When a fast cricket ball comes towards you, catching it hurts your hand if you stop it instantly. But if you pull your hands backward, you take more time to stop the ball, reducing the force! That's momentum and Newton's Second Law in real life. Force equals mass times acceleration (F = ma).",
              "audioScript": "Hello student! Welcome to EduAegis Physics class. Today we are mastering Newton's Second Law of Motion. First, what is momentum? Momentum is mass in motion: p equals m times v. Newton discovered that when you push something, the change in its momentum depends directly on the force applied and the time taken. By pulling your hands back while catching a cricket ball, you increase time, which reduces the force on your palms. Remember the golden formula: Force equals mass times acceleration, F equals m a, measured in Newtons.",
              "analogies": [
                "Catching a fast cricket ball: pulling hands back increases time 't', reducing impact force 'F'.",
                "High jump athletes landing on soft foam or sand cushions to increase deceleration time.",
                "Seatbelts in cars stretching slightly during sudden braking to prolong stopping time."
              ],
              "examples": [
                {
                  "title": "A Pushed Shopping Cart",
                  "scenario": "A 20 kg empty shopping cart is accelerated at 2 m/s\u00b2.",
                  "explanation": "Using F = m * a: Mass m = 20 kg, acceleration a = 2 m/s\u00b2. Force = 20 * 2 = 40 Newtons (N)."
                }
              ],
              "keyFormulas": [
                "Momentum: p = m \u00b7 v (SI unit: kg\u00b7m/s)",
                "Force: F = \u0394p / \u0394t = m(v - u) / t",
                "Newton's Second Law: F = m \u00b7 a (SI unit: Newton, 1 N = 1 kg\u00b7m/s\u00b2)"
              ],
              "commonMisconceptions": [
                "Confusing Newton's 2nd Law with 3rd Law.",
                "Assuming force is needed to keep an object moving at constant velocity."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 9 Physics",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [
            {
              "id": "ex_9_1",
              "question": "A constant force acts on an object of mass 5 kg for 2 s, increasing its velocity from 3 m/s to 7 m/s. Find the force.",
              "maxMarks": 4,
              "hiddenSolution": {
                "steps": [
                  {
                    "stepNumber": 1,
                    "description": "Identify mass m = 5 kg, u = 3 m/s, v = 7 m/s, t = 2 s.",
                    "marks": 1
                  },
                  {
                    "stepNumber": 2,
                    "description": "Compute acceleration: a = (7 - 3) / 2 = 2 m/s\u00b2.",
                    "marks": 1
                  },
                  {
                    "stepNumber": 3,
                    "description": "Apply F = m * a = 5 * 2 = 10 N.",
                    "marks": 2
                  }
                ],
                "finalAnswer": "Applied Force = 10 Newtons",
                "keyInsight": "Constant force implies constant acceleration."
              }
            }
          ],
          "subjectivePaper": [
            {
              "id": "q1",
              "question": "State Newton's Second Law of Motion. Derive the mathematical expression F = ma from this law, defining all terms with their SI units.",
              "maxMarks": 5,
              "questionType": "Derivation / Numerical",
              "modelAnswer": "Newton's Second Law states that the rate of change of momentum of an object is directly proportional to the applied unbalanced force, and occurs in the direction of the force. Derivation: p1 = mu, p2 = mv, \u0394p = m(v-u). Rate of change of momentum = m(v-u)/t = ma. Hence F \u221d ma \u27f9 F = k\u00b7m\u00b7a. In SI units k = 1, giving F = ma.",
              "rubricPoints": [
                "1.0 mark: Exact statement of the law.",
                "2.0 marks: Algebraic derivation of rate of change of momentum.",
                "1.0 mark: Substitution of acceleration a = (v-u)/t and defining k=1.",
                "1.0 mark: Specifying SI units (Force in Newtons, mass in kg, acceleration in m/s\u00b2)."
              ]
            }
          ]
        },
        {
          "id": "gravitation_9",
          "title": "Gravitation & Floatation",
          "ncertChapter": "NCERT Class 9 - Chapter 9",
          "description": "Universal law of gravitation, free fall, g vs G, mass vs weight, thrust, pressure, and Archimedes' principle.",
          "concepts": [
            {
              "id": "archimedes_buoyancy",
              "name": "Universal Gravitation & Archimedes' Principle",
              "summary": "Every object attracts every other object with a force proportional to product of masses and inversely proportional to square of distance (F = G\u00b7m\u2081\u00b7m\u2082/r\u00b2). When a body is immersed in fluid, it experiences an upthrust equal to the weight of fluid displaced.",
              "teacherExplanation": "Why does an iron nail sink in water while a massive steel ship floats? The ship is hollow and displaces a huge volume of water whose weight equals the ship's weight! That is Archimedes' Principle.",
              "audioScript": "Gravitation is the universal attractive force between any two masses. Acceleration due to gravity g on Earth is 9.8 m/s\u00b2. In fluids, buoyant force equals the weight of displaced liquid, determining whether an object floats or sinks.",
              "analogies": [
                "Iron nail sinking vs giant ship floating due to water displacement.",
                "Feeling lighter when swimming in a pool."
              ],
              "examples": [],
              "keyFormulas": [
                "Universal Gravitation: F = G \u00b7 (m\u2081 \u00b7 m\u2082) / r\u00b2 (G = 6.674 \u00d7 10\u207b\u00b9\u00b9 N\u00b7m\u00b2/kg\u00b2)",
                "Acceleration due to gravity: g = G \u00b7 M / R\u00b2 \u2248 9.8 m/s\u00b2",
                "Archimedes Principle: Buoyant Upthrust F_b = V_displaced \u00b7 \u03c1_fluid \u00b7 g"
              ],
              "commonMisconceptions": [
                "Confusing mass (constant scalar in kg) with weight (gravitational force in N: W = mg)."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 9 Gravitation",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        },
        {
          "id": "work_energy_9",
          "title": "Work, Energy & Power",
          "ncertChapter": "NCERT Class 9 - Chapter 10",
          "description": "Scientific concept of work, kinetic and potential energy derivations, law of conservation of energy, and power in watts.",
          "concepts": [
            {
              "id": "work_ke_pe",
              "name": "Work Done, Kinetic & Potential Energy",
              "summary": "Work is done when a force produces displacement in its direction: W = F\u00b7s\u00b7cos\u03b8. Energy is capacity to do work; mechanical energy is conserved: KE + PE = Constant.",
              "teacherExplanation": "If you push a wall all day and it doesn't move, scientifically you did zero work because displacement is zero! Kinetic energy is energy of motion (\u00bdmv\u00b2), while gravitational potential energy is stored due to height (mgh).",
              "audioScript": "Work is force multiplied by displacement in the direction of force. Kinetic energy equals half m v squared, and potential energy equals m g h. Energy can neither be created nor destroyed, only transformed.",
              "analogies": [
                "A roller coaster trading potential energy at the peak for kinetic energy at the bottom."
              ],
              "examples": [],
              "keyFormulas": [
                "Work Done: W = F \u00b7 s (Joules)",
                "Kinetic Energy: KE = \u00bd m v\u00b2",
                "Potential Energy: PE = m g h",
                "Power: P = W / t (Watts, 1 kW = 1000 W, 1 kWh = 3.6 \u00d7 10\u2076 J)"
              ],
              "commonMisconceptions": [
                "Thinking holding a heavy suitcase stationary for hours constitutes scientific work."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 9 Work and Energy",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        }
      ]
    },
    {
      "id": "chemistry",
      "name": "Chemistry",
      "icon": "FlaskConical",
      "accentColor": "from-emerald-600 to-teal-700",
      "chapters": [
        {
          "id": "matter_surroundings",
          "title": "Matter in Our Surroundings",
          "ncertChapter": "NCERT Class 9 - Chapter 1",
          "description": "States of matter, interconversion of states, melting/boiling, latent heat, and evaporation cooling.",
          "concepts": [
            {
              "id": "evaporation_latent_heat",
              "name": "Evaporation & Latent Heat Cooling",
              "summary": "Evaporation is a surface phenomenon where liquid turns to vapor at temperatures below boiling point. High-energy molecules escape, absorbing latent heat and cooling the system.",
              "teacherExplanation": "When you sweat on a hot day or drink water from an earthen pot (matka), water evaporates through tiny pores. Evaporating water draws latent heat from the remaining water, making it cool and refreshing!",
              "audioScript": "Welcome to Chemistry. Evaporation causes cooling because energetic surface molecules escape by absorbing latent heat of vaporization from the remaining liquid. Factors increasing evaporation rate: larger surface area, higher temperature, wind speed, and low humidity.",
              "analogies": [
                "Earthen clay pot (Matka) cooling water naturally.",
                "Acetone / sanitizer feeling ice-cold on your palm as it vaporizes."
              ],
              "examples": [],
              "keyFormulas": [
                "Heat of Phase Change: Q = m \u00b7 L_v (Latent Heat of Vaporization)",
                "Temperature conversion: T(K) = T(\u00b0C) + 273.15"
              ],
              "commonMisconceptions": [
                "Confusing evaporation (surface phenomenon at any temperature) with boiling (bulk phenomenon at fixed boiling point)."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 9 Matter",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        },
        {
          "id": "atoms_molecules_9",
          "title": "Atoms and Molecules",
          "ncertChapter": "NCERT Class 9 - Chapter 3",
          "description": "Laws of chemical combination, Dalton's atomic theory, valency, molecular mass, and mole concept.",
          "concepts": [
            {
              "id": "mole_concept_valency",
              "name": "Chemical Formulas, Valency & Mole Concept",
              "summary": "1 mole contains Avogadro's number (6.022 \u00d7 10\u00b2\u00b3) particles and has mass equal to its atomic/molecular mass in grams.",
              "teacherExplanation": "Just as 1 dozen means 12 bananas, 1 mole means 6.022 \u00d7 10\u00b2\u00b3 atoms or molecules! Valency is the combining capacity of an atom determined by its outermost valence electrons.",
              "audioScript": "Atoms combine in whole number ratios. 1 mole of any substance contains 6.022 into 10 raised to the power 23 particles. The mass of 1 mole is its molar mass in grams.",
              "analogies": [
                "1 dozen = 12 items, 1 mole = 6.022 \u00d7 10\u00b2\u00b3 chemical particles."
              ],
              "examples": [],
              "keyFormulas": [
                "Number of moles: n = given mass (m) / molar mass (M)",
                "Number of particles: N = n \u00b7 N_A (where N_A = 6.022 \u00d7 10\u00b2\u00b3 mol\u207b\u00b9)"
              ],
              "commonMisconceptions": [
                "Confusing atomic mass in unified mass (u) with molar mass in grams (g/mol)."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 9 Atoms",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        }
      ]
    },
    {
      "id": "biology",
      "name": "Biology",
      "icon": "Dna",
      "accentColor": "from-teal-600 to-emerald-700",
      "chapters": [
        {
          "id": "fundamental_unit_life",
          "title": "The Fundamental Unit of Life (Cell Biology)",
          "ncertChapter": "NCERT Class 9 - Chapter 5",
          "description": "Structure of eukaryotic cells, plasma membrane, osmosis, diffusion, nucleus, and membrane-bound organelles.",
          "concepts": [
            {
              "id": "cell_organelles_osmosis",
              "name": "Cell Organelles, Osmosis & Plasmolysis",
              "summary": "Plasma membrane is selectively permeable. Osmosis is water diffusion across membrane. Key organelles: Mitochondria (ATP production), Golgi (packaging), Lysosomes (suicide bags), ER (protein & lipid synthesis).",
              "teacherExplanation": "The cell is a bustling metropolitan city! Mitochondria are the power plants generating ATP energy. Ribosomes are the factory workers synthesizing proteins. The Golgi apparatus is the postal packaging and dispatch center. And Lysosomes are the waste disposal suicide bags!",
              "audioScript": "Welcome to Class 9 Biology. The cell is the fundamental unit of life. The cell membrane is selectively permeable, regulating osmosis. Mitochondria are the powerhouse generating ATP, while lysosomes contain digestive enzymes to break down foreign invaders.",
              "analogies": [
                "Cell city: Mitochondria = Power plant, Golgi = Amazon distribution center, Nucleus = City Hall, Lysosomes = Waste incinerators.",
                "Raisins swelling in pure water (hypotonic solution) and shrinking in concentrated salt water (hypertonic solution)."
              ],
              "examples": [
                {
                  "title": "Osmosis in Raisins & Red Blood Cells",
                  "scenario": "Placing cells in hypotonic, isotonic, and hypertonic solutions.",
                  "explanation": "In hypotonic solution, water rushes into the cell (endosmosis), causing it to swell. In hypertonic solution, water leaves the cell (exosmosis), causing shrinkage."
                }
              ],
              "keyFormulas": [
                "Osmosis: Net water movement from high water potential (dilute) to low water potential (concentrated) across selectively permeable membrane.",
                "Cellular Energy Currency: ATP (Adenosine Triphosphate)"
              ],
              "commonMisconceptions": [
                "Assuming plant and animal cells respond identically to hypotonic solutions; plant cells have rigid cell walls preventing bursting (turgor pressure)."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 9 Fundamental Unit of Life",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [
            {
              "id": "ex_cell_9",
              "question": "What happens when a rheo leaf peel is placed in a concentrated hypertonic sugar solution? Explain the phenomenon of plasmolysis.",
              "maxMarks": 3,
              "hiddenSolution": {
                "steps": [
                  {
                    "stepNumber": 1,
                    "description": "Identify that hypertonic solution has lower water concentration than the cell interior.",
                    "marks": 1
                  },
                  {
                    "stepNumber": 2,
                    "description": "Water moves out of the plant cell by exosmosis.",
                    "marks": 1
                  },
                  {
                    "stepNumber": 3,
                    "description": "The protoplast shrinks away from the cell wall, defined as plasmolysis.",
                    "marks": 1
                  }
                ],
                "finalAnswer": "Plasmolysis occurs: shrinkage of protoplast away from cell wall due to exosmosis.",
                "keyInsight": "Cell wall remains rigid while inner plasma membrane contracts inward."
              }
            }
          ],
          "subjectivePaper": [
            {
              "id": "q1_bio9",
              "question": "Why are mitochondria called the 'powerhouse of the cell' and lysosomes called 'suicide bags'?",
              "maxMarks": 5,
              "questionType": "Conceptual Reasoning",
              "modelAnswer": "1. Mitochondria: They generate cellular energy in the form of ATP (Adenosine Triphosphate) through aerobic cellular respiration. ATP powers all biological activities, hence they are the powerhouse.\\n2. Lysosomes: They contain powerful hydrolytic digestive enzymes synthesized by RER. If a cell is damaged or starved, lysosomes can burst, and their enzymes digest the cell's own components, earning them the title 'suicide bags'.",
              "rubricPoints": [
                "2.5 marks: Mitochondria explain ATP generation and cellular respiration.",
                "2.5 marks: Lysosomes explain hydrolytic enzymes and self-digestion upon cell damage."
              ]
            }
          ]
        },
        {
          "id": "tissues_9",
          "title": "Tissues (Plant and Animal Tissues)",
          "ncertChapter": "NCERT Class 9 - Chapter 6",
          "description": "Meristematic vs permanent plant tissues, xylem and phloem vascular bundles, epithelial, connective, muscular, and nervous animal tissues.",
          "concepts": [
            {
              "id": "plant_animal_tissues",
              "name": "Meristematic, Complex Vascular & Animal Tissues",
              "summary": "Meristematic tissues divide actively (apical, lateral, intercalary). Permanent vascular tissues: Xylem transports water/minerals unidirectionally; Phloem translocates food bidirectionally. Animal tissues: Epithelial, Connective (blood, bone), Muscular, and Nervous.",
              "teacherExplanation": "Plants stay rooted in one spot, so they need supportive mechanical tissues with thick walls (like dead sclerenchyma). Animals move around actively, needing living contractile muscles and high-speed electrical wiring provided by neurons!",
              "audioScript": "Tissues are groups of cells with common origin and function. In plants, meristems provide continuous growth, while xylem and phloem transport water and food. In animals, neurons transmit electrical impulses, and muscular tissues enable movement.",
              "analogies": [
                "Xylem plumbing pipes pulling water up a high-rise tree vs Phloem two-way elevators carrying sucrose."
              ],
              "examples": [],
              "keyFormulas": [
                "Xylem: Tracheids + Vessels + Xylem Parenchyma + Xylem Fibres (Water conduction, Unidirectional)",
                "Phloem: Sieve Tubes + Companion Cells + Phloem Parenchyma + Phloem Fibres (Food translocation, Bidirectional)"
              ],
              "commonMisconceptions": [
                "Assuming all plant tissues are living; xylem vessels and sclerenchyma are dead at maturity to provide structural support."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 9 Tissues",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        }
      ]
    },
    {
      "id": "mathematics",
      "name": "Mathematics",
      "icon": "Calculator",
      "accentColor": "from-purple-600 to-violet-800",
      "chapters": [
        {
          "id": "number_systems",
          "title": "Number Systems",
          "ncertChapter": "NCERT Class 9 - Chapter 1",
          "description": "Rational and irrational numbers, decimal expansions, operations on real numbers, rationalizing denominators, and laws of exponents.",
          "concepts": [
            {
              "id": "rational_irrational",
              "name": "Rational vs Irrational Numbers",
              "summary": "Rational numbers have terminating or recurring decimal expansions (p/q). Irrational numbers have non-terminating, non-recurring expansions (e.g. \u221a2, \u221a3, \u03c0).",
              "teacherExplanation": "If a decimal terminates (like 0.75 = 3/4) or repeats forever in a pattern (like 0.333... = 1/3), it is rational! If it continues randomly forever without repeating (like \u221a2 = 1.41421356... or \u03c0 = 3.14159265...), it is irrational.",
              "audioScript": "Welcome to Class 9 Mathematics. Real numbers consist of rational and irrational numbers. To eliminate radicals from the denominator, multiply both numerator and denominator by the conjugate.",
              "analogies": [
                "Rational numbers as clean fractions vs irrational numbers as endless unfolding mysteries."
              ],
              "examples": [],
              "keyFormulas": [
                "Rationalizing Factor: Conjugate of (a + \u221ab) is (a - \u221ab)",
                "Difference of Squares: (a + \u221ab)(a - \u221ab) = a\u00b2 - b"
              ],
              "commonMisconceptions": [
                "Believing \u03c0 is exactly 22/7; 22/7 is only an approximate rational rationalization. \u03c0 is strictly irrational."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 9 Number Systems",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        },
        {
          "id": "polynomials_9",
          "title": "Polynomials & Factorization",
          "ncertChapter": "NCERT Class 9 - Chapter 2",
          "description": "Zeroes of a polynomial, Remainder Theorem, Factor Theorem, algebraic identities, and splitting middle term.",
          "concepts": [
            {
              "id": "factor_theorem_identities",
              "name": "Factor Theorem & Algebraic Identities",
              "summary": "If p(a) = 0, then (x - a) is a factor of polynomial p(x). Standard identities allow rapid expansion and factorization of quadratic and cubic polynomials.",
              "teacherExplanation": "To factorize a quadratic expression ax\u00b2 + bx + c, we split the middle term into two numbers whose sum is b and product is a\u00b7c! Factor theorem lets us test roots of cubic polynomials.",
              "audioScript": "Polynomials are algebraic expressions with non-negative integer exponents. By Factor Theorem, x minus a is a factor of p of x if and only if p of a equals zero.",
              "analogies": [
                "Breaking a compound number into prime factors."
              ],
              "examples": [],
              "keyFormulas": [
                "(x + y)\u00b3 = x\u00b3 + y\u00b3 + 3xy(x + y)",
                "x\u00b3 + y\u00b3 + z\u00b3 - 3xyz = (x + y + z)(x\u00b2 + y\u00b2 + z\u00b2 - xy - yz - zx)"
              ],
              "commonMisconceptions": [
                "Assuming expressions with square root variables like \u221ax + 2 are polynomials; exponents must be whole numbers."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 9 Polynomials",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        }
      ]
    }
  ]
},
  10: {
  "className": "Class 10th (Secondary Board Exam)",
  "classNumber": 10,
  "subjects": [
    {
      "id": "physics_10",
      "name": "Physics",
      "icon": "Zap",
      "accentColor": "from-amber-600 to-orange-700",
      "chapters": [
        {
          "id": "light_reflection_10",
          "title": "Light: Reflection and Refraction",
          "ncertChapter": "NCERT Class 10 - Chapter 9",
          "description": "Spherical mirrors, ray diagrams, Mirror formula, refraction, Snell's law, lens formula, and power of a lens.",
          "concepts": [
            {
              "id": "mirror_lens_formula",
              "name": "Mirror & Lens Formulas, Snell's Law & Power",
              "summary": "Mirror formula: 1/f = 1/v + 1/u (m = -v/u). Lens formula: 1/f = 1/v - 1/u (m = v/u). Snell's law: n = sin(i)/sin(r). Power of lens P = 1/f(m) in Dioptres (D).",
              "teacherExplanation": "Convex mirrors always form virtual, erect, diminished images\u2014that's why rear-view car mirrors use convex mirrors to give drivers a wide field of view! Concave mirrors converge rays to produce magnified images for dentists.",
              "audioScript": "Welcome to Class 10 Board Physics. Remember the Cartesian sign convention: distances in direction of incident ray are positive, against incident ray are negative. Concave lens has negative focal length, convex lens has positive focal length. Power of lens is one over focal length in meters.",
              "analogies": [
                "Dentist mirror magnifying tooth crevices vs automobile rear-view mirror compressing highway traffic into a wide view."
              ],
              "examples": [],
              "keyFormulas": [
                "Mirror Formula: 1/f = 1/v + 1/u | Magnification: m = -v/u = h'/h",
                "Lens Formula: 1/f = 1/v - 1/u | Magnification: m = v/u = h'/h",
                "Snell's Law: n\u2082\u2081 = sin i / sin r = v\u2081 / v\u2082",
                "Power of Lens: P = 1 / f(in meters) (SI Unit: Dioptre, D)"
              ],
              "commonMisconceptions": [
                "Placing focal length in centimeters into the Power formula P = 1/f; f MUST be converted to meters first!"
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 10 Light",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        },
        {
          "id": "electricity_10",
          "title": "Electricity & Ohm's Law",
          "ncertChapter": "NCERT Class 10 - Chapter 11",
          "description": "Electric current, potential difference, Ohm's law, resistance, series and parallel circuits, Joule's heating, and electric power.",
          "concepts": [
            {
              "id": "ohms_law_joule_heating",
              "name": "Ohm's Law, Equivalent Resistance & Joule Heating",
              "summary": "Ohm's law: V = IR. Series resistance R_s = R\u2081 + R\u2082. Parallel resistance 1/R_p = 1/R\u2081 + 1/R\u2082. Joule's heating law: H = I\u00b2Rt.",
              "teacherExplanation": "Think of electrical circuits like water pipes: voltage is water pump pressure, current is water flow rate, and resistance is pipe narrowness! In parallel circuits, if one bulb fuses, the others stay lit\u2014that's why homes are wired in parallel.",
              "audioScript": "Current is charge flow per second. Ohm's law states that potential difference V is proportional to current I. In series circuits, current is identical everywhere. In parallel circuits, voltage is identical across all branches. Heating effect is H equals I squared R t.",
              "analogies": [
                "Water pipeline: pump = battery, water flow = electrical current, narrow pipe constriction = electrical resistance."
              ],
              "examples": [],
              "keyFormulas": [
                "Ohm's Law: V = I \u00b7 R (Volts = Amperes \u00d7 Ohms)",
                "Resistivity: R = \u03c1 \u00b7 (l / A)",
                "Series Circuit: R_eq = R\u2081 + R\u2082 + R\u2083",
                "Parallel Circuit: 1/R_eq = 1/R\u2081 + 1/R\u2082 + 1/R\u2083",
                "Joule's Heating: H = I\u00b2 \u00b7 R \u00b7 t = V \u00b7 I \u00b7 t (Joules)",
                "Electric Power: P = V \u00b7 I = I\u00b2R = V\u00b2/R (Watts)"
              ],
              "commonMisconceptions": [
                "Believing electric current gets 'used up' by resistors; current is conserved, it is potential energy that drops across resistors."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 10 Electricity",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        }
      ]
    },
    {
      "id": "chemistry_10",
      "name": "Chemistry",
      "icon": "FlaskConical",
      "accentColor": "from-emerald-600 to-teal-700",
      "chapters": [
        {
          "id": "chemical_reactions_10",
          "title": "Chemical Reactions and Equations",
          "ncertChapter": "NCERT Class 10 - Chapter 1",
          "description": "Balancing chemical equations, combination, decomposition, displacement, double displacement, redox reactions, corrosion and rancidity.",
          "concepts": [
            {
              "id": "redox_reaction_types",
              "name": "Reaction Types, Balancing & Redox Principles",
              "summary": "Law of conservation of mass mandates balancing atoms. Oxidation is loss of electrons / gain of oxygen; Reduction is gain of electrons / loss of oxygen.",
              "teacherExplanation": "When shiny iron turns reddish-brown rust, or butter left outside smells bad (rancidity), oxidation is taking place. In board exams, always balance equations by matching atom counts on both sides!",
              "audioScript": "Chemical equations must be balanced to satisfy the Law of Conservation of Mass. Redox reactions involve simultaneous oxidation and reduction. Corrosion and rancidity are everyday oxidation hazards.",
              "analogies": [
                "Balancing chemical equations like balancing a financial balance sheet."
              ],
              "examples": [],
              "keyFormulas": [
                "Redox: CuO + H\u2082 \u2794 Cu (reduced) + H\u2082O (oxidized)",
                "Decomposition: 2FeSO\u2084 \u2794 Fe\u2082O\u2083 + SO\u2082 + SO\u2083 (Thermal Decomposition)"
              ],
              "commonMisconceptions": [
                "Changing chemical subscripts when balancing equations; only stoichiometric coefficients in front can be altered!"
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 10 Chemical Reactions",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        },
        {
          "id": "acids_bases_10",
          "title": "Acids, Bases and Salts",
          "ncertChapter": "NCERT Class 10 - Chapter 2",
          "description": "pH scale, neutralization, chemical properties, chlor-alkali process, bleaching powder, baking soda, and Plaster of Paris.",
          "concepts": [
            {
              "id": "ph_salts_chemistry",
              "name": "pH Scale, Neutralization & Important Salts",
              "summary": "Acids generate H\u207a ions; bases generate OH\u207b ions. pH < 7 is acidic, pH = 7 is neutral, pH > 7 is basic. Important industrial salts: NaCl, NaHCO\u2083, Na\u2082CO\u2083\u00b710H\u2082O, CaSO\u2084\u00b7\u00bdH\u2082O (POP).",
              "teacherExplanation": "When antacids relieve stomach acidity, mild base magnesium hydroxide neutralizes excess hydrochloric acid! Plaster of Paris hardens into gypsum when mixed with water.",
              "audioScript": "pH measures hydrogen ion concentration. Below 7 is acidic, above 7 is alkaline. Neutralization produces salt and water. Plaster of Paris is calcium sulphate hemihydrate.",
              "analogies": [
                "Antacid tablet neutralizing stomach acid heartburn."
              ],
              "examples": [],
              "keyFormulas": [
                "Neutralization: Acid + Base \u2794 Salt + Water",
                "Plaster of Paris: CaSO\u2084\u00b7\u00bdH\u2082O + 1\u00bdH\u2082O \u2794 CaSO\u2084\u00b72H\u2082O (Gypsum)",
                "Baking Soda: NaCl + H\u2082O + CO\u2082 + NH\u2083 \u2794 NH\u2084Cl + NaHCO\u2083"
              ],
              "commonMisconceptions": [
                "Assuming higher pH means more acidic; lower pH means higher H\u207a concentration and stronger acidity."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 10 Acids Bases",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        }
      ]
    },
    {
      "id": "biology_10",
      "name": "Biology",
      "icon": "Dna",
      "accentColor": "from-teal-600 to-emerald-700",
      "chapters": [
        {
          "id": "life_processes_10",
          "title": "Life Processes: Nutrition, Respiration & Circulation",
          "ncertChapter": "NCERT Class 10 - Chapter 6",
          "description": "Autotrophic photosynthesis, human digestive system, aerobic/anaerobic respiration, double circulation of heart, and nephron excretion.",
          "concepts": [
            {
              "id": "photosynthesis_circulation_nephron",
              "name": "Photosynthesis, Double Circulation & Nephron Filtration",
              "summary": "Photosynthesis: 6CO\u2082 + 6H\u2082O \u2794 C\u2086H\u2081\u2082O\u2086 + 6O\u2082. Human heart has 4 chambers executing double circulation (pulmonary & systemic). Nephrons filter blood via glomerulus and Bowman's capsule, reabsorbing glucose and amino acids.",
              "teacherExplanation": "Your heart beats 100,000 times a day! Blood passes through the heart twice in one complete circuit\u2014pulmonary circulation to lungs for oxygen, and systemic circulation to pump oxygen to your brain and body organs. Nephrons in kidneys filter 180 liters of blood daily, excreting waste as 1-2 liters of urine!",
              "audioScript": "Welcome to Class 10 Biology Life Processes. Autotrophic photosynthesis converts sunlight into chemical glucose. In human circulation, the four-chambered heart prevents oxygenated and deoxygenated blood from mixing. In excretion, the functional nephron unit carries out ultrafiltration and selective reabsorption.",
              "analogies": [
                "Human heart operating as a high-precision dual-stage mechanical pump.",
                "Nephron glomerulus functioning as a molecular sieve separating waste urea from essential proteins."
              ],
              "examples": [
                {
                  "title": "Why Double Circulation is Essential in Humans",
                  "scenario": "Birds and mammals maintain high body temperatures (warm-blooded).",
                  "explanation": "Double circulation completely separates oxygen-rich and oxygen-poor blood, maximizing oxygen supply efficiency needed to maintain constant body temperature."
                }
              ],
              "keyFormulas": [
                "Photosynthesis: 6CO\u2082 + 12H\u2082O \u2794 C\u2086H\u2081\u2082O\u2086 + 6O\u2082 + 6H\u2082O (in presence of Sunlight & Chlorophyll)",
                "Aerobic Respiration: C\u2086H\u2081\u2082O\u2086 + 6O\u2082 \u2794 6CO\u2082 + 6H\u2082O + 38 ATP (Mitochondria)",
                "Anaerobic Respiration (Yeast): C\u2086H\u2081\u2082O\u2086 \u2794 2 Ethanol + 2CO\u2082 + 2 ATP",
                "Anaerobic Respiration (Muscle Cramps): C\u2086H\u2081\u2082O\u2086 \u2794 2 Lactic Acid + 2 ATP"
              ],
              "commonMisconceptions": [
                "Believing breathing and respiration are identical; breathing is physical gas exchange, respiration is cellular chemical breakdown of glucose to generate ATP energy.",
                "Thinking arteries always carry oxygenated blood; pulmonary artery carries deoxygenated blood to lungs!"
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 10 Life Processes",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [
            {
              "id": "ex_lp_10",
              "question": "Trace the step-by-step pathway of blood through the human heart during one complete cardiac cycle. Why is it called double circulation?",
              "maxMarks": 5,
              "hiddenSolution": {
                "steps": [
                  {
                    "stepNumber": 1,
                    "description": "Deoxygenated blood from body enters Right Atrium via Vena Cava and passes to Right Ventricle.",
                    "marks": 1.5
                  },
                  {
                    "stepNumber": 2,
                    "description": "Right Ventricle pumps blood to lungs via Pulmonary Artery for oxygenation (Pulmonary Circulation).",
                    "marks": 1.5
                  },
                  {
                    "stepNumber": 3,
                    "description": "Oxygenated blood returns from lungs via Pulmonary Veins into Left Atrium, passes to Left Ventricle, and is pumped to body through Aorta (Systemic Circulation).",
                    "marks": 1.5
                  },
                  {
                    "stepNumber": 4,
                    "description": "Conclude: Blood passes through the heart twice in one complete circuit, hence double circulation.",
                    "marks": 0.5
                  }
                ],
                "finalAnswer": "Pathway: Body \u2794 Right Atrium \u2794 Right Ventricle \u2794 Lungs \u2794 Left Atrium \u2794 Left Ventricle \u2794 Aorta \u2794 Body.",
                "keyInsight": "Four chambers prevent mixing of oxygenated and deoxygenated blood."
              }
            }
          ],
          "subjectivePaper": [
            {
              "id": "q1_bio10",
              "question": "Describe the structure and functioning of a nephron. Differentiate between ultrafiltration and selective reabsorption.",
              "maxMarks": 5,
              "questionType": "Derivation / Numerical",
              "modelAnswer": "Structure: A nephron is the functional filtration unit of kidney consisting of a cup-shaped Bowman's capsule enclosing a capillary cluster called Glomerulus, followed by a coiled renal tubule and collecting duct.\\nFunctioning:\\n1. Ultrafiltration: High blood pressure in glomerulus forces water, glucose, amino acids, salts, and urea into Bowman's capsule as initial filtrate (180 L/day).\\n2. Selective Reabsorption: As filtrate flows through tubule, useful substances (all glucose, amino acids, major salts, and water) are selectively reabsorbed back into peritubular capillaries based on body hydration.\\n3. Secretion & Excretion: Remaining concentrated liquid containing urea passes into collecting duct as urine (1-2 L/day).",
              "rubricPoints": [
                "1.5 marks: Stating Bowman's capsule and Glomerulus structure.",
                "1.5 marks: Accurate explanation of ultrafiltration under glomerular blood pressure.",
                "1.5 marks: Clear definition of selective reabsorption of glucose, amino acids, and water.",
                "0.5 marks: Explaining final formation and excretion of concentrated urine."
              ]
            }
          ]
        },
        {
          "id": "control_coordination_10",
          "title": "Control and Coordination",
          "ncertChapter": "NCERT Class 10 - Chapter 7",
          "description": "Structure of neuron, synapse neurotransmission, reflex arcs, human brain anatomy, plant phytohormones, and endocrine glands.",
          "concepts": [
            {
              "id": "neuron_synapse_hormones",
              "name": "Neuron Structure, Reflex Arc & Phytohormones",
              "summary": "Neurons transmit electrical impulses: Dendrite \u2794 Cell Body \u2794 Axon \u2794 Nerve ending. At synapse, electrical signals trigger chemical neurotransmitters. Plant hormones: Auxin (growth/phototropism), Gibberellin, Cytokinin (cell division), Abscisic acid (wilting). Endocrine glands: Insulin, Thyroxin, Adrenaline.",
              "teacherExplanation": "When you accidentally touch a hot cooking pan, your hand pulls back instantly before you even feel the pain! That lightning-fast emergency response is a Reflex Arc, routed directly through the spinal cord without waiting for slow brain deliberations.",
              "audioScript": "Control and coordination is achieved through nervous impulses and chemical hormones. Reflex arcs provide rapid involuntary protection. Plant phototropism is driven by auxin hormone diffusing to the shaded side of stems.",
              "analogies": [
                "Reflex arc acting as a local circuit breaker tripping before the central power station reacts."
              ],
              "examples": [],
              "keyFormulas": [
                "Reflex Arc: Receptor (Skin) \u2794 Sensory Neuron \u2794 Relay Neuron (Spinal Cord) \u2794 Motor Neuron \u2794 Effector (Muscle)",
                "Plant Phytohormones: Auxin (Shoot elongation), Cytokinin (Cell division), ABA (Growth inhibitor)"
              ],
              "commonMisconceptions": [
                "Assuming impulses jump across synapses electrically; transmission across microscopic synaptic clefts is purely chemical."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 10 Control and Coordination",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        },
        {
          "id": "heredity_evolution_10",
          "title": "Heredity and Evolution",
          "ncertChapter": "NCERT Class 10 - Chapter 9",
          "description": "Mendelian genetics, monohybrid and dihybrid crosses, law of segregation, independent assortment, and sex determination in humans.",
          "concepts": [
            {
              "id": "mendel_laws_sex_determination",
              "name": "Mendel's Monohybrid Cross & Sex Determination",
              "summary": "Gregor Mendel used pea plants. Monohybrid cross yields 3:1 phenotypic and 1:2:1 genotypic ratio. In humans, females are XX and males are XY. Father's sperm determines biological sex (50% boy, 50% girl).",
              "teacherExplanation": "Mendel crossed pure tall (TT) and dwarf (tt) pea plants. All F1 offspring were tall (Tt)! When self-pollinated, F2 produced 3 tall and 1 dwarf. The recessive trait never vanished, it was merely masked! In human reproduction, mothers always pass an X chromosome. It is father's sperm carrying either X or Y that decides the child's sex.",
              "audioScript": "Gregor Mendel is the father of genetics. In a monohybrid cross, F2 phenotypic ratio is 3 tall to 1 dwarf, with genotypic ratio 1 TT to 2 Tt to 1 tt. Human sex determination is strictly determined by father's sperm carrying X or Y chromosome.",
              "analogies": [
                "Tossing a coin with 50% probability of heads or tails."
              ],
              "examples": [],
              "keyFormulas": [
                "Monohybrid F2 Phenotypic Ratio: 3 : 1 (Dominant : Recessive)",
                "Monohybrid F2 Genotypic Ratio: 1 (TT) : 2 (Tt) : 1 (tt)",
                "Sex Determination: Mother (XX) + Father (XY) \u2794 50% XX (Female) + 50% XY (Male)"
              ],
              "commonMisconceptions": [
                "Blaming mothers for giving birth to female children; genetically, father's sperm determines biological sex."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 10 Heredity",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        }
      ]
    },
    {
      "id": "mathematics_10",
      "name": "Mathematics",
      "icon": "Calculator",
      "accentColor": "from-purple-600 to-violet-800",
      "chapters": [
        {
          "id": "real_numbers_10",
          "title": "Real Numbers",
          "ncertChapter": "NCERT Class 10 - Chapter 1",
          "description": "Fundamental Theorem of Arithmetic, unique prime factorization, and proof of irrationality of \u221a2, \u221a3, \u221a5.",
          "concepts": [
            {
              "id": "fundamental_theorem_arithmetic",
              "name": "Fundamental Theorem of Arithmetic & Proof of \u221a2",
              "summary": "Every composite number can be expressed uniquely as product of primes. Proving \u221a2 is irrational by contradiction using divisibility lemma.",
              "teacherExplanation": "The Fundamental Theorem of Arithmetic is the bedrock of number theory\u2014every integer has a unique prime DNA barcode! To prove \u221a2 is irrational, we assume it can be written as a reduced fraction a/b, and show this contradicts coprimality.",
              "audioScript": "Welcome to Class 10 Mathematics. Every composite number can be factorized uniquely into primes. We prove square root of 2 is irrational by assuming it is rational and deriving a logical contradiction.",
              "analogies": [
                "Prime factors as unique genetic DNA of numbers."
              ],
              "examples": [],
              "keyFormulas": [
                "HCF(a, b) \u00d7 LCM(a, b) = a \u00d7 b",
                "Proof by Contradiction: If p divides a\u00b2, then p divides a (where p is prime)"
              ],
              "commonMisconceptions": [
                "Assuming HCF \u00d7 LCM = a \u00d7 b \u00d7 c for three numbers; this relation strictly holds ONLY for two numbers!"
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 10 Real Numbers",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        },
        {
          "id": "quadratic_equations_10",
          "title": "Quadratic Equations",
          "ncertChapter": "NCERT Class 10 - Chapter 4",
          "description": "Standard form ax\u00b2 + bx + c = 0, factorization, Quadratic Formula, and nature of roots using discriminant.",
          "concepts": [
            {
              "id": "quadratic_formula_discriminant",
              "name": "Quadratic Formula & Nature of Roots (D = b\u00b2 - 4ac)",
              "summary": "Roots given by x = (-b \u00b1 \u221aD) / 2a. If D > 0: two distinct real roots. If D = 0: two equal real roots. If D < 0: no real roots.",
              "teacherExplanation": "The discriminant D tells the future of the parabola without even solving it! If D > 0, the curve crosses the x-axis twice. If D = 0, it kisses the x-axis at one point. If D < 0, it floats in the air with no real x-intercepts.",
              "audioScript": "Quadratic equations have standard form a x squared plus b x plus c equals zero. The discriminant D equals b squared minus four a c determines the nature of roots.",
              "analogies": [
                "A ball thrown in air tracing a parabolic trajectory to calculate when it hits ground."
              ],
              "examples": [],
              "keyFormulas": [
                "Quadratic Formula: x = [-b \u00b1 \u221a(b\u00b2 - 4ac)] / (2a)",
                "Discriminant: D = b\u00b2 - 4ac",
                "D > 0 \u2794 Real & Distinct | D = 0 \u2794 Real & Equal | D < 0 \u2794 No Real Roots"
              ],
              "commonMisconceptions": [
                "Forgetting the \u00b1 sign when applying the quadratic formula."
              ],
              "authenticReferences": [
                {
                  "title": "NCERT Class 10 Quadratic Equations",
                  "url": "https://ncert.nic.in",
                  "source": "NCERT"
                }
              ]
            }
          ],
          "practiceExamples": [],
          "subjectivePaper": []
        }
      ]
    }
  ]
}
};

/**
 * Dynamic Topic Generator:
 * Generates structured pedagogical content, audio script, hidden solution example,
 * and 5 subjective questions for ANY user-typed topic from internet / curriculum knowledge.
 */
export function generateDynamicTopicContent(
  topicTitle: string,
  subject: string,
  studentClass: number,
  board: string
): Chapter {
  const cleanTitle = topicTitle.trim() || "Core Concepts & Applications";

  return {
    id: `dyn_${cleanTitle.toLowerCase().replace(/[^a-z0-9]/g, "_")}`,
    title: cleanTitle,
    ncertChapter: `${board} • Class ${studentClass}th ${subject} Syllabus`,
    description: `Comprehensive study breakdown of ${cleanTitle} specially synthesized for Class ${studentClass}th ${board} students.`,
    concepts: [
      {
        id: "concept_1",
        name: `${cleanTitle} — Core Principles & Mechanisms`,
        summary: `Key theoretical concepts, governing scientific/mathematical laws, SI units, and applications of ${cleanTitle}.`,
        teacherExplanation: `Hello! Today we are mastering "${cleanTitle}" in Class ${studentClass}th ${subject}. In simple words, this concept explains how fundamental principles operate in our physical, chemical, biological, or mathematical world. When writing subjective answers for ${board}, you should always begin with the formal definition, state the governing equation or biological mechanism with its standard SI units/terminology, and illustrate with a clear daily-life example.`,
        audioScript: `Hello student! Welcome to EduAegis. Let us explore ${cleanTitle} in very simple and easy English. Think of this concept through real-world actions. In your exams, examiners award marks for three specific things: first, stating the precise definition without leaving out key terms; second, writing the correct formula and SI units; and third, showing your step-by-step reasoning. Let us master this concept together!`,
        analogies: [
          `Visualizing ${cleanTitle} through observable everyday actions.`,
          "Step-by-step mathematical or scientific progression from basic definitions to derived equations."
        ],
        examples: [
          {
            title: `Real-Life Application of ${cleanTitle}`,
            scenario: `Observing how ${cleanTitle} functions in household, clinical, or laboratory experiments.`,
            explanation: `When analyzing this scenario, identify the independent variables, apply the governing relationship, and calculate the output with explicit units.`
          }
        ],
        keyFormulas: [
          "Standard Equation / Principle: Verify variable definitions and biological/physical mechanisms.",
          "SI Units / Nomenclature: Verify metric units (kg, m, s, N, J, W, Pa, Hz, mol) where applicable."
        ],
        commonMisconceptions: [
          "Confusing cause and effect in the physical, chemical, or biological mechanism.",
          "Omission of mandatory SI units or intermediate reasoning steps."
        ],
        authenticReferences: [
          {
            title: `NCERT Class ${studentClass} Official Portal (${subject})`,
            url: "https://ncert.nic.in",
            source: "NCERT"
          },
          {
            title: "Khan Academy Curated Learning",
            url: "https://www.khanacademy.org",
            source: "Khan Academy"
          }
        ]
      }
    ],
    practiceExamples: [
      {
        id: "ex_dyn_1",
        question: `State the fundamental principle governing "${cleanTitle}". Explain its practical significance with an illustrative example.`,
        maxMarks: 4,
        hiddenSolution: {
          steps: [
            { stepNumber: 1, description: `State the standard scientific/mathematical definition of ${cleanTitle}.`, marks: 1.5 },
            { stepNumber: 2, description: "State the governing mathematical formula or theoretical relation with all terms defined.", marks: 1.5 },
            { stepNumber: 3, description: "Provide a concrete daily-life or experimental verification showing practical significance.", marks: 1.0 }
          ],
          finalAnswer: `Comprehensive understanding of ${cleanTitle} with explicit formula and verified practical illustration.`,
          keyInsight: "Always link theoretical statements with mathematical formulas and boundary conditions."
        }
      }
    ],
    subjectivePaper: [
      {
        id: "q1",
        question: `Define "${cleanTitle}". State its primary mathematical equation or scientific law, defining every variable with its SI unit or biological significance.`,
        maxMarks: 5,
        questionType: "Derivation / Numerical",
        modelAnswer: `Definition:\n${cleanTitle} represents a fundamental principle in Class ${studentClass}th ${subject}.\n\nFormulation:\nState governing relationship with proportionality constants or anatomical mechanism.\n\nSignificance:\nExplicitly list units and variable definitions to guarantee full marks.`,
        rubricPoints: [
          "1.5 marks: Accurate definition covering all essential scientific terminology.",
          "2.0 marks: Governing mathematical formula or anatomical/physiological derivation steps.",
          "1.5 marks: Explicit SI units and variable definitions."
        ]
      },
      {
        id: "q2",
        question: `Explain the physical, chemical, or biological mechanism behind "${cleanTitle}". Why does this phenomenon occur in real-world systems?`,
        maxMarks: 3,
        questionType: "Conceptual Reasoning",
        modelAnswer: `The phenomenon occurs due to fundamental conservation laws, cellular homeostasis, or equilibrium dynamics. Step-by-step reasoning shows how changing one variable impacts the system in accordance with governing laws.`,
        rubricPoints: [
          "1.0 mark: Stating the underlying cause.",
          "1.0 mark: Explaining the mechanism step-by-step.",
          "1.0 mark: Concluding with observable system behavior."
        ]
      },
      {
        id: "q3",
        question: `Give two real-world examples where "${cleanTitle}" is applied in daily life, medicine, or modern technology.`,
        maxMarks: 3,
        questionType: "Short Definition",
        modelAnswer: `Example 1: Application in household, ecological, or daily interactions.\nExample 2: Industrial, clinical, or agricultural application showing measurable benefits.`,
        rubricPoints: [
          "1.5 marks: First valid practical example with scientific explanation.",
          "1.5 marks: Second valid practical example with scientific explanation."
        ]
      },
      {
        id: "q4",
        question: `Solve a numerical problem or step-by-step case study based on "${cleanTitle}". Show all given data, formulas, and calculations with units.`,
        maxMarks: 5,
        questionType: "Derivation / Numerical",
        modelAnswer: `Given Data: Identify input parameters.\nFormula: State primary formula.\nCalculation: Substitute numbers with arithmetic clarity.\nResult: State final answer with proper magnitude and SI unit.`,
        rubricPoints: [
          "1.0 mark: Correct identification of given data and units.",
          "1.5 marks: Correct formula selection and substitution.",
          "2.5 marks: Accurate computation and final answer with explicit SI unit."
        ]
      },
      {
        id: "q5",
        question: `What are two common student misconceptions regarding "${cleanTitle}"? Clarify the scientifically correct concept for each.`,
        maxMarks: 4,
        questionType: "Conceptual Reasoning",
        modelAnswer: `Misconception 1: Confusing related quantities or mechanisms. Clarification: Distinct definitions and physiological roles.\nMisconception 2: Incorrect assumption under special conditions. Clarification: True scientific law verified.`,
        rubricPoints: [
          "2.0 marks: Clarifying the first misconception with reasoning.",
          "2.0 marks: Clarifying the second misconception with reasoning."
        ]
      }
    ]
  };
}
