const wordList = [
    {
        word: "guitar",
        hint: "A musical instrument with strings."
    },
    {
        word: "oxygen",
        hint: "A colorless, odorless gas essential for life."
    },
    {
        word: "mountain",
        hint: "A large natural elevation of the Earth's surface."
    },
    {
        word: "painting",
        hint: "An art form using colors on a surface to create images or expression."
    },
    {
        word: "astronomy",
        hint: "The scientific study of celestial objects and phenomena."
    },
    {
        word: "football",
        hint: "A popular sport played with a spherical ball."
    },
    {
        word: "chocolate",
        hint: "A sweet treat made from cocoa beans."
    },
    {
        word: "butterfly",
        hint: "An insect with colorful wings and a slender body."
    },
    {
        word: "history",
        hint: "The study of past events and human civilization."
    },
    {
        word: "pizza",
        hint: "A savory dish consisting of a round, flattened base with toppings."
    },
    {
        word: "jazz",
        hint: "A genre of music characterized by improvisation and syncopation."
    },
    {
        word: "camera",
        hint: "A device used to capture and record images or videos."
    },
    {
        word: "diamond",
        hint: "A precious gemstone known for its brilliance and hardness."
    },
    {
        word: "adventure",
        hint: "An exciting or daring experience."
    },
    {
        word: "science",
        hint: "The systematic study of the structure and behavior of the physical and natural world."
    },
    {
        word: "bicycle",
        hint: "A human-powered vehicle with two wheels."
    },
    {
        word: "sunset",
        hint: "The daily disappearance of the sun below the horizon."
    },
    {
        word: "coffee",
        hint: "A popular caffeinated beverage made from roasted coffee beans."
    },
    {
        word: "dance",
        hint: "A rhythmic movement of the body often performed to music."
    },
    {
        word: "galaxy",
        hint: "A vast system of stars, gas, and dust held together by gravity."
    },
    {
        word: "orchestra",
        hint: "A large ensemble of musicians playing various instruments."
    },
    {
        word: "volcano",
        hint: "A mountain or hill with a vent through which lava, rock fragments, hot vapor, and gas are ejected."
    },
    {
        word: "novel",
        hint: "A long work of fiction, typically with a complex plot and characters."
    },
    {
        word: "sculpture",
        hint: "A three-dimensional art form created by shaping or combining materials."
    },
    {
        word: "symphony",
        hint: "A long musical composition for a full orchestra, typically in multiple movements."
    },
    {
        word: "architecture",
        hint: "The art and science of designing and constructing buildings."
    },
    {
        word: "ballet",
        hint: "A classical dance form characterized by precise and graceful movements."
    },
    {
        word: "astronaut",
        hint: "A person trained to travel and work in space."
    },
    {
        word: "waterfall",
        hint: "A cascade of water falling from a height."
    },
    {
        word: "technology",
        hint: "The application of scientific knowledge for practical purposes."
    },
    {
        word: "rainbow",
        hint: "A meteorological phenomenon that is caused by reflection, refraction, and dispersion of light."
    },
    {
        word: "universe",
        hint: "All existing matter, space, and time as a whole."
    },
    {
        word: "piano",
        hint: "A musical instrument played by pressing keys that cause hammers to strike strings."
    },
    {
        word: "vacation",
        hint: "A period of time devoted to pleasure, rest, or relaxation."
    },
    {
        word: "rainforest",
        hint: "A dense forest characterized by high rainfall and biodiversity."
    },
    {
        word: "theater",
        hint: "A building or outdoor area in which plays, movies, or other performances are staged."
    },
    {
        word: "telephone",
        hint: "A device used to transmit sound over long distances."
    },
    {
        word: "language",
        hint: "A system of communication consisting of words, gestures, and syntax."
    },
    {
        word: "desert",
        hint: "A barren or arid land with little or no precipitation."
    },
    {
        word: "sunflower",
        hint: "A tall plant with a large yellow flower head."
    },
    {
        word: "fantasy",
        hint: "A genre of imaginative fiction involving magic and supernatural elements."
    },
    
    {
        word: "tropical",
        hint: "Relating to or situated in the region between the Tropic of Cancer and the Tropic of Capricorn."
    },
    {
        word: "mysterious",
        hint: "Difficult or impossible to understand, explain, or identify."
    },
    {
        word: "enigma",
        hint: "Something that is mysterious, puzzling, or difficult to understand."
    },
    {
        word: "paradox",
        hint: "A statement or situation that contradicts itself or defies intuition."
    },
    {
        word: "puzzle",
        hint: "A game, toy, or problem designed to test ingenuity or knowledge."
    },
    {
        word: "whisper",
        hint: "To speak very softly or quietly, often in a secretive manner."
    },
    {
        word: "shadow",
        hint: "A dark area or shape produced by an object blocking the light."
    },
    {
        word: "secret",
        hint: "Something kept hidden or unknown to others."
    },
    {
        word: "curiosity",
        hint: "A strong desire to know or learn something."
    },
    {
        word: "unpredictable",
        hint: "Not able to be foreseen or known beforehand; uncertain."
    },
    {
        word: "obfuscate",
        hint: "To confuse or bewilder someone; to make something unclear or difficult to understand."
    },
    {
        word: "unveil",
        hint: "To make known or reveal something previously secret or unknown."
    },
    {
        word: "illusion",
        hint: "A false perception or belief; a deceptive appearance or impression."
    },
    {
        word: "moonlight",
        hint: "The light from the moon."
    },
    {
        word: "vibrant",
        hint: "Full of energy, brightness, and life."
    },
    {
        word: "nostalgia",
        hint: "A sentimental longing or wistful affection for the past."
    },
    {
        word: "brilliant",
        hint: "Exceptionally clever, talented, or impressive."
    },
    {
    word: "reciprocating",
    hint: "Type of motion that moves back and forth in a straight line."
  },
  {
    word: "supercharger",
    hint: "Device that increases the pressure of air supplied to an engine."
  },
  {
    word: "tribology",
    hint: "Science of friction, wear, and lubrication."
  },
  { word: "oslo", hint: "Capital of Norway" },
  { word: "stockholm", hint: "Capital of Sweden" },
  { word: "copenhagen", hint: "Capital of Denmark" },
  { word: "vienna", hint: "Capital of Austria" },
  { word: "bern", hint: "Capital of Switzerland" },
  { word: "warsaw", hint: "Capital of Poland" },
  { word: "prague", hint: "Capital of Czech Republic" },
  { word: "budapest", hint: "Capital of Hungary" },
  { word: "bratislava", hint: "Capital of Slovakia" },
  { word: "zagreb", hint: "Capital of Croatia" },
  { word: "sofia", hint: "Capital of Bulgaria" },
  { word: "bucharest", hint: "Capital of Romania" },
  { word: "belgrade", hint: "Capital of Serbia" },
  { word: "amsterdam", hint: "Capital of Netherlands" },
  { word: "dublin", hint: "Capital of Ireland" },
  {
    word: "metallurgy",
    hint: "Science dealing with metals and their processing."
  },
  {
    word: "hysteresis",
    hint: "Lag between input and output in a physical system."
  },
  {
    word: "annealing",
    hint: "Heat treatment process to soften metal and relieve stress."
  },
  {
    word: "recrystallization",
    hint: "Process of forming new grains free from strain after deformation."
  },
  {
    word: "centrifugal",
    hint: "Force acting outward on a body moving in a circular path."
  },
  {
    word: "governor",
    hint: "Device used to regulate engine speed automatically."
  },
  {
    word: "thermocouple",
    hint: "Temperature sensor made from two dissimilar metals."
  },
  {
    word: "viscosity",
    hint: "Resistance of a fluid to flow."
  },
  {
    word: "compressibility",
    hint: "Ability of a substance to decrease in volume under pressure."
  },
  {
    word: "torsional",
    hint: "Relating to twisting about an axis."
  },
  {
    word: "camshaft",
    hint: "Controls opening and closing of engine valves."
  },
  
  {
    word: "cryogenics",
    hint: "Study of materials at extremely low temperatures."
  },
  {
    word: "pyrometry",
    hint: "Measurement of very high temperatures."
  },
  {
    word: "thermomechanical",
    hint: "Involving both thermal and mechanical effects."
  },
   { word: "kuala lumpur", hint: "Capital of Malaysia" },
  { word: "jakarta", hint: "Capital of Indonesia" },
  { word: "abu dhabi", hint: "Capital of UAE" },
  { word: "riyadh", hint: "Capital of Saudi Arabia" },
  { word: "tehran", hint: "Capital of Iran" },
  { word: "baghdad", hint: "Capital of Iraq" },
  { word: "ankara", hint: "Capital of Turkey" },
  { word: "athens", hint: "Capital of Greece" },
  { word: "lisbon", hint: "Capital of Portugal" },
  
  { word: "valletta", hint: "Capital of Malta" },
  { word: "melancholy", hint: "A deep, pensive sadness" },
  { word: "elation", hint: "Great happiness and excitement" },
  { word: "despondent", hint: "Feeling hopeless or very sad" },
  { word: "ecstasy", hint: "Intense joy or delight" },
  { word: "trepidation", hint: "A feeling of fear or agitation about something" },
  { word: "jubilation", hint: "A feeling of great happiness and triumph" },
  { word: "anguish", hint: "Severe mental or physical pain or suffering" },
  { word: "euphoria", hint: "A feeling of intense excitement and happiness" },
  { word: "morose", hint: "Sullen and ill-tempered" },
  { word: "wistful", hint: "Having a feeling of vague or regretful longing" },
  { word: "consternation", hint: "Feelings of anxiety or dismay" },
  { word: "desolate", hint: "Feeling abandoned or lonely" },
  {
        word: "telescope",
        hint: "An optical instrument used to view distant objects in space."
    },
    {
        word: "breeze",
        hint: "A gentle wind."
    },
    {
        word: "oasis",
        hint: "A fertile spot in a desert where water is found."
    },
    {
        word: "photography",
        hint: "The art, process, or practice of creating images by recording light or other electromagnetic radiation."
    },
    {
        word: "safari",
        hint: "An expedition or journey, typically to observe wildlife in their natural habitat."
    },
    {
        word: "planet",
        hint: "A celestial body that orbits a star and does not produce light of its own."
    },
    {
        word: "river",
        hint: "A large natural stream of water flowing in a channel to the sea, a lake, or another such stream."
    },
  { word: "apathy", hint: "Lack of interest, enthusiasm, or concern" },
  { word: "serenity", hint: "The state of being calm and peaceful" },
  { word: "forlorn", hint: "Sad and lonely" },
  { word: "agitation", hint: "A state of nervousness or unrest" },
  { word: "melodrama", hint: "Exaggerated or sensational emotion" },
  { word: "incredulity", hint: "Disbelief or skepticism" },
  { word: "zeal", hint: "Great energy or enthusiasm in pursuit of a cause" },
  { word: "compunction", hint: "A feeling of guilt or moral scruple" },
  { word: "feudalism", hint: "Medieval system of land ownership and hierarchy" },
  { word: "absolutism", hint: "Political system where monarch has total control" },
  { word: "reformation", hint: "16th-century religious movement led by Martin Luther" },
  { word: "renaissance", hint: "Cultural revival in Europe from 14th–17th century" },
  { word: "industrialrevolution", hint: "Period of mechanization and urbanization" },
  { word: "nationalism", hint: "Ideology emphasizing loyalty to one's nation" },
  { word: "imperialism", hint: "Policy of extending a country's power through colonization" },
  { word: "bipartisanship", hint: "Cooperation between two political parties" },
  { word: "suffragette", hint: "Women fighting for voting rights" },
  { word: "abolitionism", hint: "Movement to end slavery" },{
    word: "scavenging",
    hint: "Process of removing exhaust gases from engine cylinder."
  },
  {
    word: "thermoelasticity",
    hint: "Elastic deformation coupled with temperature change."
  },
  {
    word: "superplasticity",
    hint: "Extreme ductility of metals at high temperature."
  },
  {
    word: "creep",
    hint: "Slow, time-dependent deformation under constant stress."
  },
  {
    word: "fatigue",
    hint: "Failure of a material due to repeated cyclic loading."
  },
  {
    word: "isentropic",
    hint: "Process that is both adiabatic and reversible."
  },
  {
    word: "polytropic",
    hint: "Thermodynamic process with variable specific heat exponent."
  },
  {
    word: "adiabatic",
    hint: "No heat exchange with surroundings during the process."
  }
];