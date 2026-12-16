/**
 * Marathi text for each course, keyed by course id.
 * Courses load in English from Firestore (or data/courses.js); these fields are laid
 * over them when Marathi is selected. Any field left out stays in English, so a new
 * course added in Firestore still shows up — just in English until it's added here.
 * `syllabus` entries are matched to the English modules by position.
 */
export const MR_COURSES = {
  dsa: {
    title: "इंटरव्ह्यू-रेडी DSA",
    tagline: "सर्वाधिक विचारल्या जाणाऱ्या प्रॉब्लेम पॅटर्न्समध्ये प्रावीण्य मिळवून कोडिंग इंटरव्ह्यू क्रॅक करा.",
    level: "नवशिके → इंटरव्ह्यूसाठी तयार",
    duration: "12 आठवडे",
    schedule: "आठवड्याला 3 लाइव्ह क्लासेस",
    projectsCount: "सर्वाधिक विचारले जाणारे 120+ प्रॉब्लेम्स + मॉक इंटरव्ह्यू",
    summary:
      "टप्प्याटप्प्याने इंटरव्ह्यूसाठी तयार व्हा. शेकडो प्रॉब्लेम्स पाठ करण्याऐवजी, मोठ्या कंपन्या पुन्हा पुन्हा विचारतात ते मोजके पॅटर्न्स शिका — म्हणजे कोणताही नवीन प्रश्न ओळखून तुम्ही तो आत्मविश्वासाने सोडवू शकाल.",
    highlights: [
      "सर्वाधिक विचारले जाणारे इंटरव्ह्यू पॅटर्न्स, सोप्या भाषेत",
      "Two Pointers, Sliding Window, Hashing आणि Binary Search",
      "पॅटर्न ओळखा → काही मिनिटांत सोल्युशन लिहा",
      "प्रामाणिक, उपयोगी फीडबॅकसह लाइव्ह मॉक इंटरव्ह्यू",
    ],
    projects: [
      "शिकताना तुम्ही स्वतः बनवलेली पॅटर्न चीट-शीट",
      "सर्वाधिक विचारले जाणारे टॉप 120 इंटरव्ह्यू प्रश्न — सोडवलेले आणि समजावलेले",
      "फीडबॅक रिपोर्टसह टाइम्ड मॉक इंटरव्ह्यू राउंड्स",
    ],
    syllabus: [
      {
        week: "आठवडे 1–2",
        title: "प्रॉब्लेम-सॉल्व्हिंगचे बेसिक्स",
        topics:
          "प्रश्न कसा वाचायचा, विचार मोठ्याने कसा मांडायचा, कोड ड्राय-रन कसा करायचा आणि तुमचं सोल्युशन किती वेगवान आहे हे कसं ओळखायचं.",
      },
      {
        week: "आठवडे 3–5",
        title: "सर्वाधिक विचारले जाणारे Array आणि String पॅटर्न्स",
        topics: "Two pointers, sliding window, prefix sums आणि hash maps वापरून frequency counting.",
      },
      {
        week: "आठवडे 6–8",
        title: "सर्चिंग, सॉर्टिंग आणि स्मार्ट ट्रिक्स",
        topics: "Binary search पॅटर्न्स, सॉर्टिंगवर आधारित ट्रिक्स, मॅचिंग प्रॉब्लेम्ससाठी stacks आणि सोपे recursion.",
      },
      {
        week: "आठवडे 9–12",
        title: "इंटरव्ह्यू स्प्रिंट आणि मॉक राउंड्स",
        topics:
          "विविध पॅटर्न्सचा एकत्रित सराव, कंपन्यांच्या धर्तीवरील प्रश्नसंच, टाइम्ड मॉक्स आणि इंटरव्ह्यूमध्ये संवाद कसा साधायचा याच्या टिप्स.",
      },
    ],
  },

  python: {
    title: "Python: शून्यापासून बिल्डरपर्यंत",
    tagline: "सोपा सिंटॅक्स, ऑटोमेशन, APIs आणि भक्कम प्रोग्रामिंग लॉजिक.",
    level: "पूर्णपणे नवशिक्यांसाठी योग्य",
    duration: "10 आठवडे",
    schedule: "आठवड्याला 3 लाइव्ह क्लासेस",
    projectsCount: "5 प्रत्यक्ष प्रोजेक्ट्स",
    summary:
      "कोडच्या अगदी पहिल्या ओळीपासून ते Python वापरून स्मार्ट ऑटोमेशन स्क्रिप्ट्स, CLI टूल्स, डेटा पार्सर्स आणि नीटनेटके बॅकएंड APIs बनवण्यापर्यंतचा प्रवास.",
    highlights: [
      "पहिल्यांदाच कोडिंग करणाऱ्यांसाठी मुद्देसूद लॉजिक बिल्डिंग",
      "Comprehensions, decorators, modules आणि OOP",
      "Files, JSON, वेब APIs आणि ऑटोमेशनसोबत काम",
      "FastAPI ची ओळख आणि SQLite डेटाबेसमध्ये डेटा साठवणे",
    ],
    projects: [
      "स्मार्ट खर्च आणि CSV बजेट ॲनालायझर",
      "ऑटोमेटेड वेब आणि प्राइस अलर्ट बॉट",
      "FastAPI + SQLite सह RESTful Task API",
    ],
    syllabus: [
      {
        week: "आठवडे 1–2",
        title: "प्रोग्रामिंगचा पाया",
        topics: "Control flow, functions, strings, lists, dicts आणि डिबगिंगची मानसिकता.",
      },
      {
        week: "आठवडे 3–5",
        title: "Pythonic पॅटर्न्स आणि OOP",
        topics: "List/dict comprehensions, file I/O, error handling, classes आणि dataclasses.",
      },
      {
        week: "आठवडे 6–7",
        title: "ऑटोमेशन आणि एक्स्टर्नल APIs",
        topics: "Virtualenvs, pip, requests, वेब स्क्रॅपिंगचे बेसिक्स आणि टास्क ऑटोमेशन स्क्रिप्ट्स.",
      },
      {
        week: "आठवडे 8–10",
        title: "FastAPI सह बॅकएंड APIs",
        topics: "Pydantic validation, routing, SQLite CRUD, packaging आणि Git workflow.",
      },
    ],
  },

  fullstack: {
    title: "फुल-स्टॅक वेब डेव्हलपमेंट",
    tagline: "JavaScript, React.js आणि Node.js — संपूर्ण वेब ॲप्स सुरुवातीपासून शेवटपर्यंत बनवा आणि डिप्लॉय करा.",
    level: "नवशिके → नोकरीसाठी तयार",
    duration: "24 आठवडे",
    schedule: "आठवड्याला 3 लाइव्ह क्लासेस",
    projectsCount: "6 फुल-स्टॅक प्रोजेक्ट्स",
    summary:
      "JavaScript च्या पहिल्या ओळीपासून ते फुल-स्टॅक ॲप्स लाँच करण्यापर्यंत एकच संपूर्ण मार्ग. मॉडर्न JavaScript शिका, React.js ने वेगवान इंटरफेस बनवा, Node.js आणि Express APIs व खऱ्या डेटाबेसने त्यांना ताकद द्या, आणि मग सगळं लाइव्ह डिप्लॉय करा.",
    highlights: [
      "मॉडर्न JavaScript: closures, async/await आणि DOM",
      "React.js: components, hooks, routing आणि API state",
      "Node.js आणि Express: REST APIs, auth आणि डेटाबेस",
      "संपूर्ण ॲप्स डिप्लॉय करा आणि नोकरीसाठी तयार पोर्टफोलिओ बनवा",
    ],
    projects: [
      "इंटरॅक्टिव्ह Kanban प्रॉडक्टिव्हिटी बोर्ड (JavaScript)",
      "कार्ट आणि फिल्टर्ससह ई-कॉमर्स स्टोअरफ्रंट (React.js)",
      "MongoDB सह ऑथ-प्रोटेक्टेड REST API (Node.js)",
      "फुल-स्टॅक कॅपस्टोन ॲप — लाइव्ह डिप्लॉय केलेले",
    ],
    syllabus: [
      {
        week: "आठवडे 1–6",
        title: "मॉडर्न JavaScript चा पाया",
        topics: "ES6+ syntax, closures, array methods, DOM आणि events, Promises, async/await आणि Fetch API.",
      },
      {
        week: "आठवडे 7–12",
        title: "React.js फ्रंटएंड",
        topics: "Components, props आणि state, hooks, custom hooks, React Router, forms आणि data fetching.",
      },
      {
        week: "आठवडे 13–18",
        title: "Node.js आणि Express बॅकएंड",
        topics: "Express routing, middleware, REST API डिझाइन, MongoDB/PostgreSQL, JWT auth आणि validation.",
      },
      {
        week: "आठवडे 19–24",
        title: "फुल-स्टॅक इंटिग्रेशन आणि डिप्लॉयमेंट",
        topics: "React ला तुमच्या API शी जोडणे, auth flows, Git workflow, डिप्लॉयमेंट आणि पोर्टफोलिओ कॅपस्टोन.",
      },
    ],
  },

  java: {
    title: "Hibernate सह Java बॅकएंड",
    tagline: "Core Java, SQL आणि Hibernate ORM — मोठ्या कंपन्या ज्या बॅकएंड स्टॅकसाठी भरती करतात.",
    level: "नवशिके → मध्यम स्तर",
    duration: "14 आठवडे",
    schedule: "आठवड्याला 3 लाइव्ह क्लासेस",
    projectsCount: "4 बॅकएंड प्रोजेक्ट्स",
    summary:
      "Java योग्य पद्धतीने शिका — भक्कम OOP मूलतत्त्वे, collections आणि क्लीन कोड — आणि मग SQL, JDBC आणि Hibernate वापरून तुमचे प्रोग्राम्स खऱ्या डेटाबेसशी जोडून मजबूत बॅकएंड ॲप्लिकेशन्स बनवा.",
    highlights: [
      "Core Java आणि Object-Oriented Programming",
      "Collections, exception handling आणि Java 8 streams",
      "SQL, JDBC आणि relational डेटाबेस डिझाइन",
      "Hibernate ORM: entities, mappings आणि HQL",
    ],
    projects: [
      "स्टुडंट मॅनेजमेंट सिस्टिम (Core Java + OOP)",
      "JDBC आणि MySQL सह बँक अकाउंट ॲप",
      "Hibernate सह लायब्ररी मॅनेजमेंट सिस्टिम",
    ],
    syllabus: [
      {
        week: "आठवडे 1–5",
        title: "Core Java आणि OOP",
        topics: "Syntax, control flow, methods, classes आणि objects, inheritance, polymorphism, interfaces.",
      },
      {
        week: "आठवडे 6–8",
        title: "Collections आणि क्लीन Java",
        topics: "ArrayList, HashMap आणि Set, exception handling, file I/O, Java 8 lambdas आणि streams.",
      },
      {
        week: "आठवडे 9–10",
        title: "SQL आणि JDBC",
        topics: "MySQL मधील tables, joins आणि queries, JDBC द्वारे Java जोडणे, CRUD operations.",
      },
      {
        week: "आठवडे 11–14",
        title: "Hibernate ORM आणि कॅपस्टोन",
        topics: "Entities आणि annotations, one-to-many / many-to-many mappings, HQL, sessions आणि एक कॅपस्टोन प्रोजेक्ट.",
      },
    ],
  },
};
