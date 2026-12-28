// New questions are appended in this order so legacy recording slots stay fixed.
const newDetective = [
  [
    [0, 'Our guest is Mia from the soccer club. What do you do at practice?|We pass the ball to each other.'],
    [1, 'Here is my tip for art class. Keep a paper towel next to your water cup when you\'re painting.'],
    [2, 'I think the reading corner needs more chairs.|I agree. We can bring two chairs over after class.'],
    [0, 'Our guest is Mia from the school band. What do you play?|I play the piano.'],
    [1, 'Today I want to share my favorite lunch. We have rice and eggs on Monday.'],
    [2, 'I walk to school with my sister.|I go to school with my brother. Maybe we can all walk together.'],
    [0, 'Mia is our guest today. What do you do before the school show?|I help move the chairs.'],
    [1, 'Today I will show you how to clean your desk. Put away your books and wipe the top.'],
    [2, 'I like to jump rope at break time.|Me too. Let’s count our jumps together.'],
    [0, 'Our guest is Mia. Where do you eat lunch at school?|I eat in my classroom.'],
    [1, 'Here is my tip for a rainy day. Put your wet umbrella by the door.'],
    [2, 'I want to draw a big sun on our class poster.|Good idea. I can draw clouds next to it.'],
    [1, 'Yesterday my class went to the gym. We ran around the room and played a ball game.'],
    [2, 'I want to put a map on our wall.|I think we can put up a calendar, too. We have room for both.']
  ],
  [
    [0, 'Our guest is Mia from the dance club. When is the class?|On Friday afternoon.|What are you learning now?|A dance for the school show.', 'The dance club|The school library|A class trip'],
    [1, 'Today I want to tell you how I get to school. I wait for the bus with my sister. We sit near the front.', 'Taking the bus to school|Making a poster|Playing soccer'],
    [2, 'I think our class should water the plants before lunch.|I think after lunch works better.|Let’s try after lunch this week.', 'Watering class plants|Packing school bags|Reading at lunch'],
    [0, 'Our guest is our art teacher. What will we make today?|Paper boats.|What kind of paper should we use?|Use the blue paper on your desk.', 'Making paper boats|Picking a team|Finding a library book'],
    [1, 'I dropped my water bottle on my way to class. My friend picked it up for me. Now I put it inside my bag.', 'A dropped water bottle|School lunch|The music club'],
    [2, 'I want our team to wear red for sports day.|I think blue would be easier. We all have blue shirts.|Blue works for me too.', 'Shirts for sports day|Buying lunch|Cleaning the gym'],
    [0, 'Our guest helps with the school show. What is your job?|I turn on the lights.|When do you turn them off?|When the show ends.', 'Lights for the school show|Library rules|A class pet'],
    [1, 'Here is how I get ready to read to my class. First, I read at home. Then I mark the page where I want to stop.', 'Getting ready to read aloud|Making school lunch|Getting ready for a race'],
    [2, 'I like playing word games on rainy days.|I like drawing at my desk.|Let’s try a game where we draw and guess words.', 'Games for rainy days|The art room door|Taking the school bus'],
    [0, 'Our guest helps take care of the class fish. How often do you feed it?|Once a day.|What does it eat?|Small bits of fish food.', 'Feeding the class fish|Drawing animals|Watering plants'],
    [1, 'Today I have a tip for keeping your place in a book. Cut a strip of paper. Draw a star on it and put it between the pages.', 'Making a bookmark|Finding a pencil|Painting a desk'],
    [2, 'I think our class trip snacks should be easy to carry.|I would bring some apples. How about you?|I would bring crackers and water.', 'Snacks for a class trip|School lunch plates|Art class supplies'],
    [0, 'Our guest is a new student. What helped you on your first day?|A classmate showed me the lunchroom.|What did you do after lunch?|We sat together and talked.', 'A new student’s first day|A library job|A sports day race'],
    [1, 'Today I want to tell you about our book swap. Bring a book you have read. Put it on the table and pick a different one to take home.', 'Swapping books at school|Lending pencils|Choosing a class game']
  ]
];

function addQuestionBanks(clips, detectiveTopics, fixes, scripts) {
  newDetective.forEach((bank, level) => bank.forEach(([style, dialogue, topics]) => {
    clips[level].push([style, [dialogue.split('|')]]);
    if (topics) detectiveTopics.push(topics.split('|'));
  }));

  const newFixes = [
    [
      ['Interview · Soccer club','Host: [missing line] · Guest: We play on Fridays.','When do you play soccer?|What color is your bag?'],
      ['Interview · Music class','Host: [missing line] · Guest: I play the piano.','What do you play in music class?|Where do you eat lunch?'],
      ['Solo · Cleaning your desk','Take your books off your desk. [missing line]','Then wipe the top with a cloth.|Welcome to the show, Tom.'],
      ['Co-hosted · Jump rope','Host A: I brought a jump rope today. · Host B: [missing line]','Great! Let’s jump together at break time.|I left my math book at home.'],
      ['Interview · School bus','Host: [missing line] · Guest: I sit with my brother.','Who do you sit with on the bus?|What did you draw today?'],
      ['Solo · Rainy days','When your umbrella is wet, [missing line]','leave it by the door to dry.|put your crayons in a box.'],
      ['Co-hosted · Class poster','Host A: I can draw the sun for our poster. · Host B: [missing line]','I can draw some clouds beside it.|My lunch is in my bag.'],
      ['Interview · Class garden','Host: [missing line] · Guest: We water them in the morning.','When do you water the plants?|What do you read at lunch?'],
      ['Solo · Getting ready for math','Open your math book to page ten. [missing line]','Then get a pencil to do the first problem.|Then go outside and play tag.'],
      ['Co-hosted · Reading corner','Host A: I brought a book for our reading corner. · Host B: [missing line]','So did I! Mine is about space.|See you on the basketball court!'],
      ['Interview · Sports day','Host: [missing line] · Guest: I am in the beanbag race.','Which race are you in?|What song do you want to sing?'],
      ['Solo · Library rules','Speak softly in the library. [missing line]','Other students are trying to read.|The bus comes at eight.'],
      ['Interview · School show','Host: [missing line] · Guest: I will sing with my class.','What will you do in the school show?|Where did you put your ruler?'],
      ['Co-hosted · Lunch drinks','Host A: I like milk with my lunch. · Host B: [missing line]','I usually drink water with my lunch.|I need a paintbrush for the picture.']
    ],
    [
      ['Interview · Dance club','Host: [missing line] · Guest: We are learning a dance with blue ribbons.','What are you learning in the dance club?|How do you feed the fish?|Which book did you borrow?|Do you want more soup?'],
      ['Solo · Making a bookmark','Cut a strip of paper. Draw on it and let it dry. [missing line]','Put it between the pages to mark your place.|Put it under your lunch plate.|Tape it to the window.|Fold it into a paper boat.'],
      ['Co-hosted · Class trip snacks','Host A: I want to bring an apple, but I don’t have room in my bag. · Host B: [missing line]','You can put it in my bag. I have space.|Try eating more apples next week.|I like drawing apples.|The apple tree is near our school.'],
      ['Interview · Helping a new student','Host: [missing line] · Guest: My classmate drew me a map of the school.','What did your classmate do to help you?|What did you eat for breakfast?|What color is your pencil?|What time did you wake up?'],
      ['Solo · Packing lunch','If the soup is still hot, make sure you close the box well. [missing line]','Keep the box upright so the soup stays inside.|Turn it over before you pack it.|Open it and put it in your bag.|Put the spoon in the soup before you close it.'],
      ['Co-hosted · Sports day shirts','Host A: We all have blue shirts at home. · Host B: [missing line]','Then let’s wear blue. No one has to buy one.|Let’s buy red hats for the show.|Blue is the color of my pencil case.|We should wash our white socks.'],
      ['Interview · School show lights','Host: [missing line] · Guest: I turned the lights off when the show ended.','What did you do at the talent show?|What do you like about the library?|Do you bring lunch from home?|Can you draw a cat for me?'],
      ['Solo · A lost glove','I found a glove by the gym. [missing line]','I took it to the school office so its owner could find it.|I wore it home in the rain.|I used it to carry my lunch.|I gave it to a friend who had two gloves.'],
      ['Co-hosted · Rainy-day games','Host A: We can’t go outside in this rain. · Host B: [missing line]','Let’s play a word game here in the classroom.|Let’s run across the wet field.|We can leave our books outside.|I’m taking my ball to the playground now.'],
      ['Interview · Class fish','Guest: I feed the fish before class because I get here early. · Host: [missing line]','Who feeds it when you get to school late?|What color is your school bus?|Do you play tag during break time?|Do you have a favorite song?'],
      ['Solo · Book swap','Bring a book you have finished. Put it on the swap table. [missing line]','Pick a book someone else brought.|Take back only the book you brought.|Put every book in your own bag.|Write your name inside all the books.'],
      ['Co-hosted · Painting a park','Host A: We\'ve drawn some trees in the painting, but it looks empty. · Host B: [missing line]','Let’s add some people playing under the trees.|Let’s take the trees out and leave it blank.|I can put our paint away now.|I already painted a tree at home.'],
      ['Interview · School bus','Host: [missing line] · Guest: I help my little sister find her seat on the bus.','What do you do when you are on the school bus?|What do you draw in art class?|Where is your music book?|Do you like the school garden?'],
      ['Solo · Reading to the class','Read the story once at home. Mark the places where you want to pause. [missing line]','Practice reading it out loud with those pauses.|Skip those parts when you read the story.|Close the book and learn a new song.|Speak as fast as you can so no one has to wait.']
    ]
  ];
  newFixes.forEach((bank, level) => bank.forEach(([title, dialogue, answers]) => {
    fixes[level].push([title, dialogue, answers.split('|')]);
  }));

  const newScripts = [
    [
      ['Interview · Soccer club','Today our guest is Mia from the soccer club.|Mia, when do you practice with your teammate?|We practice after class on Fridays.'],
      ['Solo · Cleaning your desk','First, put your books in your bag.|Then wipe the desk with a cloth.|When the desk is dry, put your books back.'],
      ['Co-hosted · Jump rope','I brought a jump rope today.|Nice! Can you teach me how to use it?|Sure. Let\'s do some small jumps later.'],
      ['Interview · School bus','Today our guest is Mia.|Mia, who do you sit with on the school bus?|I sit with my brother.'],
      ['Solo · Rainy days','When I get to school, my umbrella is wet.|I leave it open by the door to dry.|When it is dry, I close it and put it away.'],
      ['Co-hosted · Class poster','I can draw a sun on our poster.|Great! I’ll add some clouds around it.|Then we can put our names at the bottom.'],
      ['Interview · Class garden','Our guest helps in the school garden.|When do you water the plants?|I water them before class.'],
      ["Solo · Math class", "Do you like math? I love it!|Today, we played a fun number game in math class.|I got all the answers right!"],
      ['Co-hosted · Reading corner','I brought a book about space for our reading corner.|Can I read it after you?|Sure. I’ll give it to you at lunch.'],
      ['Interview · Sports day','Our guest today is Lily.|Lily, which events are you in on sports day?|I do the long jump and run in the relay race.'],
      ['Solo · Making a name tag','First, cut a small card.|Write your name on the card.|Then put it on your desk.'],
      ['Co-hosted · Lunch drinks','I forgot my water bottle today.|Oh no! What did you drink at lunch?|I had chocolate milk. It was yummy!'],
      ['Interview · School show','Today our guest is Maya.|Maya, what will you do in the school show?|I’ll sing with my class.'],
      ["Solo · A funny morning", "Guess what happened to me this morning!|I went to school in two different socks.|One was red, and the other was yellow!"]
    ],
    [
      ['Interview · Dance club','Our guest today is Amy from the dance club.|Amy, what are you learning?|We’re learning a ribbon dance.|When can we see the dance?|At the school show on Friday.','See you at the show, Amy!|And that is how I packed my lunch.'],
      ["Solo · My special bookmark", "Do you have a favorite bookmark?|I made one in art class yesterday.|I drew a little cat on it.|It looks just like my cat at home!|Now I use it every time I read.", "It feels like my cat is reading with me!|Thanks for being our guest today."],
      ['Co-hosted · Class trip snacks','Let’s plan what to bring on the class trip.|I can bring apples. What will you bring?|I’ll bring crackers. What should we drink?|Water is a good choice.|Right. I’ll fill my bottle before the trip.','Now our snacks and drinks are planned!|That is how you feed a class fish.'],
      ["Interview · A new school", "Our guest today is new to our school.|Did anyone help you on your first day?|Yes. Mia showed me a map.|Is the map helpful?|Yes. I didn't get lost on my first day.", "That's great! Hope you enjoyed the rest of your day.|Please put your lunch box by the door."],
      ["Solo · A lunch surprise", "Guess what I found in my lunch box today!|I usually have rice, chicken, and vegetables.|But today, there was something special.|My mom made a rice ball that looked like a panda!|It had two little black ears and a cute face.", "It was almost too cute to eat!|Thanks for teaching me that dance."],
      ["Co-hosted · Sports day shirts", "We need a team color for sports day.|How about blue? I like blue.|So do I. Blue is a beautiful color.|Yes. And everyone in our team has a blue shirt.|Great, then no one needs to buy a new shirt.", "Blue it is!|That is how the dog found its ball."],
      ['Interview · Talent show','Our guest will be in the talent show.|What will you do on the stage?|I will dance on the stage.|Do you sing as well?|No. Sam will do the singing.','Thanks for sharing! Can\'t wait to watch the show.|And that is how I found my seat on the bus.'],
      ['Solo · A lost glove','Yesterday I found a glove near the gym.|First, I asked the people near the gym about it.|No one knew whose it was.|Then I took it to the school office.|Later, a student from another class picked it up.','I was glad the glove got back to its owner.|Would you like to join our dance club?'],
      ['Co-hosted · Rainy-day games','It’s raining, so we need an indoor game.|How about a drawing game?|Good idea. How do we play?|One person draws and the others guess.|I can go first. Hand me a pencil!','Okay! Let’s see if I can guess it.|Thanks for showing us where you sit on the bus.'],
      ['Interview · Class fish','Today we’re talking to our class pet helper.|When do you feed the fish?|I feed it in the morning.|Who feeds it when you’re absent?|My friend Zoe does.','Thanks for taking care of our class fish!|Please hand me a ribbon for the dance.'],
      ['Solo · Book swap','Our class is having a book swap.|First, find a book you’ve already read.|Bring it to school and put it on the swap table.|Look at the books other students brought.|Pick one you want to take home.','Enjoy reading your new book!|Thanks for cleaning the board today.'],
      ["Co-hosted · Painting a park", "We have drawn so many trees on our painting.|But it still looks a little empty under the trees.|We could paint some kids playing there.|Good idea. I’ll paint two kids with a ball.|I’ll paint a dog running after the ball.", "Now our park looks busy!|We can eat lunch on the bus tomorrow."],
      ["Interview · Fun on the school bus", "Today’s guest is Mia. She takes the school bus every morning.|Mia, what do you usually do on the bus?|My friends and I play a little game.|That sounds fun! How do you play?|We look out the window and see who can spot the most red cars.", "What a fun way to start the school day!|Let’s water the plants after lunch."],
      ["Solo · My funny story", "Have you ever read a story in front of your class?|I did it for the first time yesterday.|I was so nervous that my hands were shaking!|But then I tried a funny voice for the little pig in the story.|Everyone started laughing, even my teacher!", "Now I can’t wait to read another story to my class!|Thank you for joining us as a guest."]
    ]
  ];
  newScripts.forEach((bank, level) => bank.forEach(([title, lines, endings]) => {
    scripts[level].push([title, lines.split('|'), endings?.split('|')]);
  }));
}
