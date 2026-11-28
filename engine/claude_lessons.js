// Ascendra "Claude for Work" series, posted at 4pm UK on alternate days alongside LinkedIn from Zero.
// Rules: UK English, no em dashes in post text, every LinkedIn post starts with a short title line.
// Same shape as lessons.js so infographic.js / video.js can render it with SERIES=claude.
const TAGS = 'Claude AI, AI for beginners, AI at work, productivity, AI prompts, Anthropic Claude, Ascendra';

module.exports = [
{
  day: 1, offer: 0, titleA: 'Meet Claude', titleB: 'Your AI Work Assistant', subtitle: 'Lesson 1: get a useful answer on day one',
  why: [['clock', 'Save time', 'Drafts emails, notes and summaries in seconds'], ['lightbulb', 'Think it through', 'A sounding board for ideas and plans'], ['graduation-cap', 'Learn faster', 'Ask it to explain anything simply']],
  steps: [['globe', 'Open claude.ai', ['Free to sign up', 'Works on web and mobile']], ['user', 'Say who you are', ['Your role and your goal', 'Context gives better answers']], ['list-checks', 'Ask for one clear task', ['Draft a reply to this email', 'Say the length and tone']], ['repeat', 'Refine the answer', ['Shorter, more formal, add an example', 'Treat it like a conversation']], ['shield-check', 'Check before you use it', ['AI can make mistakes', 'Keep private data out']]],
  do: ['Give context and a goal', 'Ask follow-up questions', 'Check facts and figures'], avoid: ['One-word prompts', 'Sharing confidential data', 'Using answers without reading'],
  tip: 'Pro tip: start your prompt with "I am a ... and I need ..."',
  script: { hook: ['Most people try AI once, get a vague answer, and give up.', 'Here is how to get a useful answer from Claude on day one.'], stepsIntro: 'Five simple steps.', steps: ['Open claude dot A I. It is free to sign up.', 'Tell Claude who you are, and what you are trying to do.', 'Ask for one clear task, like drafting a reply to an email.', 'Then refine it. Ask for shorter, more formal, or an example.', 'And always check the answer before you use it.'], doAvoid: 'Give it context, and never paste passwords or private data.', cta: 'Follow Ascendra for the next Claude lesson.' },
  linkedin: `Get a useful answer from Claude on day one

New series: Claude for Work, lesson 1.

Most people try an AI assistant once, get a vague answer, and give up. The problem is usually the prompt, not the tool.

Try this:
1️⃣ Open claude.ai (free to sign up)
2️⃣ Say who you are and what you need
3️⃣ Ask for one clear task, like drafting a reply to an email
4️⃣ Refine it: shorter, more formal, add an example
5️⃣ Check the answer before you use it

And never paste passwords or confidential data.

What's one task you'd hand to an AI assistant this week? 👇

#AI #Claude #Productivity #FutureOfWork #Ascendra`,
  instagram: `Claude for Work, lesson 1: get a useful answer on day one 🤖

Say who you are, ask for one clear task, then refine it.

📌 Save this
➡️ Follow for the next Claude lesson

#AI #Claude #AITips #Productivity #Ascendra`,
  youtube: { title: 'How to Start Using Claude AI (Claude for Work 1) #shorts', description: 'Lesson 1 of Claude for Work by Ascendra: five simple steps to get a useful answer from Claude on day one. Follow Ascendra for more AI and LinkedIn lessons.\n#AI #Claude #Ascendra' },
  tags: TAGS,
},
{
  day: 2, offer: 0, titleA: 'Bad Answer?', titleB: 'Fix the Prompt', subtitle: 'Lesson 2: the five-part prompt',
  why: [['target', 'Get it right first time', 'Less back and forth'], ['user', 'Answers that fit you', 'Your role, your audience, your tone'], ['layout-list', 'The format you need', 'Bullets, a table or an email']],
  steps: [['user', 'Role', ['"Act as an IT service desk lead"', 'Tells Claude whose shoes to stand in']], ['target', 'Task', ['One clear job', '"Write a reply to this complaint"']], ['file-text', 'Context', ['Paste the details it needs', 'Who it is for and why']], ['layout-list', 'Format', ['Length, tone, structure', '"Under 120 words, friendly"']], ['sparkles', 'Example', ['Show one you like', 'Claude copies the style']]],
  do: ['Use all five parts', 'Paste real context', 'Ask for a second version'], avoid: ['"Write something about..."', 'Leaving out who it is for', 'Pasting private data'],
  tip: 'Pro tip: save your best prompts and reuse them',
  script: { hook: ['Everyone blames the AI for a bad answer.', 'Most of the time, the prompt is the problem.'], stepsIntro: 'Use these five parts.', steps: ['Role. Tell Claude who to be.', 'Task. Give it one clear job.', 'Context. Paste the details it needs.', 'Format. Say the length and the tone.', 'Example. Show it one you like.'], doAvoid: 'Give it real context, and keep private data out.', cta: 'Follow Ascendra for the next Claude lesson.' },
  linkedin: `Bad answer from AI? Fix the prompt

Claude for Work, lesson 2.

Everyone blames the AI for a vague answer. Most of the time, the prompt is the problem.

Use these five parts:
1️⃣ Role: "Act as an IT service desk lead"
2️⃣ Task: one clear job, like replying to a complaint
3️⃣ Context: paste the details it needs
4️⃣ Format: length and tone, "under 120 words, friendly"
5️⃣ Example: show one you like and it will match the style

Try it on one real task today and compare it with your usual prompt.

What's the first thing you'd use this prompt for? 👇

#AI #Claude #Productivity #AIPrompts #Ascendra`,
  instagram: `Claude for Work, lesson 2: bad answer? Fix the prompt 🛠️

Role, task, context, format, example.

📌 Save this for your next prompt
➡️ Follow for the next Claude lesson

#AI #Claude #AIPrompts #Productivity #Ascendra`,
  youtube: { title: 'The 5-Part Prompt That Fixes Bad AI Answers (Claude for Work 2) #shorts', description: 'Lesson 2 of Claude for Work by Ascendra: role, task, context, format and example. Five parts that turn vague AI answers into useful ones.\n#AI #Claude #AIPrompts #Ascendra' },
  tags: TAGS,
},
{
  day: 3, offer: 0, titleA: 'Messy Notes?', titleB: 'Clear Email in a Minute', subtitle: 'Lesson 3: notes to summary to email',
  why: [['clock', 'Save time after meetings', 'No more writing up from scratch'], ['list-checks', 'Never lose an action', 'Owners and dates pulled out'], ['mail', 'Send it straight away', 'A clean email, ready to check']],
  steps: [['clipboard-list', 'Paste your notes', ['Rough is fine', 'Remove names or private details first']], ['list-checks', 'Ask for a summary', ['"5 bullet points, plain English"', 'Decisions first']], ['user-check', 'Pull out the actions', ['Who does what, by when', 'Ask for a simple table']], ['mail', 'Turn it into an email', ['"Friendly, under 150 words"', 'Say who it is going to']], ['shield-check', 'Check and send', ['Fix anything it got wrong', 'You are still the author']]],
  do: ['Remove private details first', 'Ask for decisions and actions', 'Read it before you send'], avoid: ['Pasting confidential notes', 'Sending without checking', 'Asking for everything at once'],
  tip: 'Pro tip: ask "What did I miss?" at the end',
  script: { hook: ['You never need to write up meeting notes from scratch again.', 'Here is how to turn messy notes into a clear email.'], stepsIntro: 'Five quick steps.', steps: ['Paste your rough notes. Take out private details first.', 'Ask for a short summary in plain English.', 'Ask it to pull out who does what, and by when.', 'Then ask it to turn that into a friendly email.', 'Read it, fix anything, and send.'], doAvoid: 'Keep confidential notes out, and always check before you send.', cta: 'Follow Ascendra for the next Claude lesson.' },
  linkedin: `Messy meeting notes? Clear email in a minute

Claude for Work, lesson 3.

Writing up meeting notes is one of the most boring jobs at work. You don't need to start from a blank page anymore.

1️⃣ Paste your rough notes (take out private details first)
2️⃣ Ask for a summary: "5 bullets, plain English, decisions first"
3️⃣ Ask for the actions: who does what, by when
4️⃣ Ask for an email: "friendly, under 150 words"
5️⃣ Read it, fix anything wrong, then send

Bonus: finish with "What did I miss?"

What's the most boring task you'd hand to AI first? 👇

#AI #Claude #Productivity #FutureOfWork #Ascendra`,
  instagram: `Claude for Work, lesson 3: messy notes to a clear email 📝

Summary, actions, email. Then check and send.

📌 Save this for your next meeting
➡️ Follow for the next Claude lesson

#AI #Claude #Productivity #AITips #Ascendra`,
  youtube: { title: 'Turn Messy Meeting Notes Into an Email With AI (Claude for Work 3) #shorts', description: 'Lesson 3 of Claude for Work by Ascendra: paste your notes, get a summary, the action list and a ready-to-check email.\n#AI #Claude #Productivity #Ascendra' },
  tags: TAGS,
},
{
  day: 4, offer: 0, titleA: 'Long Report?', titleB: 'Read It in Minutes', subtitle: 'Lesson 4: summarise a document safely',
  why: [['clock', 'Get the gist fast', 'Know what matters before the meeting'], ['search', 'Find what you need', 'Ask questions about the document'], ['shield-check', 'Stay safe', 'Keep confidential data out']],
  steps: [['shield-alert', 'Check before you paste', ['Is it public or approved to share?', 'Remove names and private data']], ['file-up', 'Upload or paste it', ['Add the file or paste the text', 'Say what the document is']], ['target', 'Say why you are reading', ['"I need to brief my manager"', 'Claude picks what matters to you']], ['list-checks', 'Ask for a set format', ['"5 bullets, decisions and risks"', 'Then a one-line summary']], ['quote', 'Check it against the source', ['"Quote the part that says this"', 'Open the original and confirm']]],
  do: ['Say why you need it', 'Ask for quotes as proof', 'Read key parts yourself'], avoid: ['Uploading confidential files', 'Trusting numbers unchecked', 'Asking "summarise this" only'],
  tip: 'Pro tip: ask "What does this document not cover?"',
  script: { hook: ['The danger with AI summaries is not that they are wrong.', 'It is that they sound right. Here is how to summarise safely.'], stepsIntro: 'Five steps.', steps: ['First, check the document is safe to share. Remove private details.', 'Upload it, or paste the text, and say what it is.', 'Tell Claude why you are reading it.', 'Ask for a set format, like five bullets with decisions and risks.', 'Then ask it to quote the source, and check the original.'], doAvoid: 'Keep confidential files out, and always check the numbers.', cta: 'Follow Ascendra for the next Claude lesson.' },
  linkedin: `A long report, read in minutes (safely)

Claude for Work, lesson 4.

The risk with AI summaries isn't that they're obviously wrong. It's that they sound right. So don't just type "summarise this".

1️⃣ Check it's safe to share: public or approved, private details removed
2️⃣ Upload or paste it, and say what the document is
3️⃣ Say why you're reading it: "I need to brief my manager"
4️⃣ Ask for a set format: "5 bullets: decisions, risks, deadlines"
5️⃣ Ask it to quote the source for each point, then check the original

Bonus: ask "What does this document not cover?"

What's the longest document on your desk right now? 👇

#AI #Claude #Productivity #FutureOfWork #Ascendra`,
  instagram: `Claude for Work, lesson 4: read a long report in minutes, safely 📄

Say why you're reading it, ask for a set format, then check the quotes against the original.

📌 Save this for your next long report
➡️ Follow for the next Claude lesson

#AI #Claude #Productivity #AITips #Ascendra`,
  youtube: { title: 'Summarise a Long Report With AI, Safely (Claude for Work 4) #shorts', description: 'Lesson 4 of Claude for Work by Ascendra: five steps to summarise a long document with Claude without trusting it blindly.\n#AI #Claude #Productivity #Ascendra' },
  tags: TAGS,
},
{
  day: 5, offer: 0, titleA: 'Hard Email?', titleB: 'Get the Tone Right', subtitle: 'Lesson 5: say no, chase or apologise',
  why: [['clock', 'Stop staring at a blank email', 'A first draft in seconds'], ['heart-handshake', 'Keep the relationship', 'Firm without being rude'], ['repeat', 'Try different tones', 'Compare before you choose']],
  steps: [['target', 'Say the goal', ['Say no, chase, or apologise', 'One goal per email']], ['users', 'Describe the reader', ['Your manager, a client, a supplier', 'And how they might feel']], ['file-text', 'Give the facts', ['What happened and what you need', 'Leave out private details']], ['sliders-horizontal', 'Set the tone', ['"Polite but firm, under 120 words"', 'Ask for two versions']], ['pen-line', 'Make it yours', ['Edit it into your own words', 'Read it aloud before sending']]],
  do: ['One goal per email', 'Ask for two tones', 'Edit it into your voice'], avoid: ['Sending when angry', 'Over-apologising', 'Copying it word for word'],
  tip: 'Pro tip: ask "How might the reader feel reading this?"',
  script: { hook: ['The hardest emails are often the shortest ones.', 'Here is how to get the tone right with Claude.'], stepsIntro: 'Five steps.', steps: ['Say the goal. Saying no, chasing, or apologising.', 'Tell Claude who is reading it.', 'Give it the facts, without private details.', 'Set the tone. Polite but firm, and short.', 'Then edit it into your own words before you send.'], doAvoid: 'Never send when angry, and always make it sound like you.', cta: 'Follow Ascendra for the next Claude lesson.' },
  linkedin: `Hard email to write? Get the tone right

Claude for Work, lesson 5.

The hardest emails are often the shortest. Saying no, chasing a late reply, apologising for a mistake. The words are easy, the tone is not.

1️⃣ Say the goal: say no, chase, or apologise. One goal per email
2️⃣ Describe the reader: manager, client or supplier, and how they might feel
3️⃣ Give the facts: what happened and what you need (no private details)
4️⃣ Set the tone: "polite but firm, under 120 words, two versions"
5️⃣ Make it yours: edit it into your own words and read it aloud

Bonus: ask "How might the reader feel reading this?"

Which is hardest for you: saying no, chasing or apologising? 👇

#AI #Claude #Productivity #Communication #Ascendra`,
  instagram: `Claude for Work, lesson 5: hard email? Get the tone right ✉️

Goal, reader, facts, tone. Then make it sound like you.

📌 Save this for your next tricky email
➡️ Follow for the next Claude lesson

#AI #Claude #Productivity #AITips #Ascendra`,
  youtube: { title: 'Write a Hard Email With AI in the Right Tone (Claude for Work 5) #shorts', description: 'Lesson 5 of Claude for Work by Ascendra: five steps to draft an email that says no, chases or apologises, without sounding rude or robotic.\n#AI #Claude #Productivity #Ascendra' },
  tags: TAGS,
},
{
  day: 6, offer: 0, titleA: 'Messy To-Do List?', titleB: 'Plan Your Week', subtitle: 'Lesson 6: turn a long list into priorities',
  why: [['brain', 'Get it out of your head', 'One list, not ten'], ['list-ordered', 'See what matters first', 'Not just what is loudest'], ['calendar-days', 'A plan that fits', 'Built around your real time']],
  steps: [['list-todo', 'Dump everything', ['Every task, in any order', 'Leave out private details']], ['clock', 'Add the facts', ['Deadlines and who is waiting', 'Rough time for each task']], ['list-ordered', 'Ask it to sort', ['"Urgent and important first"', '"Group the small jobs"']], ['calendar-days', 'Fit it to your week', ['"I have about 3 free hours a day"', 'Ask for a day-by-day plan']], ['scissors', 'You decide', ['Move, cut or delegate', 'Check it again on Friday']]],
  do: ['Give real deadlines', 'Say how much time you have', 'Make the final call yourself'], avoid: ['Pasting confidential details', 'A plan with no breaks', 'Following it blindly'],
  tip: 'Pro tip: ask "What could I drop this week?"',
  script: { hook: ['A long to-do list is not a plan.', 'Here is how Claude turns it into one.'], stepsIntro: 'Five steps.', steps: ['Dump every task into one message, without private details.', 'Add deadlines, and who is waiting on what.', 'Ask Claude to put the urgent and important first.', 'Tell it how much time you really have each day.', 'Then you decide what to move, cut, or hand over.'], doAvoid: 'Give it real deadlines, and make the final call yourself.', cta: 'Follow Ascendra for the next Claude lesson.' },
  linkedin: `A long to-do list is not a plan

Claude for Work, lesson 6.

Most to-do lists treat every task the same. The email to a client sits next to "order printer paper", and the loudest job wins. Claude can help you sort it, as long as you give it the facts.

1️⃣ Dump everything: every task in one message, in any order (no private details)
2️⃣ Add the facts: deadlines, who's waiting, and a rough time for each
3️⃣ Ask it to sort: "urgent and important first, group the small jobs"
4️⃣ Fit it to your week: "I have about 3 free hours a day, give me a day-by-day plan"
5️⃣ You decide: move, cut or delegate, then check it again on Friday

Bonus: ask "What could I drop this week without much harm?"

What's sitting at the top of your to-do list right now? 👇

#AI #Claude #Productivity #TimeManagement #Ascendra`,
  instagram: `Claude for Work, lesson 6: a to-do list is not a plan 🗓️

Dump it, add deadlines, ask Claude to sort it, fit it to your real time. Then you make the call.

📌 Save this for Monday morning
➡️ Follow for the next Claude lesson

#AI #Claude #Productivity #AITips #Ascendra`,
  youtube: { title: 'Turn a Messy To-Do List Into a Weekly Plan With AI (Claude for Work 6) #shorts', description: 'Lesson 6 of Claude for Work by Ascendra: five steps to turn a long to-do list into clear priorities and a realistic plan for your week.\n#AI #Claude #Productivity #Ascendra' },
  tags: TAGS,
},
{
  day: 7, offer: 0, titleA: 'Before You Send', titleB: 'Ask for a Critique', subtitle: 'Lesson 7: use Claude to check your own work',
  why: [['eye', 'Fresh eyes on demand', 'Spot what you stopped seeing'], ['pen-line', 'Keep your own voice', 'Feedback, not a rewrite'], ['shield-check', 'Catch it early', 'Before your manager does']],
  steps: [['file-text', 'Paste your draft', ['Email, report or CV', 'Remove private details first']], ['users', 'Say who it is for', ['The reader and the goal', '"My manager needs to approve this"']], ['message-square-warning', 'Ask for problems only', ['"List the 3 biggest issues"', '"Don\'t rewrite it"']], ['spell-check', 'Ask specific checks', ['Unclear sentences, missing info', 'Tone and length']], ['pencil', 'Fix it yourself', ['Keep the points you agree with', 'Ignore the rest']]],
  do: ['Ask for honest feedback', 'Name the reader and goal', 'Make the edits yourself'], avoid: ['Asking "Is this good?"', 'Accepting every suggestion', 'Pasting confidential work'],
  tip: 'Pro tip: ask "What would a busy reader skip?"',
  script: { hook: ['Asking AI to rewrite your work is not the best use.', 'Ask it to critique your work instead.'], stepsIntro: 'Five steps.', steps: ['Paste your draft, without private details.', 'Say who it is for, and what it needs to do.', 'Ask for the three biggest problems. No rewrite.', 'Ask it to check clarity, missing points and tone.', 'Then fix it yourself, and keep your own voice.'], doAvoid: 'Ask for honest feedback, and do not accept every suggestion.', cta: 'Follow Ascendra for the next Claude lesson.' },
  linkedin: `Don't ask AI to rewrite it. Ask it to critique it

Claude for Work, lesson 7.

When you ask Claude to "improve this", you often get back something polished that no longer sounds like you. Asking for a critique keeps your voice and still catches the problems.

1️⃣ Paste your draft: an email, report or CV (remove private details first)
2️⃣ Say who it's for: the reader and the goal, "my manager needs to approve this"
3️⃣ Ask for problems only: "list the 3 biggest issues, don't rewrite it"
4️⃣ Ask specific checks: unclear sentences, missing information, tone and length
5️⃣ Fix it yourself: keep the points you agree with, ignore the rest

Bonus: ask "What would a busy reader skip?"

What would you ask Claude to check first: an email, a report or your CV? 👇

#AI #Claude #Productivity #Writing #Ascendra`,
  instagram: `Claude for Work, lesson 7: don't ask for a rewrite, ask for a critique 🔍

Paste your draft, name the reader, ask for the 3 biggest problems. Then fix it in your own words.

📌 Save this for your next important email
➡️ Follow for the next Claude lesson

#AI #Claude #Productivity #AITips #Ascendra`,
  youtube: { title: 'Use AI to Critique Your Work Before You Send It (Claude for Work 7) #shorts', description: 'Lesson 7 of Claude for Work by Ascendra: five steps to get honest feedback on a draft from Claude while keeping your own voice.\n#AI #Claude #Productivity #Ascendra' },
  tags: TAGS,
},
{
  day: 8, offer: 0, titleA: 'Interview Soon?', titleB: 'Rehearse It With Claude', subtitle: 'Lesson 8: practise before the real one',
  why: [['mic', 'Practise out loud', 'Answers improve with rehearsal'], ['circle-help', 'No surprise questions', 'Hear the hard ones first'], ['message-square', 'Instant feedback', 'Know what to fix before the day']],
  steps: [['file-text', 'Paste the advert', ['Plus a short summary of you', 'No private details']], ['settings', 'Set it up', ['"Interview me for this role"', '"One question at a time"']], ['message-circle', 'Answer for real', ['Type or speak', 'Use real examples']], ['clipboard-check', 'Ask for feedback', ['"What was weak or missing?"', '"How could it be clearer?"']], ['repeat', 'Go again', ['Redo your weakest answer', 'Ask for a tougher follow-up']]],
  do: ['Use real examples', 'Answer one question at a time', 'Redo your weakest answer'], avoid: ['Memorising AI answers', 'Sharing private details', 'Practising only once'],
  tip: 'Pro tip: ask "What would make you hesitate to hire me?"',
  script: { hook: ['Reading the job advert is not interview practice.', 'Let Claude play the interviewer instead.'], stepsIntro: 'Five steps.', steps: ['Paste the advert and a short summary of you.', 'Ask it to interview you, one question at a time.', 'Answer for real, with your own examples.', 'Ask what was weak, and how to make it clearer.', 'Redo your weakest answer, then ask for a tougher one.'], doAvoid: 'Use your own examples. Do not memorise AI answers.', cta: 'Follow Ascendra for the next Claude lesson.' },
  linkedin: `Don't walk into an interview without rehearsing it

Claude for Work, lesson 8.

Most people prepare by reading the job advert and thinking about what they might say. Then a question comes they didn't expect, and the answer comes out messy. Practising out loud is what makes the difference, and Claude can play the interviewer.

1️⃣ Paste the job advert: plus a short summary of your experience (no private details)
2️⃣ Set it up: "Interview me for this role. Ask one question at a time and wait for my answer"
3️⃣ Answer for real: type or speak, and use real examples from your own work
4️⃣ Ask for feedback: "What was weak or missing? How could I make it clearer?"
5️⃣ Go again: redo your weakest answer, then ask for a tougher follow-up

Bonus: ask "What would make you hesitate to hire me?"

Which interview question do you dread most? 👇

#AI #Claude #JobSearch #InterviewTips #Ascendra`,
  instagram: `Claude for Work, lesson 8: rehearse your interview with Claude 🎤

Paste the advert, ask it to interview you one question at a time, answer with real examples, then ask for honest feedback.

📌 Save this for your next interview
➡️ Follow for the next Claude lesson

#AI #Claude #InterviewTips #JobSearch #Ascendra`,
  youtube: { title: 'Practise a Job Interview With AI Before the Real One (Claude for Work 8) #shorts', description: 'Lesson 8 of Claude for Work by Ascendra: five steps to rehearse a job interview with Claude, get honest feedback and improve your weakest answers.\n#AI #Claude #InterviewTips #Ascendra' },
  tags: TAGS,
},
{
  day: 9, offer: 0, titleA: 'New Topic at Work?', titleB: 'Learn It Faster', subtitle: 'Lesson 9: explain, check, then quiz',
  why: [['graduation-cap', 'At your level', 'No jargon you have not met yet'], ['circle-help', 'Ask anything', 'No question is too basic'], ['brain', 'Make it stick', 'Testing beats rereading']],
  steps: [['user', 'Say where you are', ['"I am new to this"', 'And why you need it']], ['book-open', 'Ask for the basics', ['"Explain it simply"', '"Use an everyday example"']], ['list-checks', 'Find the key ideas', ['"What are the 5 things to know?"', '"What do beginners get wrong?"']], ['shield-check', 'Check it', ['Compare with a trusted source', 'Ask a colleague']], ['circle-check-big', 'Get quizzed', ['"Ask me 5 questions"', '"Tell me what I missed"']]],
  do: ['Say your level up front', 'Ask the basic questions', 'Check facts that matter'], avoid: ['Treating it as the final word', 'Skipping the quiz', 'Pasting confidential material'],
  tip: 'Pro tip: ask it to explain it back three ways',
  script: { hook: ['Reading more about a topic is not the fastest way to learn it.', 'Getting tested on it is.'], stepsIntro: 'Five steps with Claude.', steps: ['Say you are new to it, and why you need it.', 'Ask for a simple explanation, with an everyday example.', 'Ask for the five key ideas, and common mistakes.', 'Check anything important against a trusted source.', 'Then ask it to quiz you, and tell you what you missed.'], doAvoid: 'Get quizzed, and check the facts that matter.', cta: 'Follow Ascendra for the next Claude lesson.' },
  linkedin: `Reading more is not the fastest way to learn something new

Claude for Work, lesson 9.

When you need to get up to speed on a new tool, process or topic at work, the usual move is to read article after article. It feels productive, but very little sticks. Claude can explain it at your level and then test you, which is where the learning happens.

1️⃣ Say where you are: "I'm new to this, and I need it for a project at work"
2️⃣ Ask for the basics: "Explain it simply, with an everyday example"
3️⃣ Find the key ideas: "What are the 5 things to know? What do beginners get wrong?"
4️⃣ Check it: compare anything important with a trusted source or a colleague
5️⃣ Get quizzed: "Ask me 5 questions, one at a time, and tell me what I missed"

Bonus: ask it to explain the same idea three different ways until one clicks.

What's one thing you'd like to learn faster at work? 👇

#AI #Claude #Learning #Productivity #Ascendra`,
  instagram: `Claude for Work, lesson 9: learn a new topic faster 🧠

Say your level, ask for a simple explanation, check what matters, then let Claude quiz you.

📌 Save this for the next thing you need to learn
➡️ Follow for the next Claude lesson

#AI #Claude #Learning #AITips #Ascendra`,
  youtube: { title: 'Learn Anything New at Work Faster With AI (Claude for Work 9) #shorts', description: 'Lesson 9 of Claude for Work by Ascendra: five steps to learn a new topic with Claude, from a simple explanation to a quick quiz, and how to check the facts.\n#AI #Claude #Learning #Ascendra' },
  tags: TAGS,
},
{
  day: 10, offer: 0, titleA: 'Status Update?', titleB: 'Make It Worth Reading', subtitle: 'Lesson 10: a weekly update in five minutes',
  why: [['clock', 'Save time', 'From rough notes to update fast'], ['eye', 'Easy to scan', 'Your manager sees what matters'], ['flag', 'Flag issues early', 'Blockers stand out, not buried']],
  steps: [['notebook-pen', 'Dump your notes', ['What you did this week', 'Rough is fine']], ['users', 'Name the reader', ['"This is for my manager"', '"Keep it short"']], ['layout-list', 'Ask for a structure', ['Done, next, blockers', 'One line each']], ['triangle-alert', 'Lead with what matters', ['Decisions and risks first', 'Small tasks last']], ['shield-check', 'Check before sending', ['Every fact is correct', 'Nothing confidential added']]],
  do: ['Start from your own notes', 'Put blockers near the top', 'Check every fact'], avoid: ['Listing every small task', 'Letting it invent progress', 'Pasting confidential data'],
  tip: 'Pro tip: ask "What would my manager want to know first?"',
  script: { hook: ['A longer status update does not look more productive.', 'It just gets skimmed.'], stepsIntro: 'Five steps with Claude.', steps: ['Paste your rough notes from the week.', 'Say who it is for, and keep it short.', 'Ask for three parts: done, next, and blockers.', 'Put decisions and risks first.', 'Check every fact before you send it.'], doAvoid: 'Start from your notes. Never let it invent progress.', cta: 'Follow Ascendra for the next Claude lesson.' },
  linkedin: `Your status update is too long to be read

Claude for Work, lesson 10.

Most weekly updates list everything that happened, in the order it happened. The one thing your manager needed to know, a blocker or a decision, ends up in the middle where nobody sees it. A shorter update with the right order does more work, and Claude can turn your rough notes into one in a few minutes.

1️⃣ Dump your notes: what you did this week, rough is fine
2️⃣ Name the reader: "This is a weekly update for my manager. Keep it short"
3️⃣ Ask for a structure: done, next, blockers, one line each
4️⃣ Lead with what matters: decisions and risks first, small tasks last
5️⃣ Check before sending: every fact is yours and correct, nothing confidential added

Bonus: ask "What would my manager want to know first?"

How do you share updates at work today: email, chat or a meeting? 👇

#AI #Claude #Productivity #Communication #Ascendra`,
  instagram: `Claude for Work, lesson 10: write a status update people actually read 📋

Paste your rough notes, say who it's for, ask for done, next and blockers, then check every fact before you send.

📌 Save this for Friday afternoon
➡️ Follow for the next Claude lesson

#AI #Claude #Productivity #AITips #Ascendra`,
  youtube: { title: 'Write a Weekly Status Update With AI in 5 Minutes (Claude for Work 10) #shorts', description: 'Lesson 10 of Claude for Work by Ascendra: five steps to turn rough notes into a short, clear weekly update with Claude, with blockers up front and every fact checked.\n#AI #Claude #Productivity #Ascendra' },
  tags: TAGS,
},
{
  day: 11, offer: 0, titleA: 'Only You Know How?', titleB: 'Write the Guide', subtitle: 'Lesson 11: turn a task into step-by-step instructions',
  why: [['users', 'Help others', 'Colleagues can cover for you'], ['clock', 'Fewer repeat questions', 'Point people to the guide'], ['list-checks', 'Fewer mistakes', 'Same steps every time']],
  steps: [['mic', 'Explain it roughly', ['Type it like you would say it', 'Order does not matter yet']], ['list-ordered', 'Ask for numbered steps', ['"Turn this into a how-to"', '"One action per step"']], ['circle-help', 'Ask what is missing', ['"What would a beginner ask?"', 'Fill the gaps yourself']], ['triangle-alert', 'Add the warnings', ['Common mistakes', 'Who to ask if stuck']], ['user-check', 'Test it on someone', ['Let a colleague follow it', 'Fix where they get stuck']]],
  do: ['Explain it in your own words', 'Let it ask you questions', 'Test it on a real person'], avoid: ['Letting it guess the steps', 'Adding passwords or private data', 'Skipping the test'],
  tip: 'Pro tip: ask "Which step is most likely to go wrong?"',
  script: { hook: ['If only you know how to do a task, that is not job security.', 'It is a problem waiting for your next day off.'], stepsIntro: 'Five steps with Claude.', steps: ['Explain the task roughly, the way you would say it.', 'Ask for numbered steps, one action each.', 'Ask what a beginner would still need to know.', 'Add common mistakes, and who to ask if stuck.', 'Let a colleague try it, then fix the gaps.'], doAvoid: 'Use your own words. Never add passwords.', cta: 'Follow Ascendra for the next Claude lesson.' },
  linkedin: `If only you know how to do it, that's a risk, not job security

Claude for Work, lesson 11.

Every team has tasks that live in one person's head. It works until that person is off sick, on holiday or busy, and then everything waits. Writing a guide feels like a big job, so it never happens. Claude makes it a ten minute job, as long as the knowledge comes from you.

1️⃣ Explain it roughly: type it the way you'd say it to a new colleague, order doesn't matter yet
2️⃣ Ask for numbered steps: "Turn this into a step-by-step guide, one action per step"
3️⃣ Ask what's missing: "What would a beginner still need to ask?" Then fill the gaps yourself
4️⃣ Add the warnings: common mistakes, and who to ask if they get stuck
5️⃣ Test it on someone: let a colleague follow it, and fix where they get stuck

Bonus: ask "Which step is most likely to go wrong?"

Which task at your work lives in just one person's head? 👇

#AI #Claude #Productivity #Teamwork #Ascendra`,
  instagram: `Claude for Work, lesson 11: turn a task only you know into a guide anyone can follow 📘

Explain it roughly, ask for numbered steps, let Claude point out the gaps, then test it on a colleague.

📌 Save this before your next holiday
➡️ Follow for the next Claude lesson

#AI #Claude #Productivity #AITips #Ascendra`,
  youtube: { title: 'Turn Any Work Task Into a Step-by-Step Guide With AI (Claude for Work 11) #shorts', description: 'Lesson 11 of Claude for Work by Ascendra: five steps to turn a task you know into a clear how-to guide with Claude, then test it on a colleague.\n#AI #Claude #Productivity #Ascendra' },
  tags: TAGS,
},
{
  day: 12, offer: 0, titleA: 'Meeting Tomorrow?', titleB: 'Prepare in Minutes', subtitle: 'Lesson 12: walk in with a goal and your answers ready',
  why: [['clock', 'Shorter meetings', 'Everyone knows the plan'], ['target', 'A clear outcome', 'Leave with a decision'], ['shield-check', 'Fewer surprises', 'Hard questions answered early']],
  steps: [['target', 'Say what you want', ['One outcome for the meeting', '"I need a decision on X"']], ['file-text', 'Share the context', ['Paste the invite and notes', 'Remove anything confidential']], ['list-ordered', 'Ask for an agenda', ['Three points, in order', 'A time for each']], ['circle-help', 'Get the hard questions', ['"What will they ask me?"', 'Prepare short answers']], ['send', 'Send it ahead', ['Agenda to everyone invited', 'The day before']]],
  do: ['Decide your goal first', 'Send the agenda early', 'Practise the hard answers'], avoid: ['Pasting confidential details', 'Ten-point agendas', 'Walking in unprepared'],
  tip: 'Pro tip: ask "What could stop us agreeing?"',
  script: { hook: ['Most meetings are not wasted in the room.', 'They are wasted the day before, when nobody prepared.'], stepsIntro: 'Five steps with Claude.', steps: ['Say the one outcome you want from the meeting.', 'Paste the invite and notes, nothing confidential.', 'Ask for a short agenda with three points.', 'Ask what questions they will put to you.', 'Send the agenda the day before.'], doAvoid: 'Decide your goal first. Never walk in unprepared.', cta: 'Follow Ascendra for the next Claude lesson.' },
  linkedin: `Most meetings are wasted the day before they happen

Claude for Work, lesson 12.

A meeting with no clear goal drifts. People talk, nothing gets decided, and another meeting gets booked. The fix is not a better meeting, it's ten minutes of preparation the day before. Claude can do most of that preparation with you, as long as you decide what you actually want.

1️⃣ Say what you want: one outcome, for example "I need a decision on the new rota"
2️⃣ Share the context: paste the invite and your notes, and take out anything confidential
3️⃣ Ask for an agenda: "Give me a three point agenda with a time for each"
4️⃣ Get the hard questions: "What are they likely to ask me?" Then prepare short answers
5️⃣ Send it ahead: share the agenda with everyone invited the day before

Bonus: ask "What could stop us agreeing?"

Do you usually get an agenda before a meeting, yes or no? 👇

#AI #Claude #Productivity #Meetings #Ascendra`,
  instagram: `Claude for Work, lesson 12: prepare for tomorrow's meeting in ten minutes 🗓️

Decide the one outcome you want, ask Claude for a short agenda and the hard questions you'll face, then send the agenda the day before.

📌 Save this for your next big meeting
➡️ Follow for the next Claude lesson

#AI #Claude #Productivity #AITips #Ascendra`,
  youtube: { title: 'Prepare for Any Meeting With AI in 10 Minutes (Claude for Work 12) #shorts', description: 'Lesson 12 of Claude for Work by Ascendra: five steps to prepare for a meeting with Claude, from one clear goal to a short agenda and answers to the hard questions.\n#AI #Claude #Productivity #Ascendra' },
  tags: TAGS,
},
{
  day: 13, offer: 0, titleA: 'Too Much Jargon?', titleB: 'Say It Simply', subtitle: 'Lesson 13: rewrite for people outside your team',
  why: [['eye', 'Easier to read', 'People finish your message'], ['message-circle', 'Fewer questions', 'Clear the first time'], ['users', 'Reach more people', 'Non-experts follow you']],
  steps: [['clipboard-paste', 'Paste your draft', ['An email, report or slide', 'Your words first']], ['users', 'Describe the reader', ['"A customer, not an expert"', 'What they already know']], ['message-square-text', 'Ask for plain English', ['"Swap jargon for everyday words"', 'Short sentences']], ['search-check', 'Check the meaning', ['Nothing important lost', 'Facts still correct']], ['mic', 'Read it aloud', ['If you stumble, simplify', 'Make the final edit yours']]],
  do: ['Name your reader', 'Explain the terms you keep', 'Read it aloud'], avoid: ['Losing key facts', 'Talking down to people', 'Pasting confidential text'],
  tip: 'Pro tip: ask "Which sentence would a newcomer misread?"',
  script: { hook: ['Jargon does not make you sound clever.', 'It makes people stop reading.'], stepsIntro: 'Five steps with Claude.', steps: ['Paste your draft, in your own words first.', 'Describe the reader and what they already know.', 'Ask for plain English and short sentences.', 'Check nothing important was lost.', 'Read it aloud, and simplify where you stumble.'], doAvoid: 'Name your reader. Never lose the key facts.', cta: 'Follow Ascendra for the next Claude lesson.' },
  linkedin: `Jargon doesn't make you sound clever. It makes people stop reading

Claude for Work, lesson 13.

Every team has its own words. Inside the team they save time. Outside it, in an email to a customer or a report for another department, they make people guess, skim or give up. Plain English is not dumbing down, it's making sure your point lands. Claude is good at this rewrite, as long as you check the meaning afterwards.

1️⃣ Paste your draft: an email, report or slide, written in your own words first
2️⃣ Describe the reader: "This is for a customer, not an expert. They know X but not Y"
3️⃣ Ask for plain English: "Swap the jargon for everyday words and keep sentences short"
4️⃣ Check the meaning: make sure nothing important was lost and every fact is still right
5️⃣ Read it aloud: wherever you stumble, simplify, and make the final edit yourself

Bonus: ask "Which sentence would a newcomer misread?"

What's one piece of work jargon you wish people would stop using? 👇

#AI #Claude #Writing #Communication #Ascendra`,
  instagram: `Claude for Work, lesson 13: turn jargon into plain English people actually read ✍️

Paste your draft, tell Claude who the reader is, ask for everyday words and short sentences, then check the meaning and read it aloud.

📌 Save this for your next report
➡️ Follow for the next Claude lesson

#AI #Claude #Writing #AITips #Ascendra`,
  youtube: { title: 'Rewrite Work Jargon in Plain English With AI (Claude for Work 13) #shorts', description: 'Lesson 13 of Claude for Work by Ascendra: five steps to turn a jargon-heavy draft into plain English with Claude, without losing the meaning.\n#AI #Claude #Writing #Ascendra' },
  tags: TAGS,
},
];
