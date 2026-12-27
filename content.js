/* EDIT THIS FILE to change the content.
   Each article is ["Title", "link"]. To add one, copy a line.
   "all" is the "All articles" page of a publication ("" hides it). */
window.SITE = {
  name: "Salma Ahmed",
  photo: "assets/image.jpeg",
  photoBackup: "https://salmaahmed-seven.vercel.app/assets/image.jpeg",
  topics: ["film and TV.", "women’s soccer.", "travel.", "music.", "gaming.", "the homes we live in.", "things that matter."],
  about: "Salma Ahmed is a 25-year-old Egyptian fiction and nonfiction writer with over five years of experience. She graduated from the Faculty of Arts with a major in English. Her work appears in The Nerd Stash, Movieweb, House Digest, The South African, ArabLit, Open Secrets Magazine, and more.",
  email: "salmaahmed6sam@gmail.com",
  links: [
    ["LinkedIn", "https://www.linkedin.com/in/salma-ahmed-40198a1a2"],
    ["Instagram", "https://www.instagram.com/salma.ulven"],
    ["Fiction Portfolio", "https://salmaahmed-seven.vercel.app/"]
  ]
};

const TT = "https://tourteller.com/blog/", KR = "https://www.ivisitkorea.com/";
const KG = "https://www.keengamer.com/articles/", ES = "https://www.el-shai.com/";
const HD = "https://www.housedigest.com/", GS = "https://girlssoccernetwork.com/";
const MW = "https://movieweb.com/", SM = "https://shoutsmusic.blog/";

window.SECTIONS = [
  { name: "Movieweb", beat: "Film & TV", all: MW + "author/salma-ahmed/", items: [
    ["Atypical Cast and Character Guide", MW + "atypical-cast-character-guide/"],
    ["The Simpsons: The 15 Most Underrated Characters of the Series, Ranked", MW + "the-simpsons-most-underrated-characters/"],
    ["Jessica Chastain’s 15 Best Movies, Ranked by Rotten Tomatoes", MW + "jessica-chastain-best-movies-rotten-tomatoes/"],
    ["I See You Ending, Explained", MW + "i-see-you-ending-explained/"] ] },
  { name: "The South African", beat: "Celebrities", all: "https://www.thesouthafrican.com/author/salma-ahmed/", items: [] },
  { name: "The Nerd Stash", beat: "Human interest", all: "https://thenerdstash.com/author/salmaahmed", items: [] },
  { name: "KeenGamer", beat: "Gaming", all: "https://www.keengamer.com/author/salma-ahmed/", items: [
    ["Krafton Acquires Tango Gameworks and Hi-Fi Rush IP", KG + "news/krafton-acquires-tango-gameworks-and-hi-fi-rush-ip/"],
    ["Planet Coaster 2 Is Announced With a Fall 2024 Release Window", KG + "news/planet-coaster-2-is-announced-with-a-fall-2024-release-window/"],
    ["Margot Robbie Is Producing a Film About The Sims", KG + "news/margot-robbie-is-producing-a-film-about-the-sims/"],
    ["Palworld Guide: How to Play Multiplayer With Friends", KG + "guides/palworld-how-to-play-multiplayer-with-friends/"] ] },
  { name: "El-Shai", beat: "Entertainment and lifestyle", all: ES + "author/salmaahmed6sam/", items: [
    ["Oscars Academy Bans Will Smith for 10 Years", ES + "academy-bans-will-smith-for-10-years/"],
    ["An Open Letter to Yasmin Ezz", ES + "an-open-letter-to-yasmin-ezz/"],
    ["The Case of Shady Khalaf: Why Victims Don’t Speak Up", ES + "case-of-shady-khalaf-why-victims-dont-speak-up/"],
    ["The Zohreh Koudaei Story: Sports, Gender, and Misogyny", ES + "the-zohreh-koudaei-story-sports-gender-misogyny/"] ] },
  { name: "House Digest", beat: "Homes and gardens", all: HD + "author/salmaahmed/", items: [
    ["What Is a Juliet Balcony?", HD + "890632/what-is-a-juliet-balcony/"],
    ["Ingenious Places to Hide and Store Items Around Your Home", HD + "927405/ingenious-places-to-hide-and-store-items-around-your-home/"],
    ["What You Need to Know About Casement Windows", HD + "961193/what-you-need-to-know-about-casement-windows/"] ] },
  { name: "Shouts", beat: "Music", all: "", items: [
    ["Paris Paloma’s “Labour” Is the Feminist Anthem Women Have Been Waiting For", SM + "paris-palomas-labour-is-the-feminist-anthem-women-have-been-waiting-for/"],
    ["Cairokee’s “Ya El Medan” Is a Living Memory of Egypt’s Revolution", SM + "cairokees-ya-el-medan-is-a-living-memory-of-egypts-revolution/"],
    ["Album Review: Armageddon in a Summer Dress by Sunny War", SM + "album-review-armageddon-in-a-summer-dress-by-sunny-war/"] ] },
  { name: "DTLA Weekly", beat: "Journalism", all: "", items: [
    ["Real Supah Brings New Style of Music to Los Angeles", "https://dtlaweekly.com/real-supah/"] ] },
  { name: "Stadium Rant", beat: "Men’s soccer", all: "https://www.stadiumrant.com/author/salmaahmed/", items: [] },
  { name: "Girls Soccer Network", beat: "Women’s soccer", all: GS + "author/salma-ahmed/", items: [
    ["Breaking the Stigma: Women’s Soccer and Periods", GS + "breaking-stigma-womens-soccer-and-periods/"],
    ["The Legacy of Marta: An Extraordinary Career and Sixth World Cup", GS + "the-legacy-of-marta-an-extraordinary-career-and-sixth-world-cup/"],
    ["Linda Caicedo: From Battling Ovarian Cancer to Becoming Colombia’s Star Player", GS + "linda-caicedo-battling-cancer-to-world-cup-star/"] ] },
  { name: "TourTeller", beat: "Travel", all: "", items: [
    ["The Best Restaurants in Dubai: Our Top 6 Picks", TT + "best-restaurants-in-dubai/"],
    ["5 Egyptian Restaurants in MENA’s 50 Best Restaurants", TT + "the-5-egyptian-restaurants-in-menas-50-best-restaurants/"],
    ["Famous Places vs Hidden Gems in Egypt", TT + "famous-places-vs-hidden-gems-in-egypt/"],
    ["6 Best Things to Do in Alexandria, Egypt", TT + "best-things-to-do-in-alexandria-egypt/"],
    ["Best 6 Restaurants in Alexandria, Egypt", TT + "best-restaurants-in-alexandria-egypt/"],
    ["15 Things to Prepare for as an Exchange Student in South Korea", KR + "things-to-prepare-for-exchange-students-in-south-korea/"],
    ["Best 5 Libraries and Bookstores in Seoul", KR + "best-libraries-and-bookstores-in-seoul/"],
    ["10 Things to Check Before You Book a Travel Activity", KR + "things-to-check-before-you-book-a-travel-activity/"],
    ["Best 10 Places to Eat Brunch in Cairo", TT + "best-places-to-eat-brunch-in-cairo/"],
    ["8 Apps You Should Have When Visiting Egypt", TT + "apps-for-visiting-egypt/"],
    ["6 Things You Must Do When You Visit Port Said, Egypt", TT + "things-you-must-do-when-you-visit-port-said-egypt/"],
    ["Sustainable Travel Destinations", TT + "sustainable-travel-destinations/"],
    ["Travel Hacking 101", TT + "travel-hacking-101/"],
    ["Best Destinations to Visit Each Month of the Year", TT + "best-destinations-to-visit-each-month-of-the-year/"],
    ["How to Find Last-Minute Deals on Upscale Accommodations", TT + "how-to-find-last-minute-deals-on-upscale-accommodations/"],
    ["Hidden Fees to Watch Out for When Booking Flights", TT + "hidden-fees-to-watch-out-for-when-booking-flights/"],
    ["Adventure Travel Influencers", TT + "adventure-travel-influencers/"],
    ["International Harry Potter Day", TT + "international-harry-potter-day/"],
    ["Kentucky Derby Guide", TT + "kentucky-derby-guide/"] ] }
];

/* "Work I'm Proud of": ["Title", "Publication", "link"] */
window.PROUD = [
  ["My Father Was Never a Dad", "Open Secrets Magazine", "https://opensecretsmagazine.com/p/my-father-was-never-a-dad-parent-disappointment"],
  ["A New Human", "WAVES Magazine", "https://waveswrld.com/2024/04/15/a-new-human/"],
  ["Dear Shaimaa al-Sabbagh", "ArabLit", "https://arablit.org/dear-shaimaa-al-sabbagh/"],
  ["Risky Boys: The Group Bringing Fashion Into Egyptian Streets", "Substack", "https://rejectedthoughtss.substack.com/p/risky-boys-the-group-bringing-fashion"],
  ["You Will Never Please Them", "Speak Up", "https://speakupeg.com/articles/you-will-never-please-them/"],
  ["They Sexualized War", "Speak Up", "https://speakupeg.com/articles/they-sexualized-war/"],
  ["The Cairo Derby Goal Which Shook the Country in 2020", "Ultra UTD", "https://ultrautd.com/the-cairo-derby-goal-which-shook-the-country-in-2020/"]
];
