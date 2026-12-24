const HANDLE = 'noisyb0y1';
// posts that open the site. Add a new link on its own line. Every post by HANDLE passes too
const POSTS = [
  'https://x.com/0xEronn/status/2136219076443635811',
  'https://x.com/amin_postik/status/2136205903590510847',
];

// id: [name, plan, monthly price in USD, free swap, link, what you lose, do this first, keep paying if]
const BILLS = {
canva:['Canva','Pro',18,'Canva Free','https://www.canva.com','Premium templates, one click background removal','Download designs that use premium pictures','you post for a brand every day'],
photoshop:['Photoshop','Single app',22.99,'Photopea','https://www.photopea.com','A calm screen. It runs in the browser and shows ads','Save your files as PSD, Photopea opens them','you retouch or print for clients'],
premiere:['Premiere Pro','Single app',22.99,'DaVinci Resolve','https://www.blackmagicdesign.com/products/davinciresolve','Export stops at 4K and 60 frames. Needs a decent computer','Finish open projects before you move','your team shares Premiere projects'],
acrobat:['Acrobat','Pro',19.99,'PDF24 Tools','https://tools.pdf24.org','Smooth editing of text inside a PDF','Nothing to move, your PDFs stay yours','you edit contracts inside PDFs weekly'],
grammarly:['Grammarly','Pro',30,'Grammarly Free and any AI chat','https://www.grammarly.com','Full rewrites right where you type','Save the "fix my text" task below','you write in English all day for work'],
office:['Microsoft 365','Personal',9.99,'LibreOffice','https://www.libreoffice.org','1 TB of storage. Complex files can shift a little','Copy your files out of OneDrive','you swap heavy Excel files with others'],
dropbox:['Dropbox','Plus',11.99,'Google Drive','https://drive.google.com','2 TB becomes 15 GB. New accounts get 5 GB until you add a phone number','Move old video to a hard drive','you really have more than 15 GB'],
zoom:['Zoom','Pro',16.99,'Google Meet','https://meet.google.com','Calls of three or more people end at 60 minutes','Send people the new link','you run long group calls'],
quickbooks:['QuickBooks','Simple Start',38,'Wave Starter','https://www.waveapps.com','Automatic bank import. Made for the US and Canada','Export your year and ask your accountant','you have staff, stock or an accountant inside it'],
docusign:['Docusign','Personal',15,'Documenso Free','https://documenso.com','Volume. The limit is 5 documents a month','Download every signed file','you send more than 5 a month'],
calendly:['Calendly','Standard',12,'Cal.com Free','https://cal.com','Your old booking link','Change the link on your site and profiles','a whole team books through it'],
notion:['Notion','Plus',12,'Notion Free','https://www.notion.com','Unlimited shared pages for a team','Check that you work in it alone','two or more people edit it'],
evernote:['Evernote','Starter',14.99,'Obsidian','https://obsidian.md','Sync between devices is a paid extra','Export your notes first','you live in web clippings'],
onepass:['1Password','Individual',3.99,'Bitwarden Free','https://bitwarden.com','Some extra security alerts','Export, import, then delete the export file','your family already shares it'],
otter:['Otter','Pro',16.99,'Otter Basic','https://otter.ai','300 minutes a month, 30 minutes per talk','Download old transcripts','you record long meetings weekly'],
mailchimp:['Mailchimp','Essentials',13,'Brevo Free','https://www.brevo.com','300 emails a day, with their logo in the footer','Export your list with consent dates','you send to thousands at once'],
chatgpt:['ChatGPT','Plus',20,'Free Claude, ChatGPT or Gemini','https://claude.ai','Longer use. You hit limits sooner on busy days','Export your chats','you hit the free limit most days'],
midjourney:['Midjourney','Basic',10,'Pictures in free Gemini or ChatGPT','https://gemini.google.com','Fine control of style, and fewer pictures a day','Download your pictures','pictures are part of your paid work']
};

// {curly words} become fields people fill in
const JOBS = [
['shop','Shop owner','canva quickbooks mailchimp office','supplier prices and customer lists',[
['Write a week of posts for my shop','Write 7 short posts for my shop. We sell {what you sell} in {your town}. This week I want people to {come in, order, try something new}. Give me one post per day with a photo idea I can take on my phone.'],
['Answer a bad review','A customer left this review: {paste the review}. What really happened: {your side}. Write a calm public reply under 80 words that fixes the problem and does not argue.'],
['Decide what to reorder','Here is what I sold and what is left: {paste a list or table}. Show me what to reorder now, what to stop buying and what to discount. Put it in a table and explain each line in a few words.'],
['Ask a supplier for a better price','Write a message to my supplier. We buy {product and amount} and pay {current price}. I want {your goal}. Be friendly, give one good reason and leave them an easy way to say yes.']]],
['seller','Online seller','photoshop canva mailchimp chatgpt','buyer names and addresses',[
['Turn a photo into a listing','I will attach a photo of my product. It is {what it is, size, material, condition}. Write a title, five short bullet points and a description for {Etsy, eBay, your shop}. Only use facts I gave you.'],
['Find out why nobody buys','Here is my listing: {paste title, price and text}. Read it like a buyer in a hurry. List the five things that stop you from buying, worst first, and rewrite the first two lines.'],
['Set a price that leaves profit','My costs per item: {materials, packing, shipping, fees}. Similar items sell for {range}. Work out my real profit at three prices and show the maths step by step.'],
['Reply to a late parcel message','A buyer wrote: {paste message}. The parcel status is {status}. Write a short kind reply that says what happens next and when.']]],
['sales','Sales rep','otter zoom calendly docusign','client names and deal sizes',[
['Get ready for a call','I am calling {type of company} to sell {your product}. Tell me the three problems they most likely have, one good question about each, and the two objections I will hear with an honest answer.'],
['Turn call notes into a follow up','My notes from the call: {paste notes}. Write a follow up email under 120 words: what they need, what we agreed, one next step with a date.'],
['Write to a client who went silent','They went quiet after {last contact}. We talked about {topic}. Write three different short messages that give them something useful instead of asking if they saw my email.'],
['Practise a hard talk with a client','Play a client who says {objection}. Stay in character, one line at a time. After six turns, stop and tell me what worked and what lost you.']]],
['realtor','Realtor','canva docusign calendly mailchimp','owner details and exact addresses',[
['Write a listing that is not boring','Write a listing for {rooms, size, area, best and worst features}. Lead with the one thing a buyer remembers. No empty words like stunning. Leave out anything that could break fair housing rules.'],
['Compare homes for a buyer','My buyer wants {needs and budget}. Here are the homes: {paste details}. Make a table, score each need and say honestly which one you would drop first.'],
['Explain a contract in simple words','Explain this part of a contract to a first time buyer in plain words: {paste the part}. Say what they agree to, what it can cost and what to ask a lawyer.'],
['Message after a viewing','We saw {the home} today. They liked {what} and worried about {what}. Write a short message that answers the worry and offers one next step.']]],
['office','Office manager','office acrobat zoom otter','staff records and passwords',[
['Turn messy notes into a clear list','Here are rough meeting notes: {paste notes}. Turn them into minutes: decisions, tasks with a name and a date, open questions. If a task has no name, tell me.'],
['Build the formula I need','I have a sheet with these columns: {list columns}. I want to {what it should work out}. Give me the formula for {Excel or Google Sheets}, say where to paste it and what each part does.'],
['Say no politely','Someone asked: {their request}. I have to say no because {reason}. Write a short reply that is clear, kind and offers one other option.'],
['Write a how to page','I will describe how we do {the task}: {explain it in your own words}. Turn it into numbered steps a new person can follow on day one. Mark steps where people usually get stuck.']]],
['accountant','Accountant','quickbooks acrobat office dropbox','tax numbers and client names',[
['Explain numbers to a client','Explain this to a client who hates numbers: {paste figures with names removed}. What changed, why it matters, one thing to do next. No jargon.'],
['Ask for missing papers','I still need {list of documents} by {date}. Write a friendly reminder with a checklist, then a firmer one for a week later.'],
['Find mistakes in a list','Check this list for doubles, gaps, strange amounts and wrong categories: {paste rows with names removed}. Put what you find in a table and say why. Do not change any number.'],
['Plan the closing week','I close the month for {number} clients with {number of people}. Slow parts are {what}. Make a day by day plan and tell me what to ask clients for earlier.']]],
['hr','HR and recruiter','docusign calendly zoom grammarly','CVs with names and salary data',[
['Write a job ad people finish reading','We need a {role}. Real daily work: {tasks}. Pay: {range}. Write an ad under 250 words. Say what is hard about the job. Remove words that push away good people.'],
['Make fair interview questions','For the role of {role}, write 8 questions about past work, not opinions. For each one give what a strong, average and weak answer sounds like.'],
['Turn down a candidate kindly','They reached the {stage}. The honest reason is {reason}. Write a short message that is respectful and gives one useful thing to take away. Flag anything that is legally risky.'],
['Prepare a hard talk','I need to talk to someone about {problem}. Facts: {what happened}. Give me an opening line, three questions to ask and what not to say.']]],
['project','Project manager','notion zoom otter chatgpt','client secrets and budgets',[
['Break a goal into a plan','Goal: {what must be done}. Deadline: {date}. People: {who}. Break it into steps that fit in two days or less, show what waits for what, and mark the three biggest risks.'],
['Write a short update for the team','Raw facts: {paste notes}. Write an update under 120 words: are we on time, what changed, what I need from whom.'],
['Find the hole in my plan','Here is the plan: {paste plan}. Imagine it failed. Write the five most likely reasons and the earliest sign of each one.'],
['Cut a meeting','This meeting happens {how often} with {who} about {what}. Tell me if it can be a message. If yes, write it. If not, give me a 20 minute agenda.']]],
['designer','Designer','photoshop canva midjourney notion','unreleased client work',[
['Understand what the client wants','The client said: {paste the request}. List what is clear, what is missing and the seven questions I should ask before I start.'],
['Get honest feedback on a design','I will attach a design. It is for {who} and must make them {do what}. Say what I notice first, second and third, then the three changes with the biggest effect.'],
['Explain my choice to a client','They want {their change}. I think {your view} because {reason}. Write a short reply that defends the goal, not my taste, and offers a quick test.'],
['Price a project','The job: {what is included}. It takes about {hours}. I want to earn {amount} an hour. Make three packages, say what is not included and write the message to send.']]],
['video','Video maker','premiere midjourney canva chatgpt','unreleased footage',[
['Write a hook that stops people','My video is about {topic} for {who}. Write 10 first lines under 12 words. No fake shock. Mark the best two and say what should be on screen.'],
['Turn an idea into a shot list','Idea: {describe it}. Length: {seconds}. I have {phone, camera, light}. Make a table: second, what we see, what we hear, how to shoot it.'],
['Cut a script by a third','Here is my script: {paste script}. Make it a third shorter. Keep my voice. Show what you removed so I can put it back.'],
['Get titles and a description','The video shows {what happens}. Give me 8 titles that promise only what is in it, one description and five search phrases people really type.']]],
['writer','Writer','grammarly notion evernote office','unpublished work under contract',[
['Find what is wrong with my draft','Here is my draft: {paste text}. Do not rewrite it. Say where you got bored, where you got lost and which line is the best one.'],
['Fix my text and keep my voice','Fix spelling and grammar in this text: {paste text}. Change nothing else. Then list the changes so I learn from them.'],
['Get out of a stuck place','My piece is about {topic}. I am stuck at {where}. Give me five different ways to go on, one sentence each, and make two of them surprising.'],
['Write to an editor','I want to write about {idea} for {place}. Why me: {reason}. Write a pitch under 150 words with a subject line.']]],
['photo','Photographer','photoshop dropbox docusign calendly','client galleries and faces',[
['Plan a shoot','The shoot: {who, where, how long, light}. Make a shot list in shooting order, with a backup plan for bad weather and three poses for shy people.'],
['Answer "why so expensive?"','A client wrote: {paste message}. My price is {price} and it includes {what}. Write a calm answer that explains the value and offers one smaller option.'],
['Write a simple agreement draft','Draft plain terms for {type of shoot}: payment, cancelling, delivery date, who may use the photos. List what a local lawyer should check.'],
['Ask for a review','I delivered photos of {event} to {first name}. Write a short warm message that asks for a review and makes it easy with two questions.']]],
['teacher','Teacher','canva zoom office acrobat','pupil names, grades and health details',[
['Plan a lesson in 5 minutes','Plan a {minutes} minute lesson on {topic} for age {age}. Start with something they can see or touch. Include one check in the middle and an easier and harder version.'],
['Make one text fit three levels','Rewrite this text for three reading levels: {paste text}. Keep the facts the same. Add three questions for each level.'],
['Write to a parent about a problem','What happened: {facts, no name}. Write a short message that starts with something true and good, says the problem plainly and proposes one step together.'],
['Make a quiz with an answer key','Make 10 questions on {topic} for age {age}. Mix easy and hard. Use mistakes pupils really make as wrong answers. Put the key at the end.']]],
['student','Student','notion grammarly chatgpt evernote','logins and other people’s work',[
['Explain it until I get it','Explain {topic} as if I am {age}. Use one everyday example. Then ask me a question to check. If I am wrong, explain it another way.'],
['Test me before the exam','My notes: {paste notes}. Ask me one question at a time, from easy to hard. Do not show answers until I try. At the end list what I should repeat.'],
['Make a study plan I can keep','Exam: {subject and date}. I have {hours} a day and I am weak at {parts}. Make a plan by day, with rest and one catch up day.'],
['Check my essay without writing it','The question is {question}. My essay: {paste text}. Do not rewrite. Tell me if I answer the question, where proof is missing and what a strict teacher would say.']]],
['nurse','Nurse','office zoom otter evernote','anything about a patient. Never paste it',[
['Explain a condition in plain words','Explain {condition} for a leaflet an adult can read in one minute. Simple words, no numbers for doses. List which facts a clinician must check before it is used.'],
['Study for a certificate','I am preparing for {exam}. Quiz me on {topic}, one question at a time, and explain why each wrong answer is wrong. Tell me which source to check.'],
['Sort out a shift plan','We have {number} people with these limits: {limits, no names}. Shifts: {times}. Make a fair two week table and show where it breaks the rules I gave you.'],
['Write a hard message to a manager','The problem: {facts}. What I need: {request}. Write a message that is firm, short and based on facts.']]],
['trainer','Personal trainer','calendly canva zoom mailchimp','client health details',[
['Plan a beginner group class','Plan a {minutes} minute class for {number} beginners with {equipment}. Include warm up, an easier version of each move and what to watch for.'],
['Explain a move in simple words','Explain how to do {exercise} safely in five short lines I can say out loud. Add the two most common mistakes.'],
['Bring back a client who stopped','They stopped coming {how long} ago because {reason if known}. Write a kind message with no guilt and one small easy step.'],
['Fill empty hours','My empty hours are {times}. I train {who} in {where}. Give me five ideas to fill them and write the message for the best one.']]],
['beauty','Hairdresser','calendly canva mailchimp office','client phone numbers',[
['Fill tomorrow’s empty slot','I have a free slot {day and time} for {service}. Write three short messages: for regulars, for a story and for a local group.'],
['Tell clients the price goes up','My price for {service} goes from {old} to {new} on {date}. Write a warm short message with no long excuses.'],
['Handle a client who is unhappy','They wrote: {paste message}. What happened: {your side}. Write a reply that listens, offers a fix and sets a clear limit.'],
['Write a price list people understand','My services and prices: {paste list}. Make it clear and short, group it, and point out where a client could get confused.']]],
['trades','Electrician or plumber','quickbooks docusign office acrobat','client addresses and door codes',[
['Turn voice notes into a quote','The job: {say it as you would to a friend}. Materials: {list with prices}. My labour: {hours and rate}. Make a clean quote with a total, what is not included and how long it is valid.'],
['Explain a problem to a customer','I found {the fault}. Explain it to a homeowner without technical words: what is wrong, what can happen if it waits, what the options cost.'],
['Get paid for an old invoice','The invoice is {amount}, {days} days late. Write three messages: friendly, firm and last one before I take further steps.'],
['Plan a week of jobs','My jobs: {paste jobs with area and hours}. Put them in an order that saves driving and leaves room for one emergency a day.']]],
['driver','Driver','office evernote quickbooks chatgpt','licence and passenger details',[
['See what I really earn per hour','This week: {hours}, {distance}, {income}, {fuel and costs}. Work out what I really earn per hour and per kilometre. Show the maths and the cost that hurts most.'],
['Write a complaint about a wrong fine','What happened: {facts, date, place}. What they say: {their reason}. Write a short factual complaint and list the proof I should attach.'],
['Talk to passengers in their language','Give me 15 useful phrases for a driver in {language}, with how to say them in simple letters.'],
['Plan a long trip','I drive from {start} to {end} in {vehicle}. Make a plan with rest stops and a packing list. Tell me what I must check myself, like road rules and closures.']]],
['cafe','Cafe owner','canva quickbooks mailchimp zoom','staff documents',[
['Work out what a dish costs me','Dish: {name and price}. Ingredients: {amounts and what you pay}. Work out cost per plate and profit. Then suggest two changes the guest will not notice.'],
['Use up what is left','I have too much {ingredients}. My kitchen can {oven, grill, no fryer}. Give me five specials for tomorrow with a short menu line for each. List common allergens to check.'],
['Rewrite the menu','My menu: {paste menu}. Make each line shorter and tastier with no invented facts. Tell me which three dishes to put first and why.'],
['Train a new waiter','Write a one page first day guide for my cafe. How we work: {your rules}. End with five situations to practise.']]],
['freelance','Freelancer','quickbooks docusign calendly chatgpt notion','client files under agreement',[
['Write an offer in ten minutes','The client needs {need}. I offer {service} for {price} by {date}. Write one page: their problem, my plan, price, next step. No empty phrases.'],
['Stop extra work without a fight','We agreed on {scope}. Now they also want {extra}. Write a friendly reply with a price and time for the extra part.'],
['Find my first five clients','I do {skill}. I have worked with {who}. List 10 types of clients who need this now, where they talk online and a first message for the best one.'],
['Look at my year honestly','My income and hours by client: {paste list}. Who is worth it, who is not and what should I charge next year? Show the maths.']]],
['parent','Parent','office dropbox onepass canva','children’s full names and school',[
['Plan dinners for a week','We are {number} people. We do not eat {foods or allergies}. I have {minutes} minutes a day and {budget}. Plan 7 dinners and a shopping list by shop section.'],
['Help with homework, not do it','My child is {age} and stuck on {task}. Do not give the answer. Give me three questions I can ask so they find it.'],
['Answer a hard question','My child, {age}, asked: {question}. Give me an honest answer in words for that age, and what they may ask next.'],
['Write to the school','I want to ask about {matter}. Facts: {facts}. Write a short polite message with one clear request.']]],
['seeker','Job seeker','grammarly office canva chatgpt','your ID and home address',[
['Fit my CV to one job','The job: {paste ad}. My CV: {paste CV without address}. Show what matches and what is missing, then rewrite five lines. Do not invent experience.'],
['Practise the interview','You interview me for {role}. Ask one question at a time and wait. After six questions tell me my strongest and weakest answer and how to fix it.'],
['Ask for more money','They offered {offer}. I want {goal} because {reasons}. Write what I should say out loud in four sentences and what to answer if they say no.'],
['Explain a gap','I did not work from {dates} because {reason}. Write a two sentence answer that is true and moves on to the job.']]],
['senior','Retired','office onepass zoom chatgpt','bank details, passwords and ID numbers',[
['Understand a letter','I got this letter: {type or paste it, without personal numbers}. Tell me in plain words what it is, what I must do and by when. Tell me who to call if I am not sure.'],
['Check if a message is a scam','I received this: {paste message}. List the warning signs. Tell me how to contact the real company safely. Do not tell me to press any link in it.'],
['Fix something on my phone','My phone is {model}. The problem: {what happens}. Give me one step at a time and wait until I say it worked.'],
['Write down a family story','Ask me one question at a time about {time or event}. After ten answers write the story in my own words for my grandchildren.']]]
];
const ALL = [ // for a job that is not on the list
['Find what AI can take off my hands','I work as {your job}. A normal day looks like this: {describe your day}. List the five tasks you can help with the most, how much time each could save and the exact message I should send you for the first one.'],
['Write the message I keep avoiding','I need to write to {who} about {what}. What I want to happen: {goal}. Write it short, clear and kind.'],
['Make sense of something long','Here is a long text: {paste text}. Tell me what it says in five lines, what matters for {your job}, and what I should do.'],
['Make a decision','I have to choose between {options}. What matters to me: {what matters}. Compare them in a table, tell me what I forgot and which one you would pick.']];
const LANG = ['English','Українська','Español','Deutsch','Français','Polski','Português','Türkçe','हिन्दी','日本語'];
const FOLLOW = ['Too long. Make it half the size.','This sounds like a robot. Write it the way I talk.','Where can this be wrong? What should I check myself?','Give me three very different versions.','Ask me what you need to know, one question at a time.'];
JOBS.push(['other', 'Not on the list', 'canva office chatgpt zoom', 'passwords, ID and bank numbers', ALL]);
JOBS.splice(JOBS.length - 1, 0,
['engineer','Engineer','office acrobat chatgpt notion','drawings under NDA',[
['Check my calculation','My calculation: {paste steps with units}. Check units first, then each step, then if the size of the result makes sense. Show where it can be wrong. Do not hide any assumption.'],
['Compare two solutions','I choose between {option A} and {option B} for {what it must do}. Limits: {cost, weight, time, standard}. Make a table, name the biggest risk of each and tell me what to test first.'],
['Turn my notes into a report','My notes: {paste notes}. Write a report: goal, method, result, limits, next step. Keep every number and unit exactly as I wrote it.'],
['Find the cause of a fault','The machine or part: {what}. What happens: {symptom}. Since: {when}. List likely causes from most to least probable and the cheapest check for each one.']]],
['developer','Programmer','chatgpt notion onepass zoom','keys, tokens and private code',[
['Explain code I did not write','Explain this code: {paste code}. What it does in three lines, the risky places, and what breaks if I change {part}.'],
['Find a bug with me','Expected: {what should happen}. Actual: {what happens}. Code or error: {paste}. Give three likely causes in order and one quick check for each. No rewrite yet.'],
['Write tests for this','Here is a function: {paste}. List the cases that matter, also the strange ones, then write the tests in {framework}.'],
['Plan a feature before coding','Feature: {what and for whom}. Current stack: {stack}. Give the smallest first version, the files to touch and what I should not build yet.']]],
['analyst','Data analyst','office chatgpt notion zoom','customer data',[
['Get an answer from my data','The question: {what people ask}. My tables and columns: {list}. Write the SQL, explain each part and tell me how to check that the result is right.'],
['Explain a number to my boss','The number: {metric, before, after}. What else changed: {facts}. Write three sentences for a boss: what happened, why it may be, what to do. Mark what is only a guess.'],
['Clean a messy list','Sample rows with fake names: {paste}. List the problems you see and give steps to fix them in {Excel, SQL, Python}.'],
['Pick the right chart','I want to show {message} to {who}. My data: {columns}. Suggest one chart, what to leave out and a title that says the point.']]],
['architect','Architect','photoshop acrobat docusign dropbox','client addresses and plans',[
['Turn client wishes into a plan','The client says: {paste wishes}. Site: {size, sun, noise, slope}. Budget: {amount}. Write a clear brief, show wishes that fight each other and ask five questions.'],
['Explain a design choice','I propose {decision} because {reason}. The client worries about {worry}. Write a short answer in plain words with one example from daily life.'],
['Make a site visit checklist','I visit {type of site} at stage {stage}. Make a checklist in walking order, with what to photograph and what to measure twice.'],
['Write a project text','Project: {place, size, materials, idea}. Write 120 words for a website. No big empty words. Say what it feels like to be there.']]],
['lawyer','Lawyer','acrobat docusign office otter','client names and case files',[
['Explain a contract in simple words','Explain this clause in plain words: {paste clause without names}. What it means, what can go wrong and what to ask for instead. I will check the law myself.'],
['Find weak places in a text','Read this draft like the other side: {paste without names}. List unclear words, gaps and lines that can be read in two ways.'],
['Order the facts of a case','Facts in any order: {paste without names}. Build a timeline, mark what has no proof and list the documents I should ask for.'],
['Write a firm short letter','Situation: {facts}. We want {result} by {date}. Write a calm firm letter. Leave empty places for laws and references, do not invent any.']]],
['doctor','Doctor','office zoom otter grammarly','anything about a patient. Never paste it',[
['Explain a diagnosis simply','Explain {condition} to an adult in words a twelve year old knows. Under 120 words, no doses. List the facts I must check before I use it.'],
['Prepare a talk','Topic: {topic}. Audience: {who}. Time: {minutes}. Give an outline with one key idea per part and three questions people will ask.'],
['Get through a long paper','Paper text: {paste}. Tell me the question, who was studied, the main result with numbers as written, and the weak points. Say what is not reported.'],
['Write a clinic notice','We change {what} from {date}. Write a clear notice for the door and a shorter one for a message. Friendly, no blame.']]],
['marketer','Marketer','canva mailchimp grammarly chatgpt','customer lists',[
['Find the one line that sells','Product: {what}. For: {who}. It beats others because {reason}. Write 12 short lines, no hype. Mark the three clearest and say why.'],
['Turn one idea into a week','Idea: {idea}. Channels: {list}. Make a week of posts, each one different: a story, a proof, a question, a how to, an offer.'],
['Read campaign numbers','Numbers: {paste}. Goal: {goal}. Tell me what works, what to stop and one test for next week with a clear winner rule.'],
['Learn from real reviews','Reviews: {paste without names}. Group what people love and hate, in their own words, and turn it into five messages.']]],
['scientist','Scientist','grammarly office dropbox evernote','unpublished results under embargo',[
['Find weak spots in my idea','My hypothesis: {hypothesis}. My plan: {method}. Act as a strict reviewer. Give the three strongest objections and what data would answer each.'],
['Make my text easy to read','My abstract: {paste}. Make it easier to read for people outside my field. Do not change any claim or number. List your changes.'],
['Plan an experiment','Question: {question}. I have {equipment, samples, time}. Suggest a design with controls, what can confuse the result and the smallest pilot.'],
['Answer reviewer comments','Comments: {paste}. What I did: {your answers}. Write polite point by point replies. Mark where I still need to do work.']]]);
const GROUPS = [['Build and code',['engineer','developer','analyst','architect']],['Teach and care',['teacher','student','nurse','doctor']],['Create',['designer','video','writer','photo']],['Shop and sell',['shop','seller','sales','realtor']],['Office',['office','accountant','hr','project']],['Experts',['lawyer','marketer','scientist','trainer']],['Hands on',['beauty','trades','driver','cafe']],['Home and solo',['freelance','parent','seeker','senior']]];
// how a job sounds after "You are"
const ARE = {hr:'a recruiter',trades:'an electrician',senior:'retired',seller:'an online seller',office:'an office manager',accountant:'an accountant',engineer:'an engineer',architect:'an architect'};
// free page "Shorter day": [what, minutes a day to start with, words to send to AI]
const DAY = [
['Emails and messages',60,'Answer this message for me. Short, kind, one clear next step: [paste the message]'],
['Notes and reports',45,'Turn these rough notes into a clear text with short titles: [paste your notes]'],
['Reading long texts',30,'Tell me what this says in five lines, and what I must do: [paste the text]'],
['Lists and tables',30,'Turn this into a table with the columns [names of columns]: [paste the list]'],
['Looking for answers',25,'Explain [topic] in simple words. Then tell me how to check that it is true.'],
['Planning my day',20,'Here is my list: [paste it]. Pick the three things that matter today, in order. Tell me what can wait.']];
// "Magic words": add one line to the end of any message. The first four are free
const WORDS = [
['Ask me first','Before you start, ask me the three questions that matter most.','When you do not know what to write'],
['Half the size','Make it half as long. Keep only what I need to act.','When the answer is too long'],
['Talk like me','Here are two texts I wrote: [paste]. Write in the same way.','When it sounds like a robot'],
['Show the weak spot','What in your answer can be wrong? What should I check myself?','When the answer matters'],
['Three ways','Give me three very different versions: safe, bold and strange.','When the idea is boring'],
['Be the other side','Now read it like the person who will get it. What will they not like?','Before you send something hard'],
['One step at a time','Give me only the first step. Wait until I say done.','When you fix or learn something'],
['Explain it twice','Explain it for a child, then for a person who works in this field.','When you do not get it'],
['Make a rule','Remember for this chat: [your rule]. Follow it in every answer.','When you repeat yourself'],
['Table please','Put it in a table I can copy. Short words, one idea in a cell.','When you compare things'],
['Say no to me','If my idea is bad, say it first and tell me why.','When you want the truth'],
['Finish line','Before you answer, tell me what a perfect result looks like. Then make it.','When you want it really good']];
const AIS = [['Claude','Anthropic','claude.ai','https://claude.ai'],['ChatGPT','OpenAI','chatgpt.com','https://chatgpt.com'],['Gemini','Google','gemini.google.com','https://gemini.google.com']];
