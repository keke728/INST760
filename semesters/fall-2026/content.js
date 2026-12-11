/* ============================================================
   INST760 Data Visualization, one semester's content.
   To make a new semester: copy this file, change what is below,
   and add that semester's videos and images next to it.
   Nothing else on the site needs to change.
   ============================================================ */
const SEM={
  term:'Fall 2026',
  year:2026,
  base:'semesters/fall-2026/',   /* folder this semester's videos/ and images/ live in */
  meeting:'Wednesdays 2:00–4:45 pm in HBK 2119',
  instructor:{name:'Prof. Keke Wu',url:'https://kekewu.me'},

  /* About. Words in [square brackets] get the pink highlighter. */
  lead:'INST760 explores data visualization as a way of [seeing, communicating, and making sense] of data.',
  sub:'The course combines visualization research, creative practice, and technical making across digital, physical, multimodal, and immersive forms.',
  rhythm:[
    ['before class','Prepare: read, respond, bring questions.'],
    ['in class','Learn, discuss and make.'],
    ['after class','Develop your project through weekly checkpoints.'],
  ],

  /* Outcomes. The growing flower has seven stages, one per outcome. */
  outcomes:[
    ['design and prototype','Design and prototype data visualizations for communication, exploration, storytelling, and interaction.'],
    ['examine the principles','Apply and critically examine established principles of visualization design, perception, interaction, and evaluation.'],
    ['engage with research','Read, discuss, and critically engage with visualization research and design practices.'],
    ['design with care','Consider accessibility, ethics, context, and diverse human experiences when designing and evaluating visualizations.'],
    ['iterate through making','Develop research-informed visualization projects through iterative design, experimentation, and technical making.'],
    ['go beyond convention','Explore alternative approaches to representing and interacting with data beyond established visualization conventions.'],
    ['articulate and defend','Clearly articulate, critique, and defend visualization ideas, questions, processes, and design decisions.'],
  ],

  /* Schedule. Each week: [date, topic, guest, milestone, 1 if no class] */
  chapters:[
    {h:'project one',t:'Data-Driven Vlog',d:'Explore your own life through data. Collect and investigate personal data, develop visualizations, and create a short video narrative that communicates what you discovered.',weeks:[
      ['Sep 2','Introduction','','Pre-course survey'],
      ['Sep 9','Visual Perception','','Project plan'],
      ['Sep 16','Data and Representation','','Data collection'],
      ['Sep 23','Visualization Design','','Data exploration'],
      ['Sep 30','Interaction and Exploration','','Visualization design'],
      ['Oct 7','Data Storytelling','With guest Diego AC','Narrative design'],
      ['Oct 14','Affect and Aesthetics','','Vlog production'],
      ['Oct 21','Screening and Reflection','','Screening and reflection']]},
    {h:'project two',t:'Data-Driven Inquiry',d:'Individually or in pairs, investigate a question, problem, dataset, or design possibility. Research, design, build, and iterate on an interactive data experience, then share it through a short paper and final presentation.',weeks:[
      ['Oct 28','Ethics, Inclusion and Power','','Project proposal'],
      ['Nov 4','AI and Visualization','With guest Zhongzheng Xu','Background research'],
      ['Nov 11','No class, IEEE VIS','','Investigation',1],
      ['Nov 18','Visualization Evaluation','With guest Arran Wang','Design exploration'],
      ['Nov 25','No class, Thanksgiving','','Independent development',1],
      ['Dec 2','Beyond the Screen','','Feedback and iteration'],
      ['Dec 9','Final Presentations','','Presentation and final submission']]}],
  flowerWeeks:[8,15],   /* weeks drawn as a flower on the schedule stem */

  /* In-class activities, by week number */
  activities:{1:'Data Selfie',2:'Make me see it',3:'Visual Remix',4:'Good for What',5:'Give Data a Character',6:'One dataset, one story',7:'Make me feel something',14:'Speculating Data Futures'},
  showActivities:false,  /* true shows them as buds in the student work garden */
  activityWork:{
    7:{imgs:['images/w7-lonely-glove.jpg','images/w7-lost-never-found.jpg'],d:'Two groups took data on lost property left on public transit and made it felt. One gave a single glove a face and a wish: only 6 of 148 lost gloves were ever reclaimed. The other built a haunted station where each item\'s reclaim rate hangs on a sign, from wedding rings at 100% to single gloves at 4%.',by:'Mar Hernandez-Quesada, Colin Quigley and Tabitha Abeka; Ananya Singh, Erin Campbell and Nony Khondaker'}
 },

  /* Student work. p:1 is a vlog, p:2 an inquiry project.
     v: video, poster: its still, url: live project, img: screenshot.
     hide:1 keeps a project saved but off the page. */
  projects:[
    {p:1,t:'Is the music I gravitate toward a reflection of my day?',s:'Ananya Sarangi',k:'cup',v:'videos/ananya-sarangi-p1.mp4',poster:'videos/ananya-sarangi-p1.jpg',d:'Twenty days of listening, from October 1 to 20, tracking the instruments and moods of each song against the time of day and the weather.'},
    {p:1,t:'Productivity Tracking',s:'Rohit Mahesh',k:'cup',v:'videos/rohit-mahesh-p1.mp4',poster:'videos/rohit-mahesh-p1.jpg',d:'Weeks of sleep, energy, mood and work logged side by side, with each day drawn as a battery. Seven hours or more of sleep came with fuller batteries, better moods and more done.'},
    {p:1,t:'A fragrance diary',s:'Mar Hernandez-Quesada',k:'cup',v:'videos/mar-hernandez-q-p1.mp4',poster:'videos/mar-hernandez-q-p1.jpg',d:'Daily perfume choices logged with their notes, the temperature and the occasion, then compared for sillage, how long they lasted and overall satisfaction.'},
    {p:1,t:'Two Ways of Seeing',s:'Arindam Tripathi',k:'cup',v:'videos/arindam-p1.mp4',poster:'videos/arindam-p1.jpg',d:'A year with two cameras, a phone and a Fujifilm: how often, in what colours and of what each one shot, and whether the camera changed the photographer.'},
    {p:1,t:'My week in music',s:'Colin Quigley',k:'cup',v:'videos/colin-p1.mp4',poster:'videos/colin-p1.jpg',d:'Every track from one week, September 14 to 20: 250 songs across 52 genres, then a flip to how each day felt. More music did not mean a better day.'},
    {p:1,t:'Where My Money Gone',s:'Nony Khondaker',k:'cup',v:'videos/nony-khondaker-p1.mp4',poster:'videos/nony-khondaker-p1.jpg',d:'Rational Nony and Impulsive Nony argue over three months of spending, from rent taking almost half of it to the late-night electronics and food orders.'},
    {p:2,t:'Cosmic Collisions',s:'Ananya Singh',k:'waves',url:'https://cosmic-collisions.netlify.app/',img:'images/cosmic-collisions.jpg',d:'A scrolling story about the gravitational waves detected since 2015: the objects that collided, and how much of their energy turned into ripples in space.'},
    {p:2,t:'A beginner\'s guide to racing',s:'Rohit Mahesh',k:'track',url:'https://simracing-guide.vercel.app/',img:'images/racing-guide.jpg',d:'A scrolling guide to cornering for new sim racers, built on telemetry from 1,850 laps of 2024 F1 qualifying. Pick a corner, watch how the pros take it, drive it yourself, then tune a car\'s setup and race its ghost.'},
    {p:2,t:'HPV: What do you know?',s:'Mar Hernandez-Quesada',k:'crowd',url:'https://positivelymar.github.io/what-do-you-know-about-hpv/',img:'images/vph-que-sabes.jpg',d:'A bilingual scrolling story about HPV in Costa Rica, in Spanish and English. Crowds of figures you can click turn the numbers into people, to show the virus as common, real and very normal.'},
    {p:2,t:'The Point of No Return',s:'Shahrukh Gizabi',k:'crowd',url:'https://sgizabi.github.io/point-of-no-return/',img:'images/point-of-no-return.jpg',d:'Nearly 12,000 ranked matches of Deadlock, a six-versus-six game where a lead tends to feed itself. When does a lead grow too big to come back from, and what tends to happen right before it?'},
    {p:2,t:'The same 500 meters',s:'Arindam Shiva Tripathi and Ananya Sarangi',k:'crowd',url:'https://same-500-meters.vercel.app/',img:'images/same-500-meters.jpg',d:'Two walks to the grocery store in Washington, DC that are the same distance on a map. Scroll through each one in 3D and see how differently they would feel on foot.'},
    {p:2,t:'Gamedevs Trynnabe Alive XXVI',s:'Nony Khondaker',k:'crowd',url:'https://nonykhondaker.github.io/gta26/',img:'images/gta26.jpg',d:'A data story you play as a game, making timed decisions as you go.'}]
};
