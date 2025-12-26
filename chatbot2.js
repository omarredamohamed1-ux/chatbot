const chatBody = document.querySelector(".chat-body");
const messageInput = document.querySelector(".message-input");
const chatForm = document.querySelector(".chat-form");

// حالياً اللغة المختارة (null قبل اختيار اللغة)
let currentLanguage = null; // 'ar' or 'en'

// svg avatar reuse
const botAvatarSVG = `
<svg class="bot-avatar" xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 1024 1024">
    <path d="M738.3 287.6H285.7c-59 0-106.8 47.8-106.8 106.8v303.1c0 59 47.8 106.8 106.8 106.8h81.5v111.1c0 .7.8 1.1 1.4.7l166.9-110.6 41.8-.8h117.4l43.6-.4c59 0 106.8-47.8 106.8-106.8V394.5c0-59-47.8-106.9-106.8-106.9zM351.7 448.2c0-29.5 23.9-53.5 53.5-53.5s53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5-53.5-23.9-53.5-53.5zm157.9 267.1c-67.8 0-123.8-47.5-132.3-109h264.6c-8.6 61.5-64.5 109-132.3 109zm110-213.7c-29.5 0-53.5-23.9-53.5-53.5s23.9-53.5 53.5-53.5 53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5zM867.2 644.5V453.1h26.5c19.4 0 35.1 15.7 35.1 35.1v121.1c0 19.4-15.7 35.1-35.1 35.1h-26.5zM95.2 609.4V488.2c0-19.4 15.7-35.1 35.1-35.1h26.5v191.3h-26.5c-19.4 0-35.1-15.7-35.1-35.1zM561.5 149.6c0 23.4-15.6 43.3-36.9 49.7v44.9h-30v-44.9c-21.4-6.5-36.9-26.3-36.9-49.7 0-28.6 23.3-51.9 51.9-51.9s51.9 23.3 51.9 51.9z"></path>
</svg>`;

// قاعدة بيانات المسارات (الأسئلة والأجوبة) بالعربية
const botLogicAr = {
    "start": {
        text: "أهلاً بك! أنا دليلك لتعلم البرمجة. 🚀<br>حابب تبدأ في أي مجال؟",
        options: ["مواقع الإنترنت", "تحليلات الاعمال", "الذكاء الاصطناعي"]
    },
    "مواقع الإنترنت": {
        text: "المواقع اختيار ممتاز! تحب تتعلم تصميم الواجهات (Front-end) ولا البرمجة الخلفية (Back-end)؟",
        options: ["Front-end", "Back-end"]
    },
    
    "front-end": {
    text: "طريق الـ Front-end يبدأ بـ:<br>1. HTML & CSS<br>2. JavaScript<br>3. React",
    options: ["أفضل الكورسات فرونت", "ابدأ من جديد"]
},
"أفضل الكورسات فرونت": {
    text: "إليك أفضل المصادر لتعلم الفرونت إند:<br>1. قناة Elzero Web School html (عربي)<br>2. قناة FreeCodeCamp (إنجليزي)<br>3. قناة Traversy Media<br>4. قناة Codezilla html,css",
    options: ["شكراً", "ابدأ من جديد", "لينكات الفرونت"]
},
"لينكات الفرونت": {
    text: `إليك بعض الروابط المفيدة لفن الـ Front-end:<br>
    - Elzero Web School: <a href="https://www.youtube.com/watch?v=6QAELgirvjs&list=PLDoPjvoNmBAw_t_XWUFbBX-c9MafPk9ji" target="_blank">اضغط هنا</a><br>
    - FreeCodeCamp: <a href="https://www.youtube.com/@freecodecamp" target="_blank">اضغط هنا</a><br>
    - Traversy Media: <a href="https://www.youtube.com/c/TraversyMedia" target="_blank">اضغط هنا</a><br>
    - Codezilla: <a href="https://www.youtube.com/watch?v=cARGOrtiWt4&list=PLuXY3ddo_8nwyBVa1I3xHXYgpQHJ1Z0wn" target="_blank">اضغط هنا</a><br>
    - Codezilla (projects): <a href="https://www.youtube.com/watch?v=Hnm3BP-tjD8&t=5898s&pp=ygUaY29kZXppbGxhIGh0bWwgY3NzIHByb2plY3Q%3D" target="_blank">اضغط هنا</a>`,
    options: ["شكراً", "ابدأ من جديد"]
},

    "back-end": {
        text: "طريق الـ Back-end يبدأ بـ:<br>1. لغة برمجة (Python أو Node.js)<br>2. قواعد البيانات (SQL)<br>3. فهم الـ APIs",
        options: ["شكراً", "ابدأ من جديد", "أفضل الكورسات باك اند"]
    },
    "أفضل الكورسات باك اند": {
        text: "إليك أفضل المصادر لتعلم Back-end:<br>1. كورس Python من قناة CodeWithHarry (عربي)<br>2. كورس Node.js من قناة The Net Ninja (إنجليزي)<br>3. كورس SQL من قناة Programming with Mosh (إنجليزي)<br>4. كورس PHP من قناة Elzero Web School (عربي)",
        options: ["شكراً", "ابدأ من جديد", "لينكات الباك اند"]
    },
    "لينكات الباك اند": {
        text: `إليك بعض الروابط المفيدة للـ Back-end:<br>
        - CodeWithHarry: <a href="https://www.youtube.com/watch?v=aqvDTCpNRek&list=PLu0W_9lII9agICnT8t4iYVSZ3eykIAOME" target="_blank">اضغط هنا</a><br>
        - The Net Ninja (Node.js): <a href="https://www.youtube.com/playlist?list=PL4cUxeGkcC9jsz4LDYc6kv3ymONOKxwBU" target="_blank">اضغط هنا</a><br>
        - Programming with Mosh (SQL): <a href="https://www.youtube.com/watch?v=7S_tz1z_5bA" target="_blank">اضغط هنا</a><br>
        - Elzero Web School (PHP): <a href="https://www.youtube.com/playlist?list=PLDoPjvoNmBAy41u35AqJUrI-H83DObUDq" target="_blank">اضغط هنا</a>`,
        options: ["شكراً", "ابدأ من جديد"]
    },
    "تحليلات الاعمال": {
        text: "   يبدأ طريق تحليلات الاعمل ب <br>1. Excel<br>2. SQL<br>3. Python أو R<br>4. أدوات تصور البيانات (مثل Power BI أو Tableau)",
        options: ["افضل الكورسات", "ابدأ من جديد"]
    },
    "افضل الكورسات": {
        text: "إليك بعض المصادر الرائعة لتعلم تحليلات الأعمال:<br>1. كورس Excel من ExcelIsFun (عربي)<br>2. كورس SQL من Khan Academy (إنجليزي)<br>3. كورس Python  من DataCamp  (إنجليزي)<br>4. دورات Power BI من Guy in a Cube (إنجليزي)",
        options: ["شكراً", "ابدأ من جديد", "اللينكات"]
    },
    "اللينكات": {
        text: `إليك بعض الروابط المفيدة:<br>
        - ExcelIsFun: <a href="https://www.youtube.com/user/ExcelIsFun" target="_blank">اضغط هنا</a><br>
        - Khan Academy: <a href="https://www.youtube.com/watch?v=90NJg_XLY0Y&list=PLSQl0a2vh4HCtgJXRDRah4IlKPfeflhii" target="_blank">اضغط هنا</a><br>
        - DataCamp: <a href="https://www.datacamp.com/" target="_blank">اضغط هنا</a><br>
        - Guy in a Cube: <a href="https://www.youtube.com/c/Guyinacube" target="_blank">اضغط هنا</a>`,
        options: ["شكراً", "ابدأ من جديد"]
    },
    "الذكاء الاصطناعي": {
        text: "مجال المستقبل! ابدأ بتعلم لغة Python، ثم الرياضيات (Statistics & Linear Algebra).",
        options: ["شكراً", "ابدأ من جديد"]
    },
    "ابدأ من جديد": {
        text: "تمام، خلينا نبدأ من الأول. اختار مجال:",
        options: ["مواقع الإنترنت", "تحليلات الاعمال", "الذكاء الاصطناعي"]
    },
    "شكراً": {
        text: "العفو! بالتوفيق في رحلتك البرمجية. لو احتجت مساعدة تانية أنا هنا. 😊",
        options: ["ابدأ من جديد"]
    }
};

// English bot logic
const botLogicEn = {
    "start": {
        text: "Welcome! I'm your guide to learning programming. 🚀<br>Which area would you like to start with?",
        options: ["Websites", "Data Analysis", "Artificial Intelligence"]
    },
    "websites": {
        text: "Web development is a great choice! Do you want Front-end or Back-end?",
        options: ["Front-end", "Back-end"]
    },
    "front-end": {
        text: "The Front-end path starts with:<br>1. HTML & CSS<br>2. JavaScript<br>3. React",
        options: ["Best Courses front-end", "Start Over"]
    },
    "Best Courses front-end": {
        text: "Here are the best resources to learn Front-end:<br>1. Elzero Web School (Arabic)<br>2. FreeCodeCamp (English)<br>3. Traversy Media<br>4. Codezilla",
        options: ["Thanks", "Start Over", "Links front-end"]
    },
    "links front-end": {
        text: `Useful links:<br>
        - Elzero Web School: <a href="https://www.youtube.com/watch?v=6QAELgirvjs&list=PLDoPjvoNmBAw_t_XWUFbBX-c9MafPk9ji" target="_blank">Click Here</a><br>
        - FreeCodeCamp: <a href="https://www.youtube.com/@freecodecamp" target="_blank">Click Here</a><br>
        - Traversy Media: <a href="https://www.youtube.com/c/TraversyMedia" target="_blank">Click Here</a><br>
        - Codezilla: <a href="https://www.youtube.com/watch?v=cARGOrtiWt4&list=PLuXY3ddo_8nwyBVa1I3xHXYgpQHJ1Z0wn" target="_blank">Click Here</a><br>
        - Codezilla (projects): <a href="https://www.youtube.com/watch?v=Hnm3BP-tjD8&t=5898s&pp=ygUaY29kZXppbGxhIGh0bWwgY3NzIHByb2plY3Q%3D" target="_blank">Click Here</a>`,
    },
    "back-end": {
        text: "Back-end path starts with:<br>1. A language (Python or Node.js)<br>2. Databases (SQL)<br>3. Understanding APIs.",
        options: ["Thanks", "Start Over", "Best Courses back-end"]
    },
    "Best Courses back-end": {
        text: "Here are the best resources to learn Back-end:<br>1. CodeWithHarry (Python, Hindi) or similar Arabic channels<br>2. The Net Ninja (Node.js)<br>3. Programming with Mosh (SQL)<br>4. Elzero Web School (PHP)",
        options: ["Thanks", "Start Over", "Links back-end"]
    },
    "links back-end": {
        text: `Useful Back-end links:<br>
        - CodeWithHarry (Python playlist): <a href="https://www.youtube.com/watch?v=aqvDTCpNRek&list=PLu0W_9lII9agICnT8t4iYVSZ3eykIAOME" target="_blank">Click Here</a><br>
        - The Net Ninja (Node.js playlist): <a href="https://www.youtube.com/playlist?list=PL4cUxeGkcC9jsz4LDYc6kv3ymONOKxwBU" target="_blank">Click Here</a><br>
        - Programming with Mosh (SQL): <a href="https://www.youtube.com/watch?v=7S_tz1z_5bA" target="_blank">Click Here</a><br>
        - Elzero Web School (PHP playlist): <a href="https://www.youtube.com/playlist?list=PLDoPjvoNmBAy41u35AqJUrI-H83DObUDq" target="_blank">Click Here</a>`,
        options: ["Thanks", "Start Over"]
    },
    "data analysis": {
        text: "Data Analysis path starts with:<br>1. Excel<br>2. SQL<br>3. Python or R<br>4. Data Visualization tools (like Power BI or Tableau)",
        options: ["Best Courses data analysis", "Start Over"]
    },
    "Best Courses data analysis": {
        text: "Here are great resources to learn Data Analysis:<br>1. FreeCodeCamp (Excel)<br>2. Khan Academy (SQL)<br>3. DataCamp (Python)<br>4. Guy in a Cube (Power BI)",
        options: ["Thanks", "Start Over", "Links data analysis"]
    },
    "links data analysis": {
        text: `Useful links:<br>
        - ExcelIsFun: <a href="https://www.youtube.com/user/ExcelIsFun" target="_blank">Click Here</a><br>
        - Khan Academy: <a href="https://www.youtube.com/watch?v=90NJg_XLY0Y&list=PLSQl0a2vh4HCtgJXRDRah4IlKPfeflhii" target="_blank">Click Here</a><br>
        - DataCamp: <a href="https://www.datacamp.com/" target="_blank">Click Here</a><br>
        - Guy in a Cube: <a href="https://www.youtube.com/c/Guyinacube" target="_blank">Click Here</a>`,
        
        options: ["Thanks", "Start Over"]
    },
    "artificial intelligence": {
        text: "Future field! Start with Python, then math (Statistics & Linear Algebra).",
        options: ["Thanks", "Start Over"]
    },
    "start over": {
        text: "Okay, let's start from the beginning. Choose an area:",
        options: ["Websites", "Data Analysis", "Artificial Intelligence"]
    },
    "thanks": {
        text: "You're welcome! Good luck on your programming journey. 😊",
        options: ["Start Over"]
    }
};

// Create case-insensitive (lowercased keys) lookup maps so button text
// (which may have different casing) still match the bot logic entries.
function createNormalizedMap(map) {
    const normalized = {};
    Object.keys(map).forEach(k => {
        normalized[k.toLowerCase()] = map[k];
    });
    return normalized;
}

const botLogicEnNormalized = createNormalizedMap(botLogicEn);
const botLogicArNormalized = createNormalizedMap(botLogicAr);

// وظيفة لإنشاء عناصر الرسائل
const createMessageElement = (content, className) => {
    const div = document.createElement("div");
    div.classList.add("message", className);
    div.innerHTML = content;
    return div;
};

// وظيفة لعرض رد البوت
const getBotResponse = (userText) => {
    // إزالة مؤشر التفكير
    const thinkingIndicator = document.querySelector(".thinking");
    if (thinkingIndicator) thinkingIndicator.remove();

    const rawKey = userText.toLowerCase().trim();

    // إذا لم يتم اختيار اللغة بعد، دعنا نفحص ما إذا المستخدم اختارها كتابياً
    if (!currentLanguage) {
        if (rawKey === 'english' || rawKey === 'en') {
            currentLanguage = 'en';
        } else if (rawKey === 'العربية' || rawKey === 'arabic' || rawKey === 'ar' || rawKey.includes('عرب')) {
            currentLanguage = 'ar';
        }
        if (currentLanguage) {
            const map = currentLanguage === 'en' ? botLogicEnNormalized : botLogicArNormalized;
            const response = map['start'];
            const botHTML = `${botAvatarSVG}<div class="message-text">${response.text}<div class="options-list"></div></div>`;
            const botMsgDiv = createMessageElement(botHTML, "bot-message");
            chatBody.appendChild(botMsgDiv);
            const optionsContainer = botMsgDiv.querySelector('.options-list');
            response.options.forEach(opt => {
                const button = document.createElement('button');
                button.textContent = opt;
                button.classList.add('option-btn');
                button.onclick = () => handleUserInput(opt);
                optionsContainer.appendChild(button);
            });
            chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: 'smooth' });
            return;
        }
    }

    // اختيار الخريطة حسب اللغة الحالية (افتراضي للعربية)
    // Use the normalized maps (lowercased keys) so lookups are case-insensitive
    const map = currentLanguage === 'en' ? botLogicEnNormalized : botLogicArNormalized;
    const response = map[rawKey] || { 
        text: currentLanguage === 'en' ? "Sorry, I didn't understand that. Please choose from the buttons or type 'start'." : "عذراً، لم أفهم ذلك. يمكنك الاختيار من الأزرار أو كتابة 'ابدأ'.",
        options: [ currentLanguage === 'en' ? "Start Over" : "ابدأ من جديد" ]
    };

    const botHTML = `${botAvatarSVG}<div class="message-text">${response.text}<div class="options-list"></div></div>`;
    const botMsgDiv = createMessageElement(botHTML, "bot-message");
    chatBody.appendChild(botMsgDiv);

    // إضافة الأزرار إذا وجدت
    if (response.options) {
        const optionsContainer = botMsgDiv.querySelector(".options-list");
        response.options.forEach(opt => {
            const button = document.createElement("button");
            button.textContent = opt;
            button.classList.add("option-btn");
            button.onclick = () => handleUserInput(opt);
            optionsContainer.appendChild(button);
        });
    }

    chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });
};

// وظيفة معالجة إرسال المستخدم
const handleUserInput = (text) => {
    const userMessage = text || messageInput.value.trim();
    if (!userMessage) return;

    // مسح الإدخال
    messageInput.value = "";

    // عرض رسالة المستخدم
    const userHTML = `<div class="message-text">${userMessage}</div>`;
    chatBody.appendChild(createMessageElement(userHTML, "user-message"));

    // عرض مؤشر التفكير
    const thinkingHTML = `${botAvatarSVG}<div class="message-text"><div class="thinking-indicator"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div></div>`;
    const thinkingDiv = createMessageElement(thinkingHTML, "bot-message");
    thinkingDiv.classList.add("thinking");
    chatBody.appendChild(thinkingDiv);

    chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });

    // رد البوت بعد ثانية واحدة
    setTimeout(() => getBotResponse(userMessage), 1000);
};

// مستمع الأحداث للـ Form
chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleUserInput();
});

// تشغيل رسالة الترحيب تلقائياً عند تحميل الصفحة
window.addEventListener("load", () => {
    // عرض اختيار اللغة أولاً
    showLanguagePrompt();
});

// عرض اختيار اللغة عند التحميل
function showLanguagePrompt() {
    const responseText = `اختر اللغة / Choose language:`;
    const botHTML = `${botAvatarSVG}<div class="message-text">${responseText}<div class="options-list"></div></div>`;
    const botMsgDiv = createMessageElement(botHTML, "bot-message");
    chatBody.appendChild(botMsgDiv);

    const optionsContainer = botMsgDiv.querySelector('.options-list');
    const btnAr = document.createElement('button');
    btnAr.textContent = 'العربية';
    btnAr.classList.add('option-btn');
    btnAr.onclick = () => handleLanguageSelection('ar');
    optionsContainer.appendChild(btnAr);

    const btnEn = document.createElement('button');
    btnEn.textContent = 'English';
    btnEn.classList.add('option-btn');
    btnEn.onclick = () => handleLanguageSelection('en');
    optionsContainer.appendChild(btnEn);

    chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: 'smooth' });
}

function handleLanguageSelection(lang) {
    // عرض رسالة المستخدم المختارة للغة
    const userHTML = `<div class="message-text">${lang === 'ar' ? 'العربية' : 'English'}</div>`;
    chatBody.appendChild(createMessageElement(userHTML, 'user-message'));
    currentLanguage = lang;
    // بعد اختيار اللغة، ابدأ المحادثة المناسبة
    setTimeout(() => getBotResponse('start'), 500);
}