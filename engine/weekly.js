// Weekly Instagram intro + recap reels, hosted by Ollie the Ascendra owl (a fictional character).
// One entry per week. Render with: bash render_weekly.sh <week>
module.exports = [
  {
    week: 1,
    publishDate: '2026-10-25',
    title: ['New here?', 'Start with this'],
    about: 'Ascendra teaches LinkedIn and AI skills, one simple step at a time.',
    recap: [
      ['message-circle', 'Comment your way to visibility', 'Grow without posting every day'],
      ['search', "Use LinkedIn's job tools", 'Open to Work, filters, alerts'],
      ['file-text', 'Match your CV and LinkedIn', 'Same titles, dates, keywords'],
      ['list-checks', 'Your complete checklist', 'All 14 lessons in one place'],
    ],
    script: {
      hook: "Hi, I'm Ollie from Ascendra! Here's your week.",
      recap: [
        'Comment to get seen.',
        "Use LinkedIn's job tools.",
        'Match your CV and profile.',
        'Follow your checklist.',
      ],
      cta: 'Follow for more!',
    },
    igCaption: "New here? Meet Ollie 🦉 and catch up on this week's lessons\n\n💬 Comment your way to visibility\n🔍 LinkedIn's job search tools\n📄 Match your CV and LinkedIn\n✅ Your complete LinkedIn checklist\n\n📌 Save this to catch up later\n➡️ Follow Ascendra for a new lesson every day\n\n#LinkedInTips #CareerGrowth #JobSearchTips #PersonalBranding #Ascendra",
  },
  {
    week: 2,
    publishDate: '2026-11-01',
    title: ['Missed a lesson?', 'Catch up here'],
    about: 'Ascendra teaches LinkedIn and AI skills, one simple step at a time.',
    recap: [
      ['list-checks', 'Your LinkedIn checklist', 'The full series in one place'],
      ['file-text', 'Summarise a long report', 'Fast, and safely checked'],
      ['eye', 'Seen before they click', 'Fix your tiny preview'],
      ['mail', 'Hard email, right tone', 'Say no, chase or apologise'],
    ],
    script: {
      hook: "Hoot hoot! Ollie here with your recap.",
      recap: [
        'Your LinkedIn checklist.',
        'Summarise reports safely.',
        'Fix your profile preview.',
        'Nail the hard email.',
      ],
      cta: 'Follow for more!',
    },
    igCaption: "Missed a lesson? Ollie 🦉 has your weekly catch-up\n\n✅ Your complete LinkedIn checklist\n📄 Summarise a long report with Claude, safely\n👀 Recruiters judge you before they click\n✉️ Hard email? Get the tone right\n\n📌 Save this to catch up later\n➡️ Follow Ascendra for new LinkedIn and AI lessons every week\n\n#LinkedInTips #AI #Claude #CareerGrowth #Ascendra",
  },
  {
    week: 3,
    publishDate: '2026-11-08',
    title: ['Busy week?', 'Your 4 lessons'],
    about: 'Ascendra teaches LinkedIn and AI skills, one simple step at a time.',
    recap: [
      ['briefcase', 'Easy Apply is not your friend', 'When to apply directly'],
      ['list-todo', 'A to-do list is not a plan', 'Turn it into priorities'],
      ['pen-line', 'Stop saying passionate', 'Write a better About'],
      ['search-check', 'Ask for a critique', 'Check your work first'],
    ],
    script: {
      hook: "Hello again! Ollie here.",
      recap: [
        'Skip Easy Apply.',
        'Plan your week.',
        'Drop "passionate".',
        'Get a critique first.',
      ],
      cta: 'Follow for more!',
    },
    igCaption: "Busy week? Ollie 🦉 has the 4 lessons you might have missed\n\n💼 Easy Apply is not your friend\n📝 A long to-do list is not a plan\n✍️ Stop saying \"passionate\" in your About section\n🔎 Ask Claude to critique your draft before you send it\n\n📌 Save this to catch up later\n➡️ Follow Ascendra for new LinkedIn and AI lessons every week\n\n#LinkedInTips #AI #Claude #CareerGrowth #Ascendra",
  },
  {
    week: 4,
    publishDate: '2026-11-22',
    title: ['Short on time?', 'Here is your week'],
    about: 'Ascendra teaches LinkedIn and AI skills, one simple step at a time.',
    recap: [
      ['list-checks', 'Looks complete?', 'Fill the sections people skip'],
      ['mic', 'Rehearse your interview', 'Let Claude ask the questions'],
      ['brain', 'Learn something new faster', 'Explain, check, then quiz'],
    ],
    script: {
      hook: "Hey there! Ollie's weekly catch-up.",
      recap: [
        'Finish your profile.',
        'Rehearse your interview.',
        'Learn faster with quizzes.',
      ],
      cta: 'Follow for more!',
    },
    igCaption: "Short on time? Ollie 🦉 has this week's lessons in one quick catch-up\n\n✅ Your LinkedIn profile is not as complete as you think\n🎤 Rehearse your interview with Claude\n🧠 Learn a new topic faster: explain, check, then quiz\n\n📌 Save this to catch up later\n➡️ Follow Ascendra for new LinkedIn and AI lessons every week\n\n#LinkedInTips #AI #Claude #CareerGrowth #Ascendra",
  },
  {
    week: 5,
    publishDate: '2026-11-29',
    title: ['Two quick wins', 'for your week'],
    about: 'Ascendra teaches LinkedIn and AI skills, one simple step at a time.',
    recap: [
      ['layout-list', 'Status updates people read', 'Done, next, blockers'],
      ['list-ordered', 'Write the guide', 'Turn a task into clear steps'],
    ],
    script: {
      hook: "Hello again! Ollie here with your recap.",
      recap: [
        'Shorter status updates.',
        'Write the how-to guide.',
      ],
      cta: 'Follow for more!',
    },
    igCaption: "Two quick wins from Ollie 🦉 for your work week\n\n📋 Write a status update people actually read: done, next, blockers\n📘 Turn a task only you know into a guide anyone can follow\n\n📌 Save this to catch up later\n➡️ Follow Ascendra for new LinkedIn and AI lessons every week\n\n#AI #Claude #Productivity #CareerGrowth #Ascendra",
  },
];
