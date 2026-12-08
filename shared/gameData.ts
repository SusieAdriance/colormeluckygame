/**
 * Generated from the approved Color Me Lucky Question Bank v4.
 * Inventory: 3 demo, 65 primary, 30 reserve (six per player), and 5 tiebreakers.
 * Do not edit by hand; run scripts/build-game-data.mjs after source-content changes.
 */

export const PLAYERS = [
  "Stephanny",
  "Giann",
  "Francisco",
  "Lyka",
  "Jenny"
] as const;
export type PlayerName = (typeof PLAYERS)[number];
export type AnswerColor = "red" | "blue" | "green" | "yellow";
export type GameQuestion = {
  id: string;
  category: string;
  prompt: string;
  options: Array<{ color: AnswerColor; label: string }>;
  correctColor: AnswerColor;
  correctLabel: string;
  colorTrap: boolean;
};

export const QUESTION_BANK_VERSION = "v4";
export const QUESTION_BANK_COUNTS = { demo: 3, primary: 65, reserve: 30, tiebreaker: 5, total: 103 } as const;

export const DEMO_QUESTIONS: GameQuestion[] = [
  {
    "id": "D1",
    "category": "CHRISTMAS MOVIES & CARTOONS",
    "prompt": "Which reindeer was recruited to lead Santa's sleigh on a foggy Christmas Eve?",
    "options": [
      {
        "color": "red",
        "label": "Dasher"
      },
      {
        "color": "blue",
        "label": "Rudolph"
      },
      {
        "color": "green",
        "label": "Comet"
      },
      {
        "color": "yellow",
        "label": "Blitzen"
      }
    ],
    "correctColor": "blue",
    "correctLabel": "Rudolph",
    "colorTrap": false
  },
  {
    "id": "D2",
    "category": "PHILIPPINES",
    "prompt": "What is the Filipino word for the star shaped Christmas lantern?",
    "options": [
      {
        "color": "red",
        "label": "Kalesa"
      },
      {
        "color": "blue",
        "label": "Bayong"
      },
      {
        "color": "green",
        "label": "Parol"
      },
      {
        "color": "yellow",
        "label": "Salakot"
      }
    ],
    "correctColor": "green",
    "correctLabel": "Parol",
    "colorTrap": false
  },
  {
    "id": "D3",
    "category": "PUERTO RICO",
    "prompt": "What language is the holiday greeting \"Feliz Navidad\" in?",
    "options": [
      {
        "color": "red",
        "label": "Spanish"
      },
      {
        "color": "blue",
        "label": "French"
      },
      {
        "color": "green",
        "label": "Italian"
      },
      {
        "color": "yellow",
        "label": "Portuguese"
      }
    ],
    "correctColor": "red",
    "correctLabel": "Spanish",
    "colorTrap": false
  }
];

export const PRIMARY_QUESTIONS: Record<PlayerName, GameQuestion[]> = {
  "Stephanny": [
    {
      "id": "Q1",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "In \"Home Alone,\" what is the name of the boy accidentally left behind?",
      "options": [
        {
          "color": "red",
          "label": "Buzz McCallister"
        },
        {
          "color": "blue",
          "label": "Peter McCallister"
        },
        {
          "color": "green",
          "label": "Kevin McCallister"
        },
        {
          "color": "yellow",
          "label": "Fuller McCallister"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Kevin McCallister",
      "colorTrap": false
    },
    {
      "id": "Q2",
      "category": "PHILIPPINES",
      "prompt": "What is the name of the series of nine dawn masses leading up to Christmas in the Philippines?",
      "options": [
        {
          "color": "red",
          "label": "Sinulog"
        },
        {
          "color": "blue",
          "label": "Simbang Gabi"
        },
        {
          "color": "green",
          "label": "Santacruzan"
        },
        {
          "color": "yellow",
          "label": "Pahiyas"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Simbang Gabi",
      "colorTrap": false
    },
    {
      "id": "Q3",
      "category": "CHRISTMAS MUSIC",
      "prompt": "Which singer recorded \"All I Want for Christmas Is You\" in 1994?",
      "options": [
        {
          "color": "red",
          "label": "Mariah Carey"
        },
        {
          "color": "blue",
          "label": "Whitney Houston"
        },
        {
          "color": "green",
          "label": "Celine Dion"
        },
        {
          "color": "yellow",
          "label": "Madonna"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Mariah Carey",
      "colorTrap": false
    },
    {
      "id": "Q4",
      "category": "PUERTO RICO",
      "prompt": "Puerto Rican pasteles are traditionally wrapped in what before they are boiled?",
      "options": [
        {
          "color": "red",
          "label": "Corn husks"
        },
        {
          "color": "blue",
          "label": "Palm fronds"
        },
        {
          "color": "green",
          "label": "Grape leaves"
        },
        {
          "color": "yellow",
          "label": "Banana leaves"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Banana leaves",
      "colorTrap": false
    },
    {
      "id": "Q5",
      "category": "WINTER & NATURE",
      "prompt": "**[COLOR TRAP]** What color are the berries on a traditional Christmas holly?",
      "options": [
        {
          "color": "red",
          "label": "Green"
        },
        {
          "color": "blue",
          "label": "Red"
        },
        {
          "color": "green",
          "label": "Black"
        },
        {
          "color": "yellow",
          "label": "Yellow"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Red",
      "colorTrap": true
    },
    {
      "id": "Q6",
      "category": "UNITED STATES",
      "prompt": "In what year was the picture book \"The Elf on the Shelf\" first published?",
      "options": [
        {
          "color": "red",
          "label": "1985"
        },
        {
          "color": "blue",
          "label": "1995"
        },
        {
          "color": "green",
          "label": "2015"
        },
        {
          "color": "yellow",
          "label": "2005"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "2005",
      "colorTrap": false
    },
    {
      "id": "Q7",
      "category": "HOLIDAY FOOD",
      "prompt": "Which warm spice is traditionally grated over a cup of eggnog?",
      "options": [
        {
          "color": "red",
          "label": "Nutmeg"
        },
        {
          "color": "blue",
          "label": "Paprika"
        },
        {
          "color": "green",
          "label": "Cumin"
        },
        {
          "color": "yellow",
          "label": "Turmeric"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Nutmeg",
      "colorTrap": false
    },
    {
      "id": "Q8",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "In \"Elf,\" where was Buddy raised by Santa's elves?",
      "options": [
        {
          "color": "red",
          "label": "Iceland"
        },
        {
          "color": "blue",
          "label": "Finland"
        },
        {
          "color": "green",
          "label": "The North Pole"
        },
        {
          "color": "yellow",
          "label": "Greenland"
        }
      ],
      "correctColor": "green",
      "correctLabel": "The North Pole",
      "colorTrap": false
    },
    {
      "id": "Q9",
      "category": "PHILIPPINES",
      "prompt": "What is the Filipino word for Christmas?",
      "options": [
        {
          "color": "red",
          "label": "Salamat"
        },
        {
          "color": "blue",
          "label": "Kaarawan"
        },
        {
          "color": "green",
          "label": "Bagong Taon"
        },
        {
          "color": "yellow",
          "label": "Pasko"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Pasko",
      "colorTrap": false
    },
    {
      "id": "Q10",
      "category": "TEAM PERSONALIZED",
      "prompt": "Which teammate is based in Puerto Rico, where the Christmas parties start right after Thanksgiving?",
      "options": [
        {
          "color": "red",
          "label": "Francisco"
        },
        {
          "color": "blue",
          "label": "Lyka"
        },
        {
          "color": "green",
          "label": "Jenny"
        },
        {
          "color": "yellow",
          "label": "Susie"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Francisco",
      "colorTrap": false
    },
    {
      "id": "Q11",
      "category": "CHRISTMAS MUSIC",
      "prompt": "In which country was the carol \"Silent Night\" first performed in 1818?",
      "options": [
        {
          "color": "red",
          "label": "Germany"
        },
        {
          "color": "blue",
          "label": "Austria"
        },
        {
          "color": "green",
          "label": "England"
        },
        {
          "color": "yellow",
          "label": "Switzerland"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Austria",
      "colorTrap": false
    },
    {
      "id": "Q12",
      "category": "PUERTO RICO",
      "prompt": "How many strings does the cuatro, Puerto Rico's national instrument, have?",
      "options": [
        {
          "color": "red",
          "label": "4"
        },
        {
          "color": "blue",
          "label": "6"
        },
        {
          "color": "green",
          "label": "10"
        },
        {
          "color": "yellow",
          "label": "12"
        }
      ],
      "correctColor": "green",
      "correctLabel": "10",
      "colorTrap": false
    },
    {
      "id": "Q13",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "In \"The Polar Express,\" which gift does the boy choose from Santa's sleigh?",
      "options": [
        {
          "color": "red",
          "label": "A toy train"
        },
        {
          "color": "blue",
          "label": "A sleigh bell"
        },
        {
          "color": "green",
          "label": "A snow globe"
        },
        {
          "color": "yellow",
          "label": "A golden whistle"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "A sleigh bell",
      "colorTrap": false
    }
  ],
  "Giann": [
    {
      "id": "Q14",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "Who narrated the 1964 stop motion special \"Rudolph the Red Nosed Reindeer\" as Sam the Snowman?",
      "options": [
        {
          "color": "red",
          "label": "Bing Crosby"
        },
        {
          "color": "blue",
          "label": "Jimmy Durante"
        },
        {
          "color": "green",
          "label": "Burl Ives"
        },
        {
          "color": "yellow",
          "label": "Fred Astaire"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Burl Ives",
      "colorTrap": false
    },
    {
      "id": "Q15",
      "category": "HOLIDAY FOOD",
      "prompt": "Which nut is the main ingredient in marzipan?",
      "options": [
        {
          "color": "red",
          "label": "Walnuts"
        },
        {
          "color": "blue",
          "label": "Almonds"
        },
        {
          "color": "green",
          "label": "Pecans"
        },
        {
          "color": "yellow",
          "label": "Cashews"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Almonds",
      "colorTrap": false
    },
    {
      "id": "Q16",
      "category": "PHILIPPINES",
      "prompt": "**[COLOR TRAP]** What color is the wax coating on a Filipino Christmas queso de bola, the Edam cheese ball?",
      "options": [
        {
          "color": "red",
          "label": "Yellow"
        },
        {
          "color": "blue",
          "label": "Green"
        },
        {
          "color": "green",
          "label": "Black"
        },
        {
          "color": "yellow",
          "label": "Red"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Red",
      "colorTrap": true
    },
    {
      "id": "Q17",
      "category": "PUERTO RICO",
      "prompt": "Which Puerto Rican born singer wrote and recorded the holiday hit \"Feliz Navidad\"?",
      "options": [
        {
          "color": "red",
          "label": "Ricky Martin"
        },
        {
          "color": "blue",
          "label": "José Feliciano"
        },
        {
          "color": "green",
          "label": "Marc Anthony"
        },
        {
          "color": "yellow",
          "label": "Tito Puente"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "José Feliciano",
      "colorTrap": false
    },
    {
      "id": "Q18",
      "category": "UNITED STATES",
      "prompt": "In what year did Christmas become a federal holiday in the United States?",
      "options": [
        {
          "color": "red",
          "label": "1776"
        },
        {
          "color": "blue",
          "label": "1920"
        },
        {
          "color": "green",
          "label": "1870"
        },
        {
          "color": "yellow",
          "label": "1945"
        }
      ],
      "correctColor": "green",
      "correctLabel": "1870",
      "colorTrap": false
    },
    {
      "id": "Q19",
      "category": "CHRISTMAS MUSIC",
      "prompt": "Which composer wrote the ballet \"The Nutcracker\"?",
      "options": [
        {
          "color": "red",
          "label": "Tchaikovsky"
        },
        {
          "color": "blue",
          "label": "Mozart"
        },
        {
          "color": "green",
          "label": "Beethoven"
        },
        {
          "color": "yellow",
          "label": "Vivaldi"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Tchaikovsky",
      "colorTrap": false
    },
    {
      "id": "Q20",
      "category": "WINTER & NATURE",
      "prompt": "How many sides does a typical snowflake crystal have?",
      "options": [
        {
          "color": "red",
          "label": "4"
        },
        {
          "color": "blue",
          "label": "5"
        },
        {
          "color": "green",
          "label": "8"
        },
        {
          "color": "yellow",
          "label": "6"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "6",
      "colorTrap": false
    },
    {
      "id": "Q21",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "In \"How the Grinch Stole Christmas!\" what is the name of the Grinch's loyal dog?",
      "options": [
        {
          "color": "red",
          "label": "Spot"
        },
        {
          "color": "blue",
          "label": "Max"
        },
        {
          "color": "green",
          "label": "Rufus"
        },
        {
          "color": "yellow",
          "label": "Fido"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Max",
      "colorTrap": false
    },
    {
      "id": "Q22",
      "category": "PUERTO RICO",
      "prompt": "Which January 6 holiday, known in Spanish as Día de los Reyes Magos, is a big gift giving day in Puerto Rico?",
      "options": [
        {
          "color": "red",
          "label": "Boxing Day"
        },
        {
          "color": "blue",
          "label": "Labor Day"
        },
        {
          "color": "green",
          "label": "Three Kings Day"
        },
        {
          "color": "yellow",
          "label": "Day of the Dead"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Three Kings Day",
      "colorTrap": false
    },
    {
      "id": "Q23",
      "category": "TEAM PERSONALIZED",
      "prompt": "Susie's dog Roo is a Shorkie Poo, a mix of a Shih Tzu, a Yorkshire Terrier, and which other breed?",
      "options": [
        {
          "color": "red",
          "label": "Poodle"
        },
        {
          "color": "blue",
          "label": "Beagle"
        },
        {
          "color": "green",
          "label": "Pug"
        },
        {
          "color": "yellow",
          "label": "Corgi"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Poodle",
      "colorTrap": false
    },
    {
      "id": "Q24",
      "category": "HOLIDAY FOOD",
      "prompt": "What is the traditional French Christmas cake that is rolled and decorated to look like a log?",
      "options": [
        {
          "color": "red",
          "label": "Panettone"
        },
        {
          "color": "blue",
          "label": "Stollen"
        },
        {
          "color": "green",
          "label": "Mince pie"
        },
        {
          "color": "yellow",
          "label": "Bûche de Noël"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Bûche de Noël",
      "colorTrap": false
    },
    {
      "id": "Q25",
      "category": "PHILIPPINES",
      "prompt": "Which translucent shell is often used to make Filipino parol lanterns and window panes?",
      "options": [
        {
          "color": "red",
          "label": "Abalone"
        },
        {
          "color": "blue",
          "label": "Capiz"
        },
        {
          "color": "green",
          "label": "Cowrie"
        },
        {
          "color": "yellow",
          "label": "Conch"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Capiz",
      "colorTrap": false
    },
    {
      "id": "Q26",
      "category": "UNITED STATES",
      "prompt": "Which organization has tracked Santa's Christmas Eve flight for families since 1955?",
      "options": [
        {
          "color": "red",
          "label": "NASA"
        },
        {
          "color": "blue",
          "label": "FAA"
        },
        {
          "color": "green",
          "label": "NORAD"
        },
        {
          "color": "yellow",
          "label": "NOAA"
        }
      ],
      "correctColor": "green",
      "correctLabel": "NORAD",
      "colorTrap": false
    }
  ],
  "Francisco": [
    {
      "id": "Q27",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "Which actor plays Scott Calvin, who becomes Santa, in \"The Santa Clause\" (1994)?",
      "options": [
        {
          "color": "red",
          "label": "Jim Carrey"
        },
        {
          "color": "blue",
          "label": "Chevy Chase"
        },
        {
          "color": "green",
          "label": "Bill Murray"
        },
        {
          "color": "yellow",
          "label": "Tim Allen"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Tim Allen",
      "colorTrap": false
    },
    {
      "id": "Q28",
      "category": "PUERTO RICO",
      "prompt": "What is the name of the slow roasted pork shoulder that is a centerpiece of a Puerto Rican Christmas?",
      "options": [
        {
          "color": "red",
          "label": "Ropa vieja"
        },
        {
          "color": "blue",
          "label": "Pernil"
        },
        {
          "color": "green",
          "label": "Carne guisada"
        },
        {
          "color": "yellow",
          "label": "Churrasco"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Pernil",
      "colorTrap": false
    },
    {
      "id": "Q29",
      "category": "CHRISTMAS MUSIC",
      "prompt": "Which unlikely duo recorded a famous holiday duet of \"The Little Drummer Boy\" in 1977?",
      "options": [
        {
          "color": "red",
          "label": "Bing Crosby and David Bowie"
        },
        {
          "color": "blue",
          "label": "Frank Sinatra and Elvis Presley"
        },
        {
          "color": "green",
          "label": "Dean Martin and Perry Como"
        },
        {
          "color": "yellow",
          "label": "Nat King Cole and Ella Fitzgerald"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Bing Crosby and David Bowie",
      "colorTrap": false
    },
    {
      "id": "Q30",
      "category": "PHILIPPINES",
      "prompt": "**[COLOR TRAP]** What color is puto bumbong, the steamed rice treat sold outside Simbang Gabi masses?",
      "options": [
        {
          "color": "red",
          "label": "White"
        },
        {
          "color": "blue",
          "label": "Brown"
        },
        {
          "color": "green",
          "label": "Purple"
        },
        {
          "color": "yellow",
          "label": "Yellow"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Purple",
      "colorTrap": true
    },
    {
      "id": "Q31",
      "category": "WINTER & NATURE",
      "prompt": "What event marks the shortest day of the year in the Northern Hemisphere?",
      "options": [
        {
          "color": "red",
          "label": "Winter solstice"
        },
        {
          "color": "blue",
          "label": "Spring equinox"
        },
        {
          "color": "green",
          "label": "Summer solstice"
        },
        {
          "color": "yellow",
          "label": "Autumn equinox"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Winter solstice",
      "colorTrap": false
    },
    {
      "id": "Q32",
      "category": "UNITED STATES",
      "prompt": "Which cartoonist's drawings in Harper's Weekly helped shape America's image of Santa and put him at the North Pole?",
      "options": [
        {
          "color": "red",
          "label": "Norman Rockwell"
        },
        {
          "color": "blue",
          "label": "Charles Schulz"
        },
        {
          "color": "green",
          "label": "Thomas Nast"
        },
        {
          "color": "yellow",
          "label": "Dr. Seuss"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Thomas Nast",
      "colorTrap": false
    },
    {
      "id": "Q33",
      "category": "HOLIDAY FOOD",
      "prompt": "How many fish dishes are traditionally served at the Italian American Christmas Eve feast?",
      "options": [
        {
          "color": "red",
          "label": "3"
        },
        {
          "color": "blue",
          "label": "7"
        },
        {
          "color": "green",
          "label": "5"
        },
        {
          "color": "yellow",
          "label": "12"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "7",
      "colorTrap": false
    },
    {
      "id": "Q34",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "In \"A Charlie Brown Christmas,\" what kind of tree does Charlie Brown pick out?",
      "options": [
        {
          "color": "red",
          "label": "A tall silver aluminum tree"
        },
        {
          "color": "blue",
          "label": "A tiny, bare little tree"
        },
        {
          "color": "green",
          "label": "A giant artificial pink tree"
        },
        {
          "color": "yellow",
          "label": "A glittering gold tree"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "A tiny, bare little tree",
      "colorTrap": false
    },
    {
      "id": "Q35",
      "category": "TEAM PERSONALIZED",
      "prompt": "Besides Florida and Puerto Rico, which country is home to part of the team and famous for giant glowing parol lanterns?",
      "options": [
        {
          "color": "red",
          "label": "Mexico"
        },
        {
          "color": "blue",
          "label": "Brazil"
        },
        {
          "color": "green",
          "label": "Philippines"
        },
        {
          "color": "yellow",
          "label": "Spain"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Philippines",
      "colorTrap": false
    },
    {
      "id": "Q36",
      "category": "PUERTO RICO",
      "prompt": "The Fiestas de la Calle San Sebastián, which close out Puerto Rico's long holiday season in January, take place in which city?",
      "options": [
        {
          "color": "red",
          "label": "Ponce"
        },
        {
          "color": "blue",
          "label": "Mayagüez"
        },
        {
          "color": "green",
          "label": "Arecibo"
        },
        {
          "color": "yellow",
          "label": "San Juan"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "San Juan",
      "colorTrap": false
    },
    {
      "id": "Q37",
      "category": "CHRISTMAS MUSIC",
      "prompt": "Who recorded the 1958 hit \"Rockin' Around the Christmas Tree\" at just 13 years old?",
      "options": [
        {
          "color": "red",
          "label": "Brenda Lee"
        },
        {
          "color": "blue",
          "label": "Dolly Parton"
        },
        {
          "color": "green",
          "label": "Patsy Cline"
        },
        {
          "color": "yellow",
          "label": "Connie Francis"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Brenda Lee",
      "colorTrap": false
    },
    {
      "id": "Q38",
      "category": "UNITED STATES",
      "prompt": "Which state produces the most Christmas trees in the country?",
      "options": [
        {
          "color": "red",
          "label": "Michigan"
        },
        {
          "color": "blue",
          "label": "Oregon"
        },
        {
          "color": "green",
          "label": "Vermont"
        },
        {
          "color": "yellow",
          "label": "Maine"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Oregon",
      "colorTrap": false
    },
    {
      "id": "Q39",
      "category": "PHILIPPINES",
      "prompt": "What is the name of the big Christmas Eve feast Filipino families enjoy after midnight mass?",
      "options": [
        {
          "color": "red",
          "label": "Merienda"
        },
        {
          "color": "blue",
          "label": "Media Noche"
        },
        {
          "color": "green",
          "label": "Noche Buena"
        },
        {
          "color": "yellow",
          "label": "Pulutan"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Noche Buena",
      "colorTrap": false
    }
  ],
  "Lyka": [
    {
      "id": "Q40",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "In \"The Nightmare Before Christmas,\" who is the Pumpkin King of Halloween Town?",
      "options": [
        {
          "color": "red",
          "label": "Oogie Boogie"
        },
        {
          "color": "blue",
          "label": "Jack Skellington"
        },
        {
          "color": "green",
          "label": "Sally"
        },
        {
          "color": "yellow",
          "label": "Zero"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Jack Skellington",
      "colorTrap": false
    },
    {
      "id": "Q41",
      "category": "WINTER & NATURE",
      "prompt": "What are reindeer called in North America?",
      "options": [
        {
          "color": "red",
          "label": "Elk"
        },
        {
          "color": "blue",
          "label": "Moose"
        },
        {
          "color": "green",
          "label": "Bison"
        },
        {
          "color": "yellow",
          "label": "Caribou"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Caribou",
      "colorTrap": false
    },
    {
      "id": "Q42",
      "category": "PUERTO RICO",
      "prompt": "Guavate, famous for its roadside roast pork restaurants, is a barrio of which Puerto Rican town?",
      "options": [
        {
          "color": "red",
          "label": "Cayey"
        },
        {
          "color": "blue",
          "label": "Fajardo"
        },
        {
          "color": "green",
          "label": "Humacao"
        },
        {
          "color": "yellow",
          "label": "Aguadilla"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Cayey",
      "colorTrap": false
    },
    {
      "id": "Q43",
      "category": "HOLIDAY FOOD",
      "prompt": "**[COLOR TRAP]** A classic candy cane has white stripes alternating with which color?",
      "options": [
        {
          "color": "red",
          "label": "Blue"
        },
        {
          "color": "blue",
          "label": "Yellow"
        },
        {
          "color": "green",
          "label": "Red"
        },
        {
          "color": "yellow",
          "label": "Green"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Red",
      "colorTrap": true
    },
    {
      "id": "Q44",
      "category": "PHILIPPINES",
      "prompt": "Which Filipino singer is so tied to the holidays that his 1990 song \"Christmas in Our Hearts\" is the unofficial start of the season?",
      "options": [
        {
          "color": "red",
          "label": "Gary Valenciano"
        },
        {
          "color": "blue",
          "label": "Jose Mari Chan"
        },
        {
          "color": "green",
          "label": "Regine Velasquez"
        },
        {
          "color": "yellow",
          "label": "Freddie Aguilar"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Jose Mari Chan",
      "colorTrap": false
    },
    {
      "id": "Q45",
      "category": "CHRISTMAS MUSIC",
      "prompt": "Which holiday song was reportedly the first one played in space, by the Gemini 6 astronauts in 1965?",
      "options": [
        {
          "color": "red",
          "label": "Silent Night"
        },
        {
          "color": "blue",
          "label": "Deck the Halls"
        },
        {
          "color": "green",
          "label": "Jingle Bells"
        },
        {
          "color": "yellow",
          "label": "Joy to the World"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Jingle Bells",
      "colorTrap": false
    },
    {
      "id": "Q46",
      "category": "UNITED STATES",
      "prompt": "Which city's suburbs are the setting for the McCallister family home in \"Home Alone\"?",
      "options": [
        {
          "color": "red",
          "label": "Chicago"
        },
        {
          "color": "blue",
          "label": "New York"
        },
        {
          "color": "green",
          "label": "Boston"
        },
        {
          "color": "yellow",
          "label": "Denver"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Chicago",
      "colorTrap": false
    },
    {
      "id": "Q47",
      "category": "TEAM PERSONALIZED",
      "prompt": "Susie's accounting team still talks about their trivia night disaster. Which game show style did they bomb?",
      "options": [
        {
          "color": "red",
          "label": "Family Feud style"
        },
        {
          "color": "blue",
          "label": "Jeopardy style"
        },
        {
          "color": "green",
          "label": "Wheel of Fortune style"
        },
        {
          "color": "yellow",
          "label": "Trivial Pursuit style"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Jeopardy style",
      "colorTrap": false
    },
    {
      "id": "Q48",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "In the 1969 TV special \"Frosty the Snowman,\" what brings Frosty to life?",
      "options": [
        {
          "color": "red",
          "label": "A wizard's wand"
        },
        {
          "color": "blue",
          "label": "A golden bell"
        },
        {
          "color": "green",
          "label": "A magic hat"
        },
        {
          "color": "yellow",
          "label": "A glowing star"
        }
      ],
      "correctColor": "green",
      "correctLabel": "A magic hat",
      "colorTrap": false
    },
    {
      "id": "Q49",
      "category": "PHILIPPINES",
      "prompt": "By what date must Philippine employers pay the legally required 13th month pay?",
      "options": [
        {
          "color": "red",
          "label": "December 1"
        },
        {
          "color": "blue",
          "label": "December 15"
        },
        {
          "color": "green",
          "label": "December 31"
        },
        {
          "color": "yellow",
          "label": "December 24"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "December 24",
      "colorTrap": false
    },
    {
      "id": "Q50",
      "category": "PUERTO RICO",
      "prompt": "Which rice dish cooked with pigeon peas is a staple on Puerto Rican holiday tables?",
      "options": [
        {
          "color": "red",
          "label": "Paella"
        },
        {
          "color": "blue",
          "label": "Arroz con gandules"
        },
        {
          "color": "green",
          "label": "Moros y cristianos"
        },
        {
          "color": "yellow",
          "label": "Risotto"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Arroz con gandules",
      "colorTrap": false
    },
    {
      "id": "Q51",
      "category": "HOLIDAY FOOD",
      "prompt": "Which country is famous for panettone, the tall sweet fruit bread baked at Christmas?",
      "options": [
        {
          "color": "red",
          "label": "Italy"
        },
        {
          "color": "blue",
          "label": "France"
        },
        {
          "color": "green",
          "label": "Spain"
        },
        {
          "color": "yellow",
          "label": "Germany"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Italy",
      "colorTrap": false
    },
    {
      "id": "Q52",
      "category": "WINTER & NATURE",
      "prompt": "Which country is credited with starting the tradition of the decorated Christmas tree?",
      "options": [
        {
          "color": "red",
          "label": "England"
        },
        {
          "color": "blue",
          "label": "Sweden"
        },
        {
          "color": "green",
          "label": "Germany"
        },
        {
          "color": "yellow",
          "label": "Canada"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Germany",
      "colorTrap": false
    }
  ],
  "Jenny": [
    {
      "id": "Q53",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "In \"Mickey's Christmas Carol,\" which Disney character plays Ebenezer Scrooge?",
      "options": [
        {
          "color": "red",
          "label": "Donald Duck"
        },
        {
          "color": "blue",
          "label": "Scrooge McDuck"
        },
        {
          "color": "green",
          "label": "Goofy"
        },
        {
          "color": "yellow",
          "label": "Pete"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Scrooge McDuck",
      "colorTrap": false
    },
    {
      "id": "Q54",
      "category": "UNITED STATES",
      "prompt": "In Hawaiian, what does \"Mele Kalikimaka\" mean?",
      "options": [
        {
          "color": "red",
          "label": "Happy New Year"
        },
        {
          "color": "blue",
          "label": "Thank you"
        },
        {
          "color": "green",
          "label": "Good morning"
        },
        {
          "color": "yellow",
          "label": "Merry Christmas"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Merry Christmas",
      "colorTrap": false
    },
    {
      "id": "Q55",
      "category": "CHRISTMAS MUSIC",
      "prompt": "Which singer's smooth 1961 recording of \"The Christmas Song\" is the version most people know?",
      "options": [
        {
          "color": "red",
          "label": "Frank Sinatra"
        },
        {
          "color": "blue",
          "label": "Tony Bennett"
        },
        {
          "color": "green",
          "label": "Nat King Cole"
        },
        {
          "color": "yellow",
          "label": "Perry Como"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Nat King Cole",
      "colorTrap": false
    },
    {
      "id": "Q56",
      "category": "UNITED STATES",
      "prompt": "**[COLOR TRAP]** On a Kwanzaa kinara, what color are the three candles on the right side?",
      "options": [
        {
          "color": "red",
          "label": "Red"
        },
        {
          "color": "blue",
          "label": "Black"
        },
        {
          "color": "green",
          "label": "Blue"
        },
        {
          "color": "yellow",
          "label": "Green"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Green",
      "colorTrap": true
    },
    {
      "id": "Q57",
      "category": "PHILIPPINES",
      "prompt": "Bibingka, a Simbang Gabi favorite, is a rice cake traditionally cooked in what?",
      "options": [
        {
          "color": "red",
          "label": "A clay pot lined with banana leaves"
        },
        {
          "color": "blue",
          "label": "A cast iron skillet"
        },
        {
          "color": "green",
          "label": "A bamboo steamer"
        },
        {
          "color": "yellow",
          "label": "A deep fryer"
        }
      ],
      "correctColor": "red",
      "correctLabel": "A clay pot lined with banana leaves",
      "colorTrap": false
    },
    {
      "id": "Q58",
      "category": "PUERTO RICO",
      "prompt": "Which tropical ingredient gives Puerto Rico's holiday drink coquito its name and flavor?",
      "options": [
        {
          "color": "red",
          "label": "Pineapple"
        },
        {
          "color": "blue",
          "label": "Coconut"
        },
        {
          "color": "green",
          "label": "Mango"
        },
        {
          "color": "yellow",
          "label": "Guava"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Coconut",
      "colorTrap": false
    },
    {
      "id": "Q59",
      "category": "HOLIDAY FOOD",
      "prompt": "Which sweet bread, studded with dried fruit and dusted with powdered sugar, is a German Christmas market classic?",
      "options": [
        {
          "color": "red",
          "label": "Pretzel"
        },
        {
          "color": "blue",
          "label": "Strudel"
        },
        {
          "color": "green",
          "label": "Pumpernickel"
        },
        {
          "color": "yellow",
          "label": "Stollen"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Stollen",
      "colorTrap": false
    },
    {
      "id": "Q60",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "Which actor plays Clark Griswold in \"National Lampoon's Christmas Vacation\"?",
      "options": [
        {
          "color": "red",
          "label": "Chevy Chase"
        },
        {
          "color": "blue",
          "label": "Steve Martin"
        },
        {
          "color": "green",
          "label": "Dan Aykroyd"
        },
        {
          "color": "yellow",
          "label": "John Candy"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Chevy Chase",
      "colorTrap": false
    },
    {
      "id": "Q61",
      "category": "TEAM PERSONALIZED",
      "prompt": "If Susie mailed a holiday card to every teammate, which three places would the cards travel to?",
      "options": [
        {
          "color": "red",
          "label": "Texas, Cuba, and Japan"
        },
        {
          "color": "blue",
          "label": "California, Mexico, and Spain"
        },
        {
          "color": "green",
          "label": "Florida, Puerto Rico, and the Philippines"
        },
        {
          "color": "yellow",
          "label": "Georgia, Jamaica, and Thailand"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Florida, Puerto Rico, and the Philippines",
      "colorTrap": false
    },
    {
      "id": "Q62",
      "category": "CHRISTMAS MUSIC",
      "prompt": "Which group recorded \"Last Christmas\" in 1984?",
      "options": [
        {
          "color": "red",
          "label": "Duran Duran"
        },
        {
          "color": "blue",
          "label": "Wham!"
        },
        {
          "color": "green",
          "label": "Culture Club"
        },
        {
          "color": "yellow",
          "label": "Spandau Ballet"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Wham!",
      "colorTrap": false
    },
    {
      "id": "Q63",
      "category": "UNITED STATES",
      "prompt": "Who put up the very first Christmas tree at Rockefeller Center in 1931?",
      "options": [
        {
          "color": "red",
          "label": "The mayor of New York"
        },
        {
          "color": "blue",
          "label": "Macy's employees"
        },
        {
          "color": "green",
          "label": "Construction workers"
        },
        {
          "color": "yellow",
          "label": "Santa Claus actors"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Construction workers",
      "colorTrap": false
    },
    {
      "id": "Q64",
      "category": "WINTER & NATURE",
      "prompt": "Which of these animals actually lives near the North Pole?",
      "options": [
        {
          "color": "red",
          "label": "Emperor penguin"
        },
        {
          "color": "blue",
          "label": "Leopard seal"
        },
        {
          "color": "green",
          "label": "Weddell seal"
        },
        {
          "color": "yellow",
          "label": "Polar bear"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Polar bear",
      "colorTrap": false
    },
    {
      "id": "Q65",
      "category": "PHILIPPINES",
      "prompt": "What do Filipinos call godparents, who traditionally give kids Christmas gifts?",
      "options": [
        {
          "color": "red",
          "label": "Lolo and lola"
        },
        {
          "color": "blue",
          "label": "Ninong and ninang"
        },
        {
          "color": "green",
          "label": "Tito and tita"
        },
        {
          "color": "yellow",
          "label": "Kuya and ate"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Ninong and ninang",
      "colorTrap": false
    }
  ]
};

export const RESERVE_QUESTIONS: Record<PlayerName, GameQuestion[]> = {
  "Stephanny": [
    {
      "id": "R66",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "Which 1974 Rankin/Bass special features the feuding brothers Snow Miser and Heat Miser?",
      "options": [
        {
          "color": "red",
          "label": "Frosty's Winter Wonderland"
        },
        {
          "color": "blue",
          "label": "The Year Without a Santa Claus"
        },
        {
          "color": "green",
          "label": "Santa Claus Is Comin' to Town"
        },
        {
          "color": "yellow",
          "label": "The Little Drummer Boy"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "The Year Without a Santa Claus",
      "colorTrap": false
    },
    {
      "id": "R67",
      "category": "PHILIPPINES",
      "prompt": "What is the Filipino feast held on New Year's Eve called?",
      "options": [
        {
          "color": "red",
          "label": "Noche Buena"
        },
        {
          "color": "blue",
          "label": "Merienda"
        },
        {
          "color": "green",
          "label": "Media Noche"
        },
        {
          "color": "yellow",
          "label": "Almusal"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Media Noche",
      "colorTrap": false
    },
    {
      "id": "R68",
      "category": "PUERTO RICO",
      "prompt": "Which jiggly Puerto Rican holiday dessert is made from coconut milk, sugar, and cornstarch and topped with cinnamon?",
      "options": [
        {
          "color": "red",
          "label": "Tembleque"
        },
        {
          "color": "blue",
          "label": "Flan"
        },
        {
          "color": "green",
          "label": "Tres leches"
        },
        {
          "color": "yellow",
          "label": "Pastelillo"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Tembleque",
      "colorTrap": false
    },
    {
      "id": "R69",
      "category": "UNITED STATES",
      "prompt": "Which president lit the first National Christmas Tree near the White House in 1923?",
      "options": [
        {
          "color": "red",
          "label": "Herbert Hoover"
        },
        {
          "color": "blue",
          "label": "Warren Harding"
        },
        {
          "color": "green",
          "label": "Theodore Roosevelt"
        },
        {
          "color": "yellow",
          "label": "Calvin Coolidge"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Calvin Coolidge",
      "colorTrap": false
    },
    {
      "id": "R70",
      "category": "HOLIDAY FOOD",
      "prompt": "Which vegetable is the main ingredient in latkes, the fried pancakes traditionally eaten at Hanukkah?",
      "options": [
        {
          "color": "red",
          "label": "Apples"
        },
        {
          "color": "blue",
          "label": "Potatoes"
        },
        {
          "color": "green",
          "label": "Rice"
        },
        {
          "color": "yellow",
          "label": "Beans"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Potatoes",
      "colorTrap": false
    },
    {
      "id": "R91",
      "category": "COLOR TRAP",
      "prompt": "What color is Santa Claus's suit?",
      "options": [
        {
          "color": "red",
          "label": "Black"
        },
        {
          "color": "blue",
          "label": "Red"
        },
        {
          "color": "green",
          "label": "White"
        },
        {
          "color": "yellow",
          "label": "Green"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Red",
      "colorTrap": true
    }
  ],
  "Giann": [
    {
      "id": "R71",
      "category": "CHRISTMAS MUSIC",
      "prompt": "The melody of \"Carol of the Bells\" is based on a folk chant from which country?",
      "options": [
        {
          "color": "red",
          "label": "Poland"
        },
        {
          "color": "blue",
          "label": "Russia"
        },
        {
          "color": "green",
          "label": "Ukraine"
        },
        {
          "color": "yellow",
          "label": "Czech Republic"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Ukraine",
      "colorTrap": false
    },
    {
      "id": "R72",
      "category": "WINTER & NATURE",
      "prompt": "What are the showy red parts of a poinsettia, which look like petals but are really modified leaves, called?",
      "options": [
        {
          "color": "red",
          "label": "Bracts"
        },
        {
          "color": "blue",
          "label": "Petals"
        },
        {
          "color": "green",
          "label": "Stamens"
        },
        {
          "color": "yellow",
          "label": "Thorns"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Bracts",
      "colorTrap": false
    },
    {
      "id": "R73",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "In \"Die Hard,\" the Christmas party takes place in which Los Angeles skyscraper?",
      "options": [
        {
          "color": "red",
          "label": "Wayne Tower"
        },
        {
          "color": "blue",
          "label": "Nakatomi Plaza"
        },
        {
          "color": "green",
          "label": "Stark Tower"
        },
        {
          "color": "yellow",
          "label": "The Daily Planet Building"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Nakatomi Plaza",
      "colorTrap": false
    },
    {
      "id": "R74",
      "category": "PHILIPPINES",
      "prompt": "What is the Filipino reenactment of Mary and Joseph searching for a place to stay called?",
      "options": [
        {
          "color": "red",
          "label": "Moriones"
        },
        {
          "color": "blue",
          "label": "Ati-Atihan"
        },
        {
          "color": "green",
          "label": "Flores de Mayo"
        },
        {
          "color": "yellow",
          "label": "Panunuluyan"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Panunuluyan",
      "colorTrap": false
    },
    {
      "id": "R75",
      "category": "PUERTO RICO",
      "prompt": "Which Puerto Rican fried, finger shaped fritters are made from cornmeal?",
      "options": [
        {
          "color": "red",
          "label": "Alcapurrias"
        },
        {
          "color": "blue",
          "label": "Sorullos"
        },
        {
          "color": "green",
          "label": "Bacalaítos"
        },
        {
          "color": "yellow",
          "label": "Tostones"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Sorullos",
      "colorTrap": false
    },
    {
      "id": "R92",
      "category": "COLOR TRAP",
      "prompt": "What color is the Grinch in the classic 1966 TV special?",
      "options": [
        {
          "color": "red",
          "label": "Brown"
        },
        {
          "color": "blue",
          "label": "Yellow"
        },
        {
          "color": "green",
          "label": "Blue"
        },
        {
          "color": "yellow",
          "label": "Green"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Green",
      "colorTrap": true
    }
  ],
  "Francisco": [
    {
      "id": "R76",
      "category": "HOLIDAY FOOD",
      "prompt": "Which British Christmas dessert is traditionally topped with holly and set aflame with brandy?",
      "options": [
        {
          "color": "red",
          "label": "Christmas pudding"
        },
        {
          "color": "blue",
          "label": "Trifle"
        },
        {
          "color": "green",
          "label": "Shortbread"
        },
        {
          "color": "yellow",
          "label": "Scone"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Christmas pudding",
      "colorTrap": false
    },
    {
      "id": "R77",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "In \"A Christmas Story,\" what gift does Ralphie badly want?",
      "options": [
        {
          "color": "red",
          "label": "A bicycle"
        },
        {
          "color": "blue",
          "label": "A football"
        },
        {
          "color": "green",
          "label": "A Red Ryder BB gun"
        },
        {
          "color": "yellow",
          "label": "A baseball bat"
        }
      ],
      "correctColor": "green",
      "correctLabel": "A Red Ryder BB gun",
      "colorTrap": false
    },
    {
      "id": "R78",
      "category": "PHILIPPINES",
      "prompt": "Which Pampanga city is called the Christmas Capital of the Philippines for its Giant Lantern Festival?",
      "options": [
        {
          "color": "red",
          "label": "Cebu City"
        },
        {
          "color": "blue",
          "label": "Davao City"
        },
        {
          "color": "green",
          "label": "Baguio"
        },
        {
          "color": "yellow",
          "label": "San Fernando"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "San Fernando",
      "colorTrap": false
    },
    {
      "id": "R79",
      "category": "UNITED STATES",
      "prompt": "Which poem from 1823 helped popularize Santa's eight reindeer?",
      "options": [
        {
          "color": "red",
          "label": "The Raven"
        },
        {
          "color": "blue",
          "label": "A Christmas Carol"
        },
        {
          "color": "green",
          "label": "A Visit from St. Nicholas"
        },
        {
          "color": "yellow",
          "label": "The Gift of the Magi"
        }
      ],
      "correctColor": "green",
      "correctLabel": "A Visit from St. Nicholas",
      "colorTrap": false
    },
    {
      "id": "R80",
      "category": "CHRISTMAS MUSIC",
      "prompt": "Which singer introduced \"It's the Most Wonderful Time of the Year\" in 1963?",
      "options": [
        {
          "color": "red",
          "label": "Andy Williams"
        },
        {
          "color": "blue",
          "label": "Bing Crosby"
        },
        {
          "color": "green",
          "label": "Perry Como"
        },
        {
          "color": "yellow",
          "label": "Dean Martin"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Andy Williams",
      "colorTrap": false
    },
    {
      "id": "R93",
      "category": "COLOR TRAP",
      "prompt": "What color appears in the title of Elvis Presley's holiday hit about a Christmas without you?",
      "options": [
        {
          "color": "red",
          "label": "Blue"
        },
        {
          "color": "blue",
          "label": "Green"
        },
        {
          "color": "green",
          "label": "White"
        },
        {
          "color": "yellow",
          "label": "Silver"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Blue",
      "colorTrap": true
    }
  ],
  "Lyka": [
    {
      "id": "R81",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "Which actor plays Scrooge in \"The Muppet Christmas Carol\"?",
      "options": [
        {
          "color": "red",
          "label": "Patrick Stewart"
        },
        {
          "color": "blue",
          "label": "Michael Caine"
        },
        {
          "color": "green",
          "label": "Jim Carrey"
        },
        {
          "color": "yellow",
          "label": "Alastair Sim"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Michael Caine",
      "colorTrap": false
    },
    {
      "id": "R82",
      "category": "WINTER & NATURE",
      "prompt": "Under which plant is it a Christmas tradition to share a kiss?",
      "options": [
        {
          "color": "red",
          "label": "Holly"
        },
        {
          "color": "blue",
          "label": "Ivy"
        },
        {
          "color": "green",
          "label": "Poinsettia"
        },
        {
          "color": "yellow",
          "label": "Mistletoe"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Mistletoe",
      "colorTrap": false
    },
    {
      "id": "R83",
      "category": "TEAM PERSONALIZED",
      "prompt": "Roo, Susie's Shorkie Poo, shares a name with a baby kangaroo from which classic story?",
      "options": [
        {
          "color": "red",
          "label": "Peter Pan"
        },
        {
          "color": "blue",
          "label": "The Jungle Book"
        },
        {
          "color": "green",
          "label": "Winnie the Pooh"
        },
        {
          "color": "yellow",
          "label": "Madagascar"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Winnie the Pooh",
      "colorTrap": false
    },
    {
      "id": "R84",
      "category": "UNITED STATES",
      "prompt": "Which department store's Thanksgiving Day Parade ends with Santa Claus's float?",
      "options": [
        {
          "color": "red",
          "label": "Gimbels"
        },
        {
          "color": "blue",
          "label": "Macy's"
        },
        {
          "color": "green",
          "label": "Sears"
        },
        {
          "color": "yellow",
          "label": "Walmart"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Macy's",
      "colorTrap": false
    },
    {
      "id": "R85",
      "category": "CHRISTMAS MUSIC",
      "prompt": "Which singer purred the 1953 holiday classic \"Santa Baby\"?",
      "options": [
        {
          "color": "red",
          "label": "Ella Fitzgerald"
        },
        {
          "color": "blue",
          "label": "Lena Horne"
        },
        {
          "color": "green",
          "label": "Peggy Lee"
        },
        {
          "color": "yellow",
          "label": "Eartha Kitt"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Eartha Kitt",
      "colorTrap": false
    },
    {
      "id": "R94",
      "category": "COLOR TRAP",
      "prompt": "What color is a classic New York City taxi?",
      "options": [
        {
          "color": "red",
          "label": "White"
        },
        {
          "color": "blue",
          "label": "Black"
        },
        {
          "color": "green",
          "label": "Yellow"
        },
        {
          "color": "yellow",
          "label": "Orange"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Yellow",
      "colorTrap": true
    }
  ],
  "Jenny": [
    {
      "id": "R86",
      "category": "PHILIPPINES",
      "prompt": "What is the Spanish name, meaning \"Mass of the Rooster,\" for Simbang Gabi's dawn mass?",
      "options": [
        {
          "color": "red",
          "label": "Misa de Gallo"
        },
        {
          "color": "blue",
          "label": "Misa Negra"
        },
        {
          "color": "green",
          "label": "Misa de Oro"
        },
        {
          "color": "yellow",
          "label": "Misa de Gracia"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Misa de Gallo",
      "colorTrap": false
    },
    {
      "id": "R87",
      "category": "CHRISTMAS MOVIES & CARTOONS",
      "prompt": "Who directed the classic 1966 TV special \"How the Grinch Stole Christmas!\"?",
      "options": [
        {
          "color": "red",
          "label": "Walt Disney"
        },
        {
          "color": "blue",
          "label": "Chuck Jones"
        },
        {
          "color": "green",
          "label": "Jim Henson"
        },
        {
          "color": "yellow",
          "label": "Tim Burton"
        }
      ],
      "correctColor": "blue",
      "correctLabel": "Chuck Jones",
      "colorTrap": false
    },
    {
      "id": "R88",
      "category": "HOLIDAY FOOD",
      "prompt": "In Dickens's \"A Christmas Carol,\" what does a changed Scrooge send to the Cratchit family on Christmas morning?",
      "options": [
        {
          "color": "red",
          "label": "A goose"
        },
        {
          "color": "blue",
          "label": "A ham"
        },
        {
          "color": "green",
          "label": "A prize turkey"
        },
        {
          "color": "yellow",
          "label": "A plum pudding"
        }
      ],
      "correctColor": "green",
      "correctLabel": "A prize turkey",
      "colorTrap": false
    },
    {
      "id": "R89",
      "category": "PUERTO RICO",
      "prompt": "On Three Kings Eve, Puerto Rican children leave grass or hay under their beds for which animals?",
      "options": [
        {
          "color": "red",
          "label": "Reindeer"
        },
        {
          "color": "blue",
          "label": "Horses"
        },
        {
          "color": "green",
          "label": "Donkeys"
        },
        {
          "color": "yellow",
          "label": "Camels"
        }
      ],
      "correctColor": "yellow",
      "correctLabel": "Camels",
      "colorTrap": false
    },
    {
      "id": "R90",
      "category": "PUERTO RICO",
      "prompt": "Which Puerto Rican sweet rice pudding is cooked with coconut milk, cinnamon, and raisins?",
      "options": [
        {
          "color": "red",
          "label": "Arroz con dulce"
        },
        {
          "color": "blue",
          "label": "Arroz con gandules"
        },
        {
          "color": "green",
          "label": "Habichuelas guisadas"
        },
        {
          "color": "yellow",
          "label": "Tostones"
        }
      ],
      "correctColor": "red",
      "correctLabel": "Arroz con dulce",
      "colorTrap": false
    },
    {
      "id": "R95",
      "category": "COLOR TRAP",
      "prompt": "What color is Rudolph's famous glowing nose?",
      "options": [
        {
          "color": "red",
          "label": "Gold"
        },
        {
          "color": "blue",
          "label": "Orange"
        },
        {
          "color": "green",
          "label": "Red"
        },
        {
          "color": "yellow",
          "label": "White"
        }
      ],
      "correctColor": "green",
      "correctLabel": "Red",
      "colorTrap": true
    }
  ]
};

export const TIEBREAKER_QUESTIONS: GameQuestion[] = [
  {
    "id": "TB1",
    "category": "Tiebreaker",
    "prompt": "How many gifts in total are given across all twelve verses of \"The Twelve Days of Christmas\"?",
    "options": [
      {
        "color": "red",
        "label": "78"
      },
      {
        "color": "blue",
        "label": "144"
      },
      {
        "color": "green",
        "label": "364"
      },
      {
        "color": "yellow",
        "label": "400"
      }
    ],
    "correctColor": "green",
    "correctLabel": "364",
    "colorTrap": false
  },
  {
    "id": "TB2",
    "category": "Tiebreaker",
    "prompt": "How many nights does Hanukkah last?",
    "options": [
      {
        "color": "red",
        "label": "7"
      },
      {
        "color": "blue",
        "label": "8"
      },
      {
        "color": "green",
        "label": "9"
      },
      {
        "color": "yellow",
        "label": "10"
      }
    ],
    "correctColor": "blue",
    "correctLabel": "8",
    "colorTrap": false
  },
  {
    "id": "TB3",
    "category": "Tiebreaker",
    "prompt": "How many reindeer pull Santa's sleigh in the 1823 poem, not counting Rudolph?",
    "options": [
      {
        "color": "red",
        "label": "6"
      },
      {
        "color": "blue",
        "label": "9"
      },
      {
        "color": "green",
        "label": "12"
      },
      {
        "color": "yellow",
        "label": "8"
      }
    ],
    "correctColor": "yellow",
    "correctLabel": "8",
    "colorTrap": false
  },
  {
    "id": "TB4",
    "category": "Tiebreaker",
    "prompt": "In what year was the first commercial Christmas card produced in London?",
    "options": [
      {
        "color": "red",
        "label": "1743"
      },
      {
        "color": "blue",
        "label": "1843"
      },
      {
        "color": "green",
        "label": "1893"
      },
      {
        "color": "yellow",
        "label": "1943"
      }
    ],
    "correctColor": "blue",
    "correctLabel": "1843",
    "colorTrap": false
  },
  {
    "id": "TB5",
    "category": "Tiebreaker",
    "prompt": "In what year did \"A Charlie Brown Christmas\" first air on television?",
    "options": [
      {
        "color": "red",
        "label": "1965"
      },
      {
        "color": "blue",
        "label": "1955"
      },
      {
        "color": "green",
        "label": "1975"
      },
      {
        "color": "yellow",
        "label": "1985"
      }
    ],
    "correctColor": "red",
    "correctLabel": "1965",
    "colorTrap": false
  }
];

export const PRIZES: Record<number, number> = { 1: 50, 2: 35, 3: 30, 4: 20, 5: 15 };
