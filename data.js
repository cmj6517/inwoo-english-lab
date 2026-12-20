/* 인우의 드래곤 잉글리시 놀이터 — content data
   All learner progress lives in localStorage (inwoo-lab.*) only. No network calls. */
window.INWOO_DATA = (function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   * 1. 드래곤 어드벤처 — 4 stories x 4 scenes
   * ------------------------------------------------------------------ */
  const STORIES = [
    {
      id: 'dragon',
      emoji: '🐉',
      title: 'Dragon LV 1000!',
      ko: '드래곤 마스터의 모험',
      accent: '#1F5C4B',
      scenes: [
        {
          title: 'The Glowing Egg',
          text: 'One sunny morning, Inwoo finds a big glowing egg under the old oak tree. Crack! Crack! A tiny green dragon peeks out. It looks at Inwoo with big golden eyes.',
          ko: '어느 화창한 아침, 인우는 오래된 참나무 아래에서 빛나는 커다란 알을 발견해요. 쩌억! 쩌억! 작은 초록 드래곤이 고개를 내밀고, 커다란 황금빛 눈으로 인우를 봐요.',
          question: 'What would you do first?',
          questionKo: '가장 먼저 무엇을 해볼까요?',
          choices: [
            { emoji: '🐣', say: 'Say hello!', ko: '인사해요!', recast: "You would say hello! I'd say: \"Hello, little dragon! I'm Inwoo. What's your name?\"", praise: "You chose kind words right away!" },
            { emoji: '🍞', say: 'Give it warm toast.', ko: '따뜻한 토스트를 줘요!', recast: "You would give it warm toast! I'd say: \"Here you go, little dragon. Are you hungry?\"", praise: "You said 'warm toast' — what a cozy idea!" },
            { emoji: '✨', say: 'Name it right away!', ko: '바로 이름을 지어줘요!', recast: "You would name it right away! I'd say: \"I will call you Spark! Do you like your new name?\"", praise: "You said 'right away' — you are quick and brave!" }
          ],
          words: [
            { w: 'egg', s: 'A big egg is under the tree!' },
            { w: 'hello', s: 'Hello, little dragon!' },
            { w: 'dragon', s: 'The tiny dragon has golden eyes!' }
          ]
        },
        {
          title: 'Pick a Power',
          text: 'The little dragon wants a special power. It tilts its head and waits for Inwoo. Speed? Toast fire? Or talking to trees? Inwoo gets to choose!',
          ko: '작은 드래곤은 특별한 능력을 갖고 싶어요. 고개를 갸웃하며 인우의 대답을 기다려요. 빠른 속도? 토스트를 굽는 불꽃? 아니면 나무와 대화하기? 인우가 골라요!',
          question: 'What power would you give your dragon?',
          questionKo: '드래곤에게 어떤 능력을 선물할까요?',
          choices: [
            { emoji: '⚡', say: 'Super speed!', ko: '엄청난 속도!', recast: "Super speed! I'd say: \"Zoom! You can fly faster than the wind!\"", praise: "You said 'super speed' — awesome energy!" },
            { emoji: '🔥', say: 'Fire that makes toast!', ko: '토스트를 굽는 불꽃!', recast: "Toast fire! I'd say: \"One warm toast, coming right up! Careful, it's hot!\"", praise: "You said 'toast' — that's a yummy power!" },
            { emoji: '🌳', say: 'Talking to trees!', ko: '나무와 대화하기!', recast: "Talking to trees! I'd say: \"Hello, Mr. Oak! How are your leaves today?\"", praise: "You said 'trees' — what a big imagination!" }
          ],
          words: [
            { w: 'power', s: 'The dragon wants a special power!' },
            { w: 'fast', s: 'The dragon can fly fast!' },
            { w: 'toast', s: 'The dragon makes warm toast!' }
          ]
        },
        {
          title: 'The Grumpy Cloud',
          text: 'Oh no! A big grumpy cloud is stealing the stars above the sky castle. The castle looks dark and sad. The little dragon puffs out its cheeks. It is ready to help!',
          ko: '이런! 커다란 심술쟁이 구름이 하늘 성 위의 별들을 훔쳐 가고 있어요. 성은 어둡고 슬퍼 보여요. 작은 드래곤은 볼을 빵빵하게 부풀리고 도울 준비를 해요!',
          question: 'Why do you think the cloud monster is grumpy?',
          questionKo: '구름 몬스터는 왜 심술이 났을까요?',
          choices: [
            { emoji: '😴', say: 'Maybe it is sleepy.', ko: '아마 졸린 걸요.', recast: "Maybe it is sleepy! I'd say: \"Shh, cloud. Do you need a soft nap?\"", praise: "You said 'sleepy' — you thought about its feelings!" },
            { emoji: '🎈', say: 'Maybe it has no friends.', ko: '아마 친구가 없는 걸요.', recast: "Maybe it has no friends! I'd say: \"Cloud, do you want to play with us?\"", praise: "You asked a kind 'maybe' question!" },
            { emoji: '🎩', say: 'Maybe it lost its hat!', ko: '아마 모자를 잃어버린 걸요!', recast: "Maybe it lost its hat! I'd say: \"Look! Is this your tiny hat, cloud?\"", praise: "You said 'lost its hat' — so funny!" }
          ],
          words: [
            { w: 'star', s: 'The cloud is stealing a star!' },
            { w: 'castle', s: 'The sky castle is dark.' },
            { w: 'cloud', s: 'The cloud looks grumpy.' }
          ]
        },
        {
          title: 'Dragon LV 1000!',
          text: 'Inwoo and the dragon give every star back to the sky. The castle sparkles! The dragon glows gold and grows big and strong. Beep! Dragon LV 1000! Hooray!',
          ko: '인우와 드래곤은 모든 별을 하늘에 돌려주어요. 성이 반짝반짝! 드래곤은 황금빛으로 빛나며 크고 튼튼하게 자라요. 삐빅! 드래곤 LV 1000! 만세!',
          question: 'What would you do to celebrate?',
          questionKo: '어떻게 축하할까요?',
          choices: [
            { emoji: '🧺', say: 'Have a star picnic!', ko: '별 피크닉을 해요!', recast: "A star picnic! I'd say: \"Let's eat sandwiches under the shining stars!\"", praise: "You said 'star picnic' — I want to come too!" },
            { emoji: '🌙', say: 'Fly around the moon!', ko: '달 주위를 날아요!', recast: "Fly around the moon! I'd say: \"Hold on tight! We're going to the moon!\"", praise: "You said 'around the moon' — what an adventure!" },
            { emoji: '☁️', say: 'Take a nap on a cloud!', ko: '구름 위에서 낮잠을 자요!', recast: "A nap on a cloud! I'd say: \"Good night, soft cloud. Sweet dreams!\"", praise: "You said 'nap on a cloud' — cozy and sweet!" }
          ],
          words: [
            { w: 'glow', s: 'The dragon glows gold!' },
            { w: 'hooray', s: 'Hooray for Dragon LV 1000!' },
            { w: 'star', s: 'Every star is back in the sky!' }
          ]
        }
      ]
    },
    {
      id: 'toast',
      emoji: '🍞',
      title: 'The Mystery of the Missing Toast',
      ko: '사라진 토스트의 수수께끼',
      accent: '#2A8C82',
      scenes: [
        {
          title: 'The Empty Plate',
          text: 'Detective Inwoo wakes up early. He runs to the kitchen... but his toast is gone! The plate is empty. Only tiny crumbs are left on the table.',
          ko: '탐정 인우는 아침 일찍 일어나요. 부엌으로 달려갔는데... 토스트가 사라졌어요! 접시는 비어 있고, 식탁에는 작은 부스러기만 남아 있어요.',
          question: 'What clue would you look for first?',
          questionKo: '어떤 단서를 먼저 찾아볼까요?',
          choices: [
            { emoji: '🍞', say: 'The crumbs!', ko: '부스러기요!', recast: "The crumbs! I'd say: \"Look! These tiny crumbs make a trail!\"", praise: "You said 'crumbs' — you noticed the clue!" },
            { emoji: '👣', say: 'A tiny footprint!', ko: '작은 발자국이요!', recast: "A tiny footprint! I'd say: \"Aha! Someone with little feet was here!\"", praise: "You said 'footprint' — great detective eyes!" },
            { emoji: '🍓', say: 'A smell of jam!', ko: '잼 냄새요!', recast: "A smell of jam! I'd say: \"Mmm! Somebody loves strawberry jam!\"", praise: "You used your nose — smart thinking!" }
          ],
          words: [
            { w: 'toast', s: 'Where is my toast?' },
            { w: 'crumbs', s: 'Tiny crumbs are on the plate!' },
            { w: 'clue', s: 'A clue helps a detective!' }
          ]
        },
        {
          title: 'The Crumb Trail',
          text: 'The crumbs go past the cat bed, under the chair, and out to the garden! They are a little sticky. Inwoo smiles. The trail is getting warmer!',
          ko: '부스러기는 고양이 침대를 지나 의자 밑을 돌아 정원으로 이어져요. 부스러기가 살짝 끈적끈적해요. 인우가 미소 지어요. 점점 가까워지고 있어요!',
          question: 'Why do you think the trail is sticky?',
          questionKo: '부스러기는 왜 끈적한 걸까요?',
          choices: [
            { emoji: '🐾', say: 'Someone has jam on their paws.', ko: '누군가 앞발에 잼이 묻었어요.', recast: "Jam on their paws! I'd say: \"Somebody stepped in jam and left sticky crumbs!\"", praise: "You said 'jam on their paws' — what a sharp clue!" },
            { emoji: '☔', say: 'It rained jam!', ko: '잼 비가 내렸어요!', recast: "It rained jam! I'd say: \"Whoa! Jam rain? That would be sweet and messy!\"", praise: "You said 'it rained jam' — so funny and creative!" },
            { emoji: '🐌', say: 'A snail painted it!', ko: '달팽이가 칠했어요!', recast: "A snail painted it! I'd say: \"Maybe a little snail with a jam brush came by!\"", praise: "You said 'snail' — I didn't think of that!" }
          ],
          words: [
            { w: 'sticky', s: 'The crumbs are sticky!' },
            { w: 'garden', s: 'The trail goes to the garden!' },
            { w: 'trail', s: 'Follow the trail!' }
          ]
        },
        {
          title: 'The Surprise Suspect',
          text: "Behind the bush, someone is hiding. It is a sleepy squirrel in a tiny detective hat! And guess what? It is holding Inwoo's toast in its little paws.",
          ko: '덤불 뒤에 누군가 숨어 있어요. 작은 탐정 모자를 쓴 졸린 다람쥐예요! 알고 보니, 작은 앞발로 인우의 토스트를 들고 있네요.',
          question: 'Why do you think the squirrel took the toast?',
          questionKo: '다람쥐는 왜 토스트를 가져갔을까요?',
          choices: [
            { emoji: '🌰', say: 'Maybe it was hungry.', ko: '아마 배고팠던 걸요.', recast: "Maybe it was hungry! I'd say: \"Are you hungry, little squirrel? We can share!\"", praise: "You said 'hungry' — you have a caring heart!" },
            { emoji: '🎩', say: 'Maybe it wanted a hat.', ko: '아마 모자를 원했나 봐요.', recast: "Maybe it wanted a hat! I'd say: \"Nice detective hat! Did you solve a case too?\"", praise: "You said 'hat' — funny detective thinking!" },
            { emoji: '🥪', say: 'Maybe it was making a sandwich!', ko: '아마 샌드위치를 만드는 중이에요!', recast: "Making a sandwich! I'd say: \"Chef squirrel! What else is in your sandwich?\"", praise: "You said 'sandwich' — great idea!" }
          ],
          words: [
            { w: 'squirrel', s: 'A squirrel is behind the bush!' },
            { w: 'hat', s: 'The squirrel wears a detective hat!' },
            { w: 'toast', s: 'The squirrel holds the toast!' }
          ]
        },
        {
          title: 'Case Closed!',
          text: 'Mystery solved! Inwoo and the squirrel sit at the garden table. They share toast with strawberry jam. Yum! Case closed, Detective Inwoo!',
          ko: '사건 해결! 인우와 다람쥐는 정원 식탁에 앉아요. 딸기잼을 바른 토스트를 함께 나눠 먹어요. 냠냠! 탐정 인우, 사건 해결!',
          question: 'What would you do next time toast is missing?',
          questionKo: '다음에 또 토스트가 사라지면 어떻게 할까요?',
          choices: [
            { emoji: '🪤', say: 'Set a toast trap!', ko: '토스트 덫을 놓아요!', recast: "A toast trap! I'd say: \"I will set a toast trap and watch from behind the chair!\"", praise: "You said 'toast trap' — clever plan!" },
            { emoji: '🍞', say: 'Share my toast!', ko: '내 토스트를 나눠 줘요!', recast: "Share your toast! I'd say: \"Here, friend. Let's eat together every morning!\"", praise: "You said 'share' — kind and smart!" },
            { emoji: '🕵️', say: 'Hire the squirrel as my assistant!', ko: '다람쥐를 조수로 채용해요!', recast: "Your assistant! I'd say: \"Squirrel, you are my new helper. Let's solve more cases!\"", praise: "You said 'assistant' — what a big word!" }
          ],
          words: [
            { w: 'share', s: "Let's share the toast!" },
            { w: 'jam', s: 'I like strawberry jam!' },
            { w: 'solved', s: 'Mystery solved!' }
          ]
        }
      ]
    },
    {
      id: 'badguys',
      emoji: '😎',
      title: 'Are the Bad Guys Really Bad?',
      ko: '나쁜 녀석들은 정말 나쁠까?',
      accent: '#F08A5D',
      scenes: [
        {
          title: 'The Scary Shadow',
          text: 'A big shadow runs down the street. It has pointy ears and a long hat. Everyone shouts, "Bad guy!" But Inwoo looks closer. Something tiny is crying for help.',
          ko: '커다란 그림자가 거리를 달려가요. 뾰족한 귀와 긴 모자가 있어요. 모두가 외쳐요, "나쁜 놈이다!" 하지만 인우는 더 가까이 살펴봐요. 무언가 작은 것이 도와달라고 울고 있어요.',
          question: 'What would you do?',
          questionKo: '인우라면 어떻게 할까요?',
          choices: [
            { emoji: '👋', say: 'Say hi!', ko: '인사해요!', recast: "You would say hi! I'd say: \"Hello! Are you okay? Do you need help?\"", praise: "You said 'hello' — friendly and brave!" },
            { emoji: '👣', say: 'Follow the footprints!', ko: '발자국을 따라가요!', recast: "Follow the footprints! I'd say: \"Wait! Whose tiny footprints are these?\"", praise: "You said 'footprints' — great detective thinking!" },
            { emoji: '🍪', say: 'Offer a cookie!', ko: '쿠키를 건네요!', recast: "Offer a cookie! I'd say: \"Excuse me, would you like a cookie?\"", praise: "You said 'cookie' — sharing makes friends!" }
          ],
          words: [
            { w: 'shadow', s: 'A big shadow is on the wall!' },
            { w: 'brave', s: 'Inwoo is brave!' },
            { w: 'help', s: 'Someone tiny needs help!' }
          ]
        },
        {
          title: 'The Stuck Cat',
          text: 'The "bad guy" is a big wolf. He is holding a tiny kitten stuck in a tree! The wolf looks scary, but his eyes are soft. "Please help," he says. "My little friend is stuck!"',
          ko: '"나쁜 놈"은 커다란 늑대였어요. 늑대는 나무에 갇힌 아기 고양이를 안고 있어요. 늑대는 무서워 보이지만 눈빛은 다정해요. "도와주세요," 하고 말해요. "내 작은 친구가 갇혔어요!"',
          question: 'Why do you think he looked scary?',
          questionKo: '늑대는 왜 무서워 보였을까요?',
          choices: [
            { emoji: '🌙', say: 'It was dark.', ko: '어두웠어요.', recast: "It was dark! I'd say: \"It was dark, so his shadow looked big and scary!\"", praise: "You said 'dark' — you found the reason!" },
            { emoji: '🦷', say: 'He has big teeth.', ko: '이가 커요.', recast: "He has big teeth! I'd say: \"He has big teeth, but he has a kind heart too!\"", praise: "You said 'big teeth' — what a good clue!" },
            { emoji: '🏃', say: 'He was in a hurry!', ko: '서둘러서 그래요!', recast: "He was in a hurry! I'd say: \"He ran fast to save the kitten. That's why he looked scary!\"", praise: "You said 'in a hurry' — great thinking!" }
          ],
          words: [
            { w: 'wolf', s: 'The wolf has a kind heart.' },
            { w: 'kitten', s: 'The kitten is in the tree!' },
            { w: 'kind', s: 'The wolf is kind.' }
          ]
        },
        {
          title: 'The Funny Rescue',
          text: 'The wolf climbs the ladder, but he is allergic to cats. "Achoo! Achoo!" he sneezes. He still holds out his big paws and catches the kitten safely. Inwoo laughs and cheers!',
          ko: '늑대는 사다리를 올라가요. 그런데 고양이 알레르기가 있어서 "에취! 에취!" 재채기를 해요. 그래도 커다란 앞발을 뻗어 아기 고양이를 안전하게 받아요. 인우는 웃으며 응원해요!',
          question: 'What would you do to help?',
          questionKo: '어떻게 도와줄까요?',
          choices: [
            { emoji: '🧣', say: 'Make a net of scarves!', ko: '목도리 그물을 만들어요!', recast: "A net of scarves! I'd say: \"Hold this scarf net! We can catch the kitten softly!\"", praise: "You said 'net of scarves' — creative rescue!" },
            { emoji: '🚒', say: 'Call the fire truck!', ko: '소방차를 불러요!', recast: "Call the fire truck! I'd say: \"Fire truck, please come! A kitten needs help!\"", praise: "You said 'fire truck' — smart and calm!" },
            { emoji: '🪜', say: 'Hold the ladder!', ko: '사다리를 잡아줘요!', recast: "Hold the ladder! I'd say: \"I've got the ladder. Climb carefully, wolf!\"", praise: "You said 'ladder' — great teamwork!" }
          ],
          words: [
            { w: 'sneeze', s: 'The wolf says achoo! He has a sneeze!' },
            { w: 'ladder', s: 'The wolf climbs the ladder!' },
            { w: 'safe', s: 'The kitten is safe!' }
          ]
        },
        {
          title: 'The Thank-You Party',
          text: 'The kitten\'s family throws a party for the wolf. He gets a shiny medal and a giant pizza. "Thank you, kind wolf!" everyone says. Maybe the Bad Guys are not bad at all!',
          ko: '아기 고양이 가족이 늑대를 위해 파티를 열어요. 반짝이는 메달과 커다란 피자를 선물해요. "고마워요, 다정한 늑대!" 모두가 말해요. 어쩌면 나쁜 녀석들은 하나도 안 나쁜 걸지도 몰라요!',
          question: 'What do you think of the Bad Guys now?',
          questionKo: '이제 나쁜 녀석들을 어떻게 생각하나요?',
          choices: [
            { emoji: '💛', say: 'They are kind!', ko: '정말 다정해요!', recast: "They are kind! I'd say: \"The Bad Guys are actually kind. They just look funny!\"", praise: "You said 'kind' — a big heart!" },
            { emoji: '😂', say: 'They just look funny!', ko: '그냥 웃기게 생겼어요!', recast: "They look funny! I'd say: \"They look funny and scary, but they are really sweet!\"", praise: "You said 'funny' — that's a great point!" },
            { emoji: '🤝', say: 'They are my friends!', ko: '내 친구예요!', recast: "They are your friends! I'd say: \"Come on, Bad Guys! Let's play together!\"", praise: "You said 'friends' — what a happy ending!" }
          ],
          words: [
            { w: 'medal', s: 'The wolf gets a shiny medal!' },
            { w: 'pizza', s: 'The party has a giant pizza!' },
            { w: 'friend', s: 'The wolf is a good friend!' }
          ]
        }
      ]
    },
    {
      id: 'pixel',
      emoji: '🎮',
      title: 'Press Start! Pixel Boss',
      ko: '게임 세계의 픽셀 보스',
      accent: '#5B4BB0',
      scenes: [
        {
          title: 'Player One Ready!',
          text: 'Inwoo picks up the game controller. Click! The screen lights up. A little pixel hero waves and says, "WELCOME, HERO! Press START to enter the game world!"',
          ko: '인우가 게임 컨트롤러를 들어요. 딸깍! 화면이 환하게 켜져요. 작은 픽셀 영웅이 손을 흔들며 말해요. "환영해요, 영웅! START를 눌러 게임 세계로 들어오세요!"',
          question: 'What would you do first in the game?',
          questionKo: '게임에서 가장 먼저 무엇을 할까요?',
          choices: [
            { emoji: '🎮', say: 'Press START!', ko: 'START를 눌러요!', recast: "Press START! I'd say: \"Here we go! Player one is ready!\"", praise: "You said 'START' — you are ready to play!" },
            { emoji: '⭐', say: 'Pick a power-up!', ko: '파워업을 골라요!', recast: "Pick a power-up! I'd say: \"I choose the golden star power-up!\"", praise: "You said 'power-up' — smart move!" },
            { emoji: '🐶', say: 'Wave to the pixel dog!', ko: '픽셀 강아지에게 손을 흔들어요!', recast: "Wave to the pixel dog! I'd say: \"Hi, pixel dog! Want to join my team?\"", praise: "You said 'wave' — friendly even in a game!" }
          ],
          words: [
            { w: 'start', s: 'Press START to play!' },
            { w: 'hero', s: 'Welcome, hero!' },
            { w: 'game', s: "Let's play the game!" }
          ]
        },
        {
          title: 'The Lava Bridge',
          text: 'Oh no! The path is broken and red lava is bubbling below. Blocks float in the air like stepping stones. The pixel hero looks at Inwoo. "Jump, jump, jump!"',
          ko: '이런! 길이 끊어졌고 아래에서는 빨간 용암이 보글보글 끓고 있어요. 블록들이 징검다리처럼 공중에 떠 있어요. 픽셀 영웅이 인우를 봐요. "점프, 점프, 점프!"',
          question: 'Why do you think the blocks are floating?',
          questionKo: '블록들은 왜 하늘에 떠 있을까요?',
          choices: [
            { emoji: '✨', say: "It's a magic game!", ko: '마법 같은 게임이니까요!', recast: "It's a magic game! I'd say: \"It's a magic game, so the blocks can float!\"", praise: "You said 'magic game' — great answer!" },
            { emoji: '🚀', say: 'They have jetpacks!', ko: '제트팩이 있어요!', recast: "They have jetpacks! I'd say: \"Look! The blocks have tiny jetpacks!\"", praise: "You said 'jetpacks' — so funny!" },
            { emoji: '🧩', say: "It's a puzzle!", ko: '퍼즐이에요!', recast: "It's a puzzle! I'd say: \"Maybe we have to jump in the right order!\"", praise: "You said 'puzzle' — great thinking!" }
          ],
          words: [
            { w: 'jump', s: 'Jump, jump, jump!' },
            { w: 'lava', s: 'The lava is hot and red!' },
            { w: 'float', s: 'The blocks float in the air!' }
          ]
        },
        {
          title: 'The Pixel Boss Appears',
          text: 'At the top of the tower, a giant pixel dragon stomps out. "ROAR! Nobody beats me!" it says. The pixel hero holds up a tiny shield. What should Inwoo do?',
          ko: '탑 꼭대기에서 거대한 픽셀 드래곤이 쿵쿵 걸어 나와요. "크아앙! 아무도 날 이길 수 없어!" 하고 말해요. 픽셀 영웅이 작은 방패를 들어요. 인우는 어떻게 할까요?',
          question: 'What would you say to the Pixel Boss?',
          questionKo: '픽셀 보스에게 뭐라고 말할까요?',
          choices: [
            { emoji: '🤝', say: "Let's be a team!", ko: '우리 팀이 돼요!', recast: "Let's be a team! I'd say: \"Hey, Pixel Boss! Let's be a team and beat the game together!\"", praise: "You said 'team' — what a kind and clever idea!" },
            { emoji: '🎩', say: 'Nice hat!', ko: '모자 멋져요!', recast: "Nice hat! I'd say: \"Whoa, Pixel Boss! I love your shiny hat!\"", praise: "You said 'nice hat' — you made the boss smile!" },
            { emoji: '🎲', say: 'Can we play together?', ko: '같이 놀 수 있어요?', recast: "Play together! I'd say: \"Can we play together? You can be the second player!\"", praise: "You asked a great question!" }
          ],
          words: [
            { w: 'boss', s: 'The Pixel Boss is huge!' },
            { w: 'team', s: "Let's be a team!" },
            { w: 'roar', s: 'The boss says roar!' }
          ]
        },
        {
          title: 'High Score of Friendship',
          text: 'The Pixel Boss grins a big pixel grin. He helps Inwoo and the hero jump to the golden castle. Ding-ding! NEW HIGH SCORE! And a new friend too!',
          ko: '픽셀 보스가 커다랗게 웃어요. 인우와 영웅이 황금 성으로 점프하도록 도와줘요. 딩동딩동! 새로운 최고 점수! 그리고 새 친구도 생겼어요!',
          question: 'What would you do after the game?',
          questionKo: '게임이 끝나면 무엇을 할까요?',
          choices: [
            { emoji: '🎨', say: 'Draw the boss!', ko: '보스를 그려요!', recast: "Draw the boss! I'd say: \"I'm going to draw the Pixel Boss and put him on my wall!\"", praise: "You said 'draw' — what an artist!" },
            { emoji: '🎮', say: 'Play again with a friend!', ko: '친구와 다시 놀아요!', recast: "Play again with a friend! I'd say: \"Come on, friend! Let's play again as a team!\"", praise: "You said 'play again' — sharing is the best game!" },
            { emoji: '🍪', say: 'Eat a snack!', ko: '간식을 먹어요!', recast: "Eat a snack! I'd say: \"High score snack time! I earned a big cookie!\"", praise: "You said 'snack' — you earned it, hero!" }
          ],
          words: [
            { w: 'score', s: 'New high score!' },
            { w: 'friend', s: 'The boss is a new friend!' },
            { w: 'win', s: 'We win together!' }
          ]
        }
      ]
    }
  ];

  /* ------------------------------------------------------------------ *
   * 2. Bespoke inline SVG illustration for every scene
   * ------------------------------------------------------------------ */
  const ART = {
    dragon: [
      // 0 — The Glowing Egg
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="인우가 참나무 아래에서 빛나는 알을 발견했어요">
        <defs>
          <linearGradient id="d0sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE9FF"/><stop offset="1" stop-color="#FFF6DC"/></linearGradient>
          <radialGradient id="d0glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF3B0" stop-opacity=".95"/><stop offset="1" stop-color="#FFF3B0" stop-opacity="0"/></radialGradient>
          <linearGradient id="d0egg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFDF2"/><stop offset="1" stop-color="#FFE6A6"/></linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#d0sky)"/>
        <g stroke="#F5B73B" stroke-width="7" stroke-linecap="round">
          <line x1="540" y1="8" x2="540" y2="22"/><line x1="590" y1="26" x2="580" y2="36"/>
          <line x1="612" y1="70" x2="598" y2="70"/><line x1="590" y1="114" x2="580" y2="104"/>
          <line x1="490" y1="26" x2="500" y2="36"/><line x1="468" y1="70" x2="482" y2="70"/>
        </g>
        <circle cx="540" cy="70" r="44" fill="#FFD766"/>
        <ellipse cx="180" cy="400" rx="480" ry="130" fill="#9FDD9B"/>
        <ellipse cx="520" cy="410" rx="360" ry="120" fill="#7CCB8A"/>
        <rect x="96" y="150" width="54" height="196" rx="20" fill="#8B5E3C"/>
        <path d="M150 240 q40 -16 74 -6" fill="none" stroke="#8B5E3C" stroke-width="16" stroke-linecap="round"/>
        <circle cx="120" cy="120" r="78" fill="#4FAE6B"/>
        <circle cx="58" cy="152" r="48" fill="#5DBA78"/>
        <circle cx="186" cy="146" r="52" fill="#5DBA78"/>
        <circle cx="140" cy="70" r="46" fill="#6BC584"/>
        <circle cx="350" cy="232" r="128" fill="url(#d0glow)"/>
        <ellipse cx="350" cy="240" rx="76" ry="94" fill="url(#d0egg)" stroke="#E8C46A" stroke-width="5"/>
        <circle cx="320" cy="214" r="10" fill="#F5B73B" opacity=".75"/>
        <circle cx="382" cy="254" r="12" fill="#2A8C82" opacity=".45"/>
        <circle cx="330" cy="284" r="9" fill="#F08A5D" opacity=".7"/>
        <path d="M298 190 L322 206 L310 222 L344 236 L332 250 L362 262 L350 276" fill="none" stroke="#C99A3A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M356 152 q12 -30 32 -22 q-8 12 -4 24 Z" fill="#2A8C82"/>
        <circle cx="372" cy="172" r="36" fill="#3FB5A6"/>
        <circle cx="360" cy="166" r="7" fill="#1F3A33"/><circle cx="384" cy="166" r="7" fill="#1F3A33"/>
        <circle cx="362" cy="163" r="2.6" fill="#fff"/><circle cx="386" cy="163" r="2.6" fill="#fff"/>
        <ellipse cx="372" cy="182" rx="9" ry="5" fill="#FFE0B5"/>
        <path d="M363 190 q9 9 18 0" fill="none" stroke="#1F3A33" stroke-width="3.2" stroke-linecap="round"/>
        <g fill="#F5B73B">
          <path d="M486 150 l6 16 16 6 -16 6 -6 16 -6 -16 -16 -6 16 -6z"/>
          <path d="M236 106 l5 13 13 5 -13 5 -5 13 -5 -13 -13 -5 13 -5z"/>
          <path d="M568 196 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z"/>
        </g>
        <g stroke="#3E9B67" stroke-width="4" stroke-linecap="round" fill="none">
          <path d="M220 340 q4 -16 12 -20"/><path d="M440 332 q6 -16 16 -18"/><path d="M560 346 q4 -14 12 -18"/>
        </g>
      </svg>`,
      // 1 — Pick a Power
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="인우가 작은 드래곤에게 특별한 능력을 골라줘요">
        <defs>
          <linearGradient id="d1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BDEBFF"/><stop offset="1" stop-color="#FFF3D6"/></linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#d1sky)"/>
        <circle cx="90" cy="66" r="38" fill="#FFD766"/>
        <ellipse cx="320" cy="400" rx="460" ry="130" fill="#8FD69B"/>
        <ellipse cx="160" cy="416" rx="300" ry="110" fill="#71C383"/>
        <g>
          <circle cx="132" cy="84" r="44" fill="#F5B73B"/>
          <path d="M138 54 l-24 38 h16 l-8 28 28 -42 h-16 z" fill="#FFFDF2"/>
          <circle cx="330" cy="58" r="44" fill="#F08A5D"/>
          <path d="M314 44 a16 14 0 0 1 32 0 v26 a8 8 0 0 1 -8 8 h-16 a8 8 0 0 1 -8 -8 z" fill="#FFE7B8" stroke="#C98B2E" stroke-width="3"/>
          <circle cx="536" cy="86" r="44" fill="#2A8C82"/>
          <rect x="530" y="84" width="12" height="26" rx="5" fill="#8B5E3C"/>
          <circle cx="536" cy="72" r="20" fill="#7CCB8A"/>
          <circle cx="522" cy="80" r="12" fill="#5DBA78"/><circle cx="550" cy="80" r="12" fill="#5DBA78"/>
        </g>
        <g transform="translate(190,205)">
          <rect x="-40" y="0" width="80" height="128" rx="34" fill="#F08A5D"/>
          <path d="M-36 22 q36 20 72 0" fill="none" stroke="#D96F45" stroke-width="5" stroke-linecap="round"/>
          <line x1="34" y1="10" x2="92" y2="-24" stroke="#FFD9B8" stroke-width="20" stroke-linecap="round"/>
          <circle cx="98" cy="-28" r="13" fill="#FFD9B8"/>
          <circle cx="0" cy="-56" r="48" fill="#FFD9B8"/>
          <path d="M-48 -62 q2 -48 48 -48 q46 0 48 48 q-18 -16 -48 -16 q-30 0 -48 16z" fill="#2B2B2B"/>
          <circle cx="-17" cy="-56" r="5.5" fill="#2B2B2B"/><circle cx="17" cy="-56" r="5.5" fill="#2B2B2B"/>
          <circle cx="-32" cy="-40" r="8" fill="#FFA8A0" opacity=".7"/><circle cx="32" cy="-40" r="8" fill="#FFA8A0" opacity=".7"/>
          <path d="M-12 -36 q12 12 24 0" fill="none" stroke="#2B2B2B" stroke-width="4" stroke-linecap="round"/>
        </g>
        <g transform="translate(448,170)">
          <path d="M-40 -14 q-56 -44 -76 -8 q22 8 34 34 q18 -20 42 -26z" fill="#2A8C82"/>
          <path d="M40 -14 q56 -44 76 -8 q-22 8 -34 34 q-18 -20 -42 -26z" fill="#2A8C82"/>
          <ellipse cx="0" cy="10" rx="50" ry="46" fill="#3FB5A6"/>
          <ellipse cx="0" cy="24" rx="30" ry="26" fill="#DFF7F2"/>
          <path d="M-22 -34 l-8 -22 l20 10z" fill="#F5B73B"/><path d="M22 -34 l8 -22 l-20 10z" fill="#F5B73B"/>
          <circle cx="-17" cy="-4" r="8" fill="#FFFDF2"/><circle cx="17" cy="-4" r="8" fill="#FFFDF2"/>
          <circle cx="-15" cy="-3" r="4.5" fill="#1F3A33"/><circle cx="19" cy="-3" r="4.5" fill="#1F3A33"/>
          <path d="M-9 12 q9 8 18 0" fill="none" stroke="#1F3A33" stroke-width="3" stroke-linecap="round"/>
          <path d="M44 40 q28 14 22 34" fill="none" stroke="#3FB5A6" stroke-width="12" stroke-linecap="round"/>
          <circle cx="66" cy="74" r="8" fill="#F5B73B"/>
        </g>
        <g fill="#F5B73B">
          <path d="M290 150 l5 13 13 5 -13 5 -5 13 -5 -13 -13 -5 13 -5z"/>
          <path d="M560 190 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z"/>
        </g>
      </svg>`,
      // 2 — The Grumpy Cloud
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="심술쟁이 구름이 하늘 성의 별을 훔쳐 가고 있어요">
        <defs>
          <linearGradient id="d2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#243B6B"/><stop offset="1" stop-color="#5D6FA6"/></linearGradient>
          <linearGradient id="d2tower" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF7E6"/><stop offset="1" stop-color="#EBD5B0"/></linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#d2sky)"/>
        <g fill="#FFE9A8">
          <circle cx="60" cy="50" r="3"/><circle cx="150" cy="30" r="2.5"/><circle cx="250" cy="64" r="3"/>
          <circle cx="340" cy="36" r="2.5"/><circle cx="420" cy="70" r="3"/><circle cx="590" cy="40" r="3"/>
          <circle cx="480" cy="24" r="2.5"/><circle cx="110" cy="120" r="2.5"/>
        </g>
        <g>
          <ellipse cx="520" cy="286" rx="138" ry="46" fill="#E7EEF8"/>
          <ellipse cx="446" cy="292" rx="56" ry="34" fill="#F4F8FE"/>
          <ellipse cx="600" cy="292" rx="58" ry="34" fill="#DCE6F4"/>
          <rect x="474" y="186" width="40" height="100" fill="url(#d2tower)"/>
          <polygon points="494,120 458,190 530,190" fill="#F28A8A"/>
          <rect x="530" y="150" width="48" height="136" fill="url(#d2tower)"/>
          <polygon points="554,76 516,156 592,156" fill="#F5B73B"/>
          <rect x="436" y="216" width="34" height="70" fill="url(#d2tower)"/>
          <polygon points="453,178 426,220 480,220" fill="#F28A8A"/>
          <rect x="486" y="228" width="14" height="20" rx="3" fill="#F5B73B"/>
          <rect x="546" y="196" width="16" height="24" rx="3" fill="#F5B73B"/>
          <rect x="448" y="238" width="10" height="16" rx="2" fill="#F5B73B"/>
          <line x1="554" y1="76" x2="554" y2="52" stroke="#FFF7E6" stroke-width="3"/>
          <polygon points="554,52 584,60 554,68" fill="#F08A5D"/>
        </g>
        <g transform="translate(210,128)">
          <ellipse cx="58" cy="20" rx="74" ry="56" fill="#C9A26B"/>
          <path d="M104 26 q26 26 10 52 q-20 -10 -28 -34z" fill="#B58B55"/>
          <path d="M92 6 q10 -22 30 -24 q-2 16 -14 24z" fill="#C9A26B"/>
          <g fill="#F5B73B">
            <path d="M136 82 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5z"/>
            <path d="M78 96 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z"/>
          </g>
        </g>
        <g transform="translate(200,138)">
          <circle cx="-60" cy="0" r="44" fill="#7C82A8"/>
          <circle cx="0" cy="-32" r="56" fill="#8B91B6"/>
          <circle cx="62" cy="0" r="46" fill="#7C82A8"/>
          <circle cx="-28" cy="26" r="40" fill="#868CB2"/>
          <circle cx="34" cy="28" r="40" fill="#868CB2"/>
          <rect x="-74" y="6" width="140" height="42" rx="21" fill="#868CB2"/>
          <circle cx="-22" cy="-6" r="14" fill="#FFFDF2"/><circle cx="26" cy="-6" r="14" fill="#FFFDF2"/>
          <circle cx="-18" cy="-4" r="6" fill="#1F2A44"/><circle cx="30" cy="-4" r="6" fill="#1F2A44"/>
          <path d="M-38 -26 l30 10" stroke="#4A5070" stroke-width="6" stroke-linecap="round"/>
          <path d="M42 -26 l-30 10" stroke="#4A5070" stroke-width="6" stroke-linecap="round"/>
          <path d="M-18 28 q18 -16 36 0" fill="none" stroke="#4A5070" stroke-width="6" stroke-linecap="round"/>
          <circle cx="-46" cy="16" r="7" fill="#F2A7B5" opacity=".6"/><circle cx="50" cy="16" r="7" fill="#F2A7B5" opacity=".6"/>
        </g>
        <g transform="translate(88,288)">
          <path d="M-28 -18 q6 -22 26 -18 q-6 10 -2 18z" fill="#2A8C82"/>
          <circle cx="0" cy="8" r="32" fill="#3FB5A6"/>
          <circle cx="-11" cy="2" r="5.5" fill="#1F3A33"/><circle cx="11" cy="2" r="5.5" fill="#1F3A33"/>
          <ellipse cx="-16" cy="12" rx="9" ry="7" fill="#FFE0B5" opacity=".9"/>
          <ellipse cx="16" cy="12" rx="9" ry="7" fill="#FFE0B5" opacity=".9"/>
          <path d="M-7 18 q7 6 14 0" fill="none" stroke="#1F3A33" stroke-width="3" stroke-linecap="round"/>
        </g>
      </svg>`,
      // 3 — Dragon LV 1000!
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="드래곤이 황금빛으로 빛나며 LV 1000이 되었어요">
        <defs>
          <radialGradient id="d3glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF3B0"/><stop offset="1" stop-color="#FFD36B"/></radialGradient>
          <linearGradient id="d3dragon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD35C"/><stop offset="1" stop-color="#E8962A"/></linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#d3glow)"/>
        <g opacity=".55" fill="#FFF7D6">
          <circle cx="80" cy="80" r="60"/><circle cx="560" cy="70" r="70"/>
        </g>
        <g stroke-linecap="round">
          <g stroke="#F08A5D" stroke-width="4">
            <line x1="96" y1="66" x2="66" y2="34"/><line x1="96" y1="66" x2="132" y2="38"/>
            <line x1="96" y1="66" x2="140" y2="80"/><line x1="96" y1="66" x2="64" y2="96"/>
          </g>
          <g stroke="#2A8C82" stroke-width="4">
            <line x1="548" y1="72" x2="516" y2="42"/><line x1="548" y1="72" x2="584" y2="44"/>
            <line x1="548" y1="72" x2="592" y2="88"/><line x1="548" y1="72" x2="512" y2="100"/>
          </g>
        </g>
        <g fill="#F08A5D"><circle cx="66" cy="34" r="5"/><circle cx="132" cy="38" r="5"/><circle cx="140" cy="80" r="5"/><circle cx="64" cy="96" r="5"/></g>
        <g fill="#2A8C82"><circle cx="516" cy="42" r="5"/><circle cx="584" cy="44" r="5"/><circle cx="592" cy="88" r="5"/><circle cx="512" cy="100" r="5"/></g>
        <rect x="200" y="18" width="240" height="58" rx="22" fill="#1F5C4B"/>
        <text x="320" y="58" text-anchor="middle" font-family="Pretendard, Arial, sans-serif" font-size="36" font-weight="900" fill="#FFE08A">LV 1000!</text>
        <g>
          <rect x="30" y="248" width="44" height="86" fill="#FFF7E6"/>
          <polygon points="52,206 30,252 74,252" fill="#F28A8A"/>
          <rect x="82" y="222" width="52" height="112" fill="#FFF7E6"/>
          <polygon points="108,170 78,226 138,226" fill="#F5B73B"/>
          <rect x="46" y="276" width="12" height="18" rx="2" fill="#F5B73B"/>
          <rect x="100" y="250" width="14" height="20" rx="2" fill="#F5B73B"/>
        </g>
        <ellipse cx="320" cy="370" rx="360" ry="60" fill="#FFE7A8"/>
        <g transform="translate(330,190)">
          <path d="M-50 -30 q-120 -90 -176 -42 q56 16 82 74 q34 -36 94 -32z" fill="#F5B73B"/>
          <path d="M50 -30 q120 -90 176 -42 q-56 16 -82 74 q-34 -36 -94 -32z" fill="#F5B73B"/>
          <path d="M-56 -26 q-86 -62 -130 -32 q42 12 62 50 q30 -24 68 -18z" fill="#FFE08A" opacity=".8"/>
          <path d="M56 -26 q86 -62 130 -32 q-42 12 -62 50 q-30 -24 -68 -18z" fill="#FFE08A" opacity=".8"/>
          <path d="M64 28 q74 26 96 66 q-44 0 -72 -22" fill="none" stroke="#E8962A" stroke-width="26" stroke-linecap="round"/>
          <ellipse cx="0" cy="28" rx="78" ry="76" fill="url(#d3dragon)"/>
          <ellipse cx="0" cy="46" rx="46" ry="46" fill="#FFF0C2"/>
          <path d="M-30 88 q12 34 -8 46 q-22 -6 -22 -28z" fill="#E8962A"/>
          <path d="M30 88 q-12 34 8 46 q22 -6 22 -28z" fill="#E8962A"/>
          <path d="M-42 -52 l-14 -38 l32 20z" fill="#FFF0C2"/>
          <path d="M42 -52 l14 -38 l-32 20z" fill="#FFF0C2"/>
          <circle cx="0" cy="-76" r="46" fill="url(#d3dragon)"/>
          <circle cx="-18" cy="-84" r="8" fill="#FFFDF2"/><circle cx="18" cy="-84" r="8" fill="#FFFDF2"/>
          <circle cx="-16" cy="-82" r="4.5" fill="#1F3A33"/><circle cx="20" cy="-82" r="4.5" fill="#1F3A33"/>
          <path d="M-16 -58 q16 14 32 0" fill="none" stroke="#1F3A33" stroke-width="4" stroke-linecap="round"/>
          <circle cx="-32" cy="-66" r="7" fill="#F08A5D" opacity=".55"/><circle cx="32" cy="-66" r="7" fill="#F08A5D" opacity=".55"/>
        </g>
        <g transform="translate(262,108)">
          <path d="M-26 20 q-4 -34 26 -34 q30 0 26 34z" fill="#F08A5D"/>
          <circle cx="0" cy="-20" r="20" fill="#FFD9B8"/>
          <path d="M-21 -24 q0 -20 21 -20 q21 0 21 20 q-9 -8 -21 -8 q-12 0 -21 8z" fill="#2B2B2B"/>
          <circle cx="-7" cy="-20" r="3" fill="#2B2B2B"/><circle cx="7" cy="-20" r="3" fill="#2B2B2B"/>
          <path d="M-6 -11 q6 5 12 0" fill="none" stroke="#2B2B2B" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="22" y1="2" x2="44" y2="-22" stroke="#FFD9B8" stroke-width="10" stroke-linecap="round"/>
        </g>
        <g fill="#FFF7D6">
          <path d="M150 150 l6 15 15 6 -15 6 -6 15 -6 -15 -15 -6 15 -6z"/>
          <path d="M500 160 l5 13 13 5 -13 5 -5 13 -5 -13 -13 -5 13 -5z"/>
          <path d="M590 210 l4 11 11 4 -11 4 -4 11 -4 -11 -11 -4 11 -4z"/>
        </g>
      </svg>`
    ],

    toast: [
      // 0 — The Empty Plate
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="접시가 텅 비어 있고 토스트만 사라졌어요">
        <defs>
          <linearGradient id="t0wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9C2"/><stop offset="1" stop-color="#FFF6E3"/></linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#t0wall)"/>
        <g stroke="#F2D9AE" stroke-width="2" opacity=".7">
          <line x1="0" y1="90" x2="640" y2="90"/><line x1="0" y1="180" x2="640" y2="180"/>
          <line x1="160" y1="0" x2="160" y2="250"/><line x1="420" y1="0" x2="420" y2="250"/>
        </g>
        <g>
          <rect x="448" y="30" width="150" height="130" rx="14" fill="#BDEBFF" stroke="#B07A4A" stroke-width="10"/>
          <line x1="523" y1="36" x2="523" y2="154" stroke="#B07A4A" stroke-width="6"/>
          <line x1="454" y1="95" x2="592" y2="95" stroke="#B07A4A" stroke-width="6"/>
          <circle cx="572" cy="64" r="20" fill="#FFD766"/>
        </g>
        <rect x="0" y="262" width="640" height="98" fill="#C98B5E"/>
        <rect x="0" y="262" width="640" height="12" fill="#A96F44"/>
        <ellipse cx="320" cy="278" rx="168" ry="46" fill="#F3E6CC"/>
        <ellipse cx="320" cy="270" rx="168" ry="46" fill="#FFFFFF" stroke="#E6D8BE" stroke-width="5"/>
        <ellipse cx="320" cy="272" rx="118" ry="30" fill="#F8F1E2"/>
        <g fill="#B07A4A">
          <circle cx="270" cy="270" r="6"/><circle cx="292" cy="282" r="4.5"/><circle cx="356" cy="264" r="5"/>
          <circle cx="384" cy="280" r="6"/><circle cx="332" cy="290" r="4.5"/><circle cx="250" cy="284" r="4"/>
        </g>
        <g transform="translate(320,148)">
          <path d="M-58 -34 a30 26 0 0 1 58 0 v56 a16 16 0 0 1 -16 16 h-26 a16 16 0 0 1 -16 -16 z" fill="#FFFDF6" stroke="#C98B5E" stroke-width="5" stroke-dasharray="12 10"/>
          <text x="0" y="18" text-anchor="middle" font-family="Pretendard, Arial, sans-serif" font-size="52" font-weight="900" fill="#C98B5E">?</text>
          <path d="M-86 -44 l-10 -14 M-96 -50 l14 4" stroke="#C98B5E" stroke-width="4" stroke-linecap="round" fill="none"/>
          <path d="M86 -44 l10 -14 M96 -50 l-14 4" stroke="#C98B5E" stroke-width="4" stroke-linecap="round" fill="none"/>
        </g>
        <g transform="translate(478,168) rotate(18)">
          <circle cx="0" cy="0" r="50" fill="#BFE9FF" fill-opacity=".55" stroke="#1F5C4B" stroke-width="11"/>
          <line x1="36" y1="36" x2="88" y2="88" stroke="#1F5C4B" stroke-width="16" stroke-linecap="round"/>
          <path d="M-22 -14 q14 -18 34 -8" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity=".8"/>
        </g>
        <g transform="translate(118,246)">
          <rect x="-56" y="-8" width="112" height="26" rx="12" fill="#F28A8A"/>
          <path d="M-56 -8 l16 -34 l24 34z" fill="#F28A8A"/>
          <path d="M56 -8 l-16 -34 l-24 34z" fill="#F28A8A"/>
          <circle cx="0" cy="-24" r="22" fill="#F6A65B"/>
        </g>
      </svg>`,
      // 1 — The Crumb Trail
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="부스러기를 따라가면 정원으로 이어져요">
        <defs>
          <linearGradient id="t1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9C2"/><stop offset="1" stop-color="#FFF6E3"/></linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#t1sky)"/>
        <polygon points="0,150 640,150 640,360 0,360" fill="#E3B07A"/>
        <g stroke="#C9945F" stroke-width="3" opacity=".7">
          <line x1="0" y1="190" x2="640" y2="190"/><line x1="0" y1="235" x2="640" y2="235"/>
          <line x1="0" y1="285" x2="640" y2="285"/><line x1="0" y1="335" x2="640" y2="335"/>
          <line x1="130" y1="150" x2="70" y2="360"/><line x1="380" y1="150" x2="400" y2="360"/>
        </g>
        <g>
          <rect x="486" y="52" width="118" height="212" rx="18" fill="#8B5E3C"/>
          <rect x="500" y="66" width="90" height="198" rx="10" fill="#BDEBFF"/>
          <ellipse cx="545" cy="250" rx="60" ry="22" fill="#7CCB8A"/>
          <circle cx="568" cy="96" r="18" fill="#FFD766"/>
        </g>
        <g>
          <rect x="24" y="196" width="130" height="42" rx="20" fill="#F28A8A"/>
          <path d="M40 200 l14 -24 l18 24z" fill="#F28A8A"/>
          <path d="M122 200 l-14 -24 l-18 24z" fill="#F28A8A"/>
          <ellipse cx="88" cy="206" rx="42" ry="20" fill="#FFE0B5"/>
          <path d="M60 202 q16 -16 44 0" fill="none" stroke="#B58B55" stroke-width="5" stroke-linecap="round"/>
          <circle cx="110" cy="196" r="3" fill="#1F3A33"/><circle cx="124" cy="196" r="3" fill="#1F3A33"/>
        </g>
        <g fill="#A96B2E">
          <circle cx="190" cy="300" r="8"/><circle cx="222" cy="288" r="7"/><circle cx="256" cy="296" r="6.5"/>
          <circle cx="290" cy="282" r="7"/><circle cx="322" cy="292" r="6"/><circle cx="352" cy="272" r="7"/>
          <circle cx="382" cy="280" r="6"/><circle cx="412" cy="258" r="6.5"/><circle cx="444" cy="264" r="5.5"/>
          <circle cx="472" cy="240" r="6"/><circle cx="506" cy="240" r="5.5"/><circle cx="532" cy="218" r="5"/>
          <circle cx="556" cy="210" r="5"/>
        </g>
        <g fill="#C98B5E" opacity=".85">
          <ellipse cx="300" cy="316" rx="9" ry="5"/><ellipse cx="316" cy="310" rx="6" ry="4"/>
          <ellipse cx="404" cy="302" rx="9" ry="5"/><ellipse cx="420" cy="296" rx="6" ry="4"/>
        </g>
        <g transform="translate(140,196)">
          <ellipse cx="0" cy="-62" rx="46" ry="12" fill="#7A5230"/>
          <path d="M-28 -66 q4 -40 28 -40 q24 0 28 40z" fill="#8B5E3C"/>
          <circle cx="0" cy="-14" r="40" fill="#FFD9B8"/>
          <path d="M-38 -18 q0 -30 38 -30 q38 0 38 30 q-14 -10 -38 -10 q-24 0 -38 10z" fill="#2B2B2B"/>
          <circle cx="-14" cy="-14" r="5" fill="#2B2B2B"/><circle cx="14" cy="-14" r="5" fill="#2B2B2B"/>
          <path d="M-10 -2 q10 8 20 0" fill="none" stroke="#2B2B2B" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M-36 26 q36 26 72 0 v96 h-72z" fill="#D9A441"/>
          <path d="M0 30 v90" stroke="#C08E32" stroke-width="4"/>
          <line x1="36" y1="52" x2="86" y2="34" stroke="#D9A441" stroke-width="18" stroke-linecap="round"/>
          <circle cx="94" cy="28" r="14" fill="#FFD9B8"/>
          <circle cx="126" cy="10" r="20" fill="#BFE9FF" fill-opacity=".6" stroke="#1F5C4B" stroke-width="7"/>
          <line x1="140" y1="24" x2="162" y2="46" stroke="#1F5C4B" stroke-width="9" stroke-linecap="round"/>
        </g>
      </svg>`,
      // 2 — The Surprise Suspect
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="덤불 뒤에 작은 탐정 모자를 쓴 다람쥐가 토스트를 들고 있어요">
        <defs>
          <linearGradient id="t2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFF1FF"/><stop offset="1" stop-color="#F2FBE8"/></linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#t2sky)"/>
        <circle cx="86" cy="64" r="34" fill="#FFD766"/>
        <ellipse cx="320" cy="420" rx="460" ry="150" fill="#8FD69B"/>
        <ellipse cx="120" cy="420" rx="240" ry="110" fill="#74C586"/>
        <g>
          <circle cx="470" cy="250" r="104" fill="#3E9B6F"/>
          <circle cx="372" cy="286" r="72" fill="#4FAE6B"/>
          <circle cx="566" cy="284" r="76" fill="#4FAE6B"/>
          <circle cx="430" cy="200" r="58" fill="#5DBA78"/>
          <circle cx="524" cy="210" r="52" fill="#5DBA78"/>
          <g fill="#7CCB8A">
            <ellipse cx="412" cy="236" rx="14" ry="8" transform="rotate(-24 412 236)"/>
            <ellipse cx="500" cy="270" rx="14" ry="8" transform="rotate(20 500 270)"/>
            <ellipse cx="560" cy="230" rx="13" ry="8" transform="rotate(-14 560 230)"/>
          </g>
        </g>
        <g transform="translate(452,208)">
          <path d="M44 26 q62 -8 58 -70 q-4 40 -40 44 q10 -22 -4 -40 q4 30 -26 42z" fill="#C97B3C"/>
          <ellipse cx="0" cy="24" rx="44" ry="48" fill="#D98E4A"/>
          <ellipse cx="0" cy="34" rx="26" ry="28" fill="#FFE7C2"/>
          <circle cx="-14" cy="-28" r="16" fill="#E8A25C"/><circle cx="18" cy="-28" r="16" fill="#E8A25C"/>
          <circle cx="2" cy="-2" r="32" fill="#E8A25C"/>
          <ellipse cx="2" cy="10" rx="16" ry="11" fill="#FFF1DC"/>
          <circle cx="-10" cy="-8" r="5" fill="#1F3A33"/><circle cx="14" cy="-8" r="5" fill="#1F3A33"/>
          <circle cx="-9" cy="-9" r="1.8" fill="#fff"/><circle cx="15" cy="-9" r="1.8" fill="#fff"/>
          <ellipse cx="2" cy="2" rx="4.5" ry="3.5" fill="#5B4636"/>
          <path d="M-6 12 q8 6 16 0" fill="none" stroke="#5B4636" stroke-width="2.6" stroke-linecap="round"/>
          <g transform="translate(2,-30)">
            <ellipse cx="0" cy="2" rx="38" ry="9" fill="#4A3A2E"/>
            <path d="M-22 0 q2 -24 22 -24 q20 0 22 24z" fill="#5B4636"/>
            <rect x="-24" y="-6" width="48" height="8" rx="4" fill="#F5B73B"/>
          </g>
          <g transform="translate(0,50)">
            <path d="M-30 -22 a20 16 0 0 1 32 0 h16 v30 a10 10 0 0 1 -10 10 h-44 a10 10 0 0 1 -10 -10 v-30 h16z" fill="#F7D08A" stroke="#C98B2E" stroke-width="4"/>
            <path d="M-14 -6 q14 8 28 0" fill="none" stroke="#E8B96A" stroke-width="4" stroke-linecap="round"/>
          </g>
          <ellipse cx="-34" cy="44" rx="14" ry="11" fill="#E8A25C"/>
          <ellipse cx="34" cy="44" rx="14" ry="11" fill="#E8A25C"/>
        </g>
        <g transform="translate(200,74)">
          <text text-anchor="middle" font-family="Pretendard, Arial, sans-serif" font-size="76" font-weight="900" fill="#F5B73B">!</text>
        </g>
        <g transform="translate(128,232)">
          <circle cx="0" cy="0" r="46" fill="#FFD9B8"/>
          <path d="M-46 -6 q0 -46 46 -46 q46 0 46 46 q-16 -14 -46 -14 q-30 0 -46 14z" fill="#2B2B2B"/>
          <circle cx="-16" cy="-4" r="11" fill="#FFFFFF"/><circle cx="18" cy="-4" r="11" fill="#FFFFFF"/>
          <circle cx="-16" cy="-4" r="4.5" fill="#1F3A33"/><circle cx="18" cy="-4" r="4.5" fill="#1F3A33"/>
          <ellipse cx="1" cy="22" rx="9" ry="12" fill="#8C3B32"/>
          <path d="M-30 -26 q10 -8 20 0 M12 -26 q10 -8 20 0" fill="none" stroke="#2B2B2B" stroke-width="4" stroke-linecap="round"/>
          <path d="M-42 44 q42 22 84 0 v70 h-84z" fill="#2A8C82"/>
        </g>
        <g fill="#F5B73B" opacity=".9">
          <path d="M300 120 l5 13 13 5 -13 5 -5 13 -5 -13 -13 -5 13 -5z"/>
        </g>
      </svg>`,
      // 3 — Case Closed!
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="인우와 다람쥐가 정원 식탁에서 토스트를 함께 나눠 먹어요">
        <defs>
          <linearGradient id="t3sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFEFFF"/><stop offset="1" stop-color="#FFF8E4"/></linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#t3sky)"/>
        <circle cx="572" cy="62" r="38" fill="#FFD766"/>
        <ellipse cx="320" cy="420" rx="460" ry="150" fill="#8FD69B"/>
        <path d="M0 46 q320 70 640 0" fill="none" stroke="#C98B5E" stroke-width="5"/>
        <g>
          <polygon points="70,60 96,104 44,104" fill="#F08A5D"/>
          <polygon points="170,76 196,120 144,120" fill="#F5B73B"/>
          <polygon points="270,86 296,130 244,130" fill="#2A8C82"/>
          <polygon points="370,86 396,130 344,130" fill="#F28A8A"/>
          <polygon points="470,76 496,120 444,120" fill="#F5B73B"/>
          <polygon points="570,60 596,104 544,104" fill="#F08A5D"/>
        </g>
        <g>
          <rect x="140" y="238" width="360" height="24" rx="12" fill="#C98B5E"/>
          <rect x="160" y="260" width="22" height="92" rx="8" fill="#A96F44"/>
          <rect x="458" y="260" width="22" height="92" rx="8" fill="#A96F44"/>
          <rect x="150" y="216" width="340" height="30" rx="10" fill="#FFF4EA"/>
          <g fill="#F28A8A">
            <rect x="170" y="222" width="24" height="18" rx="4"/><rect x="218" y="222" width="24" height="18" rx="4"/>
            <rect x="314" y="222" width="24" height="18" rx="4"/><rect x="410" y="222" width="24" height="18" rx="4"/>
            <rect x="458" y="222" width="24" height="18" rx="4"/>
          </g>
          <ellipse cx="250" cy="212" rx="56" ry="14" fill="#FFFFFF"/>
          <path d="M222 196 a14 11 0 0 1 24 0 v20 a6 6 0 0 1 -6 6 h-12 a6 6 0 0 1 -6 -6 z" fill="#F7D08A" stroke="#C98B2E" stroke-width="3.5"/>
          <ellipse cx="404" cy="212" rx="56" ry="14" fill="#FFFFFF"/>
          <path d="M376 196 a14 11 0 0 1 24 0 v20 a6 6 0 0 1 -6 6 h-12 a6 6 0 0 1 -6 -6 z" fill="#F7D08A" stroke="#C98B2E" stroke-width="3.5"/>
          <g transform="translate(326,180)">
            <rect x="-18" y="-22" width="36" height="44" rx="8" fill="#E4572E"/>
            <rect x="-20" y="-30" width="40" height="12" rx="5" fill="#FFF4E0"/>
            <rect x="-15" y="-8" width="30" height="18" rx="4" fill="#FFF4E0"/>
            <text x="0" y="6" text-anchor="middle" font-family="Pretendard, Arial, sans-serif" font-size="11" font-weight="900" fill="#E4572E">JAM</text>
          </g>
        </g>
        <g transform="translate(122,190)">
          <path d="M-34 30 q34 20 68 0 v86 h-68z" fill="#F08A5D"/>
          <circle cx="0" cy="-14" r="38" fill="#FFD9B8"/>
          <path d="M-38 -18 q0 -36 38 -36 q38 0 38 36 q-14 -10 -38 -10 q-24 0 -38 10z" fill="#2B2B2B"/>
          <path d="M-16 -18 q6 -7 12 0 M6 -18 q6 -7 12 0" fill="none" stroke="#2B2B2B" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M-10 4 q10 9 20 0" fill="none" stroke="#2B2B2B" stroke-width="3.4" stroke-linecap="round"/>
          <line x1="-28" y1="48" x2="10" y2="34" stroke="#FFD9B8" stroke-width="14" stroke-linecap="round"/>
        </g>
        <g transform="translate(524,196)">
          <path d="M34 22 q54 -8 50 -62 q-4 34 -34 38 q8 -20 -4 -34 q4 26 -22 36z" fill="#C97B3C"/>
          <ellipse cx="0" cy="30" rx="38" ry="42" fill="#D98E4A"/>
          <ellipse cx="0" cy="38" rx="22" ry="24" fill="#FFE7C2"/>
          <circle cx="-12" cy="-14" r="14" fill="#E8A25C"/><circle cx="16" cy="-14" r="14" fill="#E8A25C"/>
          <circle cx="2" cy="8" r="28" fill="#E8A25C"/>
          <ellipse cx="2" cy="20" rx="14" ry="9" fill="#FFF1DC"/>
          <path d="M-10 4 q6 -6 12 0 M8 4 q6 -6 12 0" fill="none" stroke="#5B4636" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="2" cy="14" rx="4" ry="3" fill="#5B4636"/>
          <path d="M-4 22 q6 5 12 0" fill="none" stroke="#5B4636" stroke-width="2.4" stroke-linecap="round"/>
          <g transform="translate(-30,44)">
            <path d="M-24 -18 a16 13 0 0 1 26 0 h12 v24 a8 8 0 0 1 -8 8 h-36 a8 8 0 0 1 -8 -8 v-24 h14z" fill="#F7D08A" stroke="#C98B2E" stroke-width="3.5"/>
          </g>
        </g>
        <g fill="#F28A8A">
          <path d="M320 96 c-10 -16 10 -26 16 -10 c6 -16 26 -6 16 10 c-8 12 -16 16 -16 16 c0 0 -8 -4 -16 -16z"/>
          <path d="M372 128 c-6 -10 6 -16 10 -6 c4 -10 16 -4 10 6 c-5 8 -10 10 -10 10 c0 0 -5 -2 -10 -10z" opacity=".8"/>
        </g>
      </svg>`
    ],

    badguys: [
      // 0 — The Scary Shadow
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="밤 거리에 커다란 그림자가 지나가고 인우가 손전등을 비춰요">
        <defs>
          <linearGradient id="b0sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2A4A"/><stop offset="1" stop-color="#44598A"/></linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#b0sky)"/>
        <g fill="#FFE9A8">
          <circle cx="60" cy="44" r="2.5"/><circle cx="120" cy="82" r="2"/><circle cx="210" cy="34" r="2.5"/>
          <circle cx="330" cy="52" r="2"/><circle cx="390" cy="24" r="2.5"/><circle cx="270" cy="100" r="2"/>
        </g>
        <circle cx="120" cy="60" r="26" fill="#FFF1C4"/>
        <circle cx="132" cy="52" r="22" fill="#1B2A4A"/>
        <rect x="0" y="300" width="640" height="60" fill="#55648C"/>
        <g>
          <polygon points="300,0 640,0 640,300 300,300" fill="#3F4E73"/>
          <g stroke="#354263" stroke-width="3" opacity=".8">
            <line x1="300" y1="60" x2="640" y2="60"/><line x1="300" y1="140" x2="640" y2="140"/>
            <line x1="300" y1="220" x2="640" y2="220"/>
            <line x1="420" y1="0" x2="420" y2="300"/><line x1="540" y1="0" x2="540" y2="300"/>
          </g>
          <g fill="#18233D" transform="translate(474,150)">
            <polygon points="-84,-18 -104,-78 -56,-44" />
            <polygon points="70,-18 92,-78 46,-44"/>
            <path d="M-56 -108 q0 -55 56 -55 q56 0 56 55 q0 26 -20 34 h-72 q-20 -8 -20 -34z"/>
            <ellipse cx="0" cy="-112" rx="40" ry="9" fill="#18233D"/>
            <polygon points="-30,-118 0,-196 32,-118"/>
            <ellipse cx="0" cy="12" rx="76" ry="86"/>
            <ellipse cx="-92" cy="10" rx="24" ry="56" transform="rotate(18 -92 10)"/>
            <ellipse cx="92" cy="10" rx="24" ry="56" transform="rotate(-18 92 10)"/>
            <ellipse cx="0" cy="116" rx="58" ry="42"/>
            <circle cx="-22" cy="-126" r="7" fill="#FFE9A8"/>
            <circle cx="22" cy="-126" r="7" fill="#FFE9A8"/>
          </g>
          <g stroke="#FFE9A8" stroke-width="3" stroke-linecap="round" opacity=".7">
            <path d="M600 120 q10 -10 20 0"/><path d="M608 96 q10 -10 20 0"/>
          </g>
        </g>
        <g>
          <rect x="70" y="128" width="12" height="172" rx="6" fill="#2E3A52"/>
          <path d="M58 128 q18 -30 36 0z" fill="#2E3A52"/>
          <circle cx="76" cy="134" r="14" fill="#FFE7A0"/>
          <circle cx="76" cy="134" r="30" fill="#FFE7A0" opacity=".22"/>
        </g>
        <polygon points="196,244 470,170 500,260 220,286" fill="#FFE7A0" opacity=".3"/>
        <g transform="translate(160,214)">
          <path d="M-36 34 q36 20 72 0 v86 h-72z" fill="#2A8C82"/>
          <circle cx="0" cy="-12" r="38" fill="#FFD9B8"/>
          <path d="M-38 -16 q0 -36 38 -36 q38 0 38 36 q-14 -10 -38 -10 q-24 0 -38 10z" fill="#2B2B2B"/>
          <path d="M-20 -20 l14 4 M20 -20 l-14 4" stroke="#2B2B2B" stroke-width="3.6" stroke-linecap="round"/>
          <circle cx="-12" cy="-8" r="4.5" fill="#1F3A33"/><circle cx="12" cy="-8" r="4.5" fill="#1F3A33"/>
          <path d="M-8 8 q8 6 16 0" fill="none" stroke="#2B2B2B" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="34" y1="44" x2="74" y2="38" stroke="#FFD9B8" stroke-width="15" stroke-linecap="round"/>
          <rect x="66" y="26" width="34" height="24" rx="8" fill="#2E3A52"/>
          <rect x="98" y="30" width="12" height="16" rx="4" fill="#FFE7A0"/>
        </g>
        <text x="586" y="92" text-anchor="middle" font-family="Pretendard, Arial, sans-serif" font-size="22" font-weight="800" fill="#FFE9A8">meow?</text>
      </svg>`,
      // 1 — The Stuck Cat
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="다정한 늑대가 나무에 갇힌 아기 고양이를 구하러 왔어요">
        <defs>
          <linearGradient id="b1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B3A78"/><stop offset="0.65" stop-color="#B98BD9"/><stop offset="1" stop-color="#FFD3B0"/></linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#b1sky)"/>
        <circle cx="86" cy="66" r="34" fill="#FFF1C4"/>
        <circle cx="102" cy="56" r="30" fill="#3B3A78"/>
        <g fill="#FFE9A8"><circle cx="180" cy="40" r="2.5"/><circle cx="260" cy="70" r="2"/><circle cx="340" cy="30" r="2.5"/><circle cx="440" cy="60" r="2"/></g>
        <ellipse cx="320" cy="420" rx="460" ry="150" fill="#6E9E6B"/>
        <ellipse cx="120" cy="430" rx="260" ry="120" fill="#5C8A5D"/>
        <g>
          <rect x="474" y="120" width="52" height="236" rx="20" fill="#7A5230"/>
          <path d="M500 190 q-60 -26 -108 -14" fill="none" stroke="#7A5230" stroke-width="24" stroke-linecap="round"/>
          <path d="M500 230 q56 -30 96 -16" fill="none" stroke="#7A5230" stroke-width="20" stroke-linecap="round"/>
          <circle cx="520" cy="106" r="80" fill="#2F7D5B"/>
          <circle cx="434" cy="140" r="52" fill="#3E9B6F"/>
          <circle cx="590" cy="150" r="56" fill="#3E9B6F"/>
          <circle cx="500" cy="50" r="46" fill="#37906A"/>
          <path d="M500 230 q40 10 66 26" fill="none" stroke="#7A5230" stroke-width="14" stroke-linecap="round"/>
        </g>
        <g transform="translate(430,150)">
          <ellipse cx="0" cy="14" rx="26" ry="24" fill="#F5A65B"/>
          <circle cx="-20" cy="-18" r="11" fill="#F5A65B"/><circle cx="20" cy="-18" r="11" fill="#F5A65B"/>
          <circle cx="0" cy="-12" r="24" fill="#F5A65B"/>
          <circle cx="-9" cy="-14" r="4.5" fill="#1F3A33"/><circle cx="9" cy="-14" r="4.5" fill="#1F3A33"/>
          <path d="M-5 -3 q5 5 10 0" fill="none" stroke="#7A3B1E" stroke-width="2.6" stroke-linecap="round"/>
          <ellipse cx="-18" cy="26" rx="9" ry="12" fill="#F5A65B"/>
          <ellipse cx="18" cy="26" rx="9" ry="12" fill="#F5A65B"/>
          <path d="M20 16 q28 12 20 36" fill="none" stroke="#F5A65B" stroke-width="9" stroke-linecap="round"/>
          <text x="0" y="-46" text-anchor="middle" font-family="Pretendard, Arial, sans-serif" font-size="22" font-weight="900" fill="#FFF1C4">help!</text>
        </g>
        <g>
          <line x1="262" y1="332" x2="396" y2="196" stroke="#C98B5E" stroke-width="12" stroke-linecap="round"/>
          <line x1="304" y1="340" x2="438" y2="204" stroke="#C98B5E" stroke-width="12" stroke-linecap="round"/>
          <g stroke="#A96F44" stroke-width="8" stroke-linecap="round">
            <line x1="282" y1="310" x2="324" y2="318"/><line x1="306" y1="286" x2="348" y2="294"/>
            <line x1="330" y1="262" x2="372" y2="270"/><line x1="354" y1="238" x2="396" y2="246"/>
            <line x1="378" y1="214" x2="420" y2="222"/>
          </g>
        </g>
        <g transform="translate(196,206)">
          <ellipse cx="0" cy="46" rx="70" ry="88" fill="#8A93A6"/>
          <ellipse cx="0" cy="62" rx="40" ry="56" fill="#B7BECE"/>
          <path d="M-42 34 q-44 -16 -58 -54 q34 6 56 28" fill="#8A93A6"/>
          <path d="M42 34 q44 -16 58 -54 q-34 6 -56 28" fill="#8A93A6"/>
          <ellipse cx="-58" cy="-22" rx="16" ry="18" fill="#9AA3B5"/>
          <ellipse cx="58" cy="-22" rx="16" ry="18" fill="#9AA3B5"/>
          <polygon points="-44,-84 -54,-126 -24,-100" fill="#9AA3B5"/>
          <polygon points="44,-84 54,-126 24,-100" fill="#9AA3B5"/>
          <circle cx="0" cy="-56" r="50" fill="#9AA3B5"/>
          <ellipse cx="0" cy="-38" rx="26" ry="20" fill="#C3C9D6"/>
          <ellipse cx="0" cy="-46" rx="10" ry="7" fill="#3E4555"/>
          <circle cx="-18" cy="-66" r="8" fill="#FFFDF2"/><circle cx="18" cy="-66" r="8" fill="#FFFDF2"/>
          <circle cx="-17" cy="-65" r="4" fill="#2B3140"/><circle cx="19" cy="-65" r="4" fill="#2B3140"/>
          <path d="M-12 -30 q12 8 24 0" fill="none" stroke="#3E4555" stroke-width="3" stroke-linecap="round"/>
          <g transform="translate(0,-98)">
            <ellipse cx="0" cy="0" rx="35" ry="8" fill="#4A3A2E"/>
            <path d="M-20 -2 q2 -22 20 -22 q18 0 20 22z" fill="#5B4636"/>
            <rect x="-22" y="-8" width="44" height="7" rx="3.5" fill="#F5B73B"/>
          </g>
          <ellipse cx="-32" cy="122" rx="24" ry="14" fill="#7E879A"/>
          <ellipse cx="32" cy="122" rx="24" ry="14" fill="#7E879A"/>
        </g>
        <g transform="translate(470,302)">
          <path d="M-54 20 q0 -34 54 -34 q54 0 54 34z" fill="#F6A65B"/>
          <circle cx="-70" cy="6" r="16" fill="#F6A65B"/><circle cx="70" cy="6" r="16" fill="#F6A65B"/>
          <circle cx="-54" cy="0" r="6" fill="#7A3B1E"/><circle cx="54" cy="0" r="6" fill="#7A3B1E"/>
          <circle cx="0" cy="0" r="8" fill="#7A3B1E"/>
          <path d="M-12 12 q12 6 24 0" fill="none" stroke="#7A3B1E" stroke-width="3" stroke-linecap="round"/>
        </g>
      </svg>`,
      // 2 — The Funny Rescue
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="늑대가 재채기를 하면서도 목도리 그물로 아기 고양이를 안전하게 받아요">
        <defs>
          <linearGradient id="b2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BDEBFF"/><stop offset="1" stop-color="#FFF6DC"/></linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#b2sky)"/>
        <circle cx="86" cy="60" r="34" fill="#FFD766"/>
        <ellipse cx="320" cy="430" rx="460" ry="150" fill="#8FD69B"/>
        <ellipse cx="520" cy="430" rx="280" ry="120" fill="#74C586"/>
        <g>
          <rect x="490" y="100" width="48" height="256" rx="18" fill="#7A5230"/>
          <path d="M514 170 q-50 -24 -88 -10" fill="none" stroke="#7A5230" stroke-width="22" stroke-linecap="round"/>
          <circle cx="532" cy="88" r="76" fill="#2F7D5B"/>
          <circle cx="456" cy="126" r="48" fill="#3E9B6F"/>
          <circle cx="604" cy="132" r="52" fill="#3E9B6F"/>
        </g>
        <g>
          <line x1="286" y1="336" x2="420" y2="170" stroke="#C98B5E" stroke-width="11" stroke-linecap="round"/>
          <line x1="326" y1="342" x2="460" y2="176" stroke="#C98B5E" stroke-width="11" stroke-linecap="round"/>
          <g stroke="#A96F44" stroke-width="7" stroke-linecap="round">
            <line x1="306" y1="308" x2="346" y2="314"/><line x1="330" y1="280" x2="370" y2="286"/>
            <line x1="354" y1="252" x2="394" y2="258"/><line x1="378" y1="224" x2="418" y2="230"/>
          </g>
        </g>
        <g transform="translate(344,232) rotate(-7)">
          <ellipse cx="0" cy="46" rx="68" ry="86" fill="#8A93A6"/>
          <ellipse cx="0" cy="62" rx="38" ry="54" fill="#B7BECE"/>
          <circle cx="0" cy="-50" r="48" fill="#9AA3B5"/>
          <polygon points="-42,-78 -52,-118 -22,-94" fill="#9AA3B5"/>
          <polygon points="42,-78 52,-118 22,-94" fill="#9AA3B5"/>
          <g transform="translate(0,-92)">
            <ellipse cx="0" cy="0" rx="34" ry="8" fill="#4A3A2E"/>
            <path d="M-19 -2 q2 -22 19 -22 q17 0 19 22z" fill="#5B4636"/>
            <rect x="-21" y="-8" width="42" height="7" rx="3.5" fill="#F5B73B"/>
          </g>
          <ellipse cx="0" cy="-32" rx="25" ry="19" fill="#C3C9D6"/>
          <ellipse cx="0" cy="-40" rx="9" ry="6" fill="#3E4555"/>
          <path d="M-18 -58 l14 6 M18 -58 l-14 6" stroke="#2B3140" stroke-width="4" stroke-linecap="round"/>
          <path d="M-10 -26 q10 -8 20 0" fill="none" stroke="#3E4555" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="-74" cy="-6" rx="18" ry="16" fill="#9AA3B5"/>
          <ellipse cx="74" cy="-6" rx="18" ry="16" fill="#9AA3B5"/>
        </g>
        <g>
          <polygon points="418,150 456,128 444,160 484,152 452,174 470,196 434,184 420,208 414,178 382,188 406,166 392,144" fill="#FFE08A"/>
          <text x="452" y="124" text-anchor="middle" font-family="Pretendard, Arial, sans-serif" font-size="34" font-weight="900" fill="#E4572E" transform="rotate(-8 452 124)">ACHOO!</text>
          <g fill="#8FD3E8"><circle cx="404" cy="190" r="6"/><circle cx="384" cy="204" r="4.5"/><circle cx="424" cy="210" r="4"/></g>
        </g>
        <g>
          <path d="M120 236 q110 70 220 0 q110 70 220 0" fill="none" stroke="#F08A5D" stroke-width="16" stroke-linecap="round"/>
          <path d="M120 252 q110 70 220 0 q110 70 220 0" fill="none" stroke="#F5B73B" stroke-width="16" stroke-linecap="round" stroke-dasharray="34 24"/>
          <path d="M120 268 q110 70 220 0 q110 70 220 0" fill="none" stroke="#2A8C82" stroke-width="16" stroke-linecap="round" stroke-dasharray="26 30"/>
        </g>
        <g transform="translate(336,300)">
          <ellipse cx="0" cy="6" rx="26" ry="22" fill="#F5A65B"/>
          <circle cx="0" cy="-18" r="22" fill="#F5A65B"/>
          <circle cx="-16" cy="-40" r="10" fill="#F5A65B"/><circle cx="16" cy="-40" r="10" fill="#F5A65B"/>
          <path d="M-10 -20 q5 -5 10 0 M6 -20 q5 -5 10 0" fill="none" stroke="#1F3A33" stroke-width="3" stroke-linecap="round"/>
          <path d="M-6 -8 q6 5 12 0" fill="none" stroke="#7A3B1E" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M24 8 q26 4 24 28" fill="none" stroke="#F5A65B" stroke-width="9" stroke-linecap="round"/>
        </g>
        <g transform="translate(116,228)">
          <path d="M-34 34 q34 20 68 0 v90 h-68z" fill="#2A8C82"/>
          <circle cx="0" cy="-10" r="36" fill="#FFD9B8"/>
          <path d="M-36 -14 q0 -34 36 -34 q36 0 36 34 q-14 -10 -36 -10 q-22 0 -36 10z" fill="#2B2B2B"/>
          <circle cx="-12" cy="-10" r="4.5" fill="#1F3A33"/><circle cx="12" cy="-10" r="4.5" fill="#1F3A33"/>
          <path d="M-9 6 q9 8 18 0" fill="none" stroke="#2B2B2B" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="32" y1="40" x2="84" y2="24" stroke="#FFD9B8" stroke-width="14" stroke-linecap="round"/>
        </g>
        <g>
          <circle cx="60" cy="340" r="10" fill="#F28A8A"/><circle cx="60" cy="340" r="4" fill="#FFE08A"/>
          <circle cx="600" cy="340" r="10" fill="#F28A8A"/><circle cx="600" cy="340" r="4" fill="#FFE08A"/>
          <circle cx="180" cy="348" r="8" fill="#F5B73B"/><circle cx="180" cy="348" r="3" fill="#FFF4E0"/>
        </g>
      </svg>`,
      // 3 — The Thank-You Party
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="아기 고양이 가족이 늑대에게 메달과 피자를 선물하는 파티를 열었어요">
        <defs>
          <linearGradient id="b3bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9B8"/><stop offset="1" stop-color="#FFD1A6"/></linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#b3bg)"/>
        <path d="M0 36 q320 66 640 0" fill="none" stroke="#C98B5E" stroke-width="5"/>
        <g>
          <polygon points="76,50 102,94 50,94" fill="#F08A5D"/><polygon points="176,68 202,112 150,112" fill="#F5B73B"/>
          <polygon points="276,80 302,124 250,124" fill="#2A8C82"/><polygon points="376,80 402,124 350,124" fill="#F28A8A"/>
          <polygon points="476,68 502,112 450,112" fill="#5B4BB0"/><polygon points="576,50 602,94 550,94" fill="#F5B73B"/>
        </g>
        <g>
          <circle cx="70" cy="130" r="6" fill="#F08A5D"/><circle cx="160" cy="150" r="5" fill="#2A8C82"/>
          <circle cx="250" cy="126" r="5" fill="#F5B73B"/><circle cx="420" cy="140" r="5" fill="#F28A8A"/>
          <circle cx="520" cy="128" r="6" fill="#2A8C82"/><circle cx="600" cy="160" r="5" fill="#F5B73B"/>
          <rect x="110" y="160" width="8" height="14" rx="2" fill="#5B4BB0" transform="rotate(24 114 167)"/>
          <rect x="560" y="176" width="8" height="14" rx="2" fill="#F08A5D" transform="rotate(-20 564 183)"/>
          <rect x="470" y="150" width="8" height="14" rx="2" fill="#2A8C82" transform="rotate(18 474 157)"/>
        </g>
        <ellipse cx="320" cy="430" rx="460" ry="150" fill="#F7B96B"/>
        <g transform="translate(300,180)">
          <ellipse cx="0" cy="50" rx="74" ry="92" fill="#8A93A6"/>
          <ellipse cx="0" cy="66" rx="42" ry="58" fill="#B7BECE"/>
          <polygon points="-46,-78 -58,-122 -24,-96" fill="#9AA3B5"/>
          <polygon points="46,-78 58,-122 24,-96" fill="#9AA3B5"/>
          <circle cx="0" cy="-52" r="52" fill="#9AA3B5"/>
          <ellipse cx="0" cy="-34" rx="27" ry="21" fill="#C3C9D6"/>
          <ellipse cx="0" cy="-42" rx="10" ry="7" fill="#3E4555"/>
          <path d="M-20 -68 q8 -9 16 0 M4 -68 q8 -9 16 0" fill="none" stroke="#2B3140" stroke-width="4" stroke-linecap="round"/>
          <path d="M-14 -24 q14 12 28 0" fill="none" stroke="#3E4555" stroke-width="3.4" stroke-linecap="round"/>
          <g transform="translate(0,-98)">
            <ellipse cx="0" cy="0" rx="37" ry="8" fill="#4A3A2E"/>
            <path d="M-21 -2 q2 -23 21 -23 q19 0 21 23z" fill="#5B4636"/>
            <rect x="-23" y="-8" width="46" height="7" rx="3.5" fill="#F5B73B"/>
          </g>
          <path d="M-26 42 l26 22 l26 -22" fill="none" stroke="#E4572E" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="0" cy="88" r="26" fill="#F5B73B" stroke="#D9962B" stroke-width="5"/>
          <path d="M0 74 l5 10 11 2 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -2z" fill="#FFF7D6"/>
          <ellipse cx="-38" cy="130" rx="26" ry="15" fill="#7E879A"/>
          <ellipse cx="38" cy="130" rx="26" ry="15" fill="#7E879A"/>
        </g>
        <g transform="translate(120,244)">
          <ellipse cx="0" cy="14" rx="30" ry="28" fill="#F6A65B"/>
          <circle cx="0" cy="-16" r="28" fill="#F6A65B"/>
          <circle cx="-20" cy="-40" r="12" fill="#F6A65B"/><circle cx="20" cy="-40" r="12" fill="#F6A65B"/>
          <path d="M-14 -18 q5 -6 10 0 M4 -18 q5 -6 10 0" fill="none" stroke="#1F3A33" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M-6 -6 q6 6 12 0" fill="none" stroke="#7A3B1E" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M-28 36 q-20 12 -16 34 M28 36 q20 12 16 34" fill="none" stroke="#F6A65B" stroke-width="12" stroke-linecap="round"/>
        </g>
        <g transform="translate(170,290)">
          <ellipse cx="0" cy="10" rx="24" ry="22" fill="#FFF6E8"/>
          <circle cx="0" cy="-14" r="23" fill="#FFF6E8"/>
          <circle cx="-16" cy="-34" r="10" fill="#FFF6E8"/><circle cx="16" cy="-34" r="10" fill="#FFF6E8"/>
          <path d="M-11 -16 q4 -5 8 0 M3 -16 q4 -5 8 0" fill="none" stroke="#1F3A33" stroke-width="3" stroke-linecap="round"/>
          <path d="M-5 -5 q5 5 10 0" fill="none" stroke="#7A3B1E" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M16 -34 q10 -12 18 -4 q-10 0 -14 10" fill="#F28A8A"/>
        </g>
        <g transform="translate(512,262)">
          <rect x="-100" y="20" width="200" height="18" rx="9" fill="#F28A8A"/>
          <rect x="-86" y="38" width="16" height="58" rx="6" fill="#D96B6B"/>
          <rect x="70" y="38" width="16" height="58" rx="6" fill="#D96B6B"/>
          <circle cx="0" cy="-30" r="62" fill="#F5B73B"/>
          <circle cx="0" cy="-30" r="52" fill="#FFD35C"/>
          <circle cx="0" cy="-30" r="46" fill="#F08A5D"/>
          <circle cx="0" cy="-30" r="40" fill="#F5B73B"/>
          <g fill="#D94A3D">
            <circle cx="-18" cy="-44" r="8"/><circle cx="16" cy="-16" r="8"/><circle cx="20" cy="-48" r="7"/>
            <circle cx="-14" cy="-12" r="7"/><circle cx="0" cy="-30" r="8"/>
          </g>
          <path d="M-62 -30 l62 -52 l62 52" fill="none" stroke="#E8A33D" stroke-width="3" opacity=".5"/>
        </g>
        <g fill="#F28A8A">
          <path d="M448 108 c-8 -13 8 -21 13 -8 c5 -13 21 -5 13 8 c-6 10 -13 13 -13 13 c0 0 -7 -3 -13 -13z"/>
        </g>
      </svg>`
    ],

    pixel: [
      // 0 — Player One Ready!
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="인우가 게임 컨트롤러를 들고 화면 속 픽셀 영웅을 만나요">
        <rect width="640" height="360" fill="#7CC4D9"/>
        <rect x="0" y="286" width="640" height="74" fill="#C98B5E"/>
        <rect x="0" y="286" width="640" height="10" fill="#A96F44"/>
        <g>
          <rect x="176" y="36" width="344" height="210" rx="18" fill="#1B2A4A"/>
          <rect x="190" y="50" width="316" height="182" rx="8" fill="#101A33"/>
          <g fill="#0B1428">
            <rect x="190" y="184" width="316" height="48"/>
          </g>
          <g fill="#2E3A52">
            <rect x="220" y="176" width="42" height="16"/><rect x="286" y="164" width="34" height="28"/>
            <rect x="358" y="180" width="48" height="12"/><rect x="430" y="168" width="40" height="24"/>
          </g>
          <g fill="#FFE08A" font-family="'Courier New', monospace" font-weight="700" font-size="20">
            <text x="348" y="84" text-anchor="middle">WELCOME, HERO!</text>
          </g>
          <g transform="translate(268,132)">
            <rect x="0" y="0" width="16" height="16" fill="#FFE08A"/>
            <rect x="16" y="-12" width="16" height="16" fill="#FFE08A"/>
            <rect x="32" y="0" width="16" height="16" fill="#FFE08A"/>
            <rect x="16" y="4" width="16" height="50" fill="#8FD3E8"/>
            <rect x="0" y="20" width="16" height="16" fill="#8FD3E8"/>
            <rect x="32" y="12" width="16" height="16" fill="#8FD3E8"/>
            <rect x="48" y="-4" width="16" height="16" fill="#8FD3E8"/>
            <rect x="16" y="54" width="16" height="16" fill="#F08A5D"/>
            <rect x="0" y="54" width="16" height="16" fill="#1F5C4B"/>
            <rect x="32" y="54" width="16" height="16" fill="#1F5C4B"/>
            <rect x="20" y="14" width="4" height="4" fill="#101A33"/>
            <rect x="28" y="14" width="4" height="4" fill="#101A33"/>
          </g>
          <g transform="translate(396,120)">
            <rect x="0" y="0" width="8" height="8" fill="#F0576B"/><rect x="20" y="0" width="8" height="8" fill="#F0576B"/>
            <rect x="-8" y="8" width="44" height="8" fill="#F0576B"/>
            <rect x="0" y="16" width="28" height="8" fill="#F0576B"/>
            <rect x="8" y="24" width="12" height="8" fill="#F0576B"/>
          </g>
          <rect x="396" y="158" width="16" height="16" fill="#F5B73B"/><rect x="420" y="150" width="16" height="16" fill="#F5B73B"/>
          <rect x="444" y="170" width="12" height="12" fill="#F5B73B"/>
          <rect x="226" y="92" width="12" height="12" fill="#8FD3E8"/><rect x="458" y="96" width="12" height="12" fill="#8FD3E8"/>
          <rect x="310" y="196" width="76" height="8" fill="#2E3A52"/>
          <rect x="338" y="196" width="20" height="20" fill="#2E3A52"/>
        </g>
        <g>
          <rect x="470" y="250" width="120" height="36" rx="14" fill="#2E3A52"/>
          <rect x="286" y="262" width="68" height="20" rx="8" fill="#2E3A52"/>
        </g>
        <g transform="translate(120,224)">
          <path d="M-44 32 q44 24 88 0 v100 h-88z" fill="#F08A5D"/>
          <circle cx="0" cy="-16" r="44" fill="#FFD9B8"/>
          <path d="M-44 -22 q0 -42 44 -42 q44 0 44 42 q-16 -12 -44 -12 q-28 0 -44 12z" fill="#2B2B2B"/>
          <circle cx="18" cy="-18" r="5" fill="#2B2B2B"/>
          <path d="M10 2 q12 8 22 -2" fill="none" stroke="#2B2B2B" stroke-width="3.4" stroke-linecap="round"/>
          <line x1="40" y1="54" x2="100" y2="66" stroke="#FFD9B8" stroke-width="18" stroke-linecap="round"/>
          <rect x="92" y="52" width="56" height="32" rx="14" fill="#2E3A52"/>
          <circle cx="108" cy="68" r="5" fill="#F0576B"/><circle cx="124" cy="68" r="5" fill="#FFE08A"/><circle cx="140" cy="68" r="5" fill="#8FD3E8"/>
        </g>
        <g fill="#F5B73B">
          <rect x="60" y="96" width="24" height="24"/><rect x="68" y="104" width="8" height="8" fill="#FFE9A8"/>
          <rect x="548" y="140" width="24" height="24"/><rect x="556" y="148" width="8" height="8" fill="#FFE9A8"/>
          <rect x="592" y="60" width="18" height="18"/><rect x="598" y="66" width="6" height="6" fill="#FFE9A8"/>
        </g>
      </svg>`,
      // 1 — The Lava Bridge
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="용암 위에 떠 있는 블록 다리를 픽셀 영웅이 건너요">
        <defs>
          <linearGradient id="p1bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B1F4A"/><stop offset="1" stop-color="#4A2A5E"/></linearGradient>
          <linearGradient id="p1lava" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB03A"/><stop offset="1" stop-color="#F0572E"/></linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#p1bg)"/>
        <g fill="#5B4BB0">
          <polygon points="60,0 96,0 78,52"/><polygon points="180,0 228,0 204,76"/><polygon points="330,0 364,0 348,44"/>
          <polygon points="470,0 520,0 494,66"/><polygon points="590,0 624,0 606,40"/>
        </g>
        <g fill="#FFE08A">
          <rect x="120" y="60" width="8" height="8"/><rect x="270" y="90" width="8" height="8"/>
          <rect x="410" y="44" width="8" height="8"/><rect x="560" y="96" width="8" height="8"/>
          <rect x="60" y="130" width="6" height="6"/><rect x="380" y="110" width="6" height="6"/>
        </g>
        <rect x="0" y="268" width="640" height="92" fill="url(#p1lava)"/>
        <path d="M0 268 q40 -18 80 0 q40 18 80 0 q40 -18 80 0 q40 18 80 0 q40 -18 80 0 q40 18 80 0 q40 -18 80 0 q40 18 80 0 v12 h-640z" fill="#FFC24A"/>
        <g fill="#FFE08A">
          <circle cx="110" cy="308" r="10"/><circle cx="280" cy="330" r="8"/><circle cx="470" cy="304" r="11"/><circle cx="580" cy="332" r="8"/>
        </g>
        <g>
          <rect x="86" y="208" width="76" height="46" fill="#A9744F"/>
          <rect x="86" y="208" width="76" height="12" fill="#D9A066"/>
          <rect x="94" y="228" width="10" height="10" fill="#8C5E3C"/><rect x="144" y="228" width="10" height="10" fill="#8C5E3C"/>
          <rect x="196" y="172" width="76" height="46" fill="#A9744F"/>
          <rect x="196" y="172" width="76" height="12" fill="#D9A066"/>
          <rect x="204" y="192" width="10" height="10" fill="#8C5E3C"/><rect x="254" y="192" width="10" height="10" fill="#8C5E3C"/>
          <rect x="306" y="152" width="76" height="46" fill="#A9744F"/>
          <rect x="306" y="152" width="76" height="12" fill="#D9A066"/>
          <rect x="314" y="172" width="10" height="10" fill="#8C5E3C"/><rect x="364" y="172" width="10" height="10" fill="#8C5E3C"/>
          <rect x="416" y="172" width="76" height="46" fill="#A9744F"/>
          <rect x="416" y="172" width="76" height="12" fill="#D9A066"/>
          <rect x="424" y="192" width="10" height="10" fill="#8C5E3C"/><rect x="474" y="192" width="10" height="10" fill="#8C5E3C"/>
          <rect x="526" y="208" width="76" height="46" fill="#A9744F"/>
          <rect x="526" y="208" width="76" height="12" fill="#D9A066"/>
        </g>
        <g transform="translate(112,168)">
          <rect x="-28" y="0" width="56" height="40" fill="#F08A5D"/>
          <rect x="-20" y="6" width="40" height="10" fill="#FFD9B8"/>
          <rect x="-24" y="-34" width="48" height="34" fill="#FFD9B8"/>
          <rect x="-24" y="-44" width="48" height="12" fill="#2B2B2B"/>
          <rect x="-14" y="-24" width="8" height="8" fill="#1F3A33"/><rect x="6" y="-24" width="8" height="8" fill="#1F3A33"/>
          <rect x="-30" y="4" width="14" height="10" fill="#8FD3E8"/>
          <rect x="16" y="4" width="14" height="10" fill="#8FD3E8"/>
          <rect x="24" y="-24" width="22" height="8" fill="#8FD3E8"/>
          <rect x="-8" y="0" width="16" height="8" fill="#FFE08A"/>
        </g>
        <g transform="translate(524,106)">
          <rect x="0" y="0" width="72" height="40" fill="#3FA8A0"/>
          <rect x="24" y="-26" width="34" height="30" fill="#3FA8A0"/>
          <rect x="30" y="-16" width="8" height="8" fill="#FFE08A"/>
          <rect x="-20" y="8" width="24" height="14" fill="#2A8C82"/>
          <rect x="70" y="8" width="24" height="14" fill="#2A8C82"/>
          <rect x="10" y="40" width="12" height="16" fill="#2A8C82"/><rect x="50" y="40" width="12" height="16" fill="#2A8C82"/>
          <rect x="56" y="-2" width="28" height="8" fill="#2A8C82"/>
        </g>
        <g transform="translate(254,120)">
          <rect x="0" y="0" width="8" height="8" fill="#F0576B"/><rect x="20" y="0" width="8" height="8" fill="#F0576B"/>
          <rect x="-8" y="8" width="44" height="8" fill="#F0576B"/>
          <rect x="0" y="16" width="28" height="8" fill="#F0576B"/>
          <rect x="8" y="24" width="12" height="8" fill="#F0576B"/>
        </g>
      </svg>`,
      // 2 — The Pixel Boss Appears
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="거대한 픽셀 드래곤 보스가 나타나 포효해요">
        <defs>
          <linearGradient id="p2bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E2A4A"/><stop offset="1" stop-color="#3B4C86"/></linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#p2bg)"/>
        <g stroke="#2A3A66" stroke-width="3" opacity=".8">
          <line x1="0" y1="70" x2="640" y2="70"/><line x1="0" y1="150" x2="640" y2="150"/>
          <line x1="0" y1="230" x2="640" y2="230"/>
          <line x1="110" y1="0" x2="110" y2="290"/><line x1="250" y1="0" x2="250" y2="290"/>
          <line x1="430" y1="0" x2="430" y2="290"/><line x1="560" y1="0" x2="560" y2="290"/>
        </g>
        <rect x="0" y="288" width="640" height="72" fill="#141D36"/>
        <g fill="#FFE08A">
          <rect x="60" y="40" width="8" height="8"/><rect x="140" y="96" width="8" height="8"/>
          <rect x="400" y="28" width="8" height="8"/><rect x="600" y="60" width="8" height="8"/>
        </g>
        <g transform="translate(452,150)">
          <rect x="-150" y="40" width="80" height="120" fill="#493A8F"/>
          <rect x="70" y="40" width="80" height="120" fill="#493A8F"/>
          <rect x="-190" y="-10" width="60" height="60" fill="#493A8F"/>
          <rect x="130" y="-10" width="60" height="60" fill="#493A8F"/>
          <rect x="-110" y="0" width="220" height="168" fill="#5B4BB0"/>
          <rect x="-70" y="60" width="140" height="90" fill="#8A7FE0"/>
          <rect x="-90" y="-104" width="180" height="112" fill="#6A58C4"/>
          <rect x="-90" y="-128" width="34" height="34" fill="#F5B73B"/>
          <rect x="56" y="-128" width="34" height="34" fill="#F5B73B"/>
          <rect x="-58" y="-76" width="34" height="26" fill="#FFE08A"/>
          <rect x="24" y="-76" width="34" height="26" fill="#FFE08A"/>
          <rect x="-48" y="-68" width="14" height="14" fill="#E4572E"/>
          <rect x="34" y="-68" width="14" height="14" fill="#E4572E"/>
          <g fill="#FFFDF2">
            <rect x="-58" y="-30" width="22" height="22"/><rect x="-28" y="-30" width="22" height="22"/>
            <rect x="4" y="-30" width="22" height="22"/><rect x="34" y="-30" width="22" height="22"/>
            <rect x="-44" y="-30" width="10" height="10" fill="#3B2F7A"/><rect x="18" y="-30" width="10" height="10" fill="#3B2F7A"/>
          </g>
          <rect x="-140" y="168" width="46" height="40" fill="#493A8F"/>
          <rect x="94" y="168" width="46" height="40" fill="#493A8F"/>
          <rect x="-120" y="60" width="40" height="20" fill="#493A8F"/>
          <rect x="80" y="60" width="40" height="20" fill="#493A8F"/>
        </g>
        <g transform="translate(140,112)">
          <rect x="0" y="0" width="150" height="88" rx="20" fill="#FFFDF6"/>
          <polygon points="120,88 150,120 96,88" fill="#FFFDF6"/>
          <g fill="#E4572E" font-family="'Courier New', monospace" font-weight="900" font-size="36">
            <text x="76" y="60" text-anchor="middle">ROAR!</text>
          </g>
        </g>
        <g transform="translate(110,236)">
          <rect x="-20" y="0" width="40" height="44" fill="#F08A5D"/>
          <rect x="-16" y="-36" width="32" height="36" fill="#FFD9B8"/>
          <rect x="-16" y="-46" width="32" height="12" fill="#2B2B2B"/>
          <rect x="-10" y="-24" width="8" height="8" fill="#1F3A33"/><rect x="4" y="-24" width="8" height="8" fill="#1F3A33"/>
          <rect x="-20" y="44" width="14" height="18" fill="#1F5C4B"/><rect x="8" y="44" width="14" height="18" fill="#1F5C4B"/>
          <rect x="-56" y="-4" width="36" height="10" fill="#8FD3E8"/>
          <rect x="20" y="4" width="40" height="52" fill="#F5B73B"/>
          <rect x="28" y="12" width="24" height="36" fill="#FFE08A"/>
          <rect x="36" y="22" width="8" height="16" fill="#D9962B"/>
        </g>
        <g stroke="#FFE08A" stroke-width="4" stroke-linecap="round">
          <line x1="704" y1="330" x2="720" y2="318"/><line x1="760" y1="330" x2="776" y2="318"/>
        </g>
      </svg>`,
      // 3 — High Score of Friendship
      `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="픽셀 보스와 인우가 친구가 되어 최고 점수를 세웠어요">
        <defs>
          <linearGradient id="p3bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14213D"/><stop offset="1" stop-color="#2E3F78"/></linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#p3bg)"/>
        <g fill="#FFE08A">
          <rect x="40" y="60" width="8" height="8"/><rect x="90" y="130" width="6" height="6"/>
          <rect x="150" y="40" width="6" height="6"/><rect x="560" y="110" width="8" height="8"/>
          <rect x="600" y="50" width="6" height="6"/><rect x="470" y="120" width="6" height="6"/>
        </g>
        <g fill="#F0576B"><rect x="60" y="200" width="10" height="10"/><rect x="180" y="150" width="10" height="10"/></g>
        <g fill="#3FB5A6"><rect x="570" y="160" width="12" height="12"/><rect x="120" y="100" width="10" height="10"/></g>
        <g fill="#F5B73B"><rect x="300" y="110" width="12" height="12"/><rect x="520" y="80" width="10" height="10"/><rect x="60" y="260" width="10" height="10"/></g>
        <g>
          <rect x="150" y="22" width="340" height="68" rx="10" fill="#F5B73B" stroke="#D9962B" stroke-width="6"/>
          <text x="320" y="68" text-anchor="middle" font-family="'Courier New', monospace" font-weight="900" font-size="38" fill="#1F5C4B">HIGH SCORE!</text>
        </g>
        <rect x="0" y="300" width="640" height="60" fill="#0F1A32"/>
        <g transform="translate(560,220)">
          <rect x="-70" y="20" width="140" height="80" fill="#D9962B"/>
          <rect x="-54" y="-30" width="42" height="60" fill="#FFD35C"/>
          <rect x="12" y="-30" width="42" height="60" fill="#FFD35C"/>
          <rect x="-18" y="-64" width="36" height="54" fill="#FFE08A"/>
          <rect x="-54" y="-48" width="42" height="18" fill="#E8A33D"/>
          <rect x="12" y="-48" width="42" height="18" fill="#E8A33D"/>
          <rect x="-18" y="-80" width="36" height="16" fill="#E8A33D"/>
          <rect x="-14" y="40" width="28" height="40" fill="#1F5C4B"/>
        </g>
        <g transform="translate(228,236)">
          <rect x="-90" y="14" width="180" height="90" fill="#5B4BB0"/>
          <rect x="-64" y="38" width="128" height="46" fill="#8A7FE0"/>
          <rect x="-66" y="-52" width="132" height="74" fill="#6A58C4"/>
          <rect x="-56" y="-80" width="28" height="30" fill="#F5B73B"/>
          <rect x="28" y="-80" width="28" height="30" fill="#F5B73B"/>
          <rect x="-40" y="-34" width="22" height="18" fill="#FFE08A"/><rect x="18" y="-34" width="22" height="18" fill="#FFE08A"/>
          <rect x="-34" y="-28" width="10" height="10" fill="#1F3A33"/><rect x="24" y="-28" width="10" height="10" fill="#1F3A33"/>
          <rect x="-20" y="-6" width="40" height="8" fill="#FFFDF2"/>
          <rect x="-90" y="14" width="34" height="60" fill="#493A8F"/>
          <rect x="56" y="14" width="34" height="60" fill="#493A8F"/>
          <rect x="86" y="-10" width="46" height="30" fill="#493A8F"/>
          <rect x="-132" y="-10" width="46" height="30" fill="#493A8F"/>
          <rect x="-48" y="104" width="34" height="26" fill="#493A8F"/>
          <rect x="14" y="104" width="34" height="26" fill="#493A8F"/>
        </g>
        <g transform="translate(396,250)">
          <rect x="-22" y="0" width="44" height="54" fill="#F08A5D"/>
          <rect x="-18" y="-40" width="36" height="40" fill="#FFD9B8"/>
          <rect x="-18" y="-52" width="36" height="14" fill="#2B2B2B"/>
          <rect x="-11" y="-28" width="9" height="9" fill="#1F3A33"/><rect x="4" y="-28" width="9" height="9" fill="#1F3A33"/>
          <rect x="-14" y="-10" width="28" height="8" fill="#8C3B32"/>
          <rect x="-22" y="54" width="16" height="20" fill="#1F5C4B"/><rect x="8" y="54" width="16" height="20" fill="#1F5C4B"/>
          <rect x="-52" y="-6" width="32" height="16" fill="#F08A5D"/>
          <rect x="20" y="-30" width="40" height="16" fill="#FFD9B8"/>
          <rect x="42" y="-44" width="24" height="18" fill="#FFD9B8"/>
        </g>
        <g transform="translate(340,214)">
          <polygon points="0,-34 10,-12 34,-10 16,6 22,30 0,16 -22,30 -16,6 -34,-10 -10,-12" fill="#FFE08A" stroke="#F5B73B" stroke-width="5"/>
        </g>
        <g transform="translate(120,236)">
          <rect x="-26" y="12" width="52" height="40" fill="#F5B73B"/>
          <rect x="-18" y="20" width="36" height="24" fill="#FFE08A"/>
          <rect x="-26" y="-24" width="52" height="36" fill="#F5B73B"/>
          <rect x="-36" y="-16" width="12" height="24" fill="#D9962B"/>
          <rect x="24" y="-16" width="12" height="24" fill="#D9962B"/>
          <rect x="-10" y="-14" width="20" height="16" fill="#FFFDF2"/>
        </g>
        <g fill="#F28A8A">
          <path d="M300 140 c-8 -13 8 -21 13 -8 c5 -13 21 -5 13 8 c-6 10 -13 13 -13 13 c0 0 -7 -3 -13 -13z"/>
        </g>
      </svg>`
    ]
  };

  /* ------------------------------------------------------------------ *
   * 3. 인우의 원서 책장 — 14 books from PDF p.2
   * ------------------------------------------------------------------ */
  const BOOK_GROUPS = [
    { id: 'solo', label: '혼자 읽기', range: 'AR 1.3–2.7', emoji: '🌱' },
    { id: 'together', label: '함께 읽기', range: 'AR 2.3–3.5', emoji: '🤝' },
    { id: 'tutor', label: '튜터가 읽어주기', range: 'AR 2.9–4.1', emoji: '🎧' }
  ];

  const BOOKS = [
    {
      id: 'fly-guy', title: 'Fly Guy', author: 'Tedd Arnold', ar: 'AR 1.3–2.1', note: '', group: 'solo',
      emoji: '🪰', c1: '#FFE07A', c2: '#F5B73B',
      pitch: '큰 그림·짧은 문장·웃음. 영어 책에 대한 거부감을 지우는 첫 책.',
      qs: [
        { en: 'If you had a pet fly like Fly Guy, what would you do together?', ko: 'Fly Guy 같은 반려 파리가 있다면 함께 뭘 하고 싶어요?' },
        { en: 'Why does Buzz like Fly Guy?', ko: 'Buzz는 왜 Fly Guy를 좋아할까요?' }
      ]
    },
    {
      id: 'nate-the-great', title: 'Nate the Great', author: 'Marjorie Weinman Sharmat', ar: 'AR 2.0–3.2', note: '', group: 'solo',
      emoji: '🕵️', c1: '#8FD3E8', c2: '#2A8C82',
      pitch: '이미 좋아하는 탐정. 이미 해낸 책이라 자신감 회복에 가장 좋다.',
      qs: [
        { en: 'What clue would you look for first?', ko: '어떤 단서를 먼저 찾아볼래요?' },
        { en: 'If you were Nate, how would you solve the case?', ko: '네가 Nate라면 사건을 어떻게 해결할래요?' }
      ]
    },
    {
      id: 'friend-for-dragon', title: 'A Friend for Dragon', author: 'Dav Pilkey', ar: 'AR 2.7', note: '', group: 'solo',
      emoji: '🐲', c1: '#A8E6CF', c2: '#4FAE6B',
      pitch: '드래곤 친구 이야기. 짧은 문장과 큰 그림, Dav Pilkey 특유의 유머.',
      qs: [
        { en: 'Dragon made friends with an apple! If you were Dragon, what would you say to your new friend?', ko: 'Dragon은 사과와 친구가 됐어요! 네가 Dragon이라면 새 친구에게 뭐라고 말할래요?' }
      ]
    },
    {
      id: 'bad-guys', title: 'The Bad Guys', author: 'Aaron Blabey', ar: 'AR 2.0–2.9', note: '1권 2.4', group: 'solo',
      emoji: '😎', c1: '#FFB199', c2: '#F08A5D',
      pitch: "만화처럼 빠르게 읽히는 유머. '나쁜 동물들'이 착해지는 반전.",
      qs: [
        { en: 'Which Bad Guy is your favorite? Why?', ko: '가장 좋아하는 Bad Guy는 누구예요? 왜요?' },
        { en: 'Are they really bad? What makes you think so?', ko: '걔네는 정말 나쁠까요? 왜 그렇게 생각해요?' }
      ]
    },
    {
      id: 'mercy-watson', title: 'Mercy Watson', author: 'Kate DiCamillo', ar: 'AR 2.6–3.2', note: '', group: 'together',
      emoji: '🐷', c1: '#FFC2D1', c2: '#F27C9B',
      pitch: '이미 읽은 유머 시리즈. 챕터북 첫 완독으로 딱 좋다.',
      qs: [
        { en: 'What do you think Mercy will do next?', ko: 'Mercy는 다음에 뭘 할까요?' },
        { en: 'Why is toast so important to Mercy?', ko: 'Mercy에게 토스트는 왜 그렇게 중요할까요?' }
      ]
    },
    {
      id: 'press-start', title: 'Press Start! #1', author: 'Thomas Flintham', ar: 'AR 2.3–3.0', note: '1권 2.9', group: 'together',
      emoji: '🎮', c1: '#B7C4FF', c2: '#5B6FA8',
      pitch: "'Game Over, Super Rabbit Boy!' — 게임 속 세계로 들어가는 모험. 포켓몬을 좋아하면 폭 빠진다.",
      qs: [
        { en: 'If you were trapped in a video game, what power would you choose?', ko: '비디오 게임 속에 갇힌다면 무슨 능력을 고를래요?' },
        { en: 'How did Super Rabbit Boy beat the boss?', ko: 'Super Rabbit Boy는 보스를 어떻게 이겼나요?' }
      ]
    },
    {
      id: 'magic-tree-house', title: 'Magic Tree House', author: 'Mary Pope Osborne', ar: 'AR 2.6–3.5', note: '1권 2.6', group: 'together',
      emoji: '🌳', c1: '#C8E6A0', c2: '#6BA84F',
      pitch: '모험 + 역사. 공룡·기사·피라미드로 상상력이 뻗는다.',
      qs: [
        { en: 'Where would you go if the tree house took you anywhere?', ko: '나무집이 어디든 데려다준다면 어디로 가고 싶어요?' },
        { en: 'Would you rather meet a dinosaur or a knight?', ko: '공룡을 만나고 싶어요, 기사를 만나고 싶어요?' }
      ]
    },
    {
      id: 'dog-man', title: 'Dog Man', author: 'Dav Pilkey', ar: 'AR 2.3–2.6', note: '', group: 'together',
      emoji: '🐕', c1: '#FFE08A', c2: '#E8A33D',
      pitch: '만화 형식의 웃음 폭탄. 그림을 보고 상황을 설명하기 좋다.',
      qs: [
        { en: "What's the funniest part? Can you tell me in your own words?", ko: '가장 웃긴 장면은 뭐예요? 네 말로 들려줄래요?' }
      ]
    },
    {
      id: 'dragon-masters', title: 'Dragon Masters', author: 'Tracey West', ar: 'AR 3.1–3.4', note: '1권 3.1', group: 'tutor',
      emoji: '🐉', c1: '#9FD8CB', c2: '#1F5C4B',
      pitch: '드래곤을 그리는 아이에게 1순위. 드래곤과 주인공의 모험.',
      qs: [
        { en: 'Which dragon would you want as your partner? Why?', ko: '어떤 드래곤을 파트너로 삼고 싶어요? 왜요?' },
        { en: 'What special power do you think Worm has?', ko: 'Worm은 무슨 특별한 능력이 있을까요?' }
      ]
    },
    {
      id: 'notebook-of-doom', title: 'The Notebook of Doom', author: 'Troy Cummings', ar: 'AR 3.2–3.6', note: '', group: 'tutor',
      emoji: '📓', c1: '#B0B7C3', c2: '#4B5568',
      pitch: '몬스터를 기록하는 노트. 그림 많고 스릴 넘치는 추리.',
      qs: [
        { en: 'If you had a monster notebook, what would you write first?', ko: '몬스터 노트가 있다면 가장 먼저 뭘 적을래요?' }
      ]
    },
    {
      id: 'eerie-elementary', title: 'Eerie Elementary', author: 'Jack Chabert', ar: 'AR 3.3–3.6', note: '', group: 'tutor',
      emoji: '🏫', c1: '#D3B8FF', c2: '#7B5CC9',
      pitch: '살아 움직이는 학교. 짧은 문장으로 스릴 있는 장면이 이어진다.',
      qs: [
        { en: 'What would you do if your school came alive?', ko: '학교가 살아 움직인다면 어떻게 할래요?' }
      ]
    },
    {
      id: 'hilde-cracks', title: 'Hilde Cracks the Case', author: 'Hilde Lysiak', ar: 'AR 3.2–3.6', note: '1권 3.4', group: 'tutor',
      emoji: '🗞️', c1: '#FFE0A3', c2: '#D99B2B',
      pitch: '초등학생 기자가 실제 사건을 취재하는 실화 기반 추리.',
      qs: [
        { en: 'What question would you ask to solve the case?', ko: '사건을 해결하려면 어떤 질문을 하고 싶어요?' }
      ]
    },
    {
      id: 'ricky-ricotta', title: "Ricky Ricotta's Mighty Robot", author: 'Dav Pilkey', ar: 'AR 2.9–4.1', note: '', group: 'tutor',
      emoji: '🤖', c1: '#A9E4EF', c2: '#2A8C82',
      pitch: '로봇 친구와 히어로 모험. 그림이 많아 빠르게 읽힌다.',
      qs: [
        { en: 'If you had a giant robot friend, what would you play together?', ko: '거대한 로봇 친구가 있다면 함께 뭘 하며 놀래요?' }
      ]
    },
    {
      id: 'last-firehawk', title: 'The Last Firehawk', author: 'Katrina Charman', ar: 'AR 3.1–3.7', note: '', group: 'tutor',
      emoji: '🔥', c1: '#FFC08A', c2: '#E4572E',
      pitch: '판타지 모험. 3개월차 도전용.',
      qs: [
        { en: 'If you had a magical friend like Skydancer, where would you fly?', ko: 'Skydancer 같은 마법 친구가 있다면 어디로 날아갈래요?' }
      ]
    }
  ];

  /* ------------------------------------------------------------------ *
   * 4. 역할극 & 질문 게임 (Talk & Play)
   * ------------------------------------------------------------------ */
  const TALK = {
    roles: [
      { id: 'detective', emoji: '🕵️', name: 'Detective', line: 'I am a detective!', ko: '탐정이에요!' },
      { id: 'rider', emoji: '🐉', name: 'Dragon Rider', line: 'I ride a dragon!', ko: '드래곤 기수예요!' },
      { id: 'robot', emoji: '🤖', name: 'Secret Robot', line: 'Beep boop! I am a robot!', ko: '비밀 로봇이에요!' },
      { id: 'villain', emoji: '😈', name: 'Funny Villain', line: 'Mwahaha! I am the funny villain!', ko: '웃긴 악당이에요!' }
    ],
    situations: [
      { emoji: '🍞', name: 'The toast is missing!', ko: '토스트가 사라졌어요!' },
      { emoji: '🤧', name: 'The dragon has a cold', ko: '드래곤이 감기에 걸렸어요' },
      { emoji: '🚀', name: 'A spaceship lands in the park', ko: '우주선이 공원에 착륙했어요' },
      { emoji: '🍱', name: 'The school lunch is a mystery', ko: '학교 급식이 수수께끼예요' },
      { emoji: '⛄', name: 'The snowman comes alive', ko: '눈사람이 살아났어요' },
      { emoji: '🛒', name: 'Lost in the supermarket', ko: '슈퍼마켓에서 길을 잃었어요' }
    ],
    starters: [
      { id: 'iam', text: 'I am ...', ko: '나는 …예요' },
      { id: 'think', text: 'I think ...', ko: '내 생각에는 …' },
      { id: 'lets', text: "Let's ...!", ko: '…하자!' },
      { id: 'watch', text: 'Watch out, ...!', ko: '조심해, …!' },
      { id: 'why', text: 'Why did you ...?', ko: '왜 …했어요?' }
    ],
    praises: [
      { en: 'Wow! You spoke like a real storyteller!', ko: '진짜 이야기꾼처럼 말했어요!' },
      { en: 'Great job! Your English voice is getting stronger!', ko: '멋져요! 영어 목소리가 점점 커지고 있어요!' },
      { en: 'You were brave and creative. High five!', ko: '용감하고 창의적이었어요. 하이파이브!' },
      { en: 'I love how you used your own words!', ko: '네 말로 표현한 게 정말 좋아요!' }
    ],
    questionWords: [
      {
        id: 'why', label: 'Why', emoji: '🤔', ko: '왜?',
        qs: [
          { en: 'Why do you think dragons love treasure?', ko: '드래곤은 왜 보물을 좋아할까요?' },
          { en: 'Why does toast taste better with jam?', ko: '토스트는 왜 잼을 바르면 더 맛있을까요?' },
          { en: 'Why is the sky blue?', ko: '하늘은 왜 파랗죠?' },
          { en: 'Why do you think the Bad Guys are not so bad?', ko: '나쁜 녀석들은 왜 사실 안 나쁠까요?' }
        ]
      },
      {
        id: 'what', label: 'What', emoji: '💭', ko: '무엇?',
        qs: [
          { en: 'What would you do with a robot friend?', ko: '로봇 친구가 있다면 뭘 하고 싶어요?' },
          { en: 'What is the funniest thing you saw today?', ko: '오늘 본 것 중 가장 웃긴 건 뭐예요?' },
          { en: 'What superpower would you choose?', ko: '어떤 초능력을 고를래요?' },
          { en: 'What do dragons eat for breakfast?', ko: '드래곤은 아침으로 뭘 먹을까요?' }
        ]
      },
      {
        id: 'where', label: 'Where', emoji: '🗺️', ko: '어디?',
        qs: [
          { en: 'Where would you go if you had a dragon?', ko: '드래곤이 있다면 어디로 가고 싶어요?' },
          { en: 'Where do lost socks go?', ko: '잃어버린 양말은 어디로 갈까요?' },
          { en: 'Where would you hide a treasure?', ko: '보물을 어디에 숨기고 싶어요?' },
          { en: 'Where does the moon sleep?', ko: '달은 어디에서 잠을 잘까요?' }
        ]
      },
      {
        id: 'ifyou', label: 'If you were...', emoji: '✨', ko: '만약 ~라면?',
        qs: [
          { en: 'If you were a detective, what would you ask the squirrel?', ko: '탐정이라면 다람쥐에게 뭘 물어볼래요?' },
          { en: 'If you were a dragon, where would you fly?', ko: '드래곤이라면 어디로 날아갈래요?' },
          { en: 'If you were a teacher, what would you teach?', ko: '선생님이라면 뭘 가르칠래요?' },
          { en: 'If you were a superhero, what would your name be?', ko: '슈퍼히어로라면 이름이 뭐예요?' }
        ]
      }
    ]
  };

  /* ------------------------------------------------------------------ *
   * 5. 30분 수업 루틴 (PDF p.2 + p.3)
   * ------------------------------------------------------------------ */
  const ROUTINE = {
    acts: [
      {
        id: 'warm', emoji: '☀️', range: '0–5분', start: 0, end: 5, mins: 5, title: 'Warm-up', ko: '가벼운 인사 + 관심사 스몰토크.',
        lines: ['"What\'s your favorite dragon?"', '포켓몬 · 어제 있었던 일 · 오늘 책은 인우가 고른다.']
      },
      {
        id: 'read', emoji: '📖', range: '5–18분', start: 5, end: 18, mins: 13, title: 'Read Together', ko: '튜터 1쪽 ↔ 인우 1쪽 번갈아 읽기. 그림 멈추고 다음 일 예측하기.',
        lines: ['질문은 1–2개만, 대신 깊게.', '"What do you think will happen next?"']
      },
      {
        id: 'talk', emoji: '🎭', range: '18–26분', start: 18, end: 26, mins: 8, title: 'Talk & Play', ko: '탐정 놀이 · 역할극 · 그림 묘사. "너라면 어떻게 할래?"',
        lines: ['인우가 직접 질문을 만들면 더 좋다.', '"Why do you think...?" · "What would you do?"']
      },
      {
        id: 'wrap', emoji: '🎁', range: '26–30분', start: 26, end: 30, mins: 4, title: 'Wrap-up', ko: '구체적으로 칭찬 3가지. 오늘 나온 표현 1개를 아이 입으로 다시 말하기.',
        lines: ['다음 책 예고. 숙제 없음.']
      }
    ],
    promise: '말하기 비율 목표 인우 50–70% · 기다리기 질문 후 5초 · 교정은 오직 recasting으로만 · 숙제 0 · 시험 0 · 빨간펜 0',
    waitPhrases: [
      '"Take your time. I can wait."',
      '"Do you want to talk about dragons or Pokémon?"',
      '"Let\'s look at the picture. What do you see?"',
      '"You can say just one word. I\'ll help you make a sentence."'
    ],
    stickers: [
      { id: 'suddenly', emoji: '🌟', en: "You said 'suddenly'!", ko: '갑자기 \'suddenly\'라는 멋진 단어를 썼어요!' },
      { id: 'why', emoji: '❓', en: 'You asked a great Why question!', ko: '멋진 Why 질문을 했어요!' },
      { id: 'ownwords', emoji: '📚', en: 'You told the story in your own words!', ko: '이야기를 자기 말로 다시 들려줬어요!' }
    ]
  };

  /* ------------------------------------------------------------------ *
   * 6. 부모·튜터 가이드 (PDF p.3 + p.4)
   * ------------------------------------------------------------------ */
  const INTRO_MESSAGE = `"Hi! I'm Inwoo's mom. Before our first lesson, please read this brief about Inwoo. He is a bright 8-year-old boy who loves dragons, Pokémon, and mysteries. He became tired of English after spelling tests and heavy grammar correction, so I want lessons with NO homework, NO tests, and NO harsh correction. Please let him talk at least 50% of the lesson, recast his sentences naturally, and read a book he likes together. Thank you so much!"`;

  const TUTOR_BRIEF = `Please read this before our first lesson.

INWOO'S PROFILE
• Name / Age: Choi Inwoo (Inwoo) · 8 years old (born 2019) · Korean; Korean is spoken at home.
• English background: English kindergarten + a reading/writing academy (2+ years). He understands stories and expresses ideas well, but he lost confidence after spelling tests (0/8) and heavy red-pen correction. Please help him enjoy English again first.
• Reading level (Star Reading, Nov 11, 2026): GE 2.1 (US grade 2, month 1) · IRL 1.2 (reads independently around grade 1 level; needs support for higher text) · ORF 48 WPM · Vocabulary 76/100. Strongest area: comprehension (63/100). Lower: story structure & author's craft (53/100) — please build this through talk, not worksheets.
• What he loves: dragons (he draws them and names them, e.g. "1000 LV"), Pokémon, mysteries/detectives, funny stories, adventures, drawing.
• Our one goal: Speak comfortably and without hesitation with English speakers. Confidence first, accuracy later.

DO's
✓ Smile and praise effort specifically ("You said 'suddenly' — great word!").
✓ Wait 5+ seconds after a question. Let him think.
✓ Recast, don't correct. Repeat his idea in a natural sentence, then continue.
✓ Ask open questions: "Why do you think…?" "What would you do…?" "Tell me about…"
✓ Give two choices when he is stuck: "Do you want to talk about dragons or Pokémon?"
✓ Let him choose the book or topic. Take turns reading: you read one page, he reads one page (or you read all and he describes the pictures).
✓ Use screen share to show book pages; point to pictures and ask what is happening.
✓ Aim for 50%+ student talk time (70% is ideal). End with 3 specific praises.

DON'Ts
× NO spelling tests, NO vocabulary quizzes, NO scores or grades.
× NO harsh grammar correction. Do not interrupt him to fix a mistake. No red pen, no "wrong."
× NO homework: no worksheets, no writing tasks, no "prepare this for next time."
× Do not force him to read every sentence aloud or finish the book.
× If he says "I don't know," wait, then give choices or a one-word option.
× Do not use baby talk. Speak naturally, a little slower, with gestures and pictures.
× Do not compare him to other students or mention his old academy or test scores.
× Do not ask him to repeat a corrected sentence again and again.

RECASTING — say it back in a natural sentence
• He says: "He go to the library." → You: "Oh, he went to the library! Then what happened?"
• He says: "Yesterday I eat pizza." → You: "Nice! Yesterday you ate pizza. Was it good?"
• He says: "That is a dog yellow." → You: "Yes, the yellow dog! What is the dog doing?"

30-MINUTE SESSION FLOW
0–5 min · Warm-up Greetings + small talk about his interests ("What's your favorite dragon?", Pokémon, his day). Let him pick today's book.
5–15 min · Read together Take turns reading one page each. Pause for predictions and "why" questions. Talk about the story, not the words.
15–25 min · Talk & play Role-play a character, detective game, describe a picture, "What would you do?" Let him ask you questions too.
25–30 min · Wrap-up 3 specific praises, one sentence he said well repeated back, preview the next book. No homework.

IF HE FREEZES
"Take your time. I can wait." · "Do you want to talk about dragons or Pokémon?" · "Let's look at the picture. What do you see?" · "You can say just one word. I'll help you make a sentence."

GOOD BOOKS TO START
Fly Guy (AR 1.3–2.1) · Nate the Great (2.0–3.2) · The Bad Guys (2.0–2.9) · Press Start! (2.3–3.0) · Mercy Watson (2.6–3.2) · Dragon Masters (3.1–3.4, read-aloud)

MESSAGE TO COPY → 튜터에게 함께 보낼 한 줄
${INTRO_MESSAGE}`;

  const AUDIOBOOK_ROUTINE = {
    steps: [
      '아이가 오늘 읽을 책 1권 고르기 (AR 1.5–2.8, 좋아하는 캐릭터 우선)',
      '오디오 먼저 1–2분 듣기 (그림만 보며)',
      '한 페이지씩 따라 읽기 — 틀려도 넘어간다',
      '질문 1개: "What was the funniest part?" / "What happens next?"',
      '칭찬 1문장: "You read \'suddenly\' so clearly!"'
    ],
    rules: ['10분 타이머 · 퀴즈 · 점수 없음', '하루 빠뜨려도 다음 날 그냥 다시'],
    apps: '참고 앱: Epic!(에픽) — 4만 권 이상 eBook·오디오북·Read-to-Me, AR·Lexile 검색, 프로필 4개, 7일 무료체험. 한국 앱스토어 월 12,500–17,000원 / 연 99,000–115,000원(2026.10 기준). 리딩게이트(Reading Gate) — 6,000여 eBook·Movie Book·pBook, Pre K–6C 22단계, 7일 무료체험. 1개월 25,000–36,000원, 12개월 199,000원(할인 예시)~240,000원(2026.11 기준). 읽은 책마다 따라오는 확인 문제는 설정에서 \'하지 않기\'로 꺼 둘 수 있어요(선택).'
  };

  const PLATFORMS = [
    {
      id: 'cambly', name: '캠블리 키즈', en: 'Cambly Kids', stars: 5, badge: '추천 1순위', badgeTone: 'gold', recommend: true,
      specs: [
        { k: '수업', v: '4–15세 · 30분 1:1 · 주 2/3/5/7회' },
        { k: '튜터', v: '100% 원어민 (미국·영국·캐나다·호주 등) · kidSAFE 아동 개인정보 인증 · 30분 체험 1,000원(1회)' },
        { k: '월 비용', v: '월 결제 약 30,225원/회 → 주 2회 ≈ 24.2만 · 주 3회 ≈ 36.3만 | 3개월 25,110원/회 → 주 2회 ≈ 20.1만 · 주 3회 ≈ 30.1만 | 연 결제 18,085원/회 → 주 2회 ≈ 14.5만 · 주 3회 ≈ 21.7만' },
        { k: '커리큘럼', v: 'CEFR A1–C1 슬라이드 + MPC 설명 30% · 학생 말하기 70%. 화상룸 화면공유 가능, 튜터와 상의해 아이가 가진 원서로 수업 가능(학부모 체험 자료·자유대화 허용 — Cambly Kids 교사 안내). 자유대화 비중은 튜터 재량 → 체험 때 확인.' }
      ],
      fit: '숙제·시험 없음. 원서 함께 읽기·자유대화. 30분 원어민 1:1.'
    },
    {
      id: 'novakid', name: '노바키드', en: 'Novakid', stars: 3, badge: '차선', badgeTone: 'teal',
      specs: [
        { k: '수업', v: '4–15세 · 25분 1:1 (+45분 그룹) · 주 2–3회 권장' },
        { k: '튜터', v: '일반 = 비원어민(필리핀 등), 프리미엄 = 원어민(미·캐·영·남아공 등)' },
        { k: '월 비용', v: '공식 페이지 월 213,600원부터(플랜별 상이) · 프리미엄 주 2회 28,000원/회(1개월) → 월 ≈ 22.4만, 3개월 27,000원/회 → 월 ≈ 21.6만 · 주 3회 26,000원/회 → 월 ≈ 31.2만, 3개월 24,500원/회 → 월 ≈ 29.4만. 할인가 기준 · 정가·시즌 변동' },
        { k: '커리큘럼', v: 'CEFR Pre-A1–B1 게임형 자체 교재 + 화상 코스 Time2Talk(A1–B1, 레벨 8단계). 25분 게임형으로 친화적. 원어민은 프리미엄 요금. 게임형 숙제·피드백·녹화 제공(원치 않으면 요청 필요). 외부 원서 화면공유 여부는 미확인.' }
      ],
      fit: '25분 게임형으로 친화적. 원어민은 프리미엄 요금. 자체 교재 중심.'
    },
    {
      id: 'ringle', name: '링글 틴즈', en: 'Ringle Teens', stars: 2, badge: '지금은 보류', badgeTone: 'coral',
      specs: [
        { k: '수업', v: '만 7세–고등 · 20분/40분 1:1 · 영미권 Top 20–30 대학 출신 튜터 · 20분 무료 레벨테스트 1회. 안내상 주 대상 초등 고학년–중학생, Lexile 600–1000' },
        { k: '월 비용', v: '2026.12 겨울 모집가 20분 24회 95만원(회당 ≒39,583원) → 주 2회 ≈ 31.7만 · 주 3회 ≈ 47.5만 | 40분 20회 95만원(회당 32,500원) → 주 2회 ≈ 26.0만 | 48회 156만원(회당 32,500원) → 주 2회 ≈ 23.0만 | 72회 207.2만원(회당 ≈28,778원) → 주 2회 ≈ 23.0만 | 40분 24회 135만원(회당 56,250원)' },
        { k: '커리큘럼', v: '교재에 맞춘 1:1 토론 → 라이팅·숙제 첨삭·AI 리포트. "내 교재로 수업?"으로 원서도 가능하나 숙제 필수(공식 FAQ 2026.11.26). 라이팅 숙제·실시간 첨삭이 기본 구조.' }
      ],
      fit: '실력은 충분하나 초등 고학년 대상 설계 + 숙제·첨삭 구조 → 지금은 부담.'
    },
    {
      id: 'ebspeak', name: 'EBSpeak 주니어', en: 'EBSpeak Junior', stars: 3, badge: '짧게 시작', badgeTone: 'teal',
      specs: [
        { k: '수업', v: '초등 · 15분/20분 · 주 2/3/5회 · 원어민 과정 / 영어사용권 강사 과정 선택 · 고정 담당 선생님 · 10분 무료수업' },
        { k: '월 비용', v: '15분 주 2회 135,000원 · 주 3회 202,500원 | 20분 주 2회 180,000원 · 주 3회 270,000원 (2026.10 공식 페이지 표시가)' },
        { k: '커리큘럼', v: 'EFL Phonics · Smart English · HAND in HAND · Reading Bike/Kite/Jet 등 코스북 + 월 정기 테스트 · 데일리 리포트. 자체 교재 중심, 외부 원서 화면공유 여부는 미확인.' }
      ],
      fit: '15분이라 집중력에 좋다. 다만 교재·테스트 중심이라 "숙제 0·시험 0"과는 덜 맞음.'
    }
  ];

  const RECOMMEND_REASONS = [
    '① 인우의 조건을 가장 그대로 맞춘다 — 숙제 없음 · 단어 암기 없음 · 원어민 1:1 30분.',
    '② 원서를 수업에 들고 갈 수 있다 — 화상룸 화면공유. 첫 수업 전에 3쪽 Tutor Brief를 튜터에게 보내면 원칙을 맞춘다.',
    '③ 시간 선택의 자유 — 첫 2–3주 여러 튜터를 만나 "인우가 웃는 선생님"을 고른다.'
  ];

  const FIRST_LESSON_CHECKLIST = [
    'Tutor Brief(3쪽)를 복사해 첫 수업 전에 튜터에게 전송',
    '원서 PDF 또는 전자책 준비(화면공유용)',
    '마이크·헤드폰·카메라 테스트(수업 10분 전)',
    '첫 2번은 옆에서 조용히 함께, 대답은 가로채지 않기',
    '수업 후 질문은 하나만: "다음에 이 선생님이랑 하고 싶어?"',
    '점수·단어 암기·숙제는 집에 들어오지 않기'
  ];

  const PAYMENT_TIPS = '결제 팁: 30분 1,000원 → 1개월 또는 3개월 결제로 시작, 1년 결제는 아이가 3개월 즐겁게 마친 뒤에. 차선책: 30분이 길면 EBSpeak 주니어 15분(원어민, 월 13.5만원~), 게임형을 좋아하면 노바키드 프리미엄 25분.';

  /* ------------------------------------------------------------------ *
   * 7. 드래곤 진화 단계 & 수집 배지 (게임 요소 — 모두 칭찬·발견으로만 획득!)
   * ------------------------------------------------------------------ */
  const EVO = [
    { id: 'egg', at: 0, name: 'Egg', ko: '알', emoji: '🥚', nextId: 'baby', nextAt: 200 },
    { id: 'baby', at: 200, name: 'Baby Dragon', ko: '아기 드래곤', emoji: '🐣', nextId: 'sky', nextAt: 600 },
    { id: 'sky', at: 600, name: 'Sky Rider', ko: '스카이 라이더', emoji: '🐉', nextId: 'lv1000', nextAt: 1000 },
    { id: 'lv1000', at: 1000, name: 'Dragon LV 1000!', ko: '드래곤 마스터', emoji: '👑', nextId: null, nextAt: null }
  ];

  const BADGES = [
    {
      id: 'dragon-friend', name: 'Dragon Friend', ko: '첫 대답으로 드래곤과 친구가 됐어요!', how: '드래곤 어드벤처에서 첫 대답을 말해보세요',
      svg: `<svg viewBox="0 0 96 96" role="img" aria-label="Dragon Friend 배지">
        <path d="M26 6 l20 18 -10 18 -20 -22z" fill="#1F5C4B"/>
        <path d="M70 6 l-20 18 10 18 20 -22z" fill="#1F5C4B"/>
        <circle cx="48" cy="56" r="34" fill="#2A8C82" stroke="#FFFFFF" stroke-width="4"/>
        <circle cx="48" cy="56" r="27" fill="#3FB5A6"/>
        <path d="M34 46 q-2 -13 9 -15 q1 9 7 13z" fill="#F5B73B"/>
        <path d="M62 46 q2 -13 -9 -15 q-1 9 -7 13z" fill="#F5B73B"/>
        <circle cx="48" cy="58" r="18" fill="#3FB5A6"/>
        <circle cx="41" cy="55" r="4.8" fill="#FFFDF2"/><circle cx="55" cy="55" r="4.8" fill="#FFFDF2"/>
        <circle cx="42" cy="56" r="2.5" fill="#1F3A33"/><circle cx="56" cy="56" r="2.5" fill="#1F3A33"/>
        <path d="M42 65 q6 6 12 0" fill="none" stroke="#1F3A33" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'clue-finder', name: 'Clue Finder', ko: '토스트 미스터리에서 멋진 단서를 찾았어요!', how: '사라진 토스트 이야기에서 대답을 말해보세요',
      svg: `<svg viewBox="0 0 96 96" role="img" aria-label="Clue Finder 배지">
        <path d="M26 6 l20 18 -10 18 -20 -22z" fill="#2F6E9E"/>
        <path d="M70 6 l-20 18 10 18 20 -22z" fill="#2F6E9E"/>
        <circle cx="48" cy="56" r="34" fill="#4F9FD0" stroke="#FFFFFF" stroke-width="4"/>
        <circle cx="48" cy="56" r="27" fill="#6DB7E2"/>
        <circle cx="43" cy="52" r="13" fill="#DFF5FF" stroke="#1F5C4B" stroke-width="5"/>
        <line x1="53" y1="62" x2="66" y2="75" stroke="#1F5C4B" stroke-width="7" stroke-linecap="round"/>
        <ellipse cx="61" cy="43" rx="3.6" ry="5" fill="#1F5C4B" opacity=".55" transform="rotate(24 61 43)"/>
        <ellipse cx="68" cy="35" rx="3" ry="4.2" fill="#1F5C4B" opacity=".4" transform="rotate(24 68 35)"/>
      </svg>`
    },
    {
      id: 'why-master', name: 'Why Master', ko: '인우가 직접 멋진 질문을 만들었어요!', how: '질문 만들기에서 질문 성공!을 눌러보세요',
      svg: `<svg viewBox="0 0 96 96" role="img" aria-label="Why Master 배지">
        <path d="M26 6 l20 18 -10 18 -20 -22z" fill="#D9962B"/>
        <path d="M70 6 l-20 18 10 18 20 -22z" fill="#D9962B"/>
        <circle cx="48" cy="56" r="34" fill="#F5B73B" stroke="#FFFFFF" stroke-width="4"/>
        <path d="M29 39 h38 a8 8 0 0 1 8 8 v14 a8 8 0 0 1 -8 8 h-17 l-11 11 v-11 h-10 a8 8 0 0 1 -8 -8 v-14 a8 8 0 0 1 8 -8z" fill="#FFFDF2"/>
        <text x="48" y="62" text-anchor="middle" font-family="Pretendard, Arial, sans-serif" font-size="26" font-weight="900" fill="#1F5C4B">?</text>
      </svg>`
    },
    {
      id: 'voice-hero', name: 'Voice Hero', ko: '내 목소리로 영어를 말하고 녹음했어요!', how: '드래곤 어드벤처에서 내 목소리로 말하고 녹음해보세요',
      svg: `<svg viewBox="0 0 96 96" role="img" aria-label="Voice Hero 배지">
        <path d="M26 6 l20 18 -10 18 -20 -22z" fill="#C05A30"/>
        <path d="M70 6 l-20 18 10 18 20 -22z" fill="#C05A30"/>
        <circle cx="48" cy="56" r="34" fill="#F08A5D" stroke="#FFFFFF" stroke-width="4"/>
        <circle cx="48" cy="56" r="27" fill="#F5A377"/>
        <rect x="40" y="34" width="16" height="26" rx="8" fill="#FFFDF2"/>
        <path d="M34 54 a14 14 0 0 0 28 0" fill="none" stroke="#FFFDF2" stroke-width="5" stroke-linecap="round"/>
        <line x1="48" y1="68" x2="48" y2="78" stroke="#FFFDF2" stroke-width="5" stroke-linecap="round"/>
        <line x1="39" y1="78" x2="57" y2="78" stroke="#FFFDF2" stroke-width="5" stroke-linecap="round"/>
        <path d="M64 42 q7 8 0 16" fill="none" stroke="#FFE9A8" stroke-width="4" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'story-teller', name: 'Story Teller', ko: '한 이야기를 완주하고 자기 말로 들려줬어요!', how: '한 이야기의 4장면을 모두 완성해보세요',
      svg: `<svg viewBox="0 0 96 96" role="img" aria-label="Story Teller 배지">
        <path d="M26 6 l20 18 -10 18 -20 -22z" fill="#4E3596"/>
        <path d="M70 6 l-20 18 10 18 20 -22z" fill="#4E3596"/>
        <circle cx="48" cy="56" r="34" fill="#7B5CC9" stroke="#FFFFFF" stroke-width="4"/>
        <circle cx="48" cy="56" r="27" fill="#9077D8"/>
        <path d="M27 46 q11 -5 21 2 q10 -7 21 -2 v25 q-11 -5 -21 2 q-10 -7 -21 -2z" fill="#FFFDF2"/>
        <line x1="48" y1="48" x2="48" y2="73" stroke="#B9A6F0" stroke-width="3"/>
        <path d="M27 48 q11 -4 20 2 M69 48 q-11 -4 -20 2" fill="none" stroke="#CFC2F2" stroke-width="2" stroke-linecap="round"/>
        <path d="M48 26 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" fill="#FFE08A"/>
      </svg>`
    },
    {
      id: 'book-picker', name: 'Book Picker', ko: '읽고 싶은 책을 스스로 골랐어요!', how: '책장에서 마음에 드는 책에 ⭐ 내가 골랐어!를 눌러보세요',
      svg: `<svg viewBox="0 0 96 96" role="img" aria-label="Book Picker 배지">
        <path d="M26 6 l20 18 -10 18 -20 -22z" fill="#B23D63"/>
        <path d="M70 6 l-20 18 10 18 20 -22z" fill="#B23D63"/>
        <circle cx="48" cy="56" r="34" fill="#E86A8E" stroke="#FFFFFF" stroke-width="4"/>
        <circle cx="48" cy="56" r="27" fill="#F085A3"/>
        <rect x="30" y="38" width="36" height="40" rx="5" fill="#FFFDF2"/>
        <rect x="30" y="38" width="10" height="40" rx="3" fill="#F7B8CB"/>
        <path d="M52 38 h12 v17 l-6 -5.5 -6 5.5z" fill="#F5B73B"/>
      </svg>`
    },
    {
      id: 'role-play-star', name: 'Role-Play Star', ko: '역할극 미션에서 멋지게 말했어요!', how: '역할극 카드를 뽑고 “말해봤어요!”를 눌러보세요',
      svg: `<svg viewBox="0 0 96 96" role="img" aria-label="Role-Play Star 배지">
        <path d="M26 6 l20 18 -10 18 -20 -22z" fill="#B26A14"/>
        <path d="M70 6 l-20 18 10 18 20 -22z" fill="#B26A14"/>
        <circle cx="48" cy="56" r="34" fill="#E8962A" stroke="#FFFFFF" stroke-width="4"/>
        <circle cx="48" cy="56" r="27" fill="#F2AA4C"/>
        <path d="M48 32 l6 12 13 2 -9.5 9 2.2 13 -11.7 -6.2 -11.7 6.2 2.2 -13 -9.5 -9 13 -2z" fill="#FFFDF2"/>
        <circle cx="43" cy="54" r="2" fill="#E8962A"/><circle cx="53" cy="54" r="2" fill="#E8962A"/>
        <path d="M43 61 q5 5 10 0" fill="none" stroke="#E8962A" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'lv-1000-legend', name: 'LV 1000 Legend', ko: 'Dragon LV 1000! 전설의 드래곤 마스터!', how: 'Dragon LV 1000을 달성해보세요',
      svg: `<svg viewBox="0 0 96 96" role="img" aria-label="LV 1000 Legend 배지">
        <path d="M26 6 l20 18 -10 18 -20 -22z" fill="#A3691A"/>
        <path d="M70 6 l-20 18 10 18 20 -22z" fill="#A3691A"/>
        <circle cx="48" cy="56" r="34" fill="#F5B73B" stroke="#FFFFFF" stroke-width="4"/>
        <circle cx="48" cy="56" r="27" fill="#FFD35C"/>
        <path d="M32 46 l6 -14 10 9 10 -9 6 14z" fill="#FFF0C2" stroke="#D9962B" stroke-width="2"/>
        <circle cx="48" cy="60" r="16" fill="#FFD35C" stroke="#D9962B" stroke-width="2.5"/>
        <circle cx="42" cy="58" r="2.5" fill="#1F3A33"/><circle cx="54" cy="58" r="2.5" fill="#1F3A33"/>
        <path d="M42 65 q6 6 12 0" fill="none" stroke="#1F3A33" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    }
  ];

  return {
    STORIES, ART, BOOK_GROUPS, BOOKS, TALK, ROUTINE,
    INTRO_MESSAGE, TUTOR_BRIEF, AUDIOBOOK_ROUTINE, PLATFORMS,
    RECOMMEND_REASONS, FIRST_LESSON_CHECKLIST, PAYMENT_TIPS,
    EVO, BADGES
  };
})();
