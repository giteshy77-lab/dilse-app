// ==========================================
// 1. SAMPLE PROFILES DATABASE
// ==========================================
const allProfiles = [
    {
        id: 1,
        name: "Ananya Verma",
        age: 25,
        city: "Bengaluru",
        distance: 4,
        role: "UX Researcher at FinTech",
        verified: true,
        bio: "Filter coffee enthusiast, weekend trekker in Coorg, and looking for someone who loves spontaneous late-night drives.",
        interests: ["Coffee", "Travel", "Art"],
        photos: [
            "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&auto=format&fit=crop&q=85",
            "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=85"
        ],
        willMatch: true
    },
    {
        id: 2,
        name: "Riya Kapoor",
        age: 24,
        city: "Mumbai",
        distance: 12,
        role: "Fashion Stylist",
        verified: true,
        bio: "Marine Drive sunsets > everything else. Always down for sushi, indie concerts, and good conversations.",
        interests: ["Music", "Foodie", "Travel"],
        photos: [
            "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&auto=format&fit=crop&q=85",
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=85"
        ],
        willMatch: true
    },
    {
        id: 3,
        name: "Meera Nair",
        age: 27,
        city: "Bengaluru",
        distance: 8,
        role: "Architect & Sketch Artist",
        verified: true,
        bio: "Designing spaces by day, painting watercolors by night. Bonus points if you have a golden retriever!",
        interests: ["Art", "Coffee", "Fitness"],
        photos: [
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=85"
        ],
        willMatch: true
    },
    {
        id: 4,
        name: "Kavya Malhotra",
        age: 26,
        city: "Delhi NCR",
        distance: 18,
        role: "Marketing Lead",
        verified: false,
        bio: "Dilli ki foodie on a mission to find the best dimsums in town. Gym freak on weekdays, Netflix binge on Sundays.",
        interests: ["Foodie", "Fitness", "Music"],
        photos: [
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=85"
        ],
        willMatch: true
    },
    {
        id: 5,
        name: "Ishita Joshi",
        age: 25,
        city: "Pune",
        distance: 15,
        role: "Software Engineer",
        verified: true,
        bio: "Cycling around Lonavala hills, reading sci-fi novels, and brewing pour-over coffee at home.",
        interests: ["Travel", "Coffee", "Fitness"],
        photos: [
            "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&auto=format&fit=crop&q=85"
        ],
        willMatch: true
    },
    {
        id: 6,
        name: "Neha Reddy",
        age: 28,
        city: "Hyderabad",
        distance: 9,
        role: "Clinical Psychologist",
        verified: true,
        bio: "Deep conversations, acoustic playlists, and biryani debates. Let's skip small talk and plan an adventure.",
        interests: ["Music", "Foodie", "Art"],
        photos: [
            "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&auto=format&fit=crop&q=85"
        ],
        willMatch: true
    }
];

// ==========================================
// 2. APP STATE MANAGEMENT
// ==========================================
let filteredDeck = [...allProfiles];
let swipeHistory = [];
let selectedInterests = [];
let latestMatchedProfile = null;

// Pre-populated Matches for immediate interaction
let matches = [
    {
        id: 101,
        name: "Diya",
        age: 25,
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80",
        status: "Online now",
        messages: [
            { sender: "them", text: "Hey Aarav! Love your profile vibe ✨ How's your week going?", time: "10:15 AM" }
        ]
    },
    {
        id: 102,
        name: "Sanya",
        age: 26,
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80",
        status: "Active 5m ago",
        messages: [
            { sender: "them", text: "Fellow coffee addict here ☕ What's your go-to order?", time: "Yesterday" }
        ]
    }
];

let activeChatId = 101;

// ==========================================
// 3. INITIALIZATION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    lucide.createIcons();
    renderDeck();
    renderMatchesStrip();
    openChat(activeChatId);
    setupKeyboardShortcuts();
});

// ==========================================
// 4. CARD DECK & DRAG SWIPE PHYSICS
// ==========================================
function renderDeck() {
    const stack = document.getElementById("card-stack");
    const emptyDeck = document.getElementById("empty-deck");
    stack.innerHTML = "";

    if (filteredDeck.length === 0) {
        stack.classList.add("hidden");
        emptyDeck.classList.remove("hidden");
        emptyDeck.classList.add("flex");
        return;
    }

    stack.classList.remove("hidden");
    emptyDeck.classList.add("hidden");
    emptyDeck.classList.remove("flex");

    // Render cards in reverse so index 0 is on top
    filteredDeck.slice().reverse().forEach((profile, revIdx) => {
        const actualIdx = filteredDeck.length - 1 - revIdx;
        const isTop = actualIdx === 0;

        const card = document.createElement("div");
        card.className = swipe-card absolute inset-0 rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-slate-900 ${isTop ? 'cursor-grab z-20' : 'scale-[0.96] translate-y-3 opacity-60 z-10 pointer-events-none'};
        card.dataset.id = profile.id;

        card.innerHTML = `
            <img src="${profile.photos[0]}" alt="${profile.name}" class="w-full h-full object-cover pointer-events-none">
            
            <!-- Gradient Overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none"></div>

            <!-- Swipe Stamps -->
            <div class="stamp-like opacity-0 absolute top-8 left-6 border-4 border-emerald-400 text-emerald-400 font-extrabold text-3xl px-4 py-1 rounded-xl -rotate-12 tracking-widest pointer-events-none">
                LIKE
            </div>
            <div class="stamp-nope opacity-0 absolute top-8 right-6 border-4 border-rose-500 text-rose-500 font-extrabold text-3xl px-4 py-1 rounded-xl rotate-12 tracking-widest pointer-events-none">
                NOPE
            </div>
            <div class="stamp-super opacity-0 absolute bottom-44 left-1/2 -translate-x-1/2 border-4 border-sky-400 text-sky-400 font-extrabold text-2xl px-4 py-1 rounded-xl tracking-widest pointer-events-none bg-black/40">
                SUPER LIKE
            </div>

            <!-- Top Distance Pill -->
            <div class="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 border border-white/10">
                <i data-lucide="map-pin" class="w-3.5 h-3.5 text-rose-400"></i> ${profile.city} • ${profile.distance} km away
            </div>

            <!-- Profile Details Bottom -->
            <div class="absolute bottom-0 inset-x-0 p-6 pointer-events-none">
                <div class="flex items-end justify-between mb-2">
                    <div>
                        <h2 class="text-3xl font-extrabold flex items-center gap-2">
                            ${profile.name}, <span class="font-normal text-2xl text-slate-200">${profile.age}</span>
                            ${profile.verified ? '<i data-lucide="badge-check" class="w-6 h-6 text-sky-400 fill-sky-400/20"></i>' : ''}
                        </h2>
                        <p class="text-sm text-slate-300 font-medium flex items-center gap-1.5 mt-0.5">
                            <i data-lucide="briefcase" class="w-3.5 h-3.5 text-rose-400"></i> ${profile.role}
                        </p>
                    </div>
                </div>

                <p class="text-xs text-slate-300 line-clamp-2 mb-3 leading-relaxed">${profile.bio}</p>

                <div class="flex flex-wrap gap-1.5">
                    ${profile.interests.map(tag => `
                        <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/10">
                            ${tag}
                        </span>
                    `).join('')}
                </div>
            </div>
        `;

        if (isTop) {
            attachDragEvents(card);
        }

        stack.appendChild(card);
    });

    lucide.createIcons();
}

function attachDragEvents(card) {
    let startX = 0, startY = 0, currentX = 0, currentY = 0, isDragging = false;

    const onPointerDown = (e) => {
        isDragging = true;
        startX = e.clientX || e.touches?.[0].clientX;
        startY = e.clientY || e.touches?.[0].clientY;
        card.classList.add("dragging");
        card.style.cursor = "grabbing";
    };

    const onPointerMove = (e) => {
        if (!isDragging) return;
        const x = e.clientX || e.touches?.[0].clientX;
        const y = e.clientY || e.touches?.[0].clientY;
        currentX = x - startX;
        currentY = y - startY;

        const rotate = currentX * 0.05;
        card.style.transform = translate(${currentX}px, ${currentY}px) rotate(${rotate}deg);

        // Stamp Opacity
        const likeStamp = card.querySelector(".stamp-like");
        const nopeStamp = card.querySelector(".stamp-nope");
        const superStamp = card.querySelector(".stamp-super");

        likeStamp.style.opacity = currentX > 30 ? Math.min((currentX - 30) / 80, 1) : 0;
        nopeStamp.style.opacity = currentX < -30 ? Math.min((-currentX - 30) / 80, 1) : 0;
        superStamp.style.opacity = currentY < -50 && Math.abs(currentX) < 60 ? Math.min((-currentY - 50) / 70, 1) : 0;
    };

    const onPointerUp = () => {
        if (!isDragging) return;
        isDragging = false;
        card.classList.remove("dragging");
        card.style.cursor = "grab";

        if (currentX > 110) {
            completeSwipe("right");
        } else if (currentX < -110) {
            completeSwipe("left");
        } else if (currentY < -110) {
            completeSwipe("up");
        } else {
            card.style.transform = "";
            card.querySelector(".stamp-like").style.opacity = 0;
            card.querySelector(".stamp-nope").style.opacity = 0;
            card.querySelector(".stamp-super").style.opacity = 0;
        }
        currentX = 0;
        currentY = 0;
    };

    card.addEventListener("mousedown", onPointerDown);
    window.addEventListener("mousemove", onPointerMove);
    window.addEventListener("mouseup", onPointerUp);
}

function triggerSwipe(direction) {
    if (filteredDeck.length === 0) return;
    const topCard = document.querySelector("#card-stack .swipe-card:last-child");
    if (!topCard) return;

    if (direction === "right") {
        topCard.querySelector(".stamp-like").style.opacity = 1;
        topCard.style.transform = "translate(500px, 40px) rotate(22deg)";
    } else if (direction === "left") {
        topCard.querySelector(".stamp-nope").style.opacity = 1;
        topCard.style.transform = "translate(-500px, 40px) rotate(-22deg)";
    } else if (direction === "up") {
        topCard.querySelector(".stamp-super").style.opacity = 1;
        topCard.style.transform = "translate(0px, -600px) scale(1.05)";
    }

    setTimeout(() => completeSwipe(direction), 220);
}

function completeSwipe(direction) {
    const swipedProfile = filteredDeck.shift();
    if (!swipedProfile) return;

    swipeHistory.push(swipedProfile);
    renderDeck();

    // Check for Match on Right or Super Like
    if ((direction === "right" || direction === "up") && swipedProfile.willMatch) {
        handleNewMatch(swipedProfile, direction === "up");
    }
}

function rewindCard() {
    if (swipeHistory.length === 0) return;
    const previous = swipeHistory.pop();
    filteredDeck.unshift(previous);
    renderDeck();
}

function resetDeck() {
    swipeHistory = [];
    applyFilters();
}

// ==========================================
// 5. FILTERS LOGIC
// ==========================================
function updateRangeLabels() {
    document.getElementById("distance-val").innerText = document.getElementById("filter-distance").value + " km";
    document.getElementById("age-val").innerText = document.getElementById("filter-age").value + " yrs";
}

function toggleInterestFilter(btn, interest) {
    if (selectedInterests.includes(interest)) {
        selectedInterests = selectedInterests.filter(i => i !== interest);
        btn.classList.remove("bg-rose-600", "border-rose-500", "text-white");
        btn.classList.add("bg-white/5", "border-white/10");
    } else {
        selectedInterests.push(interest);
        btn.classList.remove("bg-white/5", "border-white/10");
        btn.classList.add("bg-rose-600", "border-rose-500", "text-white");
    }
    applyFilters();
}

function applyFilters() {
    const city = document.getElementById("filter-city").value;
    const maxDist = parseInt(document.getElementById("filter-distance").value);
    const maxAge = parseInt(document.getElementById("filter-age").value);

    filteredDeck = allProfiles.filter(p => {
        const cityMatch = city === "all" || p.city === city;
        const distMatch = p.distance <= maxDist;
        const ageMatch = p.age <= maxAge;
        const interestMatch = selectedInterests.length === 0 || selectedInterests.some(tag => p.interests.includes(tag));
        return cityMatch && distMatch && ageMatch && interestMatch;
    });

    renderDeck();
}

function resetFilters() {
    document.getElementById("filter-city").value = "all";
    document.getElementById("filter-distance").value = 100;
    document.getElementById("filter-age").value = 40;
    selectedInterests = [];
    document.querySelectorAll(".filter-chip").forEach(btn => {
        btn.classList.remove("bg-rose-600", "border-rose-500", "text-white");
        btn.classList.add("bg-white/5", "border-white/10");
    });
    updateRangeLabels();
    applyFilters();
}

// ==========================================
// 6. MATCH & LIVE CHAT SYSTEM
// ==========================================
function handleNewMatch(profile, isSuper) {
    latestMatchedProfile = profile;

    // Add to matches list if not already present
    if (!matches.some(m => m.id === profile.id)) {
        matches.unshift({
            id: profile.id,
            name: profile.name.split(" ")[0],
            age: profile.age,
            avatar: profile.photos[0],
            status: "Online now",
            messages: [
                {
                    sender: "them",
                    text: isSuper
                        ? Whoa, a Super Like! 😍 You definitely caught my attention!
                        : Hey! Glad we matched ✨ What's your favorite spot in ${profile.city}?,
                    time: "Just now"
                }
            ]
        });
        renderMatchesStrip();
    }

    // Show Celebration Modal
    document.getElementById("match-modal-sub").innerText = You and ${profile.name} liked each other.;
    document.getElementById("match-their-img").src = profile.photos[0];
    const modal = document.getElementById("match-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeMatchModal() {
    const modal = document.getElementById("match-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

function startChatFromModal() {
    closeMatchModal();
    if (latestMatchedProfile) {
        openChat(latestMatchedProfile.id);
    }
}

function renderMatchesStrip() {
    const strip = document.getElementById("matches-strip");
    document.getElementById("match-count-badge").innerText = matches.length;

    strip.innerHTML = matches.map(m => `
        <button onclick="openChat(${m.id})" class="flex flex-col items-center gap-1.5 shrink-0 group">
            <div class="relative p-0.5 rounded-full ${activeChatId === m.id ? 'bg-gradient-to-tr from-rose-500 to-amber-400' : 'bg-white/10 group-hover:bg-rose-500/50'} transition">
                <img src="${m.avatar}" class="w-14 h-14 rounded-full object-cover border-2 border-[#12121a]">
                <span class="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#12121a]"></span>
            </div>
            <span class="text-xs font-semibold ${activeChatId === m.id ? 'text-rose-400' : 'text-slate-300'}">${m.name}</span>
        </button>
    `).join('');
}

function openChat(matchId) {
    activeChatId = matchId;
    renderMatchesStrip();

    const match = matches.find(m => m.id === matchId);
    if (!match) return;

    document.getElementById("chat-partner-avatar").src = match.avatar;
    document.getElementById("chat-partner-name").innerText = ${match.name}, ${match.age};
    document.getElementById("chat-partner-status").innerText = match.status;

    renderMessages(match);
}

function renderMessages(match) {
    const container = document.getElementById("chat-messages");
    container.innerHTML = match.messages.map(msg => `
        <div class="flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}">
            <div class="max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                msg.sender === 'me'
                ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-br-sm'
                : 'bg-white/10 text-slate-100 rounded-bl-sm'
            }">
                ${msg.text}
            </div>
            <span class="text-[10px] text-slate-500 mt-1 px-1">${msg.time}</span>
        </div>
    `).join('');

    container.scrollTop = container.scrollHeight;
}

function handleSendMessage(e) {
    e.preventDefault();
    const input = document.getElementById("chat-input");
    const text = input.value.trim();
    if (!text) return;

    const match = matches.find(m => m.id === activeChatId);
    if (!match) return;

    match.messages.push({ sender: "me", text, time: "Just now" });
    input.value = "";
    renderMessages(match);

    // Simulated Smart Auto-Reply
    setTimeout(() => {
        const replies = [
            "Haha that's awesome! Tell me more 😄",
            "Honestly, we really need to grab coffee soon ☕",
            "I was literally thinking the exact same thing!",
            "Are you free this weekend to check out a cool spot?"
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        match.messages.push({ sender: "them", text: randomReply, time: "Just now" });
        if (activeChatId === match.id) renderMessages(match);
    }, 1100);
}

function sendIcebreaker() {
    const icebreakers = [
        "Two truths and a lie — go! 👀",
        "Best street food spot you've ever been to?",
        "If we planned a spontaneous road trip right now, where are we going? 🚗",
        "On a scale of 1 to 10, how serious are you about coffee? ☕"
    ];
    const input = document.getElementById("chat-input");
    input.value = icebreakers[Math.floor(Math.random() * icebreakers.length)];
    input.focus();
}

// ==========================================
// 7. PROFILE EDITING & KEYBOARD SHORTCUTS
// ==========================================
function openEditProfileModal() {
    const modal = document.getElementById("profile-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeEditProfileModal() {
    const modal = document.getElementById("profile-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

function saveUserProfile(e) {
    e.preventDefault();
    const name = document.getElementById("edit-name").value;
    const age = document.getElementById("edit-age").value;
    const city = document.getElementById("edit-city").value;
    const role = document.getElementById("edit-role").value;

    document.getElementById("nav-user-name").innerText = ${name.split(" ")[0]}, ${age};
    document.getElementById("side-user-name").innerText = ${name}, ${age};
    document.getElementById("side-user-role").innerText = ${role} • ${city};
    closeEditProfileModal();
}

function setupKeyboardShortcuts() {
    window.addEventListener("keydown", (e) => {
        if (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "SELECT") return;
        if (e.key === "ArrowLeft") triggerSwipe("left");
        if (e.key === "ArrowRight") triggerSwipe("right");
        if (e.key === "ArrowUp") triggerSwipe("up");
    });
}