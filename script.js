// script.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    lucide.createIcons();

    // 2. Navbar Scroll Effect
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('bg-white/90', 'backdrop-blur-md', 'shadow-sm', 'py-3');
            nav.classList.remove('bg-transparent', 'py-5');
        } else {
            nav.classList.remove('bg-white/90', 'backdrop-blur-md', 'shadow-sm', 'py-3');
            nav.classList.add('bg-transparent', 'py-5');
        }
    });

    // 3. Mobile Menu Toggle Logic
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    let isMenuOpen = false;

    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
        
        if(isMenuOpen) {
            mobileMenu.classList.remove('hidden');
            menuIcon.classList.add('hidden');
            closeIcon.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        } else {
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }

    mobileMenuBtn.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if(isMenuOpen) toggleMenu();
        });
    });
});

// 4. GPS Geolocation Initialization
window.currentLocation = "청주"; // Default to Cheongju

function initializeGeolocation() {
    const userLocationSpan = document.getElementById('user-location');
    const chatLocationSpan = document.getElementById('chat-location');

    const updateLocationUI = (loc) => {
        if(userLocationSpan) userLocationSpan.textContent = loc;
        if(chatLocationSpan) chatLocationSpan.textContent = loc;
    };

    if (userLocationSpan) {
        window.currentLocation = "청주";
        updateLocationUI(window.currentLocation);
    }
}

// Call GPS init
document.addEventListener('DOMContentLoaded', initializeGeolocation);

// 5. AI Chatbot Logic
function addMessage(text, isUser) {
    const chatBox = document.getElementById('chat-box');
    const msgDiv = document.createElement('div');
    
    if (isUser) {
        msgDiv.className = 'bg-gray-100 p-4 rounded-3xl rounded-tr-none ml-auto max-w-[85%] border border-gray-200 shadow-sm mt-4';
        msgDiv.innerHTML = `<p class="text-sm font-medium text-gray-800 leading-relaxed">${text}</p>`;
    } else {
        msgDiv.className = 'bg-blue-50 p-4 rounded-3xl rounded-tl-none mr-auto max-w-[90%] border border-blue-100 shadow-sm mt-4';
        msgDiv.innerHTML = `<p class="text-sm font-medium text-blue-900 leading-relaxed">${text}</p>`;
    }
    
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    
    // Refresh newly added icons if there are any
    lucide.createIcons();
}

function showTypingIndicator() {
    const chatBox = document.getElementById('chat-box');
    const msgDiv = document.createElement('div');
    msgDiv.id = 'typing-indicator';
    msgDiv.className = 'bg-blue-50 p-4 rounded-3xl rounded-tl-none mr-auto max-w-[50%] border border-blue-100 shadow-sm mt-4 flex items-center space-x-2';
    msgDiv.innerHTML = `
        <div class="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
        <div class="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style="animation-delay: 0.15s"></div>
        <div class="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style="animation-delay: 0.3s"></div>
    `;
    
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) indicator.remove();
}

function generateAIResponse(userMessage) {
    const msg = userMessage.toLowerCase();
    let response = "";

    if (msg.includes("조용한 바다 여행지 추천")) {
        response = `소돌해변, 순포해변, 하평해변은 어떠신가요?`;
    } else if (msg.includes("부모님과 갈만한 맛집")) {
        response = `청주 주변 부모님과 갈만한 맛집 검색 결과입니다.<br><br>
        <div class="flex flex-col space-y-2">
            <a href="https://www.google.com/search?q=%EC%B2%AD%EC%A3%BC+%EB%B6%80%EB%AA%A8%EB%8B%98+%EB%A7%9B%EC%A7%91" target="_blank" class='inline-flex items-center mt-3 text-blue-600 hover:text-blue-800 font-bold bg-white px-3 py-1.5 rounded-lg border border-blue-200 shadow-sm transition-all'><i data-lucide="search" class="w-4 h-4 mr-1"></i> 구글 검색 결과 보기</a>
            <a href="https://www.google.com/maps/search/%EC%B2%AD%EC%A3%BC+%EB%B6%80%EB%AA%A8%EB%8B%98+%EB%A7%9B%EC%A7%91" target="_blank" class='inline-flex items-center mt-3 text-blue-600 hover:text-blue-800 font-bold bg-white px-3 py-1.5 rounded-lg border border-blue-200 shadow-sm transition-all'><i data-lucide="map-pin" class="w-4 h-4 mr-1"></i> 구글 지도에서 보기</a>
            <a href="https://www.google.com/maps/search/?api=1&query=%EC%B2%AD%EC%A3%BC+%EB%B6%80%EB%AA%A8%EB%8B%98+%EB%A7%9B%EC%A7%91" target="_blank" class='inline-flex items-center mt-3 text-blue-600 hover:text-blue-800 font-bold bg-white px-3 py-1.5 rounded-lg border border-blue-200 shadow-sm transition-all'><i data-lucide="map" class="w-4 h-4 mr-1"></i> 구글 PLACE 바로가기</a>
        </div>`;
    } else if (msg.includes("전주 한옥마을 실시간 상황")) {
        response = `지금 전주 한옥마을 메인 거리는 매우 혼잡해요. 대신 차로 10분 거리인 '서학동 예술마을을 추천해 드려요. 조용한 갤러리 산책과 함께 현지 예술가들의 공방 체험도 즐길 수 있어 지역 예술인들에게 큰 힘이 됩니다`;
    } else if (msg.includes("청주 놀거리")) {
        response = `마침 4월에 청주 시티투어가 있어요! 이용요금 3,000원으로 청주 곳곳을 여행해봐요. 자세한 사항은 <a href="https://www.cheongju.go.kr/ktour/contents.do?key=20339" target="_blank" class="text-blue-600 hover:text-blue-800 underline break-all">https://www.cheongju.go.kr/ktour/contents.do?key=20339</a> 를 확인해주세요.`;
    } else if (msg.includes("바다") || msg.includes("강릉") || msg.includes("동해")) {
        response = `<strong>강릉 안목해변 카페거리</strong>와 탁 트인 <strong>경포대</strong>를 추천해 드릴게요! 🌊 <br/><br/>
        <a href="https://map.naver.com/v5/search/강릉 안목해변" target="_blank" class='inline-flex items-center mt-3 text-blue-600 hover:text-blue-800 font-bold bg-white px-3 py-1.5 rounded-lg border border-blue-200 shadow-sm transition-all'><i data-lucide="map-pin" class="w-4 h-4 mr-1"></i> 네이버 지도에서 보기</a>`;
    } else if (msg.includes("가족") || msg.includes("부모님") || msg.includes("힐링") || msg.includes("산") || msg.includes("조용한")) {
        response = `부모님과 함께 가기 좋은 곳으로는 <strong>평창 월정사 전나무숲길</strong>을 추천합니다! 🌲 맑은 공기를 마시며 한적하게 걷기 아주 좋아요.<br/><br/>
        <a href="https://map.naver.com/v5/search/평창 월정사 전나무숲길" target="_blank" class='inline-flex items-center mt-3 text-blue-600 hover:text-blue-800 font-bold bg-white px-3 py-1.5 rounded-lg border border-blue-200 shadow-sm transition-all'><i data-lucide="map-pin" class="w-4 h-4 mr-1"></i> 네이버 지도에서 보기</a>`;
    } else if (msg.includes("맛집") || msg.includes("먹거리") || msg.includes("음식") || msg.includes("식당")) {
        response = `지금 계신 ${window.currentLocation} 근처에 유명한 맛집 명소가 있어요! <strong>서문시장 삼겹살거리</strong>에서 든든한 저녁을 추천드려요. 🍽️<br/><br/>
        <a href="https://map.naver.com/v5/search/청주 서문시장 삼겹살거리" target="_blank" class='inline-flex items-center mt-3 text-blue-600 hover:text-blue-800 font-bold bg-white px-3 py-1.5 rounded-lg border border-blue-200 shadow-sm transition-all'><i data-lucide="map-pin" class="w-4 h-4 mr-1"></i> 네이버 지도에서 보기</a>`;
    } else {
        response = `네, 기억해둘게요! ✨ 여행 일정에 <strong>${window.currentLocation} 근교 핫플레이스</strong>나 감성적인 로컬 문화를 체험할 수 있는 공간들을 위주로 코스를 짜드릴까요?<br/><br/>
        <a href="https://map.naver.com/v5/search/${window.currentLocation} 가볼만한곳" target="_blank" class='inline-flex items-center mt-3 text-blue-600 hover:text-blue-800 font-bold bg-white px-3 py-1.5 rounded-lg border border-blue-200 shadow-sm transition-all'><i data-lucide="map-pin" class="w-4 h-4 mr-1"></i> 주변 명소 구경하기</a>`;
    }
    
    return response;
}

window.sendMessage = function() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;
    
    // Add user message to chat
    addMessage(text, true);
    input.value = '';
    
    // Show AI typing indicator
    showTypingIndicator();
    
    // Simulate network delay for AI response
    setTimeout(() => {
        removeTypingIndicator();
        const reply = generateAIResponse(text);
        addMessage(reply, false);
    }, 1500);
}

window.handleEnter = function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
}
