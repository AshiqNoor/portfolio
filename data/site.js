/*
  All content for the portfolio and the resume pages lives in this file.
  Change text here and every page picks it up. There is no HTML to edit.

  TODO(Q1) to TODO(Q9) mark facts that still need Ashiq's answer.
  Anything set to null stays hidden on the site until it has a value.

  This file is public once the site is deployed, so clear every TODO first
  and never store private details here (see Q1).

  Cover letters: {company}, {manager} and {position} are replaced live.
  {name}, {email}, {linkedin}, {portfolio} and {voidhex} are filled from this file.
*/
window.SITE = {
  profile: {
    name: "Muhammad Ashiq An Noor",
    shortName: "Ashiq An Noor",
    city: "Dhaka, Bangladesh",
    address: "Khilkhet, Dhaka-1229, Bangladesh",
    email: "ashiq440@gmail.com",
    // TODO(Q1): the phone number is left out on purpose. Adding it here publishes it,
    // even if the page hides it.
    phone: null,
    github: { label: "github.com/AshiqNoor", url: "https://github.com/AshiqNoor" },
    linkedin: { label: "linkedin.com/in/ashiq-an-noor", url: "https://www.linkedin.com/in/ashiq-an-noor" },
    portfolio: { label: "ashiqnoor.github.io/portfolio", url: "https://ashiqnoor.github.io/portfolio/" },
  },

  experience: [
    {
      id: "riseup",
      title: "Software Engineer (Flutter)",
      company: "Riseup Labs",
      place: "Dhaka",
      start: "Nov 2022",
      end: "Present",
    },
    {
      // TODO(Q9): add one or two lines on what you coordinated. No bullets are shown until then.
      id: "ezze",
      title: "Project Coordinator",
      company: "Ezze Technology Limited",
      place: null,
      start: "Jun 2021",
      end: "Feb 2022",
    },
    {
      id: "projanmo",
      title: "Software Engineer",
      company: "Projanmo IT (Pvt.) Ltd",
      place: null,
      start: "Feb 2016",
      end: "Oct 2018",
    },
  ],

  education: [
    { degree: "B.Sc. in Computer Science and Engineering", school: "University of Asia Pacific", result: "CGPA 3.44", year: "2014" },
    { degree: "Higher Secondary Certificate (HSC)", school: null, result: "GPA 3.60", year: "2009" },
    { degree: "Secondary School Certificate (SSC)", school: null, result: "GPA 4.56", year: "2007" },
  ],

  languages: [
    { name: "Bangla", level: "native" },
    { name: "English", level: "working proficiency" },
    { name: "Hindi", level: "elementary" },
  ],

  /*
    The same seven projects, with the same wording, appear on every resume.
    Each role only changes their order (see projectOrder).
    "filters" decides which filter chips show a project on the portfolio.
  */
  projects: [
    {
      id: "trainr",
      name: "trainr",
      short: "trainr",
      note: "Current work",
      type: "Client project",
      client: "Think37 Ltd, via Riseup Labs",
      role: "Software Engineer (Flutter)",
      when: "Ongoing", // TODO(Q2): start year, if you want one shown.
      platforms: ["iOS", "Android"],
      line: "AI fitness coaching platform with an AI coach, challenges, XP, streaks and leaderboards, Apple Health and Google Fit sync, and subscription payments.",
      outcome: "In active development on iOS and Android.",
      tech: ["Flutter", "AI coach", "Apple Health", "Google Fit", "Subscriptions"],
      filters: ["flutter", "android", "ios", "fullstack", "design", "ai-engineer"],
      links: [], // TODO(Q4): App Store, Google Play or website links.
    },
    {
      // TODO(Q2): framework, platforms, year, employer and links are not confirmed.
      id: "ureport",
      name: "U-Report",
      short: "U-Report",
      note: "Offline surveys",
      type: null,
      client: null,
      role: null,
      when: null,
      platforms: null,
      line: "Youth-feedback app on RapidPro with offline survey capture and sync.",
      outcome: "Surveys are captured offline and synced later.",
      tech: ["RapidPro", "Offline capture", "Sync"],
      filters: ["fullstack"], // TODO(Q2): add "flutter", "android" and "ios" once confirmed.
      links: [],
    },
    {
      // TODO(Q2): framework, platforms, year, employer and links are not confirmed.
      id: "oosc",
      name: "Out of School Children in BD",
      short: "Out of School Children",
      note: "UNICEF",
      type: null,
      client: "UNICEF",
      role: null,
      when: null,
      platforms: null,
      line: "Assessment data-entry app for UNICEF with role-based login.",
      outcome: "Assessment data goes in through role-based accounts.",
      tech: ["Data entry", "Role-based login"],
      filters: [], // TODO(Q2)
      links: [],
    },
    {
      // TODO(Q2): framework, platforms, year, employer and links are not confirmed.
      id: "nutrition",
      name: "Adolescent Nutrition Reporting",
      short: "Adolescent Nutrition",
      note: "Teacher reports",
      type: null,
      client: null,
      role: null,
      when: null,
      platforms: null,
      line: "Reporting app that teachers use for adolescent nutrition.",
      outcome: "Teachers report from the app.",
      tech: ["Reporting"],
      filters: [], // TODO(Q2)
      links: [],
    },
    {
      id: "zerosum",
      name: "ZeroSum: Math Tile Rush",
      short: "ZeroSum",
      note: "On Google Play",
      type: "Personal project",
      client: null,
      role: "Independent developer and publisher",
      when: "Oct 2026",
      platforms: ["Android"],
      line: "Math tile game, independently published on Google Play under GlitchCore Studios, with in-app purchases, Crashlytics, Analytics and Play Console release management.",
      outcome: "Published on Google Play in October 2026.",
      tech: ["In-app purchases", "Firebase Crashlytics", "Firebase Analytics", "Google Play Console"], // TODO(Q3): Unity or Flutter?
      filters: ["android", "design", "game-dev"], // TODO(Q3): add "flutter" if it was built in Flutter.
      links: [], // TODO(Q3): Google Play link.
    },
    {
      // TODO(Q2): framework, platforms, year and links are not confirmed.
      id: "grido",
      name: "Grido for Facebook",
      short: "Grido",
      note: "Photo editor",
      type: "Work project",
      client: null,
      role: "Software Engineer, Riseup Labs",
      when: null,
      platforms: null,
      line: "Photo-editing app built at Riseup Labs.",
      outcome: null,
      tech: ["Photo editing"],
      filters: ["design"], // TODO(Q2): add "flutter", "android" and "ios" once confirmed.
      links: [],
    },
    {
      id: "voidhex",
      name: "VOIDHEX",
      short: "VOIDHEX",
      note: "Playable prototype",
      type: "Personal project",
      client: null,
      role: "Independent developer",
      when: "In development",
      platforms: ["Browser"],
      line: "4-player online multiplayer battle game on a hex grid, built in Unity WebGL. In development, with a prototype playable in the browser.",
      outcome: "The prototype is playable in the browser.",
      tech: ["Unity", "WebGL", "Online multiplayer"], // TODO(Q7): what runs the multiplayer server?
      filters: ["game-dev"],
      links: [{ label: "Play in browser", url: "https://glitchcorestudios.itch.io/voidhex" }],
    },
  ],

  home: {
    headline: "Flutter & Game Developer",
    line: "I build production mobile apps in Flutter, and I publish games of my own.",
    boardCaption: "Seven projects. Pick a tile.",
    featured: [
      {
        projects: ["trainr"],
        title: "trainr",
        status: "Ongoing",
        text: "An AI fitness coaching platform for Think37 Ltd, developed at Riseup Labs. People train with an AI coach, join challenges and keep streaks going. The app syncs with Apple Health and Google Fit and handles subscription payments.",
        tech: ["Flutter", "AI coach", "Apple Health", "Google Fit", "Subscriptions"],
        platform: "iOS and Android",
        image: null, // One or two screenshots you are allowed to publish would help here.
      },
      {
        projects: ["zerosum"],
        title: "ZeroSum: Math Tile Rush",
        status: "On Google Play",
        text: "My own math tile game, published under GlitchCore Studios in October 2026. I manage its in-app purchases, crash reports, analytics and Play Console releases.",
        tech: ["In-app purchases", "Crashlytics", "Analytics", "Play Console"],
        platform: "Android",
        image: null, // Screenshots from your Play listing would work.
      },
      {
        projects: ["voidhex"],
        title: "VOIDHEX",
        status: "In development, playable prototype",
        text: "A 4-player online battle game on a hex grid. The prototype runs in your browser with nothing to install.",
        tech: ["Unity", "WebGL", "Online multiplayer"],
        platform: "Browser",
        image: { src: "assets/img/voidhex-cover.jpg", alt: "VOIDHEX cover art: the game's name in glowing crystal letters inside a hexagonal ring" },
      },
      {
        projects: ["ureport", "oosc"],
        title: "U-Report and UNICEF apps",
        status: null, // TODO(Q2)
        text: "Two data-collection apps. U-Report gathers youth feedback through RapidPro, capturing surveys offline and syncing them later. Out of School Children in BD handles assessment data entry for UNICEF, with role-based login.",
        tech: ["RapidPro", "Offline sync", "Role-based login"],
        platform: null, // TODO(Q2)
        image: null,
      },
    ],
    // Each group names the projects that back it up.
    skills: [
      { name: "Flutter apps", items: ["Flutter", "Dart", "Riverpod", "Provider", "Clean Architecture", "MVVM", "Repository Pattern", "Material Design", "Responsive UI"], shownIn: ["trainr"] },
      { name: "Offline and data", items: ["Offline-first sync", "SQLite", "Hive", "SharedPreferences", "REST APIs (Dio, HTTP)", "JSON"], shownIn: ["ureport"] },
      { name: "Accounts, health and payments", items: ["Biometric, PIN and session authentication", "Role-based login", "Apple Health", "Google Fit", "Payment gateways", "Subscriptions"], shownIn: ["trainr", "oosc"] },
      { name: "Firebase", items: ["Auth", "Firestore", "Cloud Messaging", "Crashlytics", "Analytics"], shownIn: ["zerosum"] },
      { name: "Games", items: ["Unity", "Unity WebGL", "Online multiplayer", "In-app purchases"], shownIn: ["voidhex", "zerosum"] },
      { name: "Release and tools", items: ["Google Play Console", "App Store", "TestFlight", "Git", "Postman", "Figma", "Android Studio", "VS Code"], shownIn: ["zerosum", "trainr"] },
    ],
    experienceFrom: "flutter", // The home timeline reuses this role's bullets.
    contactLine: "Have a role or a project in mind? Send me an email.",
  },

  letters: {
    defaults: { company: "[Company Name]", manager: "Hiring Manager" },
    subject: "Application for {position} \u2014 {name} ({keywords})",
    greeting: "Dear {manager},",
    signature: ["Kind regards,", "{name}", "{email}", "{linkedin}", "{portfolio}"],
  },

  roles: [
    /* ------------------------------------------------------------ 1. Flutter */
    {
      slug: "flutter",
      label: "Flutter",
      position: "Flutter Developer",
      headline: "Flutter Developer for Android and iOS",
      keywords: ["Flutter", "Dart", "Riverpod", "Clean Architecture"],
      summary:
        "Flutter developer at Riseup Labs in Dhaka since November 2022, building cross-platform apps for Android and iOS. Currently working on trainr, an AI fitness coaching platform with Apple Health and Google Fit sync, gamification and subscription payments. Experienced with Clean Architecture, MVVM, Riverpod, Provider, offline-first sync and Firebase, through to Google Play and App Store releases. Independently published ZeroSum: Math Tile Rush on Google Play in October 2026.",
      skills: [
        { name: "App development", items: ["Flutter", "Dart", "Riverpod", "Provider", "Material Design", "responsive UI"] },
        { name: "Architecture", items: ["Clean Architecture", "MVVM", "Repository Pattern"] },
        { name: "Data and APIs", items: ["REST APIs (Dio, HTTP)", "JSON", "SQLite", "Hive", "SharedPreferences", "offline-first sync"] },
        { name: "Firebase", items: ["Auth", "Firestore", "Cloud Messaging (FCM)", "Crashlytics", "Analytics"] },
        { name: "Accounts and payments", items: ["biometric, PIN and session authentication", "payment gateways", "third-party SDKs"] },
        { name: "Release and tools", items: ["Google Play Console", "App Store", "TestFlight", "Git (GitHub, GitLab)", "Postman", "Figma", "Android Studio", "VS Code"] },
      ],
      bullets: {
        riseup: [
          "Build trainr, an AI fitness coaching platform for Think37 Ltd, in Flutter for Android and iOS.",
          "Work on its AI coach, challenges, XP, streaks and leaderboards, along with Apple Health and Google Fit sync and subscription payments.", // TODO(Q4): keep only the parts you built.
          "Structure apps with Clean Architecture, MVVM and the Repository Pattern, using Riverpod and Provider for state.",
          "Integrate REST APIs with Dio and HTTP, and build offline-first sync on SQLite, Hive and SharedPreferences.",
          "Add biometric, PIN and session authentication, payment gateways and third-party SDKs.",
          "Release through Google Play Console, TestFlight and the App Store, and monitor apps with Firebase Crashlytics and Analytics.",
        ],
        ezze: [],
        projanmo: ["Built Windows desktop applications in C# and WinForms."],
      },
      principles: [
        { title: "Assume the signal will drop", text: "Save locally first, then sync. The app should stay useful without a connection." },
        { title: "Keep widgets thin", text: "Business rules live in view models and repositories, so a screen can change safely." },
        { title: "Stay with the release", text: "Shipping includes reading the crash reports that come after it." },
      ],
      projectOrder: ["trainr", "ureport", "oosc", "nutrition", "grido", "zerosum", "voidhex"],
      email: [
        "I am applying for the {position} role at {company}. I am a Software Engineer at Riseup Labs in Dhaka, where I have built Flutter apps since November 2022.",
        "I currently work on trainr, an AI fitness coaching platform for Android and iOS. It has an AI coach, challenges and leaderboards, Apple Health and Google Fit sync, and subscription payments. I work with Riverpod, Provider, REST APIs and Firebase, and I structure apps with Clean Architecture.",
        "I also published my own game, ZeroSum: Math Tile Rush, on Google Play in October 2026, and I manage its releases, in-app purchases and crash reports.",
        "My resume is attached. I would be glad to hear what {company} is building and talk about where I could help.",
      ],
      text: [
        "I am writing to apply for the {position} position at {company}. I am a Flutter developer at Riseup Labs in Dhaka, where I have worked since November 2022.",
        "I currently work on trainr, an AI fitness coaching platform for Android and iOS, built for Think37 Ltd. It combines an AI coach with challenges, XP, streaks and leaderboards, syncs with Apple Health and Google Fit, and supports subscription payments.",
        "I structure apps with Clean Architecture, MVVM and the Repository Pattern, and manage state with Riverpod and Provider. I have worked with offline-first sync on SQLite and Hive, REST APIs, payment gateways, and biometric, PIN and session authentication. I also handle releases on Google Play and the App Store, and use Firebase Crashlytics to follow problems after launch.",
        "In October 2026 I independently published ZeroSum: Math Tile Rush on Google Play, with in-app purchases and analytics.",
        "You can see my projects at {portfolio}. I would welcome the chance to discuss the role.",
      ],
    },

    /* ------------------------------------------------------------ 2. Android */
    {
      // TODO(Q5): Kotlin, Java and Jetpack Compose are not claimed anywhere below.
      // The headline says "Flutter" instead of "Native" until you confirm native work.
      slug: "android",
      label: "Android",
      position: "Android Developer",
      headline: "Android Developer (Flutter)",
      keywords: ["Android", "Flutter", "Firebase", "Google Play"],
      summary:
        "Android developer who builds with Flutter. At Riseup Labs in Dhaka since November 2022, working with Google Fit sync, biometric login, offline-first storage, payments and Firebase. Independently published ZeroSum: Math Tile Rush on Google Play in October 2026 and manages its Play Console releases, in-app purchases and crash reports. Structures apps with MVVM, Clean Architecture and the Repository Pattern.",
      skills: [
        { name: "App development", items: ["Android apps with Flutter", "Dart", "Material Design", "responsive UI", "Android Studio"] },
        { name: "Device features", items: ["Google Fit sync", "biometric, PIN and session authentication", "push notifications (FCM)"] },
        { name: "Storage and sync", items: ["SQLite", "Hive", "SharedPreferences", "offline-first sync", "REST APIs (Dio, HTTP)", "JSON"] },
        { name: "Architecture", items: ["MVVM", "Clean Architecture", "Repository Pattern", "Riverpod", "Provider"] },
        { name: "Release", items: ["Google Play Console", "in-app purchases", "Firebase Crashlytics", "Firebase Analytics"] },
        { name: "Tools", items: ["Git (GitHub, GitLab)", "Postman", "Figma", "VS Code"] },
      ],
      bullets: {
        riseup: [
          "Build Android apps in Flutter, including trainr, an AI fitness coaching platform for Think37 Ltd.",
          "Integrate Google Fit sync, subscription payments and third-party SDKs.",
          "Store data on the device with SQLite, Hive and SharedPreferences, and sync it through REST APIs for offline-first use.",
          "Add biometric, PIN and session authentication.",
          "Organise code with MVVM, Clean Architecture and the Repository Pattern.",
          "Manage Google Play Console releases and track stability with Firebase Crashlytics.",
        ],
        ezze: [],
        projanmo: ["Built Windows desktop applications in C# and WinForms."],
      },
      principles: [
        { title: "Plan for modest phones", text: "Small screens, little storage and weak signal are normal conditions for an Android app." },
        { title: "Follow Material where it helps", text: "Familiar patterns leave less to learn. Custom design goes where the product needs it." },
        { title: "Own the Play Console", text: "Releases, purchases and crash reports need the same care as code." },
      ],
      projectOrder: ["trainr", "zerosum", "ureport", "oosc", "nutrition", "grido", "voidhex"],
      email: [
        "I am applying for the {position} role at {company}. I build Android apps with Flutter at Riseup Labs in Dhaka, where I have worked since November 2022.",
        "My current project, trainr, is an AI fitness coaching platform with Google Fit sync and subscription payments. My work also covers offline-first storage with SQLite and Hive, biometric login and Firebase, structured with MVVM and Clean Architecture.",
        "I know Google Play from my own app as well. I published ZeroSum: Math Tile Rush in October 2026 and manage its Play Console releases, in-app purchases and Crashlytics reports.",
        "My resume is attached. I would be happy to walk you through any of this work.",
      ],
      text: [
        "I am writing to apply for the {position} position at {company}. I build Android apps with Flutter at Riseup Labs in Dhaka, where I have worked since November 2022.",
        "I currently work on trainr, an AI fitness coaching platform built for Think37 Ltd. It syncs with Google Fit, runs challenges and leaderboards, and supports subscription payments.",
        "My experience covers offline-first storage and sync with SQLite and Hive, biometric, PIN and session authentication, payment gateways, third-party SDKs and Firebase Cloud Messaging. I organise code with MVVM, Clean Architecture and the Repository Pattern.",
        "I also publish on Google Play myself. ZeroSum: Math Tile Rush went live in October 2026, and I manage its Play Console releases, in-app purchases and crash reports.",
        "My projects are at {portfolio}. I would welcome the chance to talk about the role.",
      ],
    },

    /* ---------------------------------------------------------------- 3. iOS */
    {
      // TODO(Q6): Swift, SwiftUI and Xcode are not claimed anywhere below.
      slug: "ios",
      label: "iOS",
      position: "iOS Developer",
      headline: "iOS Developer (Flutter)",
      keywords: ["iOS", "Flutter", "TestFlight", "Apple Health"],
      summary:
        "iOS developer who delivers with Flutter. At Riseup Labs in Dhaka since November 2022, currently working on trainr, an AI fitness coaching platform on iOS and Android with Apple Health sync and subscription payments. Handles TestFlight and App Store releases, biometric authentication and Firebase, in apps structured with Clean Architecture and MVVM.",
      skills: [
        { name: "App development", items: ["iOS apps with Flutter", "Dart", "responsive UI"] },
        { name: "Apple services", items: ["Apple Health sync", "TestFlight", "App Store releases", "subscription payments"] },
        { name: "Accounts and data", items: ["biometric, PIN and session authentication", "REST APIs (Dio, HTTP)", "JSON", "SQLite", "Hive", "offline-first sync"] },
        { name: "Architecture", items: ["Clean Architecture", "MVVM", "Repository Pattern", "Riverpod", "Provider"] },
        { name: "Firebase", items: ["Auth", "Firestore", "Cloud Messaging (FCM)", "Crashlytics", "Analytics"] },
        { name: "Tools", items: ["Git (GitHub, GitLab)", "Postman", "Figma", "VS Code"] },
      ],
      bullets: {
        riseup: [
          "Build trainr for iOS in Flutter for Think37 Ltd, with Apple Health sync and subscription payments.",
          "Take iOS builds through TestFlight to App Store release.", // TODO(Q6): which apps?
          "Build responsive interfaces shared across iOS and Android.",
          "Add biometric, PIN and session authentication.",
          "Structure apps with Clean Architecture and MVVM, using Riverpod and Provider for state.",
          "Monitor releases with Firebase Crashlytics and Analytics.",
        ],
        ezze: [],
        projanmo: ["Built Windows desktop applications in C# and WinForms."],
      },
      principles: [
        { title: "Make shared code feel at home", text: "One codebase still has to behave the way iPhone users expect." },
        { title: "Ask for health data carefully", text: "Request only what a feature needs, and say why." },
        { title: "Get to TestFlight early", text: "Real devices show problems that a simulator hides." },
      ],
      projectOrder: ["trainr", "ureport", "oosc", "nutrition", "grido", "zerosum", "voidhex"],
      email: [
        "I am applying for the {position} role at {company}. I am a Software Engineer at Riseup Labs in Dhaka, and I deliver iOS apps with Flutter.",
        "I currently work on trainr, an AI fitness coaching platform on iOS and Android with Apple Health sync and subscription payments. I take builds through TestFlight and App Store release, add biometric and session authentication, and check stability with Firebase Crashlytics.",
        "My resume is attached. I would be glad to talk about the iOS work at {company} and how I could support it.",
      ],
      text: [
        "I am writing to apply for the {position} position at {company}. I deliver iOS apps with Flutter at Riseup Labs in Dhaka, where I have worked since November 2022.",
        "My current project is trainr, an AI fitness coaching platform for Think37 Ltd. On iOS it syncs with Apple Health and supports subscription payments, alongside an AI coach, challenges, streaks and leaderboards.",
        "I handle TestFlight builds and App Store releases. I also work with biometric, PIN and session authentication, offline-first sync, REST APIs, payment gateways and third-party SDKs, in apps structured with Clean Architecture and MVVM.",
        "I care about shared code still feeling right on an iPhone, and about asking for health data only when a feature needs it.",
        "My projects are at {portfolio}. I would welcome a conversation about the role.",
      ],
    },

    /* --------------------------------------------------------- 4. Full stack */
    {
      // TODO(Q7): Node.js is not claimed anywhere below. Once confirmed, add it to the
      // headline, keywords, "Backend services" and both letters.
      slug: "fullstack",
      label: "Full Stack",
      position: "Full Stack Developer",
      headline: "Full Stack Developer (Flutter and Firebase)",
      keywords: ["Flutter", "Firebase", "REST APIs", "Offline Sync"],
      summary:
        "Mobile-focused full stack developer. At Riseup Labs in Dhaka since November 2022, building Flutter apps along with the data layer that connects them to backend services: REST APIs, Firebase Auth and Firestore, offline-first sync, sessions and payments. Earlier built C# desktop applications at Projanmo IT. As a personal project, developing VOIDHEX, a 4-player online multiplayer game with a playable prototype.",
      skills: [
        { name: "App", items: ["Flutter", "Dart", "Riverpod", "Provider", "Material Design", "responsive UI"] },
        { name: "Backend services", items: ["Firebase Auth", "Firestore", "Cloud Messaging (FCM)", "REST APIs", "JSON"] },
        { name: "Data and sync", items: ["SQLite", "Hive", "SharedPreferences", "offline-first sync", "Repository Pattern"] },
        { name: "Accounts and payments", items: ["biometric, PIN and session authentication", "role-based login", "payment gateways", "subscriptions"] },
        { name: "Architecture", items: ["Clean Architecture", "MVVM"] },
        { name: "Code and tools", items: ["Dart", "C#", "Git (GitHub, GitLab)", "Postman", "Android Studio", "VS Code"] },
      ],
      bullets: {
        riseup: [
          "Build Flutter apps for Android and iOS, including trainr, an AI fitness coaching platform for Think37 Ltd.",
          "Integrate REST APIs with Dio and HTTP, keeping a repository layer between the network and the interface.",
          "Use Firebase Auth, Firestore and Cloud Messaging as backend services.",
          "Build offline-first sync between local SQLite or Hive storage and remote data.",
          "Integrate payment gateways, subscriptions, session authentication and third-party SDKs.",
          "Test APIs with Postman and follow production issues in Firebase Crashlytics.",
        ],
        ezze: [],
        projanmo: ["Built Windows desktop applications in C# and WinForms."],
      },
      principles: [
        { title: "Agree on the API first", text: "A clear contract lets the app and the backend move at the same time." },
        { title: "Expect requests to fail", text: "Timeouts, retries and offline queues belong in the first version." },
        { title: "Give each piece of data one owner", text: "Sync gets simpler once it is clear which side wins." },
      ],
      projectOrder: ["trainr", "ureport", "voidhex", "oosc", "nutrition", "zerosum", "grido"],
      email: [
        "I am applying for the {position} role at {company}. I am a Software Engineer at Riseup Labs in Dhaka, where I build Flutter apps and the data layer that connects them to backend services.",
        "My work covers REST API integration, Firebase Auth and Firestore, offline-first sync, session handling and payment gateways. I currently work on trainr, an AI fitness coaching platform with leaderboards, health data sync and subscriptions. Earlier I built C# desktop applications at Projanmo IT.",
        "As a personal project I am developing VOIDHEX, a 4-player online multiplayer game. Its prototype already runs in the browser.",
        "My resume is attached. I would be glad to talk about how {company} splits work between app and backend, and where I would fit.",
      ],
      text: [
        "I am writing to apply for the {position} position at {company}. I am a mobile-focused developer at Riseup Labs in Dhaka. Since November 2022 I have built Flutter apps and the data layer that connects them to backend services.",
        "On the app side I use Flutter with Riverpod, Provider and Clean Architecture. On the data side I work with REST APIs, Firebase Auth, Firestore and Cloud Messaging, and offline-first sync between the device and remote data. I have also integrated payment gateways, session authentication and third-party SDKs.",
        "My current project is trainr, an AI fitness coaching platform for Think37 Ltd with challenges, leaderboards, health data sync and subscription payments.",
        "Earlier I built Windows desktop applications in C# at Projanmo IT. I am also developing VOIDHEX, a 4-player online multiplayer game with a prototype you can play in the browser.",
        "My projects are at {portfolio}. I would welcome the chance to discuss the role.",
      ],
    },

    /* ------------------------------------------------------------- 5. Design */
    {
      // TODO(Q8): which screens or apps did you design yourself in Figma? The text below
      // says you work in Figma and build the interface, and claims no sole design credit.
      slug: "design",
      label: "Design",
      position: "UI/UX Designer",
      headline: "UI/UX Designer for Mobile Apps",
      keywords: ["Figma", "Mobile UI", "Material Design", "Flutter"],
      summary:
        "UI/UX designer for mobile apps with an engineering background. Works in Figma and builds responsive Material Design interfaces in Flutter at Riseup Labs in Dhaka, where current work is trainr, an AI fitness coaching platform. Product experience covers fitness coaching, youth surveys, teacher reporting and photo editing, plus two personal games.",
      skills: [
        { name: "Design", items: ["Figma", "mobile app design", "Material Design", "responsive UI"] },
        { name: "Product patterns", items: ["gamification (XP, streaks, leaderboards)", "surveys and data entry", "offline use", "role-based login"] },
        { name: "Build", items: ["Flutter", "Dart", "Riverpod", "Provider"] },
        { name: "Platforms", items: ["Android", "iOS", "browser (Unity WebGL)"] },
        { name: "After release", items: ["Firebase Analytics", "Firebase Crashlytics"] },
        { name: "Tools", items: ["Git (GitHub, GitLab)", "Android Studio", "VS Code"] },
      ],
      bullets: {
        riseup: [
          "Take mobile interfaces from Figma to responsive Flutter screens for Android and iOS.",
          "Build the interface for trainr, an AI fitness coaching platform for Think37 Ltd, including its AI coach, challenges, XP, streaks and leaderboards.", // TODO(Q4)
          "Apply Material Design and responsive layouts in shipped apps.",
          "Worked on Grido for Facebook, a photo-editing app.",
          "Use Firebase Analytics to see how people use released apps.",
        ],
        ezze: [],
        projanmo: ["Built Windows desktop interfaces in C# and WinForms."],
      },
      principles: [
        { title: "Design the awkward states", text: "Empty, offline and error screens get the same care as the main path." },
        { title: "Give each screen one job", text: "If a screen needs explaining, it is doing too much." },
        { title: "Design what can be built", text: "Knowing how a layout is built in Flutter keeps the design realistic." },
      ],
      projectOrder: ["trainr", "grido", "zerosum", "voidhex", "ureport", "nutrition", "oosc"],
      email: [
        "I am applying for the {position} role at {company}. I work on mobile interfaces in Figma and build them in Flutter, currently as a Software Engineer at Riseup Labs in Dhaka.",
        "My current project is trainr, an AI fitness coaching platform with an AI coach, challenges, streaks and leaderboards. I have also worked on survey, teacher reporting and photo-editing apps, each for a very different group of people.",
        "Because I also write the code, I think about small screens, lost connections and empty states from the start.",
        "My resume is attached, and I would be happy to walk you through the projects.",
      ],
      text: [
        "I am writing to apply for the {position} position at {company}. I work on mobile interfaces in Figma and build them in Flutter at Riseup Labs in Dhaka, where I have worked since November 2022.",
        "I currently work on trainr, an AI fitness coaching platform for Think37 Ltd. Its interface covers an AI coach, challenges, XP, streaks and leaderboards on both iOS and Android.",
        "My other projects include U-Report, a youth-feedback app that captures surveys offline, a reporting app for teachers, and Grido for Facebook, a photo-editing app. I work with Material Design and responsive layouts, and I use Firebase Analytics to see how released apps are used.",
        "Because I also write the code, I think about small screens, lost connections and empty states from the start.",
        "My projects are at {portfolio}. I would welcome the chance to show you the work behind them.",
      ],
    },

    /* -------------------------------------------------------- 6. AI engineer */
    {
      // TODO(Q4): which AI API does trainr use, and what did you build in the AI coach?
      // No model, provider, prompt or RAG work is claimed anywhere below.
      slug: "ai-engineer",
      label: "AI",
      position: "AI Engineer",
      headline: "AI Engineer for Mobile Products",
      keywords: ["AI Features", "Claude Code", "Flutter", "API Integration"],
      summary:
        "Software engineer working on AI features in mobile products. At Riseup Labs in Dhaka since November 2022, currently on trainr, an AI fitness coaching platform with an AI coach, built for Think37 Ltd. Uses Claude Code daily for AI-assisted development. Brings the engineering an AI feature depends on: Flutter, REST APIs, Firebase, offline-first sync and store releases.",
      skills: [
        { name: "AI in practice", items: ["AI coach feature (trainr)", "AI-assisted development with Claude Code"] },
        { name: "App engineering", items: ["Flutter", "Dart", "Riverpod", "Provider", "Android", "iOS"] },
        { name: "APIs and data", items: ["REST APIs (Dio, HTTP)", "JSON", "Firestore", "SQLite", "Hive", "offline-first sync"] },
        { name: "Architecture", items: ["Clean Architecture", "MVVM", "Repository Pattern"] },
        { name: "Release and monitoring", items: ["Google Play Console", "TestFlight", "App Store", "Firebase Crashlytics", "Firebase Analytics"] },
        { name: "Tools", items: ["Claude Code", "Git (GitHub, GitLab)", "Postman", "VS Code"] },
      ],
      bullets: {
        riseup: [
          "Work on trainr, an AI fitness coaching platform for Think37 Ltd, including its AI coach.", // TODO(Q4)
          "Build the product around the coach: challenges, XP, streaks, leaderboards, health data sync and subscription payments.",
          "Use Claude Code daily in an AI-assisted development workflow.",
          "Integrate REST APIs and JSON data with Dio and HTTP.",
          "Apply Clean Architecture and the Repository Pattern so a service can change without rewriting screens.",
          "Monitor released apps with Firebase Crashlytics and Analytics.",
        ],
        ezze: [],
        projanmo: ["Built Windows desktop applications in C# and WinForms."],
      },
      principles: [
        { title: "Review AI output like any other code", text: "A change that nobody can explain does not go in." },
        { title: "Plan for wrong answers", text: "An AI feature needs limits, a fallback and an easy way to correct it." },
        { title: "Use AI where it earns its place", text: "If a simple rule solves the problem, use the rule." },
      ],
      projectOrder: ["trainr", "voidhex", "zerosum", "ureport", "oosc", "nutrition", "grido"],
      email: [
        "I am applying for the {position} role at {company}. I am a Software Engineer at Riseup Labs in Dhaka, currently working on trainr, a fitness coaching platform with an AI coach.",
        "I work on the product side of AI: putting the feature into a mobile app, and handling the APIs, data, payments and monitoring around it. I also use Claude Code daily, and I review what it writes as carefully as any other code.",
        "My background is Flutter, Firebase, REST APIs and offline-first sync, with releases on Google Play and the App Store.",
        "My resume is attached. I would like to hear which problems {company} wants AI to solve.",
      ],
      text: [
        "I am writing to apply for the {position} position at {company}. I am a Software Engineer at Riseup Labs in Dhaka, where I have worked since November 2022.",
        "I currently work on trainr, an AI fitness coaching platform for Think37 Ltd. It pairs an AI coach with challenges, streaks and leaderboards, syncs with Apple Health and Google Fit, and supports subscription payments.",
        "I use Claude Code daily for AI-assisted development, and I review its output as carefully as any other code. In products, I believe an AI feature needs limits, a fallback and an easy way to correct it.",
        "Around the AI I bring the app engineering it depends on: Flutter, REST APIs, Firebase, offline-first sync, Clean Architecture, and releases on Google Play and the App Store.",
        "My projects are at {portfolio}. I would welcome the chance to discuss the role.",
      ],
    },

    /* ----------------------------------------------------- 7. Game developer */
    {
      slug: "game-dev",
      label: "Games",
      position: "Game Developer",
      headline: "Game Developer (Unity)",
      keywords: ["Unity", "WebGL", "Multiplayer", "Google Play"],
      summary:
        "Game developer publishing independently as GlitchCore Studios. Released ZeroSum: Math Tile Rush on Google Play in October 2026, with in-app purchases, Crashlytics, Analytics and Play Console release management. Now developing VOIDHEX, a 4-player online multiplayer battle game on a hex grid in Unity WebGL, with a prototype playable in the browser. Also builds gamified features at Riseup Labs, including XP, streaks and leaderboards for trainr.",
      skills: [
        { name: "Game development", items: ["Unity", "Unity WebGL", "C#", "online multiplayer", "hex-grid gameplay"] },
        { name: "Publishing", items: ["Google Play Console", "itch.io", "in-app purchases", "release management"] },
        { name: "Player systems", items: ["XP", "streaks", "leaderboards", "challenges"] },
        { name: "Monitoring", items: ["Firebase Crashlytics", "Firebase Analytics"] },
        { name: "Mobile", items: ["Flutter", "Dart", "Android", "iOS", "responsive UI"] },
        { name: "Tools", items: ["Git (GitHub, GitLab)", "Figma", "Android Studio", "VS Code"] },
      ],
      bullets: {
        riseup: [
          "Build gamified features for trainr, an AI fitness coaching platform for Think37 Ltd: challenges, XP, streaks and leaderboards.", // TODO(Q4)
          "Integrate subscription payments and third-party SDKs.",
          "Build responsive interfaces in Flutter for Android and iOS.",
          "Release through Google Play Console, TestFlight and the App Store.",
          "Monitor stability and usage with Firebase Crashlytics and Analytics.",
        ],
        ezze: [],
        projanmo: ["Built Windows desktop applications in C# and WinForms."],
      },
      principles: [
        { title: "Put a build in front of players early", text: "VOIDHEX is still in development and already playable in the browser." },
        { title: "Make every loss readable", text: "A player should always know why they lost." },
        { title: "Finish small games", text: "A small game that ships teaches more than a large one that never does." },
      ],
      projectOrder: ["voidhex", "zerosum", "trainr", "grido", "ureport", "oosc", "nutrition"],
      email: [
        "I am applying for the {position} role at {company}. I make and publish my own games as GlitchCore Studios.",
        "ZeroSum: Math Tile Rush has been on Google Play since October 2026, and I manage its releases, in-app purchases, analytics and crash reports. I am now developing VOIDHEX, a 4-player online battle game on a hex grid in Unity WebGL. You can play the prototype in your browser: {voidhex}",
        "At Riseup Labs I also build gamified features for trainr, a fitness platform with challenges, XP, streaks and leaderboards.",
        "My resume is attached. If you have a few minutes, the VOIDHEX prototype is the quickest way to see how I work.",
      ],
      text: [
        "I am writing to apply for the {position} position at {company}. I develop and publish my own games as GlitchCore Studios, alongside my work as a Software Engineer at Riseup Labs in Dhaka.",
        "In October 2026 I released ZeroSum: Math Tile Rush on Google Play. I manage its in-app purchases, analytics, crash reports and Play Console releases.",
        "I am now developing VOIDHEX, a 4-player online multiplayer battle game on a hex grid, built in Unity WebGL. It is still in development, and the prototype is playable in the browser at {voidhex}",
        "At Riseup Labs I work on trainr, an AI fitness coaching platform where I build challenges, XP, streaks and leaderboards.",
        "My other projects are at {portfolio}. I would welcome the chance to talk about the games {company} is making.",
      ],
    },
  ],
};
